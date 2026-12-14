const STORAGE_KEYS = {
  LOCATIONS: "sp_locations_v1",
  SLOTS: "sp_slots_v1",
  BOOKINGS: "sp_bookings_v1",
};

const initialLocations = [
  {
    id: "LOC-1",
    name: "Phoenix Mall Parking",
    area: "Viman Nagar, Pune",
    totalSlots: 25,
    ratePerHour: 40,
  },
  {
    id: "LOC-2",
    name: "FC Road Central Plaza",
    area: "Shivajinagar, Pune",
    totalSlots: 20,
    ratePerHour: 50,
  },
  {
    id: "LOC-3",
    name: "Hinjewadi IT Park Lot A",
    area: "Phase 1, Hinjewadi",
    totalSlots: 25,
    ratePerHour: 30,
  },
  {
    id: "LOC-4",
    name: "Koregaon Park Lane 5",
    area: "Koregaon Park, Pune",
    totalSlots: 15,
    ratePerHour: 60,
  },
  {
    id: "LOC-5",
    name: "Pune Station West Deck",
    area: "Station Road, Pune",
    totalSlots: 15,
    ratePerHour: 35,
  },
];

const initialSlots = [
  {
    id: "S-101",
    slotNumber: "A01",
    locationId: "LOC-1",
    locationName: "Phoenix Mall Parking",
    status: "OCCUPIED",
    type: "4-Wheeler",
  },
  {
    id: "S-102",
    slotNumber: "A02",
    locationId: "LOC-1",
    locationName: "Phoenix Mall Parking",
    status: "OCCUPIED",
    type: "4-Wheeler",
  },
  {
    id: "S-103",
    slotNumber: "A03",
    locationId: "LOC-1",
    locationName: "Phoenix Mall Parking",
    status: "AVAILABLE",
    type: "4-Wheeler",
  },
  {
    id: "S-104",
    slotNumber: "A04",
    locationId: "LOC-1",
    locationName: "Phoenix Mall Parking",
    status: "HELD",
    type: "2-Wheeler",
  },
  {
    id: "S-105",
    slotNumber: "A05",
    locationId: "LOC-1",
    locationName: "Phoenix Mall Parking",
    status: "OUT_OF_SERVICE",
    type: "4-Wheeler",
  },
  {
    id: "S-201",
    slotNumber: "B01",
    locationId: "LOC-2",
    locationName: "FC Road Central Plaza",
    status: "AVAILABLE",
    type: "4-Wheeler",
  },
  {
    id: "S-202",
    slotNumber: "B02",
    locationId: "LOC-2",
    locationName: "FC Road Central Plaza",
    status: "OCCUPIED",
    type: "2-Wheeler",
  },
  {
    id: "S-203",
    slotNumber: "B03",
    locationId: "LOC-2",
    locationName: "FC Road Central Plaza",
    status: "AVAILABLE",
    type: "4-Wheeler",
  },
  {
    id: "S-301",
    slotNumber: "C01",
    locationId: "LOC-3",
    locationName: "Hinjewadi IT Park Lot A",
    status: "AVAILABLE",
    type: "4-Wheeler",
  },
  {
    id: "S-302",
    slotNumber: "C02",
    locationId: "LOC-3",
    locationName: "Hinjewadi IT Park Lot A",
    status: "OCCUPIED",
    type: "4-Wheeler",
  },
  {
    id: "S-401",
    slotNumber: "D01",
    locationId: "LOC-4",
    locationName: "Koregaon Park Lane 5",
    status: "AVAILABLE",
    type: "4-Wheeler",
  },
  {
    id: "S-501",
    slotNumber: "E01",
    locationId: "LOC-5",
    locationName: "Pune Station West Deck",
    status: "AVAILABLE",
    type: "2-Wheeler",
  },
];

const now = Date.now();
const twoHoursAgo = new Date(now - 2 * 60 * 60 * 1000).toISOString();
const threeAndHalfHoursAgo = new Date(now - 3.5 * 60 * 60 * 1000).toISOString();

const initialBookings = [
  {
    id: "BK101",
    customerName: "Rohan Kulkarni",
    vehicleNumber: "MH12AB1234",
    slotNumber: "A01",
    locationName: "Phoenix Mall Parking",
    ratePerHour: 40,
    status: "CONFIRMED",
    bookedAt: new Date(now - 30 * 60 * 1000).toISOString(),
    entryTime: null,
    exitTime: null,
    durationHours: 0,
    fee: 0,
    paymentStatus: "UNPAID",
  },
  {
    id: "BK102",
    customerName: "Sneha Deshmukh",
    vehicleNumber: "MH14CD5678",
    slotNumber: "A02",
    locationName: "Phoenix Mall Parking",
    ratePerHour: 40,
    status: "ACTIVE",
    bookedAt: twoHoursAgo,
    entryTime: twoHoursAgo,
    exitTime: null,
    durationHours: 0,
    fee: 0,
    paymentStatus: "UNPAID",
  },
  {
    id: "BK103",
    customerName: "Amit Patil",
    vehicleNumber: "MH12XY9012",
    slotNumber: "B02",
    locationName: "FC Road Central Plaza",
    ratePerHour: 50,
    status: "ACTIVE",
    bookedAt: threeAndHalfHoursAgo,
    entryTime: threeAndHalfHoursAgo,
    exitTime: null,
    durationHours: 0,
    fee: 0,
    paymentStatus: "UNPAID",
  },
  {
    id: "BK104",
    customerName: "Priya Joshi",
    vehicleNumber: "MH01EF3456",
    slotNumber: "A04",
    locationName: "Phoenix Mall Parking",
    ratePerHour: 40,
    status: "CONFIRMED",
    bookedAt: new Date(now - 15 * 60 * 1000).toISOString(),
    entryTime: null,
    exitTime: null,
    durationHours: 0,
    fee: 0,
    paymentStatus: "UNPAID",
  },
  {
    id: "BK105",
    customerName: "Vikram Shinde",
    vehicleNumber: "MH12GH7890",
    slotNumber: "C02",
    locationName: "Hinjewadi IT Park Lot A",
    ratePerHour: 30,
    status: "PAYMENT_PENDING",
    bookedAt: threeAndHalfHoursAgo,
    entryTime: threeAndHalfHoursAgo,
    exitTime: new Date(now - 10 * 60 * 1000).toISOString(),
    durationHours: 4,
    fee: 120,
    paymentStatus: "PENDING",
  },
];

