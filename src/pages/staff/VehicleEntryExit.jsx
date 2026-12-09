import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  getBookings,
  saveBookings,
  getSlots,
  saveSlots,
  calculateParkingFee,
} from '../../data/mockParkingData';

export default function VehicleEntryExit() {
  const [searchParams] = useSearchParams();
  const [bookings, setBookings] = useState(() => getBookings());
  const [slots, setSlots] = useState(() => getSlots());
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get('bookingId') || ''
  );
  const [selectedBookingId, setSelectedBookingId] = useState(
    searchParams.get('bookingId') || 'BK102'
  );
  const [statusMessage, setStatusMessage] = useState(null);

  useEffect(() => {
    const paramId = searchParams.get('bookingId');
    if (paramId) {
      setSearchTerm(paramId);
      setSelectedBookingId(paramId);
    }
  }, [searchParams]);

  const selectedBooking =
    bookings.find((b) => b.id === selectedBookingId) || null;

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim().toLowerCase();
    if (!q) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter a Booking ID or Vehicle Number.',
      });
      return;
    }

    const found = bookings.find(
      (b) =>
        b.id.toLowerCase() === q ||
        b.vehicleNumber.toLowerCase() === q ||
        b.vehicleNumber.toLowerCase().includes(q)
    );

    if (found) {
      setSelectedBookingId(found.id);
      setStatusMessage(null);
    } else {
      setSelectedBookingId(null);
      setStatusMessage({
        type: 'error',
        text: `No booking found matching "${searchTerm}".`,
      });
    }
  };

  const handleConfirmEntry = () => {
    if (!selectedBooking || selectedBooking.status !== 'CONFIRMED') return;

    const entryNow = new Date().toISOString();
    const updatedBookings = bookings.map((b) =>
      b.id === selectedBooking.id
        ? { ...b, status: 'ACTIVE', entryTime: entryNow }
        : b
    );

    const updatedSlots = slots.map((s) =>
      s.slotNumber.toUpperCase() === selectedBooking.slotNumber.toUpperCase()
        ? { ...s, status: 'OCCUPIED' }
        : s
    );

    setBookings(updatedBookings);
    saveBookings(updatedBookings);
    setSlots(updatedSlots);
    saveSlots(updatedSlots);

    setStatusMessage({
      type: 'success',
      text: `Entry confirmed for ${selectedBooking.vehicleNumber}. Session is now ACTIVE and Slot ${selectedBooking.slotNumber} is OCCUPIED.`,
    });
  };

  const handleConfirmExit = () => {
    if (!selectedBooking || selectedBooking.status !== 'ACTIVE') return;

    const exitNow = new Date().toISOString();
    const billing = calculateParkingFee(
      selectedBooking.entryTime,
      exitNow,
      selectedBooking.ratePerHour
    );

    const updatedBookings = bookings.map((b) =>
      b.id === selectedBooking.id
        ? {
            ...b,
            status: 'PAYMENT_PENDING',
            exitTime: exitNow,
            durationHours: billing.billedHours,
            fee: billing.fee,
            paymentStatus: 'PENDING',
          }
        : b
    );

    setBookings(updatedBookings);
    saveBookings(updatedBookings);

    setStatusMessage({
      type: 'warning',
      text: `Exit recorded for ${selectedBooking.vehicleNumber}. Status is now PAYMENT_PENDING (Rs.${billing.fee}). Slot ${selectedBooking.slotNumber} remains held until payment confirmation.`,
    });
  };

  const previewBilling = selectedBooking
    ? calculateParkingFee(
        selectedBooking.entryTime,
        selectedBooking.exitTime || new Date().toISOString(),
        selectedBooking.ratePerHour
      )
    : null;

  const linkedSlot = selectedBooking
    ? slots.find(
        (s) =>
          s.slotNumber.toUpperCase() ===
          selectedBooking.slotNumber.toUpperCase()
      )
    : null;

  const formatDateTime = (iso) => {
    if (!iso) return 'Not recorded yet';
    return new Date(iso).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };
    return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Vehicle Entry &amp; Exit Gate
        </h1>
        <p className="text-sm text-slate-500">
          Verify vehicle check-in, calculate parking duration &amp; fee, and record gate exit
        </p>
      </div>

      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm space-y-4">
        <form onSubmit={handleSearch} className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Enter Booking ID (BK101) or Vehicle Number (MH12AB1234)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 min-w-[250px] border border-slate-300 rounded-md px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-md cursor-pointer transition"
          >
            Find Booking
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 font-medium">Quick Select Demo:</span>
          {bookings.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setSelectedBookingId(b.id);
                setSearchTerm(b.id);
                setStatusMessage(null);
              }}
              className={`px-2.5 py-1 rounded border cursor-pointer transition ${
                selectedBookingId === b.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {b.id} ({b.vehicleNumber}) — {b.status}
            </button>
          ))}
        </div>
      </div>

      {statusMessage && (
        <div
          className={`p-4 rounded-md text-sm font-medium border ${
            statusMessage.type === 'error'
              ? 'bg-red-50 text-red-700 border-red-200'
              : statusMessage.type === 'warning'
              ? 'bg-amber-50 text-amber-800 border-amber-200'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {selectedBooking && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Booking Reference
                </span>
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedBooking.id} — {selectedBooking.vehicleNumber}
                </h2>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  selectedBooking.status === 'CONFIRMED'
                    ? 'bg-blue-100 text-blue-700'
                    : selectedBooking.status === 'ACTIVE'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {selectedBooking.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 bg-slate-50 rounded-md">
                <p className="text-xs text-slate-500">Customer Name</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  {selectedBooking.customerName}
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-md">
                <p className="text-xs text-slate-500">Assigned Slot &amp; Location</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  Slot {selectedBooking.slotNumber} ({selectedBooking.locationName})
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-md">
                <p className="text-xs text-slate-500">Entry Time</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  {formatDateTime(selectedBooking.entryTime)}
                </p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-md">
                <p className="text-xs text-slate-500">Exit Time</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  {formatDateTime(selectedBooking.exitTime)}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-md bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Session Lifecycle State
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                <span
                  className={`px-2.5 py-1 rounded ${
                    selectedBooking.status === 'CONFIRMED'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  1. CONFIRMED
                </span>
                <span>→</span>
                <span
                  className={`px-2.5 py-1 rounded ${
                    selectedBooking.status === 'ACTIVE'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  2. ACTIVE (Parked)
                </span>
                <span>→</span>
                <span
                  className={`px-2.5 py-1 rounded ${
                    selectedBooking.status === 'PAYMENT_PENDING'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  3. PAYMENT_PENDING (Slot Held)
                </span>
                <span>→</span>
                <span className="px-2.5 py-1 rounded bg-slate-200 text-slate-500">
                  4. COMPLETED (Backend Payment Release)
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-slate-900 border-b border-slate-200 pb-3">
                Duration &amp; Fee Summary
              </h3>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Hourly Rate</span>
                <span className="font-medium text-slate-900">
                  Rs.{selectedBooking.ratePerHour}/hr
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Parking Duration</span>
                <span className="font-medium text-slate-900">
                  {selectedBooking.status === 'CONFIRMED'
                    ? 'Not started'
                    : `${previewBilling.hours} hr ${previewBilling.minutes} min (Billed: ${previewBilling.billedHours} hr)`}
                </span>
              </div>

              <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-700">
                  Estimated / Final Fee
                </span>
                <span className="text-2xl font-bold text-slate-900">
                  {selectedBooking.status === 'CONFIRMED'
                    ? 'Rs.0'
                    : `Rs.${selectedBooking.fee || previewBilling.fee}`}
                </span>
              </div>

              <div className="p-3 rounded bg-slate-50 border border-slate-200 text-xs text-slate-600">
                <span className="font-semibold">Physical Slot Status:</span>{' '}
                {linkedSlot ? `${linkedSlot.slotNumber} is ${linkedSlot.status}` : 'N/A'}
              </div>
            </div>

            <div className="space-y-2">
              {selectedBooking.status === 'CONFIRMED' && (
                <button
                  onClick={handleConfirmEntry}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-md text-sm cursor-pointer transition"
                >
                  Confirm Vehicle Entry
                </button>
              )}

              {selectedBooking.status === 'ACTIVE' && (
                <button
                  onClick={handleConfirmExit}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2.5 px-4 rounded-md text-sm cursor-pointer transition"
                >
                  Confirm Exit &amp; Calculate Fee
                </button>
              )}

              {selectedBooking.status === 'PAYMENT_PENDING' && (
                <div className="p-3 rounded-md bg-amber-50 border border-amber-200 text-xs text-amber-800">
                  <strong>Awaiting Payment Confirmation:</strong> Exit time and
                  fee (Rs.{selectedBooking.fee}) are recorded. Slot{' '}
                  <strong>{selectedBooking.slotNumber}</strong> will remain{' '}
                  <strong>OCCUPIED</strong> until payment is verified by the
                  backend workflow.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

