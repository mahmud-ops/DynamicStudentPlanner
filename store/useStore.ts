import { create } from 'zustand';

export interface Task {
  id: string;
  title: string;
  isTimed: boolean;
  time?: string; // Format: "HH:MM AM/PM"
  isComplete: boolean;
  isUrgent: boolean;
  createdAt: Date;
}

interface AppState {
  count: number;
  increment: () => void;
  decrement: () => void;
  tasks: Task[];
  isEditMode: boolean;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleEditMode: () => void;
  toggleTaskComplete: (id: string) => void;
  setUrgentTask: (id: string, isUrgent: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  tasks: [],
  isEditMode: false,
  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date(),
    }].sort((a, b) => {
      if (a.isTimed && b.isTimed && a.time && b.time) {
        return new Date(`2000-01-01 ${a.time}`).getTime() - new Date(`2000-01-01 ${b.time}`).getTime();
      }
      if (a.isTimed && !b.isTimed) return -1;
      if (!a.isTimed && b.isTimed) return 1;
      return a.createdAt.getTime() - b.createdAt.getTime();
    })
  })),
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ).sort((a, b) => {
      if (a.isTimed && b.isTimed && a.time && b.time) {
        return new Date(`2000-01-01 ${a.time}`).getTime() - new Date(`2000-01-01 ${b.time}`).getTime();
      }
      if (a.isTimed && !b.isTimed) return -1;
      if (!a.isTimed && b.isTimed) return 1;
      return a.createdAt.getTime() - b.createdAt.getTime();
    })
  })),
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(task => task.id !== id)
  })),
  toggleEditMode: () => set((state) => ({ isEditMode: !state.isEditMode })),
  toggleTaskComplete: (id) => set((state) => ({
    tasks: state.tasks.map(task => 
      task.id === id ? { ...task, isComplete: !task.isComplete } : task
    )
  })),
  setUrgentTask: (id, isUrgent) => set((state) => ({
    tasks: state.tasks.map(task => 
      task.id === id ? { ...task, isUrgent } : task
    )
  })),
}));
