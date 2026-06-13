'use client';

import { useTaskStore, type Filter } from '@/store/taskStore';

const filters: Filter[] = ['All', 'Pending', 'Done'];

export default function FilterButtons() {
  const { activeFilter, setFilter } = useTaskStore((state) => ({
    activeFilter: state.activeFilter,
    setFilter: state.setFilter,
  }));

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      <span className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">
        Filter
      </span>
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setFilter(filter)}
          className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
            activeFilter === filter
              ? 'border-slate-900 bg-slate-900 text-white shadow-lg shadow-slate-900/15'
              : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
