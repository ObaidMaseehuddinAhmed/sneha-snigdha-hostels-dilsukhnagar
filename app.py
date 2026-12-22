import logging
import os
import sqlite3
from datetime import datetime
from pathlib import Path
from flask import Flask, jsonify, render_template, request

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger(__name__)

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.getenv("HOSTEL_DB_PATH", BASE_DIR / "hostel.db"))

app = Flask(__name__)


def get_db_connection(db_path: Path = DB_PATH) -> sqlite3.Connection:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    return conn


def init_db(db_path: Path = DB_PATH) -> None:
    create_table_sql = """
    CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        resident_id TEXT NOT NULL,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        location TEXT NOT NULL,
        wing TEXT NOT NULL,
        room_title TEXT NOT NULL,
        rent_amount INTEGER NOT NULL,
        join_date TEXT NOT NULL,
        category TEXT NOT NULL,
        booking_status TEXT NOT NULL DEFAULT 'Pending',
        created_at TEXT NOT NULL
    );
    """
    with get_db_connection(db_path) as conn:
        conn.execute(create_table_sql)
        cols = [row["name"] for row in conn.execute("PRAGMA table_info(bookings)").fetchall()]
        if "booking_status" not in cols:
            conn.execute("ALTER TABLE bookings ADD COLUMN booking_status TEXT NOT NULL DEFAULT 'Pending'")
        conn.commit()


def is_valid_inquiry(data: dict) -> bool:
    name = str(data.get("fullName", "")).strip()
    phone = str(data.get("phone", "")).strip()
    required_keys = ["wing", "roomTitle", "rentAmount", "joinDate", "category"]
    has_all_fields = all(str(data.get(key, "")).strip() for key in required_keys)
    return len(name) >= 3 and phone.isdigit() and len(phone) == 10 and has_all_fields


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/submit_inquiry", methods=["POST"])
def submit_inquiry():
    data = request.get_json(silent=True) or {}
    if not is_valid_inquiry(data):
        return jsonify({"status": "error", "message": "Invalid or incomplete form data"}), 400

    init_db()
    resident_id = str(data.get("residentId", "")).strip()
    insert_sql = """
    INSERT INTO bookings (
        resident_id, full_name, phone, location, wing,
        room_title, rent_amount, join_date, category, booking_status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', ?);
    """
    values = (
        resident_id,
        str(data.get("fullName", "")).strip(),
        str(data.get("phone", "")).strip(),
        str(data.get("location", "Dilsukh Nagar")).strip(),
        str(data.get("wing", "")).strip(),
        str(data.get("roomTitle", "")).strip(),
        int(str(data.get("rentAmount", "0")).strip() or 0),
        str(data.get("joinDate", "")).strip(),
        str(data.get("category", "")).strip(),
        datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    )
    with get_db_connection() as conn:
        conn.execute(insert_sql, values)
        conn.commit()

    logger.info("Saved SQL booking %s for %s", resident_id, data.get("fullName"))
    return jsonify({"status": "success", "residentId": resident_id, "bookingStatus": "Pending"}), 201


@app.route("/check_status", methods=["GET"])
def check_status():
    query = str(request.args.get("q", "")).strip()
    if not query:
        return jsonify({"status": "error", "message": "Enter Booking ID or 10-digit phone"}), 400

    init_db()
    with get_db_connection() as conn:
        row = conn.execute(
            """
            SELECT resident_id, full_name, phone, location, wing, room_title, rent_amount, join_date, booking_status, created_at
            FROM bookings
            WHERE resident_id = ? OR phone = ?
            ORDER BY id DESC LIMIT 1
            """,
            (query, query),
        ).fetchone()

    if not row:
        return jsonify({"found": False, "message": "No booking found"}), 404

    return jsonify({"found": True, "booking": dict(row)})


@app.route("/admin/update_status", methods=["POST"])
def admin_update_status():
    data = request.get_json(silent=True) or {}
    resident_id = str(data.get("residentId", "")).strip()
    new_status = str(data.get("bookingStatus", "")).strip()

    if not resident_id or new_status not in {"Pending", "Approved", "Cancelled"}:
        return jsonify({"status": "error", "message": "Invalid status update"}), 400

    init_db()
    with get_db_connection() as conn:
        cur = conn.execute(
            "UPDATE bookings SET booking_status = ? WHERE resident_id = ?",
            (new_status, resident_id),
        )
        conn.commit()

    return jsonify({"status": "success", "updated": cur.rowcount, "bookingStatus": new_status})


if __name__ == "__main__":
    init_db()
    port = int(os.getenv("PORT", "5000"))
    debug_mode = os.getenv("FLASK_DEBUG", "true").lower() == "true"
    print(f"Sneha Snigdha Hostels (Dilsukh Nagar) v7 running at http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=debug_mode)
