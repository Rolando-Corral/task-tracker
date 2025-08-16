export const TASK_STATUSES = [
  'analisis',
  'validacion_recursos',
  'en_progreso',
  'bloqueado',
  'en_revision',
  'corrigiendo',
  'entregado',
  'deployado',
] as const;

export type TaskStatus = typeof TASK_STATUSES[number];

export interface Task {
  estado: string;
  porcentaje: number;
}