import { Eye, Trash2 } from 'lucide-react';

const UserTable = ({ users, currentUserId, onSelectUser, onDeleteUser }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-6 py-3.5">Name</th>
              <th className="px-6 py-3.5">Email</th>
              <th className="px-6 py-3.5">Role</th>
              <th className="px-6 py-3.5">Total Tasks</th>
              <th className="px-6 py-3.5">Pending</th>
              <th className="px-6 py-3.5">Completed</th>
              <th className="px-6 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((u) => (
              <tr
                key={u._id}
                onClick={() => onSelectUser(u)}
                className="cursor-pointer transition hover:bg-slate-50"
              >
                <td className="px-6 py-4 font-medium text-slate-900">{u.name}</td>
                <td className="px-6 py-4 text-slate-600">{u.email}</td>
                <td className="px-6 py-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${
                      u.role === 'admin'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-indigo-100 text-indigo-700'
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4 font-semibold text-slate-800">{u.totalTasks}</td>
                <td className="px-6 py-4 text-amber-600">{u.pendingTasks}</td>
                <td className="px-6 py-4 text-emerald-600">{u.completedTasks}</td>
                <td className="px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectUser(u);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Tasks</span>
                    </button>
                    {u._id !== currentUserId && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteUser(u);
                        }}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        title="Delete user"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;
