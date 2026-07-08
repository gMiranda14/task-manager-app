export function formatDateToBR(isoDate: string | null): string {
  if (!isoDate) {
    return 'Sem prazo';
  }
  const date = new Date(isoDate);
  return date.toLocaleDateString('pt-BR');
}

export function isOverdue(isoDate: string | null, completed: boolean): boolean {
  if (!isoDate || completed) {
    return false;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(isoDate);
  dueDate.setHours(0, 0, 0, 0);
  return dueDate.getTime() < today.getTime();
}