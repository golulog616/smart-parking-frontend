<<<<<<< HEAD

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

=======
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
>>>>>>> 932cfce11a16666a01c4abe2d4254acf14f02241
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageSlots from './pages/admin/ManageSlots';
import StaffDashboard from './pages/staff/StaffDashboard';
import VehicleEntryExit from './pages/staff/VehicleEntryExit';

function QuickLoginDemo() {
  const navigate = useNavigate();

  const loginAs = (role, name, redirectPath) => {
    localStorage.setItem('token', 'demo-jwt-token');
    localStorage.setItem('role', role);
    localStorage.setItem('userName', name);
    navigate(redirectPath);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm max-w-md w-full space-y-4 text-center">
        <h1 className="text-xl font-bold text-slate-900">Smart Parking Login</h1>
        <p className="text-sm text-slate-500">
          Select a role to test Tahsin&apos;s Admin &amp; Staff Module:
        </p>
        <div className="flex flex-col gap-2.5">
          <button
            onClick={() => loginAs('ADMIN', 'Tahsin (Admin)', '/admin')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-md cursor-pointer transition"
          >
            Continue as ADMIN
          </button>
          <button
            onClick={() => loginAs('STAFF', 'Tahsin (Staff)', '/staff')}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-2.5 rounded-md cursor-pointer transition"
          >
            Continue as STAFF
          </button>
        </div>
      </div>
    </div>
  );
}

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
<<<<<<< HEAD

        {/* ================= PUBLIC ROUTES ================= */}

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
=======
        <Route path="/login" element={<QuickLoginDemo />} />
>>>>>>> 932cfce11a16666a01c4abe2d4254acf14f02241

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

<<<<<<< HEAD
        {/* ================= PROTECTED ROUTES ================= */}

        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>

            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

=======
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
>>>>>>> 932cfce11a16666a01c4abe2d4254acf14f02241
            <Route
              path="/dashboard"
              element={
                <div className="text-slate-700">
                  Dashboard Route Ready
                </div>
              }
            />
<<<<<<< HEAD

            {/* Parking Module */}

            <Route
              path="/parking/:locationId/slots"
              element={<ParkingSlots />}
/>

            {/* Customer Module */}

=======
            <Route
              path="/parking"
              element={<div className="text-slate-700">Parking Module Route Ready</div>}
            />
>>>>>>> 932cfce11a16666a01c4abe2d4254acf14f02241
            <Route
              path="/bookings"
              element={
                <div className="text-slate-700">
                  Bookings Module Route Ready
                </div>
              }
            />

<<<<<<< HEAD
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
=======
            <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/slots" element={<ManageSlots />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} />}>
              <Route path="/staff" element={<StaffDashboard />} />
              <Route path="/staff/entry-exit" element={<VehicleEntryExit />} />
>>>>>>> 932cfce11a16666a01c4abe2d4254acf14f02241
            </Route>

          </Route>
        </Route>

        {/* ================= FALLBACK ================= */}

        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}
