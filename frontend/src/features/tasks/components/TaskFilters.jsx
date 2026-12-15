import { Search } from 'lucide-react';

const TaskFilters = ({ filters, onChange }) => {
  const statuses = ['All', 'Pending', 'Completed'];

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          placeholder="Search tasks by title or description..."
          className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg bg-slate-100 p-1">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => onChange({ ...filters, status: st === 'All' ? '' : st })}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                (filters.status || 'All') === st
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <select
          value={filters.priority}
          onChange={(e) => onChange({ ...filters, priority: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          value={filters.dueFilter}
          onChange={(e) => onChange({ ...filters, dueFilter: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="">All Dates</option>
          <option value="today">Due Today</option>
          <option value="week">This Week</option>
          <option value="overdue">Overdue</option>
        </select>

        <select
          value={`${filters.sortBy}:${filters.order}`}
          onChange={(e) => {
            const [sortBy, order] = e.target.value.split(':');
            onChange({ ...filters, sortBy, order });
          }}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
        >
          <option value="createdAt:desc">Newest First</option>
          <option value="dueDate:asc">Due Date (Soonest)</option>
          <option value="dueDate:desc">Due Date (Latest)</option>
        </select>
      </div>
    </div>
  );
};

export default TaskFilters;
