/* ==========================================================================
   Sneha Snigdha Hostels — Dilsukh Nagar, Hyderabad (v7)
   Features:
   1. Boys & Girls Separate Building Theme Switcher (Dilsukh Nagar)
   2. Real-Time Bed Status Badges + Sharing Type Filters (1, 2, 3, 4-Sharing)
   3. Post-Booking Digital KYC Upload (Aadhaar + College/Office ID)
   4. Post-Booking Rent Payment, Due Reminders & Printable/Downloadable Receipt
   5. Booking Status Tracker (Pending / Approved / Cancelled)
   6. PIN-Protected Admin Dashboard (Default PIN: 1234) + SQLite Backend Sync
   ========================================================================== */

const HOSTEL_CONFIG = {
  name: "SNEHA SNIGDHA HOSTELS",
  location: "Dilsukh Nagar, Hyderabad",
  phoneDisplay: "95130 34219",
  phoneRaw: "9513034219",
  whatsappNumber: "919513034219",
  upiId: "9513034219@ybl",
  adminPin: "1234",
  mapEmbed:
    "https://maps.google.com/maps?q=Dilsukhnagar%2C%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapPin: "https://maps.app.goo.gl/XhadakcgWVYa3bkW7",
  boysPhotosUrl:
    "https://www.justdial.com/Hyderabad/Sneha-Snigdha-Delux-Boys-Hostel-Behind-Konark-Theatre-Madhurapuri-Colony-Dilsukh-Nagar/040PXX40-XX40-190717124359-C1D6_BZDET/photos",
  girlsPhotosUrl:
    "https://www.justdial.com/Hyderabad/Snigdha-Luxury-Girls-Hostel-Near-Ohm-Institute-Beside-Church-Road-Dilsukh-Nagar/040PXX40-XX40-210530171751-C9J3_BZDET/photos?newAddress=Near%2520Ohm%2520Institute%252C%2520Beside%2520Church%2520Road%2520Dilsukh%2520Nagar&galtype=All&cname=Snigdha+Luxury+Girls+Hostel&paid=0&ds=0&datacity=&catalogueType=",
  boysGallery: [
    {
      title: "Sneha Snigdha Deluxe Boys Hostel — Front View",
      desc: "Behind Konark Theatre, Madhurapuri Colony, Dilsukh Nagar • Bike parking & 24/7 CCTV.",
      img: "https://content3.jdmagicbox.com/v2/comp/hyderabad/d6/040pxx40.xx40.190717124359.c1d6/catalogue/sneha-snigdha-delux-boys-hostel-hyderabad-0gozfs6cc5.jpg",
    },
    {
      title: "Boys Separate Building — Entrance & Exterior",
      desc: "Walkable distance to Dilsukhnagar Metro Station, coaching institutes & bus stop.",
      img: "https://content.jdmagicbox.com/v2/comp/hyderabad/d6/040pxx40.xx40.190717124359.c1d6/catalogue/sneha-snigdha-delux-boys-hostel-hyderabad-0lu4jbhyci-250.jpg",
    },
  ],
  girlsGallery: [
    {
      title: "Snigdha Luxury Girls Hostel — Room Interior",
      desc: "Near Ohm Institute, Beside Church Road, Dilsukh Nagar • Clean & well-ventilated rooms.",
      img: "https://content.jdmagicbox.com/v2/comp/hyderabad/j3/040pxx40.xx40.210530171751.c9j3/catalogue/snigdha-luxury-girls-hostel-dilsukhnagar-hyderabad-hostels-2pyst3m743-250.jpg",
    },
    {
      title: "Girls Separate Building — Exterior & Security",
      desc: "Safe women-only building in Dilsukh Nagar with strict 10:00 PM gate security & warden.",
      img: "https://content3.jdmagicbox.com/v2/comp/hyderabad/j3/040pxx40.xx40.210530171751.c9j3/catalogue/snigdha-luxury-girls-hostel-dilsukh-nagar-hyderabad-hostels-yfh506okym.jpg",
    },
  ],
};

