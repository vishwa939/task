import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Download, Users } from 'lucide-react';
import DashboardNavbar from '../../../shared/components/DashboardNavbar';
import { useToast } from '../../../shared/context/ToastContext';
import { exportToCsv } from '../../../shared/utils/exportCsv';
import { useAuth } from '../../auth/context/AuthContext';
import { deleteAdminUser, getAdminUsers, getUserTasksById } from '../api/adminApi';
import UserTable from '../components/UserTable';
import UserTasksModal from '../components/UserTasksModal';

const AdminDashboard = () => {
  const { user: currentUser } = useAuth();
  const { showToast } = useToast();
  const [stats, setStats] = useState({ totalUsers: 0, totalTasks: 0, users: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedUser, setSelectedUser] = useState(null);
  const [userTasks, setUserTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAdminUsers();
      setStats({
        totalUsers: data.totalUsers,
        totalTasks: data.totalTasks,
        users: data.users,
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleDeleteUser = async (targetUser) => {
    if (!window.confirm(`Delete user "${targetUser.name}" and all their tasks?`)) return;
    try {
      await deleteAdminUser(targetUser._id);
      showToast(`Deleted user "${targetUser.name}"`);
      loadUsers();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete user';
      setError(msg);
      showToast(msg, 'error');
    }
  };

  const handleSelectUser = async (user) => {
    setSelectedUser(user);
    setTasksLoading(true);
    try {
      const data = await getUserTasksById(user._id);
      setUserTasks(data.tasks);
    } catch (err) {
      setUserTasks([]);
      showToast(err.response?.data?.message || 'Failed to load user tasks', 'error');
    } finally {
      setTasksLoading(false);
    }
  };

  const handleExportUsersCsv = () => {
    if (!stats.users.length) {
      showToast('No users to export', 'error');
      return;
    }
    const headers = ['Name', 'Email', 'Role', 'TotalTasks', 'PendingTasks', 'CompletedTasks'];
    const rows = stats.users.map((u) => [
      u.name,
      u.email,
      u.role,
      u.totalTasks,
      u.pendingTasks,
      u.completedTasks,
    ]);
    exportToCsv('users_report.csv', headers, rows);
    showToast('Exported users_report.csv');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNavbar />

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
            <p className="text-sm text-slate-600">
              Monitor registered users and click any user to inspect their tasks.
            </p>
          </div>
          <button
            onClick={handleExportUsersCsv}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">Total Users</p>
              <p className="text-2xl font-bold text-slate-900">{stats.totalUsers}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <CheckSquare className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">Total Tasks</p>
              <p className="text-2xl font-bold text-slate-900">{stats.totalTasks}</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
        ) : (
          <UserTable
            users={stats.users}
            currentUserId={currentUser?.id}
            onSelectUser={handleSelectUser}
            onDeleteUser={handleDeleteUser}
          />
        )}
      </motion.main>

      <UserTasksModal
        isOpen={Boolean(selectedUser)}
        onClose={() => setSelectedUser(null)}
        user={selectedUser}
        tasks={userTasks}
        loading={tasksLoading}
      />
    </div>
  );
};

export default AdminDashboard;
