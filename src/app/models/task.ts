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
  id: string;
  titulo: string;
  descripcion?: string;
  estado: TaskStatus;
  fechaInicio: string;        // ISO string (ej: '2025-08-15')
  fechaFinEstimada: string;   // ISO string
}