// Real-time Inventory for Dilsukh Nagar (Boys & Girls Separate Buildings)
const DEFAULT_INVENTORY = [
  { id: "dn-b-1", wing: "boys", sharing: 1, title: "1-Sharing Executive Room", rent: 9500, deposit: 0, totalBeds: 4, occupiedBeds: 4 },
  { id: "dn-b-2", wing: "boys", sharing: 2, title: "2-Sharing Deluxe Room", rent: 7000, deposit: 0, totalBeds: 12, occupiedBeds: 10 },
  { id: "dn-b-3", wing: "boys", sharing: 3, title: "3-Sharing Comfort Room", rent: 6500, deposit: 0, totalBeds: 18, occupiedBeds: 17 },
  { id: "dn-b-4", wing: "boys", sharing: 4, title: "4-Sharing Standard Room", rent: 5500, deposit: 0, totalBeds: 24, occupiedBeds: 21 },

  { id: "dn-g-1", wing: "girls", sharing: 1, title: "1-Sharing Private Room", rent: 9500, deposit: 0, totalBeds: 6, occupiedBeds: 5 },
  { id: "dn-g-2", wing: "girls", sharing: 2, title: "2-Sharing Deluxe Room", rent: 7000, deposit: 0, totalBeds: 16, occupiedBeds: 14 },
  { id: "dn-g-3", wing: "girls", sharing: 3, title: "3-Sharing Comfort Room", rent: 6500, deposit: 0, totalBeds: 21, occupiedBeds: 21 },
  { id: "dn-g-4", wing: "girls", sharing: 4, title: "4-Sharing Standard Room", rent: 5500, deposit: 0, totalBeds: 24, occupiedBeds: 21 },
];

const DEFAULT_RESIDENTS = [
  {
    id: "RES-101",
    name: "Kiran Kumar",
    phone: "9848011223",
    wing: "Boys Separate Building",
    room: "2-Sharing Deluxe Room",
    rent: 7000,
    joinDate: "2026-11-01",
    kycStatus: "Verified",
    rentStatus: "Pending",
    bookingStatus: "Pending",
  },
  {
    id: "RES-102",
    name: "Ananya Sharma",
    phone: "9123456780",
    wing: "Girls Separate Building",
    room: "2-Sharing Deluxe Room",
    rent: 7000,
    joinDate: "2026-11-05",
    kycStatus: "Verified",
    rentStatus: "Paid",
    bookingStatus: "Approved",
  },
];

let inventory = JSON.parse(localStorage.getItem("ssh_dn_inventory_v7")) || DEFAULT_INVENTORY;
let residents = JSON.parse(localStorage.getItem("ssh_dn_residents_v7")) || DEFAULT_RESIDENTS;

let currentWing = "boys";
let currentSharingFilter = "all";
let confirmedBooking = null;
let isAdminAuthenticated = false;

function saveState() {
  localStorage.setItem("ssh_dn_inventory_v7", JSON.stringify(inventory));
  localStorage.setItem("ssh_dn_residents_v7", JSON.stringify(residents));
}

function getBedBadgeMeta(availableBeds) {
  if (availableBeds <= 0) {
    return { label: "Full", cssClass: "full" };
  }
  if (availableBeds === 1) {
    return { label: "1 Bed Left", cssClass: "low" };
  }
  return { label: `${availableBeds} Beds Left`, cssClass: "available" };
}

function renderRoomCards() {
  const container = document.getElementById("roomCardsGrid");
  if (!container) return;

  const filtered = inventory.filter((item) => {
    const matchWing = item.wing === currentWing;
    const matchSharing =
      currentSharingFilter === "all" || String(item.sharing) === String(currentSharingFilter);
    return matchWing && matchSharing;
  });

  if (!filtered.length) {
    container.innerHTML = `<p style="text-align:center; grid-column:1/-1; color:var(--text-muted);">No rooms match this filter.</p>`;
    return;
  }

  container.innerHTML = filtered
    .map((room) => {
      const available = Math.max(0, room.totalBeds - room.occupiedBeds);
      const badge = getBedBadgeMeta(available);
      const isFull = available === 0;

      return `
        <div class="price-card ${isFull ? "is-full" : ""}">
          <div class="bed-status-row">
            <span class="bed-badge ${badge.cssClass}">● ${badge.label}</span>
            <span class="branch-chip">Dilsukh Nagar</span>
          </div>
          <h3>${room.title}</h3>
          <div class="price-amount">₹${room.rent.toLocaleString("en-IN")} <span>/ month</span></div>
          <div class="deposit-line">Security Deposit: ₹${room.deposit} (₹500 One-Time Reg. Fee)</div>
          <ul class="price-features">
            <li>3-Time Homely Meals Included</li>
            <li>High-Speed Wi-Fi & Daily Cleaning</li>
            <li>Morning Hot Water (6 AM – 9 AM)</li>
            <li>${room.occupiedBeds} / ${room.totalBeds} Beds Occupied</li>
          </ul>
          <button
            type="button"
            class="btn btn-primary"
            style="width:100%"
            ${isFull ? "disabled" : ""}
            onclick="selectRoomForBooking('${room.id}')"
          >
            ${isFull ? "Currently Full" : `Book ${room.sharing}-Sharing Bed`}
          </button>
        </div>
      `;
    })
    .join("");
}

