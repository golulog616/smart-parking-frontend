export default function LocationCard({ name, address, totalSlots, availableSlots, onViewSlots }) {
  const full = availableSlots === 0;
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm flex flex-col gap-3">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500">{address}</p>
      </div>
      <div className="flex gap-6 text-sm">
        <div>
          <p className="text-gray-500">Total Slots</p>
          <p className="text-base font-semibold">{totalSlots}</p>
        </div>
        <div>
          <p className="text-gray-500">Available</p>
          <p className={`text-base font-semibold ${full ? "text-red-600" : "text-green-600"}`}>
            {availableSlots}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onViewSlots}
        className="mt-auto rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        View Slots
      </button>
    </div>
  );
}