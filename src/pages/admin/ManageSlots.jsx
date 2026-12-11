import { useState } from "react";
import {
  getSlots,
  saveSlots,
  getLocations,
  getBookings,
} from "../../data/mockParkingData";

export default function ManageSlots() {
  const [slots, setSlots] = useState(() => getSlots());
  const [locations] = useState(() => getLocations());
  const [bookings] = useState(() => getBookings());

  const [showAddForm, setShowAddForm] = useState(false);
  const [slotNumber, setSlotNumber] = useState("");
  const [locationId, setLocationId] = useState(locations[0]?.id || "");
  const [initialStatus, setInitialStatus] = useState("AVAILABLE");
  const [slotType, setSlotType] = useState("4-Wheeler");
  const [formError, setFormError] = useState("");
  const [feedback, setFeedback] = useState(null);

  const [editingSlotId, setEditingSlotId] = useState(null);
  const [editForm, setEditForm] = useState({
    slotNumber: "",
    locationId: "",
    type: "4-Wheeler",
  });

  const isSlotLockedByBooking = (slotNum) => {
    return bookings.some(
      (b) =>
        b.slotNumber.toUpperCase() === slotNum.toUpperCase() &&
        ["CONFIRMED", "ACTIVE", "PAYMENT_PENDING"].includes(b.status),
    );
  };

  const showMessage = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleAddSlot = (e) => {
    e.preventDefault();
    setFormError("");

    const cleanSlot = slotNumber.trim().toUpperCase();
    if (!cleanSlot) {
      setFormError("Slot Number is required (e.g., A06).");
      return;
    }
    if (!/^[A-Z0-9-]{2,10}$/.test(cleanSlot)) {
      setFormError("Use 2-10 alphanumeric characters (e.g., A06, B-12).");
      return;
    }
    if (slots.some((s) => s.slotNumber.toUpperCase() === cleanSlot)) {
      setFormError(`Slot "${cleanSlot}" already exists.`);
      return;
    }

    const selectedLoc = locations.find((l) => l.id === locationId);
    const newSlot = {
      id: `S-${Date.now()}`,
      slotNumber: cleanSlot,
      locationId: selectedLoc.id,
      locationName: selectedLoc.name,
      status: initialStatus,
      type: slotType,
    };

    const updated = [newSlot, ...slots];
    setSlots(updated);
    saveSlots(updated);

    setSlotNumber("");
    setInitialStatus("AVAILABLE");
    setShowAddForm(false);
    showMessage("success", `Slot ${cleanSlot} added successfully.`);
  };

  const startEdit = (slot) => {
    if (isSlotLockedByBooking(slot.slotNumber) || slot.status === "OCCUPIED") {
      showMessage(
        "error",
        `Slot ${slot.slotNumber} is currently in an active booking/session and cannot be edited.`,
      );
      return;
    }
    setEditingSlotId(slot.id);
    setEditForm({
      slotNumber: slot.slotNumber,
      locationId: slot.locationId,
      type: slot.type,
    });
  };

  const handleSaveEdit = (slotId) => {
    const cleanSlot = editForm.slotNumber.trim().toUpperCase();
    if (!cleanSlot) {
      showMessage("error", "Slot number cannot be empty.");
      return;
    }
    if (
      slots.some(
        (s) => s.id !== slotId && s.slotNumber.toUpperCase() === cleanSlot,
      )
    ) {
      showMessage("error", `Slot "${cleanSlot}" already exists.`);
      return;
    }

    const selectedLoc = locations.find((l) => l.id === editForm.locationId);
    const updated = slots.map((s) =>
      s.id === slotId
        ? {
            ...s,
            slotNumber: cleanSlot,
            locationId: selectedLoc.id,
            locationName: selectedLoc.name,
            type: editForm.type,
          }
        : s,
    );
    setSlots(updated);
    saveSlots(updated);
    setEditingSlotId(null);
    showMessage("success", `Slot ${cleanSlot} updated.`);
  };

  const handleStatusChange = (slot, newStatus) => {
    if (isSlotLockedByBooking(slot.slotNumber)) {
      showMessage(
        "error",
        `Cannot manually change status of ${slot.slotNumber}: linked to an active or pending-payment booking.`,
      );
      return;
    }

    const updated = slots.map((s) =>
      s.id === slot.id ? { ...s, status: newStatus } : s,
    );
    setSlots(updated);
    saveSlots(updated);
    showMessage(
      "success",
      `Status for ${slot.slotNumber} changed to ${newStatus}.`,
    );
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Manage Parking Slots
          </h1>
          <p className="text-sm text-slate-500">
            Add new slots, edit eligible slot details, and update availability
            status
          </p>
        </div>
        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            setFormError("");
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md cursor-pointer transition"
        >
          {showAddForm ? "Close Form" : "+ Add New Slot"}
        </button>
      </div>

      {feedback && (
        <div
          className={`p-3.5 rounded-md text-sm font-medium border ${
            feedback.type === "error"
              ? "bg-red-50 text-red-700 border-red-200"
              : "bg-emerald-50 text-emerald-700 border-emerald-200"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {showAddForm && (
        <form
          onSubmit={handleAddSlot}
          className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm space-y-4"
        >
          <h2 className="text-base font-semibold text-slate-900">
            Add New Parking Slot
          </h2>
          {formError && (
            <p className="text-sm text-red-600 font-medium">{formError}</p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Slot Number *
              </label>
              <input
                type="text"
                placeholder="e.g., A06"
                value={slotNumber}
                onChange={(e) => setSlotNumber(e.target.value)}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Location *
              </label>
              <select
                value={locationId}
                onChange={(e) => setLocationId(e.target.value)}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Vehicle Type
              </label>
              <select
                value={slotType}
                onChange={(e) => setSlotType(e.target.value)}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="4-Wheeler">4-Wheeler</option>
                <option value="2-Wheeler">2-Wheeler</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Initial Status *
              </label>
              <select
                value={initialStatus}
                onChange={(e) => setInitialStatus(e.target.value)}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="AVAILABLE">AVAILABLE</option>
                <option value="OUT_OF_SERVICE">OUT_OF_SERVICE</option>
                <option value="HELD">HELD</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-md cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md cursor-pointer"
            >
              Save Slot
            </button>
          </div>
        </form>
      )}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-medium">Slot Number</th>
                <th className="py-3 px-4 font-medium">Location</th>
                <th className="py-3 px-4 font-medium">Type</th>
                <th className="py-3 px-4 font-medium">Current Status</th>
                <th className="py-3 px-4 font-medium">Change Status</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {slots.map((slot) => {
                const locked = isSlotLockedByBooking(slot.slotNumber);
                const isEditing = editingSlotId === slot.id;

                return (
                  <tr key={slot.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editForm.slotNumber}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              slotNumber: e.target.value,
                            })
                          }
                          className="w-24 border border-slate-300 rounded px-2 py-1 text-sm"
                        />
                      ) : (
                        slot.slotNumber
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {isEditing ? (
                        <select
                          value={editForm.locationId}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              locationId: e.target.value,
                            })
                          }
                          className="border border-slate-300 rounded px-2 py-1 text-sm bg-white"
                        >
                          {locations.map((loc) => (
                            <option key={loc.id} value={loc.id}>
                              {loc.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        slot.locationName
                      )}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {isEditing ? (
                        <select
                          value={editForm.type}
                          onChange={(e) =>
                            setEditForm({ ...editForm, type: e.target.value })
                          }
                          className="border border-slate-300 rounded px-2 py-1 text-sm bg-white"
                        >
                          <option value="4-Wheeler">4-Wheeler</option>
                          <option value="2-Wheeler">2-Wheeler</option>
                        </select>
                      ) : (
                        slot.type
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          slot.status === "AVAILABLE"
                            ? "bg-emerald-100 text-emerald-700"
                            : slot.status === "OCCUPIED"
                              ? "bg-red-100 text-red-700"
                              : slot.status === "HELD"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {slot.status}
                      </span>
                      {locked && (
                        <span className="ml-2 text-xs text-slate-400">
                          (Locked by booking)
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={slot.status}
                        disabled={locked}
                        onChange={(e) =>
                          handleStatusChange(slot, e.target.value)
                        }
                        className="border border-slate-300 rounded px-2 py-1 text-xs bg-white disabled:opacity-50"
                      >
                        <option value="AVAILABLE">AVAILABLE</option>
                        <option value="OCCUPIED">OCCUPIED</option>
                        <option value="HELD">HELD</option>
                        <option value="OUT_OF_SERVICE">OUT_OF_SERVICE</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => handleSaveEdit(slot.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs px-2.5 py-1 rounded cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingSlotId(null)}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs px-2.5 py-1 rounded cursor-pointer"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => startEdit(slot)}
                          disabled={locked || slot.status === "OCCUPIED"}
                          className="text-blue-600 hover:underline text-xs font-medium disabled:text-slate-400 disabled:no-underline cursor-pointer"
                        >
                          Edit
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