function filterBySharing(sharingValue, btnEl) {
  currentSharingFilter = sharingValue;
  document.querySelectorAll(".filter-pill").forEach((pill) => pill.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderRoomCards();
}

function renderGallery(wing) {
  const container = document.getElementById("galleryContainer");
  if (!container) return;

  const items = wing === "boys" ? HOSTEL_CONFIG.boysGallery : HOSTEL_CONFIG.girlsGallery;
  const jdUrl = wing === "boys" ? HOSTEL_CONFIG.boysPhotosUrl : HOSTEL_CONFIG.girlsPhotosUrl;

  container.innerHTML = items
    .map(
      (item) => `
      <div class="gallery-card">
        <div class="gallery-img-wrap">
          <img src="${item.img}" alt="${item.title}"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="gallery-fallback">
            <strong>📸 ${item.title}</strong>
            <p style="font-size:0.85rem; margin:8px 0;">Preview protected by external server.</p>
            <a href="${jdUrl}" target="_blank" rel="noopener" class="btn btn-primary" style="padding:8px 14px; font-size:0.82rem;">Open Gallery on Justdial ↗</a>
          </div>
        </div>
        <div class="gallery-caption">
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function switchWing(wing) {
  currentWing = wing;
  const body = document.body;
  const btnBoys = document.getElementById("btnBoys");
  const btnGirls = document.getElementById("btnGirls");

  if (wing === "girls") {
    body.classList.add("girls-theme");
    btnBoys.className = "wing-btn";
    btnGirls.className = "wing-btn active-girls";

    document.getElementById("heroBadge").textContent =
      "🏢 Girls Separate Building • Dilsukh Nagar, Hyderabad";
    document.getElementById("heroHeading").textContent =
      "Safe & Homely Girls Hostel in Dilsukh Nagar";
    document.getElementById("heroDesc").textContent =
      "Dedicated separate building for Girls in Dilsukh Nagar with 24/7 security, 3-time homely meals, high-speed Wi-Fi, morning hot water, and zero security deposit.";
    document.getElementById("heroCardTitle").textContent = "⚡ Girls Building Quick Highlights";
    document.getElementById("roomsTag").textContent = "Girls Separate Building Tariff";
    document.getElementById("wingStatusTitle").textContent =
      "Currently Viewing: Girls Separate Building (Dilsukh Nagar, Hyderabad)";
    document.getElementById("wingStatusSub").textContent =
      "Need Boys Hostel? Click '👨 Boys Building' at the top to switch.";
    document.getElementById("quickToggleBtn").textContent = "Switch to Boys Building →";
    document.getElementById("galleryTag").textContent = "Girls Hostel Photo Gallery";
    document.getElementById("galleryHeading").textContent = "Snigdha Luxury Girls Hostel Photos";
    document.getElementById("justdialAllPhotosBtn").href = HOSTEL_CONFIG.girlsPhotosUrl;
    document.getElementById("justdialAllPhotosBtn").textContent =
      "📸 View All 66 Girls Hostel Photos on Justdial ↗";
    document.getElementById("wingSelect").value = "Girls Separate Building";
  } else {
    body.classList.remove("girls-theme");
    btnBoys.className = "wing-btn active-boys";
    btnGirls.className = "wing-btn";

    document.getElementById("heroBadge").textContent =
      "🏢 Boys Separate Building • Dilsukh Nagar, Hyderabad";
    document.getElementById("heroHeading").textContent =
      "Comfortable & Affordable Boys Hostel in Dilsukh Nagar";
    document.getElementById("heroDesc").textContent =
      "Dedicated separate building for Boys in Dilsukh Nagar with homely 3-time meals, high-speed Wi-Fi, morning hot water, washing machine access, and zero security deposit.";
    document.getElementById("heroCardTitle").textContent = "⚡ Boys Building Quick Highlights";
    document.getElementById("roomsTag").textContent = "Boys Separate Building Tariff";
    document.getElementById("wingStatusTitle").textContent =
      "Currently Viewing: Boys Separate Building (Dilsukh Nagar, Hyderabad)";
    document.getElementById("wingStatusSub").textContent =
      "Need Girls Hostel? Click '👩 Girls Building' at the top to switch.";
    document.getElementById("quickToggleBtn").textContent = "Switch to Girls Building →";
    document.getElementById("galleryTag").textContent = "Boys Hostel Photo Gallery";
    document.getElementById("galleryHeading").textContent =
      "Sneha Snigdha Deluxe Boys Hostel Photos";
    document.getElementById("justdialAllPhotosBtn").href = HOSTEL_CONFIG.boysPhotosUrl;
    document.getElementById("justdialAllPhotosBtn").textContent =
      "📸 View All 6 Boys Hostel Photos on Justdial ↗";
    document.getElementById("wingSelect").value = "Boys Separate Building";
  }

  renderRoomCards();
  renderGallery(wing);
  populateBookingRoomDropdown();
}

function toggleWing() {
  switchWing(currentWing === "boys" ? "girls" : "boys");
}

function populateBookingRoomDropdown() {
  const select = document.getElementById("roomSelect");
  if (!select) return;

  const wingSelectEl = document.getElementById("wingSelect");
  const wingVal =
    wingSelectEl && wingSelectEl.value === "Girls Separate Building" ? "girls" : "boys";

  const matchingRooms = inventory.filter((item) => item.wing === wingVal);

  select.innerHTML =
    `<option value="">-- Choose Sharing Option --</option>` +
    matchingRooms
      .map((r) => {
        const avail = Math.max(0, r.totalBeds - r.occupiedBeds);
        return `<option value="${r.id}" data-rent="${r.rent}" data-title="${r.title}" ${
          avail === 0 ? "disabled" : ""
        }>${r.title} — ₹${r.rent}/mo (${avail === 0 ? "Full" : avail + " Left"})</option>`;
      })
      .join("");
}

function selectRoomForBooking(roomId) {
  document.getElementById("wingSelect").value =
    currentWing === "boys" ? "Boys Separate Building" : "Girls Separate Building";
  populateBookingRoomDropdown();
  document.getElementById("roomSelect").value = roomId;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
}

/* ==========================================================================
   DIGITAL KYC UPLOAD & RECEIPT GENERATION
   ========================================================================== */
function handleKycFilePreview(inputId, previewId) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if (input.files && input.files[0]) {
    preview.textContent = `✓ Attached: ${input.files[0].name}`;
    preview.style.display = "block";
  }
}

function submitDigitalKyc() {
  const aadhaarFile = document.getElementById("kycAadhaarInput").files[0];
  const idCardFile = document.getElementById("kycIdInput").files[0];
  const statusMsg = document.getElementById("kycSubmitStatus");

  if (!aadhaarFile || !idCardFile) {
    statusMsg.style.color = "#dc2626";
    statusMsg.textContent = "⚠️ Please upload both Aadhaar Card and College/Office ID files.";
    return;
  }

  statusMsg.style.color = "#166534";
  statusMsg.textContent =
    "✅ Digital KYC Documents Uploaded & Marked for Warden Verification!";

  if (confirmedBooking) {
    confirmedBooking.kycStatus = "Uploaded";
    const resIdx = residents.findIndex((r) => r.id === confirmedBooking.residentId);
    if (resIdx !== -1) {
      residents[resIdx].kycStatus = "Uploaded";
      saveState();
      if (isAdminAuthenticated) renderAdminDashboard();
    }
  }
}

function confirmUpiPaymentAndGenerateReceipt() {
  if (!confirmedBooking) return;

  const txnRef =
    document.getElementById("upiTxnInput").value.trim() ||
    "UPI" + Math.floor(100000000 + Math.random() * 900000000);
  const paidDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  confirmedBooking.txnRef = txnRef;
  confirmedBooking.paidDate = paidDate;
  confirmedBooking.rentStatus = "Paid";

  const resIdx = residents.findIndex((r) => r.id === confirmedBooking.residentId);
  if (resIdx !== -1) {
    residents[resIdx].rentStatus = "Paid";
    saveState();
    if (isAdminAuthenticated) renderAdminDashboard();
  }

  document.getElementById("dueReminderText").textContent =
    `✅ Current Month Rent Paid (${paidDate}) • Next Rent Due Reminder: 31st of Next Month`;

  document.getElementById("receiptNumber").textContent = `Receipt #: SSH-${Date.now().toString().slice(-6)}`;
  document.getElementById("receiptDate").textContent = `Date: ${paidDate}`;
  document.getElementById("rcptName").textContent = confirmedBooking.fullName;
  document.getElementById("rcptPhone").textContent = confirmedBooking.phone;
  document.getElementById("rcptBranch").textContent = `Dilsukh Nagar (${confirmedBooking.wing})`;
  document.getElementById("rcptRoom").textContent = confirmedBooking.roomTitle;
  document.getElementById("rcptAmount").textContent =
    `₹${Number(confirmedBooking.rentAmount).toLocaleString("en-IN")} (Paid via UPI)`;
  document.getElementById("rcptTxn").textContent = txnRef;

  const receiptCard = document.getElementById("rentReceiptCard");
  receiptCard.style.display = "block";
  receiptCard.scrollIntoView({ behavior: "smooth" });
}

function downloadReceiptTextFile() {
  if (!confirmedBooking) return;
  const content = [
    "==================================================",
    "          SNEHA SNIGDHA HOSTELS — RENT RECEIPT    ",
    "==================================================",
    `Receipt ID   : ${document.getElementById("receiptNumber").textContent}`,
    `Payment Date : ${confirmedBooking.paidDate || new Date().toLocaleDateString()}`,
    `Resident Name: ${confirmedBooking.fullName}`,
    `Phone Number : ${confirmedBooking.phone}`,
    `Location     : Dilsukh Nagar, Hyderabad — ${confirmedBooking.wing}`,
    `Room Type    : ${confirmedBooking.roomTitle}`,
    `Amount Paid  : INR ${confirmedBooking.rentAmount}`,
    `UPI Ref / ID : ${confirmedBooking.txnRef || "N/A"}`,
    `Status       : PAID (Month-End Rent)`,
    "==================================================",
    "Thank you for staying with Sneha Snigdha Hostels!",
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Rent_Receipt_${confirmedBooking.fullName.replace(/\s+/g, "_")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function copyHostelNumber() {
  navigator.clipboard.writeText(HOSTEL_CONFIG.phoneRaw);
  alert("Hostel PhonePe / GPay Number copied: " + HOSTEL_CONFIG.phoneRaw);
}

function sendPaymentReceiptWhatsApp() {
  if (!confirmedBooking) return;
  const { fullName, phone, wing, roomTitle, rentAmount, txnRef } = confirmedBooking;
  const msg =
    `Hello Sneha Snigdha Hostels (Dilsukh Nagar),%0A` +
    `Month-End Rent Payment Confirmation:%0A` +
    `• Resident Name: ${encodeURIComponent(fullName)}%0A` +
    `• Phone: ${encodeURIComponent(phone)}%0A` +
    `• Building: ${encodeURIComponent(wing)}%0A` +
    `• Room: ${encodeURIComponent(roomTitle)}%0A` +
    `• Rent Paid: ₹${encodeURIComponent(rentAmount)}%0A` +
    `• UPI Ref: ${encodeURIComponent(txnRef || "Cash / UPI")}`;
  window.open(`https://wa.me/${HOSTEL_CONFIG.whatsappNumber}?text=${msg}`, "_blank");
}

/* ==========================================================================
   USER BOOKING STATUS CHECKER
   ========================================================================== */

async function checkBookingStatus() {
  const input = document.getElementById("statusQueryInput");
  const box = document.getElementById("statusResultBox");
  const rawQ = input ? input.value.trim() : "";
  const cleanDigits = rawQ.replace(/\D/g, "").slice(-10);
  const upperQ = rawQ.toUpperCase();

  if (!rawQ) {
    box.style.color = "#dc2626";
    box.textContent = "Please enter Booking ID (e.g. RES-101) or 10-digit phone number.";
    return;
  }

  const savedResidents = JSON.parse(localStorage.getItem("ssh_dn_residents_v7") || "[]");
  const allResidents = [...residents, ...savedResidents];

  const findLocal = () =>
    allResidents.find((r) => {
      const idMatch = String(r.id || "").trim().toUpperCase() === upperQ;
      const phoneDigits = String(r.phone || "").replace(/\D/g, "").slice(-10);
      const phoneMatch = cleanDigits.length === 10 && phoneDigits === cleanDigits;
      return idMatch || phoneMatch;
    });

  try {
    const queryParam = cleanDigits.length === 10 && !upperQ.startsWith("RES-") ? cleanDigits : upperQ;
    const res = await fetch(`/check_status?q=${encodeURIComponent(queryParam)}`);
    const data = await res.json();

    if (res.ok && data.found && data.booking) {
      const b = data.booking;
      renderStatusMessage(box, b.resident_id, b.full_name, b.room_title, b.booking_status);
      return;
    }
  } catch (_) {}

  const localMatch = findLocal();
  if (!localMatch) {
    box.style.color = "#dc2626";
    box.textContent = "No booking found for that ID or phone number.";
    return;
  }

  renderStatusMessage(
    box,
    localMatch.id,
    localMatch.name,
    localMatch.room,
    localMatch.bookingStatus || "Pending"
  );
}

/* ==========================================================================
   ADMIN DASHBOARD VIEW (PIN PROTECTED)
   ========================================================================== */
function unlockAdminDashboard() {
  const pinInput = document.getElementById("adminPinInput").value.trim();
  const errEl = document.getElementById("adminPinError");

  if (pinInput === HOSTEL_CONFIG.adminPin) {
    isAdminAuthenticated = true;
    errEl.style.display = "none";
    document.getElementById("adminLoginGate").style.display = "none";
    document.getElementById("adminDashboardContent").style.display = "block";
    renderAdminDashboard();
  } else {
    errEl.style.display = "block";
  }
}

function lockAdminDashboard() {
  isAdminAuthenticated = false;
  document.getElementById("adminPinInput").value = "";
  document.getElementById("adminLoginGate").style.display = "block";
  document.getElementById("adminDashboardContent").style.display = "none";
}

function adjustOccupiedBeds(roomId, delta) {
  const item = inventory.find((r) => r.id === roomId);
  if (!item) return;
  const nextVal = item.occupiedBeds + delta;
  if (nextVal >= 0 && nextVal <= item.totalBeds) {
    item.occupiedBeds = nextVal;
    saveState();
    renderRoomCards();
    populateBookingRoomDropdown();
    renderAdminDashboard();
  }
}

function toggleResidentRentStatus(residentId) {
  const res = residents.find((r) => r.id === residentId);
  if (!res) return;
  res.rentStatus = res.rentStatus === "Paid" ? "Pending" : "Paid";
  saveState();
  renderAdminDashboard();
}

async function setBookingApprovalStatus(residentId, newStatus) {
  const resObj = residents.find((r) => r.id === residentId);
  if (!resObj) return;

  resObj.bookingStatus = newStatus;
  saveState();

  fetch("/admin/update_status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ residentId, bookingStatus: newStatus }),
  }).catch(() => {});

  const msg =
    newStatus === "Approved"
      ? `Hello ${resObj.name}, your Sneha Snigdha Hostels (Dilsukh Nagar) booking (${resObj.id}) is APPROVED. Room: ${resObj.room}.`
      : `Hello ${resObj.name}, your Sneha Snigdha Hostels (Dilsukh Nagar) booking (${resObj.id}) is CANCELLED. Contact: ${HOSTEL_CONFIG.phoneDisplay}.`;

  window.open(`https://wa.me/91${resObj.phone}?text=${encodeURIComponent(msg)}`, "_blank");
  renderAdminDashboard();
}

function renderAdminDashboard() {
  const wingFilter = document.getElementById("adminWingFilter").value;
  const filteredInv = inventory.filter(
    (item) => wingFilter === "all" || item.wing === wingFilter
  );

  const totalBeds = filteredInv.reduce((sum, r) => sum + r.totalBeds, 0);
  const occupiedBeds = filteredInv.reduce((sum, r) => sum + r.occupiedBeds, 0);
  const availableBeds = totalBeds - occupiedBeds;

  const filteredResidents = residents.filter(
    (res) =>
      wingFilter === "all" ||
      (wingFilter === "boys" && res.wing.includes("Boys")) ||
      (wingFilter === "girls" && res.wing.includes("Girls"))
  );
  const pendingRentCount = filteredResidents.filter((r) => r.rentStatus === "Pending").length;

  document.getElementById("statTotalBeds").textContent = totalBeds;
  document.getElementById("statOccupiedBeds").textContent = occupiedBeds;
  document.getElementById("statAvailableBeds").textContent = availableBeds;
  document.getElementById("statPendingRent").textContent = pendingRentCount;

  document.getElementById("adminInventoryBody").innerHTML = filteredInv
    .map((room) => {
      const avail = room.totalBeds - room.occupiedBeds;
      const badge = getBedBadgeMeta(avail);
      return `
        <tr>
          <td><strong>${room.wing === "boys" ? "Boys Building" : "Girls Building"}</strong></td>
          <td>${room.title}</td>
          <td>₹${room.rent.toLocaleString("en-IN")}</td>
          <td>${room.totalBeds}</td>
          <td>
            <div class="admin-controls-inline">
              <button type="button" class="mini-btn" onclick="adjustOccupiedBeds('${room.id}', -1)">-</button>
              <strong>${room.occupiedBeds}</strong>
              <button type="button" class="mini-btn" onclick="adjustOccupiedBeds('${room.id}', 1)">+</button>
            </div>
          </td>
          <td><span class="bed-badge ${badge.cssClass}">${badge.label}</span></td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("adminResidentsBody").innerHTML = filteredResidents
    .map((res) => {
      const bStatus = res.bookingStatus || "Pending";
      return `
      <tr>
        <td><strong>${res.name}</strong><br/><span style="font-size:0.8rem; color:var(--text-muted);">${res.id} • ${res.phone}</span></td>
        <td>${res.wing.replace(" Separate Building", "")}</td>
        <td>${res.room}</td>
        <td>₹${Number(res.rent).toLocaleString("en-IN")}</td>
        <td>${res.kycStatus}</td>
        <td>
          <span class="bed-badge ${res.rentStatus === "Paid" ? "available" : "low"}">${res.rentStatus}</span>
        </td>
        <td>
          <span class="bed-badge ${bStatus === "Approved" ? "available" : bStatus === "Cancelled" ? "full" : "low"}">${bStatus}</span>
        </td>
        <td style="white-space:nowrap;">
          <button type="button" class="mini-btn" onclick="setBookingApprovalStatus('${res.id}', 'Approved')">Accept</button>
          <button type="button" class="mini-btn" onclick="setBookingApprovalStatus('${res.id}', 'Cancelled')">Cancel</button>
          <button type="button" class="mini-btn" onclick="toggleResidentRentStatus('${res.id}')">
            Mark ${res.rentStatus === "Paid" ? "Pending" : "Paid"}
          </button>
        </td>
      </tr>
    `;
    })
    .join("");
}

/* ==========================================================================
   INITIALIZATION & STRICT 10-DIGIT FORM SUBMISSION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const phoneInput = document.getElementById("phoneInput");
  phoneInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
  });

  const adminPinInput = document.getElementById("adminPinInput");
  if (adminPinInput) {
    adminPinInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        unlockAdminDashboard();
      }
    });
  }

  document.getElementById("wingSelect").addEventListener("change", populateBookingRoomDropdown);

  document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const phone = phoneInput.value.trim();
    const wing = document.getElementById("wingSelect").value;
    const roomSelect = document.getElementById("roomSelect");
    const roomId = roomSelect.value;
    const joinDate = document.getElementById("joinDate").value;
    const category = document.getElementById("residentCategory").value;

    const checks = [
      { ok: fullName.length >= 3, errId: "errName" },
      { ok: /^\d{10}$/.test(phone), errId: "errPhone" },
      { ok: Boolean(wing), errId: "errWing" },
      { ok: Boolean(roomId), errId: "errRoom" },
      { ok: Boolean(joinDate), errId: "errDate" },
      { ok: Boolean(category), errId: "errCategory" },
    ];

    let isValid = true;
    checks.forEach(({ ok, errId }) => {
      document.getElementById(errId).style.display = ok ? "none" : "block";
      if (!ok) isValid = false;
    });

    if (!isValid) return;

    const selectedOption = roomSelect.options[roomSelect.selectedIndex];
    const rentAmount = selectedOption.getAttribute("data-rent") || "5500";
    const roomTitle = selectedOption.getAttribute("data-title") || "Sharing Room";

    const invItem = inventory.find((r) => r.id === roomId);
    if (invItem && invItem.occupiedBeds < invItem.totalBeds) {
      invItem.occupiedBeds += 1;
    }

    const newResidentId = "RES-" + Math.floor(100 + Math.random() * 900);
    confirmedBooking = {
      residentId: newResidentId,
      fullName,
      phone,
      location: "Dilsukh Nagar",
      wing,
      roomId,
      roomTitle,
      rentAmount,
      joinDate,
      category,
      kycStatus: "Pending Upload",
      rentStatus: "Pending",
      bookingStatus: "Pending",
    };

    residents.unshift({
      id: newResidentId,
      name: fullName,
      phone,
      wing,
      room: roomTitle,
      rent: Number(rentAmount),
      joinDate,
      kycStatus: "Pending Upload",
      rentStatus: "Pending",
      bookingStatus: "Pending",
    });

    saveState();
    renderRoomCards();
    populateBookingRoomDropdown();
    if (isAdminAuthenticated) renderAdminDashboard();

    fetch("/submit_inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(confirmedBooking),
    }).catch(() => {});

    document.getElementById("residentSummaryText").textContent =
      `Booking ID: ${newResidentId} • Resident: ${fullName} (${phone}) • Dilsukh Nagar — ${wing} • ${roomTitle} • Joining: ${joinDate}`;
    document.getElementById("dueRentAmount").textContent =
      `₹${Number(rentAmount).toLocaleString("en-IN")}`;
    document.getElementById("dueReminderText").textContent =
      `⏰ Upcoming Rent Due Reminder: Month-end rent of ₹${Number(rentAmount).toLocaleString("en-IN")} is due by the last day of your billing month (Gate closes 10:00 PM sharply).`;

    const upiUri = `upi://pay?pa=${HOSTEL_CONFIG.upiId}&pn=Sneha%20Snigdha%20Hostels&am=${rentAmount}&cu=INR&tn=MonthEndRent_${encodeURIComponent(fullName)}`;
    document.getElementById("upiDeepLink").href = upiUri;
    document.getElementById("upiQrImage").src =
      `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;

    const portal = document.getElementById("residentOnboardingPortal");
    portal.style.display = "block";
    document.getElementById("rentReceiptCard").style.display = "none";

    const msg =
      `Hello Sneha Snigdha Hostels (Dilsukh Nagar),%0A` +
      `I want to book a bed:%0A` +
      `• Booking ID: ${encodeURIComponent(newResidentId)}%0A` +
      `• Name: ${encodeURIComponent(fullName)}%0A` +
      `• Phone: ${encodeURIComponent(phone)}%0A` +
      `• Location: Dilsukh Nagar, Hyderabad%0A` +
      `• Building: ${encodeURIComponent(wing)}%0A` +
      `• Room: ${encodeURIComponent(roomTitle)} (₹${encodeURIComponent(rentAmount)}/mo)%0A` +
      `• Joining Date: ${encodeURIComponent(joinDate)}%0A` +
      `• Category: ${encodeURIComponent(category)}`;

    window.open(`https://wa.me/${HOSTEL_CONFIG.whatsappNumber}?text=${msg}`, "_blank");
    portal.scrollIntoView({ behavior: "smooth" });
  });

  switchWing("boys");
});
