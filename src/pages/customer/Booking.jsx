
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Booking() {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  // Get selected location and slot from ParkingSlots page
  const selectedLocation = routerLocation.state?.location;
  const selectedSlot = routerLocation.state?.slot;

  const [vehicleNumber, setVehicleNumber] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);

  // Today's date for minimum booking date
  const today = new Date().toLocaleDateString("en-CA");

  // Validate booking form
  const validateForm = () => {
    const newErrors = {};

    if (!vehicleNumber.trim()) {
      newErrors.vehicleNumber = "Vehicle number is required";
    } else if (
      !/^[A-Z]{2}[0-9]{1,2}[A-Z]{1,3}[0-9]{4}$/.test(
        vehicleNumber.replace(/\s/g, "").toUpperCase()
      )
    ) {
      newErrors.vehicleNumber = "Enter a valid vehicle number (e.g. MH12AB1234)";
    }

    if (!bookingDate) {
      newErrors.bookingDate = "Please select a booking date";
    } else if (bookingDate < today) {
      newErrors.bookingDate = "Booking date cannot be in the past";
    }

    if (!bookingTime) {
      newErrors.bookingTime = "Please select a booking time";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Confirm booking
  const handleConfirmBooking = (e) => {
    e.preventDefault();

    if (!selectedLocation || !selectedSlot) {
      setErrors({
        general: "Please select a parking location and slot first.",
      });
      return;
    }

    if (!validateForm()) return;

    // Get existing bookings
    const existingBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    // Create new booking record
    const newBooking = {
      id: `BK${Date.now()}`,
      locationId: selectedLocation.id,
      location: selectedLocation.name,
      slotId: selectedSlot.id,
      slotNumber: selectedSlot.slotNumber,
      vehicleNumber: vehicleNumber.trim().toUpperCase(),
      bookingDate,
      bookingTime,
      status: "CONFIRMED",
      createdAt: new Date().toISOString(),
      customerEmail: localStorage.getItem("userEmail") || "",
    };

    // Save booking
    existingBookings.push(newBooking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(existingBookings)
    );

    // Display confirmation
    setSuccess(newBooking);
  };

  // Redirect if location or slot is missing
  if (!selectedLocation || !selectedSlot) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h2 className="text-xl font-bold text-slate-800">
            No parking slot selected
          </h2>

          <p className="text-slate-500 mt-2">
            Please select a parking slot before booking.
          </p>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Booking confirmation screen
  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">

        <div className="bg-white max-w-lg w-full p-8 rounded-2xl shadow-lg text-center">

          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>

          <h1 className="text-2xl font-bold text-green-700 mt-5">
            Booking Confirmed!
          </h1>

          <p className="text-slate-500 mt-2">
            Your parking slot has been booked successfully.
          </p>

          <div className="bg-slate-50 rounded-xl p-5 mt-6 text-left space-y-3">

            <p>
              <strong>Booking ID:</strong> {success.id}
            </p>

            <p>
              <strong>Location:</strong> {success.location}
            </p>

            <p>
              <strong>Slot:</strong> {success.slotNumber}
            </p>

            <p>
              <strong>Vehicle:</strong> {success.vehicleNumber}
            </p>

            <p>
              <strong>Date:</strong> {success.bookingDate}
            </p>

            <p>
              <strong>Time:</strong> {success.bookingTime}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span className="text-green-600 font-semibold">
                {success.status}
              </span>
            </p>

          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">

            <button
              onClick={() => navigate("/bookings")}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
            >
              My Bookings
            </button>

            <button
              onClick={() => navigate("/dashboard")}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-3 rounded-lg font-semibold"
            >
              Dashboard
            </button>

          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      {/* Page Header */}
      <div className="max-w-3xl mx-auto mb-8">

        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:underline mb-4"
        >
          ← Back to Parking Slots
        </button>

        <h1 className="text-3xl font-bold text-slate-800">
          Confirm Your Booking
        </h1>

        <p className="text-slate-500 mt-2">
          Enter your vehicle details and booking schedule.
        </p>

      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">

        {/* Selected Parking Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-7">

          <h2 className="text-lg font-bold text-blue-800 mb-4">
            Selected Parking Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <p className="text-sm text-slate-500">Location</p>
              <p className="font-semibold text-slate-800">
                {selectedLocation.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Parking Slot</p>
              <p className="font-semibold text-slate-800">
                {selectedSlot.slotNumber}
              </p>
            </div>

          </div>
        </div>

        {errors.general && (
          <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-5 text-sm">
            {errors.general}
          </p>
        )}

        {/* Booking Form */}
        <form onSubmit={handleConfirmBooking}>

          {/* Vehicle Number */}
          <div className="mb-5">

            <label className="block font-medium text-slate-700 mb-2">
              Vehicle Number
            </label>

            <input
              type="text"
              value={vehicleNumber}
              onChange={(e) => {
                setVehicleNumber(e.target.value.toUpperCase());
                setErrors({});
              }}
              placeholder="MH12AB1234"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.vehicleNumber && (
              <p className="text-red-500 text-sm mt-1">
                {errors.vehicleNumber}
              </p>
            )}

          </div>

          {/* Booking Date */}
          <div className="mb-5">

            <label className="block font-medium text-slate-700 mb-2">
              Booking Date
            </label>

            <input
              type="date"
              value={bookingDate}
              min={today}
              onChange={(e) => {
                setBookingDate(e.target.value);
                setErrors({});
              }}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.bookingDate && (
              <p className="text-red-500 text-sm mt-1">
                {errors.bookingDate}
              </p>
            )}

          </div>

          {/* Booking Time */}
          <div className="mb-7">

            <label className="block font-medium text-slate-700 mb-2">
              Booking Time
            </label>

            <input
              type="time"
              value={bookingTime}
              onChange={(e) => {
                setBookingTime(e.target.value);
                setErrors({});
              }}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {errors.bookingTime && (
              <p className="text-red-500 text-sm mt-1">
                {errors.bookingTime}
              </p>
            )}

          </div>

          {/* Confirm Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Confirm Booking
          </button>

        </form>

      </div>
    </div>
  );
}

export default Booking;