import { create } from 'zustand';
import { User, DiaryEntry, Task, Page, TaskFilter } from '@/types';

const API_URL = 'http://localhost:9090/api';

interface AppState {
  isAuthenticated: boolean;
  user: User | null;
  currentPage: Page;
  diaryEntries: DiaryEntry[];
  tasks: Task[];
  taskFilter: TaskFilter;
  
  showDiaryModal: boolean;
  showTaskModal: boolean;
  showDeleteModal: boolean;
  editingEntry: DiaryEntry | null;
  editingTask: Task | null;
  deletingItem: { type: 'diary' | 'task'; id: string } | null;
  
  login: (email: string, password: string) => Promise<boolean>;
  register: (fullName: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  setCurrentPage: (page: Page) => void;
  
  fetchEntries: () => Promise<void>;
  saveEntry: (entry: Omit<DiaryEntry, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateEntry: (id: string, entry: Partial<DiaryEntry>) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  
  fetchTasks: () => Promise<void>;
  saveTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<void>;
  updateTask: (id: string, task: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskComplete: (id: string) => void;
  setTaskFilter: (filter: TaskFilter) => void;
  
  openDiaryModal: (entry?: DiaryEntry) => void;
  closeDiaryModal: () => void;
  openTaskModal: (task?: Task) => void;
  closeTaskModal: () => void;
  openDeleteModal: (type: 'diary' | 'task', id: string) => void;
  closeDeleteModal: () => void;
  confirmDelete: () => Promise<void>;
}

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : '',
  };
};

export const useAppStore = create<AppState>((set, get) => ({
  isAuthenticated: !!localStorage.getItem('token'),
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  currentPage: localStorage.getItem('token') ? 'dashboard' : 'auth',
  diaryEntries: [],
  tasks: [],
  taskFilter: 'all',
  
  showDiaryModal: false,
  showTaskModal: false,
  showDeleteModal: false,
  editingEntry: null,
  editingTask: null,
  deletingItem: null,
  
  login: async (email, password) => {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error('Login failed');
      
      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ id: data.userId, email: data.email, fullName: data.fullName }));
      
      set({
        isAuthenticated: true,
        user: { id: data.userId, email: data.email, fullName: data.fullName },
        currentPage: 'dashboard',
      });
      
      get().fetchEntries();
      get().fetchTasks();
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  },
  
