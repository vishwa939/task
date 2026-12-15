import { useEffect, useState } from 'react';
import { CheckSquare, Users } from 'lucide-react';
import DashboardNavbar from '../../../shared/components/DashboardNavbar';
import { getAdminUsers, getUserTasksById } from '../api/adminApi';
import UserTable from '../components/UserTable';
import UserTasksModal from '../components/UserTasksModal';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalTasks: 0, users: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedUser, setSelectedUser] = useState(null);
  const [userTasks, setUserTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(false);

  useEffect(() => {
    const loadUsers = async () => {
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
    };
    loadUsers();
  }, []);

  const handleSelectUser = async (user) => {
    setSelectedUser(user);
    setTasksLoading(true);
    try {
      const data = await getUserTasksById(user._id);
      setUserTasks(data.tasks);
    } catch {
      setUserTasks([]);
    } finally {
      setTasksLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardNavbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
          <p className="text-sm text-slate-600">
            Monitor registered users and click any user to inspect their tasks.
          </p>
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
          <UserTable users={stats.users} onSelectUser={handleSelectUser} />
        )}
      </main>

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
