export type TaskPriority = 'baixa' | 'media' | 'alta';

export type TaskFilter = 'todas' | 'pendentes' | 'concluidas';

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: TaskPriority;
  dueDate: string | null;
  completed: boolean;
  createdAt: string;
}