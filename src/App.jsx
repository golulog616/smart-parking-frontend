import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}
        {/* feature/customer-module: replace placeholder with Login and add /register */}
        <Route
          path="/login"
          element={
            <div className="min-h-screen flex items-center justify-center bg-slate-100">
              <p className="text-lg font-medium text-slate-700">
                Login Page (To be added by Customer Module)
              </p>
            </div>
          }
        />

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
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route
              path="/dashboard"
              element={<div className="text-slate-700">Dashboard Route Ready</div>}
            />

            {/* feature/parking-data: add Parking pages here */}
            <Route
              path="/parking"
              element={<div className="text-slate-700">Parking Module Route Ready</div>}
            />

            {/* feature/customer-module: add Bookings and Profile pages here */}
            <Route
              path="/bookings"
              element={<div className="text-slate-700">Bookings Module Route Ready</div>}
            />
            <Route
              path="/profile"
              element={<div className="text-slate-700">Profile Route Ready</div>}
            />

            {/* feature/admin-staff-module: ADMIN and STAFF only */}
            <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} />}>
              <Route
                path="/admin"
                element={<div className="text-slate-700">Admin / Staff Module Route Ready</div>}
              />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}