export function getLocations() {
  const saved = localStorage.getItem(STORAGE_KEYS.LOCATIONS);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(
    STORAGE_KEYS.LOCATIONS,
    JSON.stringify(initialLocations),
  );
  return initialLocations;
}

export function getSlots() {
  const saved = localStorage.getItem(STORAGE_KEYS.SLOTS);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(STORAGE_KEYS.SLOTS, JSON.stringify(initialSlots));
  return initialSlots;
}

export function saveSlots(slots) {
  localStorage.setItem(STORAGE_KEYS.SLOTS, JSON.stringify(slots));
}

export function getBookings() {
  const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
  if (saved) return JSON.parse(saved);
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(initialBookings));
  return initialBookings;
}

export function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
}

export function getDashboardStats() {
  const locations = getLocations();
  const slots = getSlots();
  const bookings = getBookings();

  const availableSlots = slots.filter((s) => s.status === "AVAILABLE").length;
  const occupiedSlots = slots.filter(
    (s) => s.status === "OCCUPIED" || s.status === "HELD",
  ).length;

  return {
    totalLocations: locations.length,
    totalSlots: slots.length,
    availableSlots,
    occupiedSlots,
    totalUsers: 200,
    totalBookings: bookings.length + 145,
  };
}

export function calculateParkingFee(
  entryTimeISO,
  exitTimeISO,
  ratePerHour = 40,
) {
  if (!entryTimeISO)
    return { hours: 1, minutes: 0, billedHours: 1, fee: ratePerHour };
  const start = new Date(entryTimeISO).getTime();
  const end = new Date(exitTimeISO).getTime();
  const diffMs = Math.max(end - start, 60 * 1000);
  const totalMinutes = Math.ceil(diffMs / (1000 * 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const billedHours = Math.max(1, Math.ceil(totalMinutes / 60));
  const fee = billedHours * ratePerHour;

  return { hours, minutes, billedHours, fee };
}

export function resetDemoData() {
  localStorage.setItem(
    STORAGE_KEYS.LOCATIONS,
    JSON.stringify(initialLocations),
  );
  localStorage.setItem(STORAGE_KEYS.SLOTS, JSON.stringify(initialSlots));
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(initialBookings));
}
export function getBusinessAnalytics() {
  const bookings = getBookings();
  const slots = getSlots();

  const liveRevenue = bookings.reduce((sum, b) => sum + (b.fee || 0), 0);
  const totalRevenue = 48500 + liveRevenue;

  const occupiedSlots = slots.filter(
    (s) => s.status === "OCCUPIED" || s.status === "HELD",
  ).length;
  const occupancyRate =
    slots.length > 0 ? Math.round((occupiedSlots / slots.length) * 100) : 0;

  const monthlyRevenue = [
    { month: "Jul", revenue: 6200, bookings: 18 },
    { month: "Aug", revenue: 7400, bookings: 22 },
    { month: "Sep", revenue: 6900, bookings: 20 },
    { month: "Oct", revenue: 8500, bookings: 26 },
    { month: "Nov", revenue: 9200, bookings: 29 },
    { month: "Dec", revenue: 10300 + liveRevenue, bookings: 30 + bookings.length },
  ];

  const popularLocations = [
    { name: "Phoenix Mall Parking", bookings: 48, revenue: 16800, share: 32 },
    { name: "FC Road Central Plaza", bookings: 39, revenue: 13650, share: 26 },
    { name: "Hinjewadi IT Park Lot A", bookings: 28, revenue: 7800, share: 19 },
    { name: "Koregaon Park Lane 5", bookings: 21, revenue: 6900, share: 14 },
    { name: "Pune Station West Deck", bookings: 14, revenue: 3350, share: 9 },
  ];

  const bookingTrends = [
    { day: "Mon", count: 18 },
    { day: "Tue", count: 21 },
    { day: "Wed", count: 19 },
    { day: "Thu", count: 24 },
    { day: "Fri", count: 28 },
    { day: "Sat", count: 35 },
    { day: "Sun", count: 31 },
  ];

  const twoWheeler = 58;
  const fourWheeler = 92;
  const totalVehicles = twoWheeler + fourWheeler;

  return {
    totalRevenue,
    totalBookings: bookings.length + 145,
    occupancyRate,
    monthlyRevenue,
    popularLocations,
    bookingTrends,
    vehicleDistribution: {
      twoWheeler,
      fourWheeler,
      twoWheelerPercent: Math.round((twoWheeler / totalVehicles) * 100),
      fourWheelerPercent: Math.round((fourWheeler / totalVehicles) * 100),
    },
  };
}
