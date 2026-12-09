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
          <div className="pt-3 mt-3 border-t border-slate-200 space-y-1.5">
            <p className="px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Operations
            </p>
            {userRole === 'ADMIN' && (
              <>
                <NavLink to="/admin" end className={linkClass}>
                  Admin Dashboard
                </NavLink>
                <NavLink to="/admin/slots" className={linkClass}>
                  Manage Slots
                </NavLink>
              </>
            )}
            <NavLink to="/staff" end className={linkClass}>
              Staff Dashboard
            </NavLink>
            <NavLink to="/staff/entry-exit" className={linkClass}>
              Vehicle Entry / Exit
            </NavLink>
          </div>
        )}
      </nav>
    </aside>
  );
}
