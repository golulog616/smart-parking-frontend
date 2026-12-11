
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';

import CustomerDashboard from './pages/customer/CustomerDashboard';
import ParkingSlots from './pages/customer/ParkingSlots';

import Booking from './pages/customer/Booking';
import MyBookings from './pages/customer/MyBookings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/unauthorized"
          element={
            <div className="min-h-screen flex items-center justify-center bg-slate-100">
              <p className="text-lg font-semibold text-red-600">
                403 - You do not have permission to view this page.
              </p>
            </div>
          }
        />

        {/* ================= PROTECTED ROUTES ================= */}

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>

            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

            <Route
              path="/dashboard"
              element={
                <div className="text-slate-700">
                  Dashboard Route Ready
                </div>
              }
            />

            {/* Parking Module */}

            <Route
              path="/parking/:locationId/slots"
              element={<ParkingSlots />}
/>

            {/* Customer Module */}

            <Route
              path="/bookings"
              element={
                <div className="text-slate-700">
                  Bookings Module Route Ready
                </div>
              }
            />

            <Route
              path="/profile"
              element={
                <div className="text-slate-700">
                  Profile Route Ready
                </div>
              }
            />

            <Route
              path="/booking"
             element={<Booking />}
            />

            <Route
              path="/bookings"
              element={<MyBookings />}
            />

            {/* Admin and Staff Module */}

            <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} />}>
              <Route
                path="/admin"
                element={
                  <div className="text-slate-700">
                    Admin / Staff Module Route Ready
                  </div>
                }
              />
            </Route>

          </Route>
        </Route>

        {/* ================= FALLBACK ================= */}

        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
