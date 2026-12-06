import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'User';
  const userRole = localStorage.getItem('role') || '';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  return (
    <header className="h-16 bg-slate-900 text-white px-6 flex items-center justify-between shadow">
      <Link to="/dashboard" className="flex items-center gap-2 text-lg font-bold">
        <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded text-sm">
          P
        </span>
        <span>Smart Parking</span>
      </Link>

      <div className="flex items-center gap-5">
        <Link
          to="/profile"
          className="text-sm text-slate-200 hover:text-white transition"
        >
          {userName} {userRole ? `(${userRole})` : ''}
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-3.5 py-1.5 rounded cursor-pointer transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
}