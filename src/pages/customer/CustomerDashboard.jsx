
import React from "react";
import { useNavigate } from "react-router-dom";

function CustomerDashboard() {
  const navigate = useNavigate();

  // Demo parking location data
  const parkingLocations = [
    {
      id: 1,
      name: "Pune Central",
      totalSlots: 20,
      availableSlots: 8,
    },
    {
      id: 2,
      name: "Hinjewadi",
      totalSlots: 30,
      availableSlots: 12,
    },
    {
      id: 3,
      name: "Wakad",
      totalSlots: 15,
      availableSlots: 5,
    },
  ];

  // Calculate dashboard statistics
  const totalLocations = parkingLocations.length;

  const totalSlots = parkingLocations.reduce(
    (total, location) => total + location.totalSlots,
    0
  );

  const availableSlots = parkingLocations.reduce(
    (total, location) => total + location.availableSlots,
    0
  );

  const occupiedSlots = totalSlots - availableSlots;

  // Demo booking count
  const allBookings = JSON.parse(
  localStorage.getItem("bookings") || "[]"
);

const userEmail = localStorage.getItem("userEmail");

const myBookings = allBookings.filter(
  (booking) => booking.customerEmail === userEmail
).length;

  const statistics = [
    {
      title: "Total Parking Locations",
      value: totalLocations,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Available Slots",
      value: availableSlots,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Occupied Slots",
      value: occupiedSlots,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "My Bookings",
      value: myBookings,
      color: "bg-purple-100 text-purple-700",
    },
  ];

  // Navigate to parking slot selection
  const handleViewSlots = (location) => {
    navigate(`/parking/${location.id}/slots`, {
      state: {
        location: location,
      },
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      {/* Dashboard Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Customer Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome! Find and book your parking space easily.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        {statistics.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-6"
          >
            <p className="text-sm font-medium text-slate-500">
              {stat.title}
            </p>

            <div className="flex items-center justify-between mt-4">
              <h2 className="text-3xl font-bold text-slate-800">
                {stat.value}
              </h2>

              <span
                className={`px-4 py-2 rounded-lg font-semibold ${stat.color}`}
              >
                {stat.title === "Total Parking Locations"
                  ? "Locations"
                  : "Slots"}
              </span>
            </div>
          </div>
        ))}

      </div>

      {/* Parking Locations Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            Available Parking Locations
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Choose a parking location to view available slots.
          </p>
        </div>

        {/* Parking Locations Table */}
        <div className="overflow-x-auto">

          <table className="w-full text-left border-collapse">

            <thead>
              <tr className="bg-slate-100 text-slate-600 text-sm">
                <th className="p-4 rounded-l-lg">
                  Location
                </th>

                <th className="p-4">
                  Total Slots
                </th>

                <th className="p-4">
                  Available
                </th>

                <th className="p-4">
                  Occupied
                </th>

                <th className="p-4 rounded-r-lg">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {parkingLocations.map((location) => {
                const occupied =
                  location.totalSlots - location.availableSlots;

                return (
                  <tr
                    key={location.id}
                    className="border-b border-slate-100 hover:bg-slate-50 transition"
                  >
                    <td className="p-4 font-semibold text-slate-800">
                      {location.name}
                    </td>

                    <td className="p-4 text-slate-600">
                      {location.totalSlots}
                    </td>

                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        {location.availableSlots}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                        {occupied}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => handleViewSlots(location)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                      >
                        View Slots
                      </button>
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

export default CustomerDashboard;
