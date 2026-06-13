'use client';

import { useState } from 'react';
import { useTaskStore, type Priority } from '@/store/taskStore';

export default function TaskForm() {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('Low');
  const addTask = useTaskStore((state) => state.addTask);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() === '') {
      alert('Please enter a task title');
      return;
    }
    addTask(title, priority);
    setTitle('');
    setPriority('Low');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900">
          Create a task
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Capture the next thing you need to finish and assign its priority.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_180px_auto] md:items-end">
        <input
          type="text"
          placeholder="e.g. Wire the filter controls"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="min-h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-200/60"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="min-h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-200/60"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-800 active:translate-y-0"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}
