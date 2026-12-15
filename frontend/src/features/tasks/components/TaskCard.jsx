import { Calendar, CheckCircle2, Clock, Edit2, Trash2 } from 'lucide-react';

const priorityStyles = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-emerald-100 text-emerald-700',
};

const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const isCompleted = task.status === 'Completed';
  const dueDateStr = new Date(task.dueDate).toLocaleDateString();
  const isOverdue = !isCompleted && new Date(task.dueDate) < new Date(new Date().toDateString());

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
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
                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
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
        </div>

        <h3
          className={`mt-3 text-lg font-semibold ${
            isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'
          }`}
        >
          {task.title}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-sm text-slate-600">{task.description}</p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
        <div
          className={`flex items-center gap-1.5 text-xs font-medium ${
            isOverdue ? 'text-red-600' : 'text-slate-500'
          }`}
        >
          <Calendar className="h-3.5 w-3.5" />
          <span>
            Due: {dueDateStr}
            {isOverdue ? ' (Overdue)' : ''}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600"
            title="Edit task"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(task)}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            title="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
