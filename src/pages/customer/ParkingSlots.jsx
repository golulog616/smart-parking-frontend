
import React, { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";

import { slots, locations } from "../../data/mockData";

function ParkingSlots() {
  const navigate = useNavigate();

  const { locationId } = useParams();
  const routerLocation = useLocation();

  const [selectedSlot, setSelectedSlot] = useState(null);

  // Find selected parking location
  const parkingLocation =
    locations.find(
      (location) => String(location.id) === String(locationId)
    ) || routerLocation.state?.location;

  // Get slots belonging to the selected location
  const locationSlots = slots.filter(
    (slot) => String(slot.locationId) === String(locationId)
  );

  // Slot status configuration
  const statusConfig = {
    AVAILABLE: {
      label: "Available",
      style: "bg-green-100 border-green-400 text-green-700",
    },
    OCCUPIED: {
      label: "Occupied",
      style: "bg-red-100 border-red-400 text-red-700",
    },
    HELD: {
      label: "Held",
      style: "bg-yellow-100 border-yellow-400 text-yellow-700",
    },
    OUT_OF_SERVICE: {
      label: "Unavailable",
      style: "bg-gray-200 border-gray-400 text-gray-500",
    },
  };

  // Handle slot selection
  const handleSlotSelect = (slot) => {
    if (slot.status !== "AVAILABLE") return;

    setSelectedSlot(slot);
  };

  // Navigate to Booking page with selected slot
  const handleContinue = () => {
    if (!selectedSlot) return;

    navigate("/booking", {
      state: {
        location: parkingLocation,
        slot: selectedSlot,
      },
    });
  };

  if (!parkingLocation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-800">
            Parking location not found
          </h2>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-blue-600 hover:underline mb-4"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold text-slate-800">
          Parking Slot Selection
        </h1>

        <p className="text-slate-500 mt-2">
          Select an available parking slot at{" "}
          <span className="font-semibold text-slate-700">
            {parkingLocation.name}
          </span>
        </p>
      </div>

      {/* Location Information */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 mb-8 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">
          {parkingLocation.name}
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Total Parking Slots: {locationSlots.length}
        </p>
      </div>

      {/* Slot Status Legend */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 mb-8">
        <h2 className="font-semibold text-slate-800 mb-4">
          Slot Availability
        </h2>

        <div className="flex flex-wrap gap-5">

          {Object.entries(statusConfig).map(([status, config]) => (
            <div key={status} className="flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded border ${config.style}`}
              />

              <span className="text-sm text-slate-600">
                {config.label}
              </span>
            </div>
          ))}

          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded border-2 border-blue-600 bg-blue-100" />

            <span className="text-sm text-slate-600">
              Selected
            </span>
          </div>

        </div>
      </div>

      {/* Parking Slot Grid */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">

        <h2 className="text-xl font-bold text-slate-800 mb-6">
          Choose Your Parking Slot
        </h2>

        {locationSlots.length === 0 ? (
          <p className="text-slate-500 text-center py-10">
            No parking slots available for this location.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">

            {locationSlots.map((slot) => {
              const existingBookings = JSON.parse(
              localStorage.getItem("bookings") || "[]"
             );

             const isAlreadyBooked = existingBookings.some(
             (booking) =>
             String(booking.locationId) === String(slot.locationId) &&
             String(booking.slotId) === String(slot.id) &&
             booking.status === "CONFIRMED"
             );

            const isAvailable =
            slot.status === "AVAILABLE" && !isAlreadyBooked;

              const isSelected = selectedSlot?.id === slot.id;

              const config = statusConfig[slot.status] || {
                label: slot.status,
                style: "bg-gray-200 border-gray-400 text-gray-500",
              };

              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => handleSlotSelect(slot)}
                  className={`
                    p-5 rounded-xl border-2 text-center
                    transition duration-200
                    ${
                      isSelected
                        ? "bg-blue-100 border-blue-600 text-blue-800 ring-2 ring-blue-300"
                        : config.style
                    }
                    ${
                      isAvailable && !isSelected
                        ? "hover:border-blue-500 hover:shadow-md cursor-pointer"
                        : ""
                    }
                    ${
                      !isAvailable
                        ? "cursor-not-allowed opacity-80"
                        : ""
                    }
                  `}
                >

                  <h3 className="text-xl font-bold mb-3">
                    {slot.slotNumber}
                  </h3>

                  <span className="text-xs font-semibold">
                    {isSelected ? "Selected" : config.label}
                  </span>

                </button>
              );
            })}

          </div>
        )}

      </div>

      {/* Selected Slot Information */}
      {selectedSlot && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-5">

          <h2 className="text-lg font-bold text-blue-800">
            Selected Parking Slot
          </h2>

          <div className="mt-3 space-y-2 text-sm text-slate-700">

            <p>
              <strong>Location:</strong> {parkingLocation.name}
            </p>

            <p>
              <strong>Slot Number:</strong> {selectedSlot.slotNumber}
            </p>

            <p>
              <strong>Status:</strong> Available
            </p>

          </div>

          <button
            onClick={handleContinue}
            className="mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
          >
            Continue to Booking →
          </button>

        </div>
      )}

    </div>
  );
}

export default ParkingSlots;
