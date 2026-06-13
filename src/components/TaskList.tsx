'use client';

import { useTaskStore } from '@/store/taskStore';

const priorityColors = {
  Low: 'bg-blue-100 text-blue-800',
  Medium: 'bg-yellow-100 text-yellow-800',
  High: 'bg-red-100 text-red-800',
};

const statusColors = {
  pending: 'text-gray-600',
  done: 'line-through text-gray-400',
};

export default function TaskList() {
  const { tasks, activeFilter, toggleDone, deleteTask, getFilteredTasks } = useTaskStore(
    (state) => ({
      tasks: state.tasks,
      activeFilter: state.activeFilter,
      toggleDone: state.toggleDone,
      deleteTask: state.deleteTask,
      getFilteredTasks: state.getFilteredTasks,
    })
  );

  const filteredTasks = getFilteredTasks();

  return (
    <div>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900 sm:text-2xl">
            Your tasks
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Showing {filteredTasks.length} item{filteredTasks.length === 1 ? '' : 's'}
          </p>
        </div>
        <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          {activeFilter}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/80 p-10 text-center text-slate-500">
          <p className="font-medium text-slate-700">No tasks found.</p>
          <p className="mt-2 text-sm">
            {activeFilter !== 'All'
              ? 'Try switching the filter or add a new task.'
              : 'Add your first task to get started.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`group flex flex-col gap-4 rounded-3xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:gap-5 ${
                task.status === 'done'
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <input
                type="checkbox"
                checked={task.status === 'done'}
                onChange={() => toggleDone(task.id)}
                className="h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 text-cyan-500 focus:ring-cyan-400"
              />
              <div className="min-w-0 flex-1">
                <p className={`truncate text-base font-semibold sm:text-lg ${statusColors[task.status]}`}>
                  {task.title}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Mark complete when the work is done and the item disappears from pending views.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                    priorityColors[task.priority]
                  }`}
                >
                  {task.priority}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                    task.status === 'done'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {task.status === 'done' ? 'Done' : 'Pending'}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
