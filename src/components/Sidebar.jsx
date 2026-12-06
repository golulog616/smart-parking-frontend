import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const userRole = localStorage.getItem('role');

  const linkClass = ({ isActive }) =>
    `block px-4 py-2.5 rounded-md text-sm font-medium transition ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-slate-700 hover:bg-slate-200'
    }`;

  return (
    <aside className="w-60 bg-slate-100 border-r border-slate-200 min-h-[calc(100vh-4rem)] p-4">
      <nav className="space-y-1.5">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/parking" className={linkClass}>
          Parking Slots
        </NavLink>
        <NavLink to="/bookings" className={linkClass}>
          Bookings
        </NavLink>

        {(userRole === 'ADMIN' || userRole === 'STAFF') && (
          <NavLink to="/admin" className={linkClass}>
            Admin / Staff
          </NavLink>
        )}
      </nav>
    </aside>
  );
}