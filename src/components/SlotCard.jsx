import { SLOT_STATUS } from "../data/constants";

const STATUS_STYLES = {
  [SLOT_STATUS.AVAILABLE]: {
    label: "Available",
    box: "bg-green-50 border-green-500 text-green-800 hover:bg-green-100 cursor-pointer",
  },
  [SLOT_STATUS.HELD]: {
    label: "Held",
    box: "bg-yellow-50 border-yellow-500 text-yellow-800 cursor-not-allowed opacity-80",
  },
  [SLOT_STATUS.OCCUPIED]: {
    label: "Occupied",
    box: "bg-red-50 border-red-500 text-red-800 cursor-not-allowed opacity-80",
  },
  [SLOT_STATUS.OUT_OF_SERVICE]: {
    label: "Unavailable",
    box: "bg-gray-100 border-gray-400 text-gray-500 cursor-not-allowed opacity-70",
  },
};

export default function SlotCard({ slotNumber, status, selected = false, onSelect }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES[SLOT_STATUS.OUT_OF_SERVICE];
  const selectable = status === SLOT_STATUS.AVAILABLE;
  const selectedStyle = selected
    ? "ring-4 ring-blue-500 border-blue-600 bg-blue-100 text-blue-900"
    : "";

  return (
    <button
      type="button"
      onClick={() => selectable && onSelect && onSelect(slotNumber)}
      disabled={!selectable}
      aria-pressed={selected}
      className={`flex flex-col items-center justify-center rounded-lg border-2 p-3 w-full transition ${style.box} ${selectedStyle}`}
    >
      <span className="text-lg font-bold">{slotNumber}</span>
      <span className="text-sm">{selected ? "Selected" : style.label}</span>
      <span className="text-xs mt-1">{selectable ? "Click to select" : "Not selectable"}</span>
    </button>
  );
}
