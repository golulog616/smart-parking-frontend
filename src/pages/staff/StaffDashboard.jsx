import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatCard from '../../components/StatCard';
import { getBookings } from '../../data/mockParkingData';

export default function StaffDashboard() {
  const navigate = useNavigate();
  const [bookings] = useState(() => getBookings());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const todaysBookingsCount = bookings.length;
  const activeSessionsCount = bookings.filter(
    (b) => b.status === 'ACTIVE'
  ).length;
  const pendingEntriesCount = bookings.filter(
    (b) => b.status === 'CONFIRMED'
  ).length;
  const awaitingExitCount = bookings.filter(
    (b) => b.status === 'ACTIVE' || b.status === 'PAYMENT_PENDING'
  ).length;

  const filteredBookings = bookings.filter((b) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      b.id.toLowerCase().includes(q) ||
      b.vehicleNumber.toLowerCase().includes(q);
    const matchesStatus =
      statusFilter === 'ALL' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleActionClick = (booking) => {
    navigate(`/staff/entry-exit?bookingId=${booking.id}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Staff Dashboard</h1>
          <p className="text-sm text-slate-500">
            Monitor today&apos;s bookings, active sessions, and gate entry/exit queue
          </p>
        </div>
        <button
          onClick={() => navigate('/staff/entry-exit')}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-md cursor-pointer transition"
        >
          Open Vehicle Entry / Exit Gate →
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Bookings"
          value={todaysBookingsCount}
          subtitle="Scheduled for today"
        />
        <StatCard
          title="Active Parking Sessions"
          value={activeSessionsCount}
          subtitle="Vehicles currently parked"
        />
        <StatCard
          title="Pending Vehicle Entries"
          value={pendingEntriesCount}
          subtitle="Confirmed & arriving at gate"
        />
        <StatCard
          title="Vehicles Awaiting Exit"
          value={awaitingExitCount}
          subtitle="Active or payment pending"
        />
      </div>

      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-[240px]">
          <input
            type="text"
            placeholder="Search by Booking ID (e.g., BK101) or Vehicle Number (e.g., MH12AB1234)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border border-slate-300 rounded-md px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-2">
          {['ALL', 'CONFIRMED', 'ACTIVE', 'PAYMENT_PENDING'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition ${
                statusFilter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {status.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-medium">Booking ID</th>
                <th className="py-3 px-4 font-medium">Vehicle</th>
                <th className="py-3 px-4 font-medium">Slot</th>
                <th className="py-3 px-4 font-medium">Location</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-slate-500 text-sm"
                  >
                    No matching bookings found for &quot;{searchQuery}&quot;.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {b.id}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800">
                      {b.vehicleNumber}
                      <span className="block text-xs font-normal text-slate-400">
                        {b.customerName}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      {b.slotNumber}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {b.locationName}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          b.status === 'CONFIRMED'
                            ? 'bg-blue-100 text-blue-700'
                            : b.status === 'ACTIVE'
                            ? 'bg-emerald-100 text-emerald-700'
                            : b.status === 'PAYMENT_PENDING'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {b.status === 'CONFIRMED' && (
                        <button
                          onClick={() => handleActionClick(b)}
                          className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium px-3.5 py-1.5 rounded cursor-pointer transition"
                        >
                          Entry
                        </button>
                      )}
                      {b.status === 'ACTIVE' && (
                        <button
                          onClick={() => handleActionClick(b)}
                          className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-medium px-3.5 py-1.5 rounded cursor-pointer transition"
                        >
                          Exit
                        </button>
                      )}
                      {b.status === 'PAYMENT_PENDING' && (
                        <button
                          onClick={() => handleActionClick(b)}
                          className="bg-slate-700 hover:bg-slate-800 text-white text-xs font-medium px-3.5 py-1.5 rounded cursor-pointer transition"
                        >
                          View Bill
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

