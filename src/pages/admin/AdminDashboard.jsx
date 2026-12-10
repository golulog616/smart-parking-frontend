import { useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/StatCard';
import {
  getDashboardStats,
  getBookings,
  getLocations,
  getSlots,
  resetDemoData,
} from '../../data/mockParkingData';

export default function AdminDashboard() {
  const [stats, setStats] = useState(() => getDashboardStats());
  const [bookings, setBookings] = useState(() => getBookings());
  const [locations] = useState(() => getLocations());
  const [slots, setSlots] = useState(() => getSlots());

  const occupancyPercent =
    stats.totalSlots > 0
      ? Math.round((stats.occupiedSlots / stats.totalSlots) * 100)
      : 0;

  const handleReset = () => {
    resetDemoData();
    setStats(getDashboardStats());
    setBookings(getBookings());
    setSlots(getSlots());
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-sm text-slate-500">
            Overview of parking locations, slots, users, and recent activity
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/admin/slots"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md transition"
          >
            + Manage Parking Slots
          </Link>
          <button
            onClick={handleReset}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-medium px-3 py-2 rounded-md cursor-pointer transition"
          >
            Reset Demo Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Total Locations"
          value={stats.totalLocations}
          subtitle="Active parking zones"
        />
        <StatCard
          title="Total Slots"
          value={stats.totalSlots}
          subtitle="Configured across all lots"
        />
        <StatCard
          title="Available Slots"
          value={stats.availableSlots}
          subtitle="Ready for immediate booking"
        />
        <StatCard
          title="Occupied Slots"
          value={stats.occupiedSlots}
          subtitle="Currently active or reserved"
        />
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          subtitle="Registered drivers"
        />
        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          subtitle="All-time reservations"
        />
      </div>

      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-semibold text-slate-900">
            Parking Occupancy
          </h2>
          <span className="text-sm font-bold text-blue-600">
            {occupancyPercent}% Occupied ({stats.occupiedSlots}/{stats.totalSlots} slots)
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${occupancyPercent}%` }}
          />
        </div>
        <div className="flex gap-6 mt-3 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            Available: {stats.availableSlots}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
            Occupied / Reserved: {stats.occupiedSlots}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            Maintenance: {slots.filter((s) => s.status === 'OUT_OF_SERVICE').length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900">
              Recent Bookings
            </h2>
            <Link
              to="/staff"
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              View in Staff Desk →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-medium">Booking ID</th>
                  <th className="py-3 px-4 font-medium">Vehicle</th>
                  <th className="py-3 px-4 font-medium">Location / Slot</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      {b.id}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {b.vehicleNumber}
                      <span className="block text-xs text-slate-400">
                        {b.customerName}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {b.slotNumber}
                      <span className="block text-xs text-slate-400">
                        {b.locationName}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          b.status === 'ACTIVE'
                            ? 'bg-emerald-100 text-emerald-700'
                            : b.status === 'CONFIRMED'
                            ? 'bg-blue-100 text-blue-700'
                            : b.status === 'PAYMENT_PENDING'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-900 mb-4">
            Location Summary
          </h2>
          <div className="space-y-4">
            {locations.map((loc) => {
              const locSlots = slots.filter((s) => s.locationId === loc.id);
              const avail = locSlots.filter(
                (s) => s.status === 'AVAILABLE'
              ).length;
              return (
                <div
                  key={loc.id}
                  className="p-3.5 rounded-md border border-slate-200 bg-slate-50"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {loc.name}
                      </p>
                      <p className="text-xs text-slate-500">{loc.area}</p>
                    </div>
                    <span className="text-xs font-semibold bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                      ₹{loc.ratePerHour}/hr
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-xs text-slate-600">
                    <span>Configured Slots: {locSlots.length}</span>
                    <span className="text-emerald-600 font-medium">
                      {avail} Available
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
