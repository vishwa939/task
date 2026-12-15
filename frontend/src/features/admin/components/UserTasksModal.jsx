import { motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { exportToCsv } from '../../../shared/utils/exportCsv';

const UserTasksModal = ({ isOpen, onClose, user, tasks, loading }) => {
  if (!isOpen) return null;

  const handleExport = () => {
    if (!tasks.length) return;
    const headers = ['Title', 'Description', 'DueDate', 'Priority', 'Status'];
    const rows = tasks.map((t) => [
      t.title,
      t.description,
      new Date(t.dueDate).toISOString().slice(0, 10),
      t.priority,
      t.status,
    ]);
    const safeName = (user?.name || 'user').toLowerCase().replace(/\s+/g, '_');
    exportToCsv(`${safeName}_tasks.csv`, headers, rows);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{user?.name}&apos;s Tasks</h2>
            <p className="text-xs text-slate-500">{user?.email}</p>
          </div>
          <div className="flex items-center gap-2">
            {tasks.length > 0 && (
              <button
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-6">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-16 animate-pulse rounded-xl bg-slate-200" />
              ))}
            </div>
          ) : !tasks.length ? (
            <p className="py-8 text-center text-sm text-slate-500">
              This user has not created any tasks yet.
            </p>
          ) : (
            <div className="space-y-3">
              {tasks.map((t) => (
                <div
                  key={t._id}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">{t.title}</h3>
                    <p className="text-xs text-slate-600">{t.description}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Due: {new Date(t.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {t.priority}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        t.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default UserTasksModal;
