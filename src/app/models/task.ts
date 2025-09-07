export enum Estado {
analisis = 'Análisis',
validacionRecursos = 'Validación de Recursos',
enProgreso = 'En Progreso',
enRevision = 'En Revisión',
corrigiendo = 'Corrigiendo',
entregado = 'Entregado',
deployado = 'Deployado'
}

export interface Task {
  estado: Estado;
}