  register: async (fullName, email, password) => {
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, password }),
      });
      
      if (!res.ok) {
        const text = await res.text();
        alert(`Registration Error: ${res.status} ${res.statusText}\n${text}`);
        return false;
      }
      
      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ id: data.userId, email: data.email, fullName: data.fullName }));
      
      set({
        isAuthenticated: true,
        user: { id: data.userId, email: data.email, fullName: data.fullName },
        currentPage: 'dashboard',
      });
      return true;
    } catch (error) {
      console.error(error);
      alert(`Network/CORS Error: ${error}`);
      return false;
    }
  },
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({
      isAuthenticated: false,
      user: null,
      currentPage: 'auth',
      diaryEntries: [],
      tasks: [],
    });
  },
  
  setCurrentPage: (page) => set({ currentPage: page }),
  
  fetchEntries: async () => {
    try {
      const res = await fetch(`${API_URL}/diary`, { headers: getHeaders() });
      if (res.ok) {
        const data = await res.json();
        set({ diaryEntries: data });
      }
    } catch (error) { console.error(error); }
  },
  
  saveEntry: async (entry) => {
    try {
      const res = await fetch(`${API_URL}/diary`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(entry),
      });
      if (res.ok) {
        await get().fetchEntries();
        set({ showDiaryModal: false, editingEntry: null });
      }
    } catch (error) { console.error(error); }
  },
  
  updateEntry: async (id, entry) => {
    // Optimistic Update
    const originalEntries = get().diaryEntries;
    const updatedEntries = originalEntries.map(e => 
      e.id === id ? { ...e, ...entry } : e
    );
    set({ diaryEntries: updatedEntries as DiaryEntry[], showDiaryModal: false, editingEntry: null });

    try {
      const res = await fetch(`${API_URL}/diary/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(entry),
      });
      
      if (!res.ok) {
        throw new Error('Failed to update entry');
      }
      // Ideally update with server response to ensure consistency, but for speed we confirm it worked.
      // const updatedData = await res.json();
      // set(state => ({ diaryEntries: state.diaryEntries.map(e => e.id === id ? updatedData : e) }));
    } catch (error) { 
      console.error(error);
      set({ diaryEntries: originalEntries }); // Revert on failure
      const { openDiaryModal } = get();
      // Re-open modal or alert user? For now just revert.
      alert('Failed to save changes. Please try again.');
    }
  },
  
  deleteEntry: async (id) => {
    try {
      await fetch(`${API_URL}/diary/${id}`, { method: 'DELETE', headers: getHeaders() });
      set(state => ({ diaryEntries: state.diaryEntries.filter(e => e.id !== id) }));
    } catch (error) { console.error(error); }
  },
  
  fetchTasks: async () => {
    try {
      const res = await fetch(`${API_URL}/tasks`, { headers: getHeaders() });
      if (res.ok) {
        set({ tasks: await res.json() });
      }
    } catch (error) { console.error(error); }
  },
  
  saveTask: async (task) => {
    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(task),
      });
      if (res.ok) {
        await get().fetchTasks();
        set({ showTaskModal: false, editingTask: null });
      }
    } catch (error) { console.error(error); }
  },
  
  updateTask: async (id, task) => {
    // Optimistic Update
    const originalTasks = get().tasks;
    const updatedTasks = originalTasks.map(t => 
      t.id === id ? { ...t, ...task } : t
    );
    set({ tasks: updatedTasks as Task[], showTaskModal: false, editingTask: null });

    try {
      const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify(task),
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Server responded with ${res.status}: ${errorText}`);
      }
    } catch (error) { 
      console.error(error);
      set({ tasks: originalTasks }); // Revert on failure
      alert(`Failed to update task: ${error}`);
    }
  },
  
  deleteTask: async (id) => {
    try {
      await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE', headers: getHeaders() });
      set(state => ({ tasks: state.tasks.filter(t => t.id !== id) }));
    } catch (error) { console.error(error); }
  },
  
  toggleTaskComplete: async (id) => {
    const tasks = get().tasks;
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) return;

    // Optimistic Update: Update UI immediately
    const updatedTasks = [...tasks];
    const newCompletedStatus = !updatedTasks[taskIndex].completed;
    updatedTasks[taskIndex] = { ...updatedTasks[taskIndex], completed: newCompletedStatus };
    set({ tasks: updatedTasks });

    // Sync with backend
    try {
      await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify({ completed: newCompletedStatus }),
      });
      // We don't need to re-fetch here if we trust our optimistic update, 
      // but strictly speaking we could. explicit fetchTasks call might be safer but slower.
      // Given the user wants it fast, we stick to optimistic. 
      // If error, ideally we revert, but for now this is sufficient.
    } catch (error) {
      console.error('Failed to update task', error);
      // Revert on error (optional but recommended)
      set({ tasks: tasks }); // Revert to old state
    }
  },
  
  setTaskFilter: (filter) => set({ taskFilter: filter }),
  
  openDiaryModal: (entry) => set({ showDiaryModal: true, editingEntry: entry || null }),
  closeDiaryModal: () => set({ showDiaryModal: false, editingEntry: null }),
  openTaskModal: (task) => set({ showTaskModal: true, editingTask: task || null }),
  closeTaskModal: () => set({ showTaskModal: false, editingTask: null }),
  openDeleteModal: (type, id) => set({ showDeleteModal: true, deletingItem: { type, id } }),
  closeDeleteModal: () => set({ showDeleteModal: false, deletingItem: null }),
  
  confirmDelete: async () => {
    const { deletingItem, deleteEntry, deleteTask } = get();
    if (!deletingItem) return;
    
    if (deletingItem.type === 'diary') {
      await deleteEntry(deletingItem.id);
    } else {
      await deleteTask(deletingItem.id);
    }
    
    set({ showDeleteModal: false, deletingItem: null });
  },
}));
