import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'pending' | 'done';
export type Filter = 'All' | 'Pending' | 'Done';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  status: Status;
  createdAt: number;
}

interface TaskStore {
  tasks: Task[];
  activeFilter: Filter;
  addTask: (title: string, priority: Priority) => void;
  toggleDone: (id: string) => void;
  setFilter: (filter: Filter) => void;
  getFilteredTasks: () => Task[];
  deleteTask: (id: string) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      activeFilter: 'All',

      addTask: (title: string, priority: Priority) => {
        const newTask: Task = {
          id: Date.now().toString(),
          title,
          priority,
          status: 'pending',
          createdAt: Date.now(),
        };
        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      toggleDone: (id: string) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, status: task.status === 'pending' ? 'done' : 'pending' }
              : task
          ),
        }));
      },

      deleteTask: (id: string) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }));
      },

      setFilter: (filter: Filter) => {
        set({ activeFilter: filter });
      },

      getFilteredTasks: () => {
        const state = get();
        const { tasks, activeFilter } = state;

        if (activeFilter === 'All') return tasks;
        if (activeFilter === 'Pending') return tasks.filter((t) => t.status === 'pending');
        if (activeFilter === 'Done') return tasks.filter((t) => t.status === 'done');

        return tasks;
      },
    }),
    {
      name: 'task-manager-store',
    }
  )
);
