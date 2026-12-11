
import React from "react";
import { useNavigate } from "react-router-dom";

function MyBookings() {
  const navigate = useNavigate();

  // Get logged-in customer's email
  const userEmail = localStorage.getItem("userEmail");

  // Get all saved bookings
  const allBookings = JSON.parse(
    localStorage.getItem("bookings") || "[]"
  );

  // Show only current customer's bookings
  const myBookings = allBookings.filter(
    (booking) => booking.customerEmail === userEmail
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          My Bookings
        </h1>

        <p className="text-slate-500 mt-2">
          View all your parking reservations.
        </p>
      </div>

      {/* Booking Count */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 shadow-sm">
        <p className="text-slate-500 text-sm">
          Total Bookings
        </p>

        <h2 className="text-3xl font-bold text-blue-600 mt-2">
          {myBookings.length}
        </h2>
      </div>

      {/* Booking List */}
      {myBookings.length === 0 ? (

        <div className="bg-white rounded-xl p-10 text-center shadow-sm border border-slate-200">

          <h2 className="text-xl font-semibold text-slate-700">
            No Bookings Found
          </h2>

          <p className="text-slate-500 mt-2">
            You haven't booked any parking slots yet.
          </p>

          <button
            onClick={() => navigate("/dashboard")}
            className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Find Parking
          </button>

        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {myBookings.map((booking) => (

            <div
              key={booking.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-6"
            >

              <div className="flex justify-between items-center mb-5">

                <h2 className="text-lg font-bold text-slate-800">
                  {booking.location}
                </h2>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {booking.status}
                </span>

              </div>

              <div className="space-y-3 text-sm">

                <p>
                  <span className="text-slate-500">Booking ID: </span>
                  <strong>{booking.id}</strong>
                </p>

                <p>
                  <span className="text-slate-500">Parking Slot: </span>
                  <strong>{booking.slotNumber}</strong>
                </p>

                <p>
                  <span className="text-slate-500">Vehicle Number: </span>
                  <strong>{booking.vehicleNumber}</strong>
                </p>

                <p>
                  <span className="text-slate-500">Booking Date: </span>
                  <strong>{booking.bookingDate}</strong>
                </p>

                <p>
                  <span className="text-slate-500">Booking Time: </span>
                  <strong>{booking.bookingTime}</strong>
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default MyBookings;