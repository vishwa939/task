import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckSquare, KeyRound, LogOut, Shield, User } from 'lucide-react';
import { useAuth } from '../../features/auth/context/AuthContext';
import ChangePasswordModal from '../../features/auth/components/ChangePasswordModal';

const DashboardNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isPwOpen, setIsPwOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-slate-900"
        >
          <CheckSquare className="h-6 w-6 text-indigo-600" />
          <span>TaskFlow</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm sm:flex">
            {user?.role === 'admin' ? (
              <Shield className="h-4 w-4 text-purple-600" />
            ) : (
              <User className="h-4 w-4 text-indigo-600" />
            )}
            <span className="font-medium text-slate-800">{user?.name}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-semibold uppercase ${
                user?.role === 'admin'
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-indigo-100 text-indigo-700'
              }`}
            >
              {user?.role}
            </span>
          </div>

          <button
            onClick={() => setIsPwOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            title="Change Password"
          >
            <KeyRound className="h-4 w-4" />
            <span className="hidden sm:inline">Password</span>
          </button>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <ChangePasswordModal isOpen={isPwOpen} onClose={() => setIsPwOpen(false)} />
    </header>
  );
};

export default DashboardNavbar;
