import { useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/StatCard';
import {
  getDashboardStats,
  getBookings,
  getLocations,
  getSlots,
  getBusinessAnalytics,
  resetDemoData,
} from '../../data/mockParkingData';

export default function AdminDashboard() {
  const [stats, setStats] = useState(() => getDashboardStats());
  const [bookings, setBookings] = useState(() => getBookings());
  const [locations] = useState(() => getLocations());
  const [slots, setSlots] = useState(() => getSlots());
  const [analytics, setAnalytics] = useState(() => getBusinessAnalytics());

  const occupancyPercent =
    stats.totalSlots > 0
      ? Math.round((stats.occupiedSlots / stats.totalSlots) * 100)
      : 0;

  const maxMonthlyRevenue = Math.max(
    ...analytics.monthlyRevenue.map((m) => m.revenue),
    1
  );
  const maxTrendCount = Math.max(
    ...analytics.bookingTrends.map((t) => t.count),
    1
  );

  const handleReset = () => {
    resetDemoData();
    setStats(getDashboardStats());
    setBookings(getBookings());
    setSlots(getSlots());
    setAnalytics(getBusinessAnalytics());
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-sm text-slate-500">
            Overview of parking locations, slots, users, and business analytics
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

      {/* Top Operational Stat Cards */}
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
          subtitle="Currently active or held"
        />
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          subtitle="Registered drivers"
        />
        <StatCard
          title="Total Bookings"
          value={analytics.totalBookings}
          subtitle="All-time reservations"
        />
      </div>

      {/* Live Parking Occupancy Rate Bar */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-semibold text-slate-900">
            Parking Occupancy Rate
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
        <div className="flex flex-wrap gap-6 mt-3 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            Available: {stats.availableSlots}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
            Occupied / Held: {stats.occupiedSlots}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            Out of Service: {slots.filter((s) => s.status === 'OUT_OF_SERVICE').length}
          </span>
        </div>
      </div>
            {/* ================= BUSINESS ANALYTICS SECTION ================= */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Business Analytics
            </h2>
            <p className="text-xs text-slate-500">
              Revenue performance, booking trends, location popularity, and vehicle split
            </p>
          </div>
          <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
            Live Analytics
          </span>
        </div>

        {/* Analytics Key Highlights: Total Revenue, Bookings, Occupancy */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-l-4 border-l-emerald-500">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Total Revenue
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              ₹{analytics.totalRevenue.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-emerald-600 mt-1">
              +12.4% vs last month
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-l-4 border-l-blue-600">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Total Bookings
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {analytics.totalBookings}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Across 5 active parking zones
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm border-l-4 border-l-amber-500">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Parking Occupancy Rate
            </p>
            <p className="text-2xl font-bold text-slate-900 mt-1">
              {analytics.occupancyRate}%
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Real-time slot utilization
            </p>
          </div>
        </div>

        {/* Row 1: Monthly Revenue Chart + 2-Wheeler vs 4-Wheeler Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Monthly Revenue Bar Chart */}
          <div className="lg:col-span-2 bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Monthly Revenue Chart
                </h3>
                <p className="text-xs text-slate-500">
                  Last 6 months revenue in INR (₹)
                </p>
              </div>
              <span className="text-xs font-medium text-slate-500">
                Jul – Dec 2026
              </span>
            </div>

            <div className="grid grid-cols-6 gap-3 items-end h-48 pt-6 px-2 border-b border-slate-200">
              {analytics.monthlyRevenue.map((item) => {
                const heightPercent = Math.round(
                  (item.revenue / maxMonthlyRevenue) * 100
                );
                return (
                  <div
                    key={item.month}
                    className="flex flex-col items-center justify-end h-full group"
                  >
                    <span className="text-[11px] font-semibold text-slate-700 mb-1">
                      ₹{(item.revenue / 1000).toFixed(1)}k
                    </span>
                    <div
                      className="w-full max-w-[42px] bg-blue-600 group-hover:bg-blue-700 rounded-t-md transition-all duration-300"
                      style={{ height: `${Math.max(heightPercent, 12)}%` }}
                      title={`${item.month}: ₹${item.revenue} (${item.bookings} bookings)`}
                    />
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-6 gap-3 text-center pt-2 px-2">
              {analytics.monthlyRevenue.map((item) => (
                <div key={item.month}>
                  <p className="text-xs font-semibold text-slate-700">
                    {item.month}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {item.bookings} bkgs
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2-Wheeler vs 4-Wheeler Distribution */}
          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                2-Wheeler vs 4-Wheeler
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Booking distribution by vehicle category
              </p>

              <div className="mt-5">
                <div className="w-full h-4 rounded-full overflow-hidden flex bg-slate-100">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-300"
                    style={{
                      width: `${analytics.vehicleDistribution.fourWheelerPercent}%`,
                    }}
                    title="4-Wheeler Bookings"
                  />
                  <div
                    className="bg-teal-500 h-full transition-all duration-300"
                    style={{
                      width: `${analytics.vehicleDistribution.twoWheelerPercent}%`,
                    }}
                    title="2-Wheeler Bookings"
                  />
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between p-3 rounded-md bg-indigo-50 border border-indigo-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-indigo-600" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        4-Wheeler
                      </p>
                      <p className="text-xs text-slate-500">
                        {analytics.vehicleDistribution.fourWheeler} bookings
                      </p>
                    </div>
                  </div>
                  <span className="text-base font-bold text-indigo-700">
                    {analytics.vehicleDistribution.fourWheelerPercent}%
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-md bg-teal-50 border border-teal-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-teal-500" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        2-Wheeler
                      </p>
                      <p className="text-xs text-slate-500">
                        {analytics.vehicleDistribution.twoWheeler} bookings
                      </p>
                    </div>
                  </div>
                  <span className="text-base font-bold text-teal-700">
                    {analytics.vehicleDistribution.twoWheelerPercent}%
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 mt-4">
              4-Wheelers generate higher average duration &amp; fee per session.
            </p>
          </div>
        </div>
        {/* Row 2: Most Popular Parking Locations + Booking Trends */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Most Popular Parking Locations */}
          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
            <h3 className="text-base font-semibold text-slate-900">
              Most Popular Parking Locations
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Ranked by total booking share &amp; revenue
            </p>

            <div className="space-y-3.5">
              {analytics.popularLocations.map((loc, idx) => (
                <div key={loc.name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-800">
                      #{idx + 1} {loc.name}
                    </span>
                    <span className="text-slate-600">
                      {loc.bookings} bookings ({loc.share}%) • ₹
                      {loc.revenue.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-2.5 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(loc.share * 2.5, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Booking Trends */}
          <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Booking Trends (Weekly)
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Daily booking volume across the week (Peak on weekends)
              </p>

              <div className="grid grid-cols-7 gap-2 items-end h-40 pt-4 px-1 border-b border-slate-200">
                {analytics.bookingTrends.map((t) => {
                  const barHeight = Math.round((t.count / maxTrendCount) * 100);
                  const isWeekend = t.day === 'Sat' || t.day === 'Sun';
                  return (
                    <div
                      key={t.day}
                      className="flex flex-col items-center justify-end h-full"
                    >
                      <span className="text-[11px] font-semibold text-slate-700 mb-1">
                        {t.count}
                      </span>
                      <div
                        className={`w-full max-w-[32px] rounded-t transition-all duration-300 ${
                          isWeekend ? 'bg-amber-500' : 'bg-slate-700'
                        }`}
                        style={{ height: `${Math.max(barHeight, 15)}%` }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="grid grid-cols-7 gap-2 text-center pt-2 px-1">
                {analytics.bookingTrends.map((t) => (
                  <span
                    key={t.day}
                    className="text-xs font-medium text-slate-600"
                  >
                    {t.day}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700 inline-block" />
                Weekdays (Mon–Fri)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                Weekend Peak (Sat–Sun)
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Recent Bookings & Location Summary */}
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


