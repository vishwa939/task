import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Download, ListTodo, Plus } from 'lucide-react';
import DashboardNavbar from '../../../shared/components/DashboardNavbar';
import Toast from '../../../shared/components/Toast';
import { createTask, deleteTask, getTasks, updateTask } from '../api/taskApi';
import TaskFilters from '../components/TaskFilters';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

const UserDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    dueFilter: '',
    sortBy: 'createdAt',
    order: 'desc',
    page: 1,
    limit: 6,
  });
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState({ totalTasks: 0, pendingTasks: 0, completedTasks: 0 });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const loadTasks = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    setError('');
    try {
      const data = await getTasks(filters);
      setTasks(data.tasks);
      setTotalPages(data.totalPages || 1);
      if (data.stats) setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleSaveTask = async (formData) => {
    setSubmitting(true);
    setError('');
    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
        setToast({ type: 'success', message: 'Task updated successfully' });
      } else {
        await createTask(formData);
        setToast({ type: 'success', message: 'Task created successfully' });
      }
      setIsFormOpen(false);
      setEditingTask(null);
      loadTasks(true);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save task';
      setError(msg);
      setToast({ type: 'error', message: msg });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (task) => {
    const nextStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
    try {
      await updateTask(task._id, { status: nextStatus });
      setToast({ type: 'success', message: `Marked as ${nextStatus}` });
      loadTasks(true);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update status';
      setError(msg);
      setToast({ type: 'error', message: msg });
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await deleteTask(task._id);
      setToast({ type: 'success', message: 'Task deleted' });
      if (tasks.length === 1 && filters.page > 1) {
        setFilters((f) => ({ ...f, page: f.page - 1 }));
      } else {
        loadTasks(true);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete task';
      setError(msg);
      setToast({ type: 'error', message: msg });
    }
  };

  const handleExportCSV = () => {
    if (!tasks.length) {
      setToast({ type: 'error', message: 'No tasks to export' });
      return;
    }
    const headers = ['Title', 'Description', 'DueDate', 'Priority', 'Status'];
    const rows = tasks.map((t) => [
      `"${t.title.replace(/"/g, '""')}"`,
      `"${t.description.replace(/"/g, '""')}"`,
      new Date(t.dueDate).toISOString().slice(0, 10),
      t.priority,
      t.status,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tasks.csv';
    a.click();
    URL.revokeObjectURL(url);
    setToast({ type: 'success', message: 'Exported tasks.csv' });
  };

  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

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
            <h1 className="text-2xl font-bold text-slate-900">My Tasks</h1>
            <p className="text-sm text-slate-600">Manage, filter, and track your daily tasks.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <Download className="h-4 w-4" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={() => {
                setEditingTask(null);
                setIsFormOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              <span>Add Task</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <ListTodo className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">Total Tasks</p>
              <p className="text-2xl font-bold text-slate-900">{stats.totalTasks}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">Pending</p>
              <p className="text-2xl font-bold text-amber-600">{stats.pendingTasks}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase text-slate-500">Completed</p>
              <p className="text-2xl font-bold text-emerald-600">{stats.completedTasks}</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <TaskFilters
          filters={filters}
          onChange={(nextFilters) => setFilters({ ...nextFilters, page: 1 })}
        />

        <TaskList
          tasks={tasks}
          loading={loading}
          onEdit={(task) => {
            setEditingTask(task);
            setIsFormOpen(true);
          }}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />

        {totalPages > 1 && (
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
            <button
              onClick={() => setFilters((f) => ({ ...f, page: Math.max(1, f.page - 1) }))}
              disabled={filters.page <= 1}
              className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="font-medium text-slate-600">
              Page {filters.page} of {totalPages}
            </span>
            <button
              onClick={() => setFilters((f) => ({ ...f, page: Math.min(totalPages, f.page + 1) }))}
              disabled={filters.page >= totalPages}
              className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </motion.main>

      <TaskForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingTask(null);
        }}
        onSubmit={handleSaveTask}
        initialData={editingTask}
        submitting={submitting}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default UserDashboard;
