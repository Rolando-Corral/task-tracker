import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TASK_STATUSES, TaskStatus } from './models/task';
import { TaskTimelineComponent } from './components/task-timeline/task-timeline.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskTimelineComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  statuses = TASK_STATUSES;

  task = signal<Task>({
    id: '1',
    titulo: 'Tarea de ejemplo',
    descripcion: 'Descripción de la tarea',
    estado: this.statuses[6],
    fechaInicio: '2025-08-15',
    fechaFinEstimada: '2025-08-20'
  });

  onEstadoChange({ e }: { e: Event; }) {
    const newStatus = (e.target as HTMLSelectElement).value as TaskStatus;
    this.task.mutate(t => t.estado = newStatus);
  }

  humanize(s: string): string {
    return s
      .replace('validacion_recursos', 'validación de recursos')
      .replace('en_progreso', 'en progreso')
      .replace('en_revision', 'en revisión')
      .replace('deployado', 'deployado')
      .replace('analisis', 'análisis')
      .replace('corrigiendo', 'corrigiendo')
      .replace('bloqueado', 'bloqueado')
      .replace(/_/g, ' ');
  }
}
