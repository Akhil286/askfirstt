'use client';

import { useEffect, useState } from 'react';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import FilterButtons from '@/components/FilterButtons';
import { useTaskStore } from '@/store/taskStore';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const tasks = useTaskStore((state) => state.tasks);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const doneCount = tasks.filter((task) => task.status === 'done').length;
  const pendingCount = tasks.length - doneCount;
  const completion = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  if (!isMounted) {
    return null;
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div className="absolute left-[-10rem] top-[-10rem] h-80 w-80 rounded-full bg-cyan-400/14 blur-3xl" />
      <div className="absolute bottom-[-10rem] right-[-8rem] h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 lg:gap-8">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100">
                Task workspace
              </div>
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Manage your work with clarity and momentum.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Capture priorities, monitor completion, and keep every update in local storage with a clean, focused workflow.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  Prioritized task capture
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  Simple status filters
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  Automatic local persistence
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[360px] lg:max-w-[420px]">
              <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Total</p>
                <p className="mt-2 text-3xl font-semibold text-white">{tasks.length}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Done</p>
                <p className="mt-2 text-3xl font-semibold text-emerald-300">{doneCount}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/35 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Pending</p>
                <p className="mt-2 text-3xl font-semibold text-amber-300">{pendingCount}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="rounded-3xl border border-white/10 bg-slate-950/35 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between text-sm text-slate-300">
                <span>Completion</span>
                <span>{completion}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-400 transition-all duration-500"
                  style={{ width: `${completion}%` }}
                />
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/35 p-4 sm:p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Workspace note</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Everything here is designed to stay lightweight, readable, and easy to use during a real workflow.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-white/94 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.24)] ring-1 ring-white/20 backdrop-blur-xl sm:p-6 lg:p-8">
          <TaskForm />

          <div className="my-6 h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent" />

          <FilterButtons />

          <TaskList />
        </section>

        <footer className="pb-4 text-center text-sm text-slate-300">
          Tasks are saved automatically in this browser.
        </footer>
      </div>
    </main>
  );
}
