import { SLOT_STATUS } from "./constants";

export function filterSlotsByLocation(slots, locationId) {
  return slots.filter((s) => s.locationId === locationId);
}

export function countAvailableSlots(slots) {
  return slots.filter((s) => s.status === SLOT_STATUS.AVAILABLE).length;
}

export function countOccupiedSlots(slots) {
  return slots.filter((s) => s.status === SLOT_STATUS.OCCUPIED).length;
}

export function calculateOccupancyPercentage(slots) {
  if (slots.length === 0) return 0;
  const busy = slots.filter(
    (s) => s.status === SLOT_STATUS.OCCUPIED || s.status === SLOT_STATUS.HELD
  ).length;
  return Math.round((busy / slots.length) * 100);
}

export function getLocationSummary(location, slots) {
  const locSlots = filterSlotsByLocation(slots, location.id);
  return {
    ...location,
    configuredSlots: locSlots.length,
    availableSlots: countAvailableSlots(locSlots),
    occupiedSlots: countOccupiedSlots(locSlots),
    occupancyPercentage: calculateOccupancyPercentage(locSlots),
  };
}