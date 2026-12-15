import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Edit2, Trash2 } from 'lucide-react';

const priorityStyles = {
  High: 'bg-red-50 text-red-700 ring-1 ring-red-200',
  Medium: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Low: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
};

const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const isCompleted = task.status === 'Completed';
  const dueDateStr = new Date(task.dueDate).toLocaleDateString();
  const isOverdue = !isCompleted && new Date(task.dueDate) < new Date(new Date().toDateString());

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:border-slate-300 hover:shadow-md sm:flex-row sm:items-center"
    >
      <div className="min-w-0 flex-1">
        <h3
          className={`truncate text-base font-semibold ${
            isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'
          }`}
        >
          {task.title}
        </h3>
        <p className="mt-0.5 line-clamp-1 text-sm text-slate-500">{task.description}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            priorityStyles[task.priority] || priorityStyles.Medium
          }`}
        >
          {task.priority}
        </span>

        <button
          onClick={() => onToggleStatus(task)}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition ${
            isCompleted
              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100'
              : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 hover:bg-amber-100'
          }`}
          title="Click to toggle status"
        >
          {isCompleted ? (
            <CheckCircle2 className="h-3.5 w-3.5" />
          ) : (
            <Clock className="h-3.5 w-3.5" />
          )}
          <span>{task.status}</span>
        </button>

        <div
          className={`flex items-center gap-1 text-xs font-medium ${
            isOverdue ? 'text-red-600' : 'text-slate-500'
          }`}
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>
            {dueDateStr}
            {isOverdue ? ' (Overdue)' : ''}
          </span>
        </div>

        <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
          <button
            onClick={() => onEdit(task)}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-indigo-600"
            title="Edit task"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(task)}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            title="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;
