// src/data/mockData.js
// Single source of truth for parking data. Do NOT copy this into other files.
// Pages should read/write through useParking() (see DataContext.jsx).

// ---------- Agreed status values (whole team uses ONLY these) ----------
export const SLOT_STATUS = {
  AVAILABLE: "AVAILABLE",
  HELD: "HELD",
  OCCUPIED: "OCCUPIED",
  OUT_OF_SERVICE: "OUT_OF_SERVICE",
};

export const BOOKING_STATUS = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  ACTIVE: "ACTIVE",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
  EXPIRED: "EXPIRED",
};

// ---------- Locations ----------
// ratePerHour (INR) is used by Staff module for fee calculation.
export const locations = [
  { id: 1, name: "Pune Central", address: "Pune", totalSlots: 20, ratePerHour: 30 },
  { id: 2, name: "Hinjewadi", address: "Pune", totalSlots: 30, ratePerHour: 40 },
  { id: 3, name: "Wakad", address: "Pune", totalSlots: 15, ratePerHour: 25 },
];

// ---------- Slots ----------
// Slot numbers: Pune Central = A01.., Hinjewadi = B01.., Wakad = C01..
// Pune Central's first 8 slots are hand-set so they match the bookings below
// (a CONFIRMED booking => slot HELD, an ACTIVE booking => slot OCCUPIED).
// All other slots follow a repeating filler pattern.
const PREFIX = { 1: "A", 2: "B", 3: "C" };

const PUNE_CENTRAL_FIRST_8 = [
  SLOT_STATUS.HELD,           // A01 -> BK101 (CONFIRMED)
  SLOT_STATUS.OCCUPIED,       // A02 -> BK102 (ACTIVE)
  SLOT_STATUS.AVAILABLE,      // A03
  SLOT_STATUS.HELD,           // A04 -> BK103 (PENDING)
  SLOT_STATUS.AVAILABLE,      // A05
  SLOT_STATUS.OCCUPIED,       // A06 -> BK104 (ACTIVE)
  SLOT_STATUS.AVAILABLE,      // A07
  SLOT_STATUS.OUT_OF_SERVICE, // A08
];

const FILLER = [
  SLOT_STATUS.AVAILABLE,
  SLOT_STATUS.AVAILABLE,
  SLOT_STATUS.OCCUPIED,
  SLOT_STATUS.AVAILABLE,
  SLOT_STATUS.HELD,
  SLOT_STATUS.AVAILABLE,
  SLOT_STATUS.OCCUPIED,
  SLOT_STATUS.AVAILABLE,
  SLOT_STATUS.OUT_OF_SERVICE,
];

function buildSlots() {
  const result = [];
  let id = 1;
  locations.forEach((loc) => {
    for (let i = 0; i < loc.totalSlots; i++) {
      const slotNumber = `${PREFIX[loc.id]}${String(i + 1).padStart(2, "0")}`;
      const status =
        loc.id === 1 && i < PUNE_CENTRAL_FIRST_8.length
          ? PUNE_CENTRAL_FIRST_8[i]
          : FILLER[i % FILLER.length];
      result.push({ id: id++, slotNumber, locationId: loc.id, status });
    }
  });
  return result;
}

export const slots = buildSlots();

// ---------- Bookings ----------
// Fields: id, customerName, customerEmail, vehicleNumber, locationId, slotNumber,
//         date (YYYY-MM-DD), time (HH:mm), status, entryTime, exitTime, fee, paymentStatus
export const bookings = [
  {
    id: "BK101",
    customerName: "Rahul",
    customerEmail: "customer@test.com",
    vehicleNumber: "MH12AB1234",
    locationId: 1,
    slotNumber: "A01",
    date: "2026-12-06",
    time: "10:00",
    status: BOOKING_STATUS.CONFIRMED,
    entryTime: null,
    exitTime: null,
    fee: null,
    paymentStatus: null,
  },
  {
    id: "BK102",
    customerName: "Neha",
    customerEmail: "neha@test.com",
    vehicleNumber: "MH14CD5678",
    locationId: 1,
    slotNumber: "A02",
    date: "2026-12-06",
    time: "09:00",
    status: BOOKING_STATUS.ACTIVE,
    entryTime: "2026-12-06T09:05:00",
    exitTime: null,
    fee: null,
    paymentStatus: null,
  },
  {
    id: "BK103",
    customerName: "Rahul",
    customerEmail: "customer@test.com",
    vehicleNumber: "MH12AB1234",
    locationId: 1,
    slotNumber: "A04",
    date: "2026-12-06",
    time: "12:00",
    status: BOOKING_STATUS.PENDING,
    entryTime: null,
    exitTime: null,
    fee: null,
    paymentStatus: null,
  },
  {
    id: "BK104",
    customerName: "Amit",
    customerEmail: "amit@test.com",
    vehicleNumber: "MH15EF9012",
    locationId: 1,
    slotNumber: "A06",
    date: "2026-12-06",
    time: "08:30",
    status: BOOKING_STATUS.ACTIVE,
    entryTime: "2026-12-06T08:35:00",
    exitTime: null,
    fee: null,
    paymentStatus: null,
  },
  {
    id: "BK090",
    customerName: "Rahul",
    customerEmail: "customer@test.com",
    vehicleNumber: "MH12AB1234",
    locationId: 2,
    slotNumber: "B01",
    date: "2026-12-04",
    time: "11:00",
    status: BOOKING_STATUS.COMPLETED,
    entryTime: "2026-12-04T11:02:00",
    exitTime: "2026-12-04T13:10:00",
    fee: 120,
    paymentStatus: "PAID",
  },
  {
    id: "BK091",
    customerName: "Rahul",
    customerEmail: "customer@test.com",
    vehicleNumber: "MH12AB1234",
    locationId: 3,
    slotNumber: "C02",
    date: "2026-12-03",
    time: "15:00",
    status: BOOKING_STATUS.CANCELLED,
    entryTime: null,
    exitTime: null,
    fee: null,
    paymentStatus: null,
  },
  {
    id: "BK092",
    customerName: "Sneha",
    customerEmail: "sneha@test.com",
    vehicleNumber: "MH20GH3456",
    locationId: 2,
    slotNumber: "B04",
    date: "2026-12-02",
    time: "09:30",
    status: BOOKING_STATUS.EXPIRED,
    entryTime: null,
    exitTime: null,
    fee: null,
    paymentStatus: null,
  },
];