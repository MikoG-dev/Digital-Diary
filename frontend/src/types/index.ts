export interface User {
  id: string;
  email: string;
  fullName: string;
}

export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 1 | 2 | 3 | 4 | 5;
  completed: boolean;
  createdAt: string;
}

export type TaskFilter = 'all' | 'upcoming' | 'overdue' | 'completed';

export type Page = 'auth' | 'dashboard' | 'diary' | 'tasks';
