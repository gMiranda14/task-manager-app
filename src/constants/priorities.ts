import { TaskPriority } from '../types/task';

interface PriorityMeta {
  label: string;
  color: string;
  order: number;
}

export const priorityMeta: Record<TaskPriority, PriorityMeta> = {
  alta: { label: 'Alta', color: '#E63946', order: 0 },
  media: { label: 'Média', color: '#E76F51', order: 1 },
  baixa: { label: 'Baixa', color: '#2A9D8F', order: 2 },
};

export const priorityOrder: TaskPriority[] = ['alta', 'media', 'baixa'];