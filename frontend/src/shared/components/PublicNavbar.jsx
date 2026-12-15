import { Link, useLocation } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';
import { useAuth } from '../../features/auth/context/AuthContext';

const PublicNavbar = () => {
  const { pathname } = useLocation();
  const { user, token } = useAuth();

  const linkClass = (path) =>
    `text-sm font-medium transition-colors ${
      pathname === path ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <CheckSquare className="h-6 w-6 text-indigo-600" />
          <span>TaskFlow</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/" className={linkClass('/')}>
            Home
          </Link>
          <Link to="/about" className={linkClass('/about')}>
            About
          </Link>
          {token && user ? (
            <Link
              to={user.role === 'admin' ? '/admin' : '/dashboard'}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default PublicNavbar;
