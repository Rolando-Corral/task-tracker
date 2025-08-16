import { Component, ElementRef, Input, ViewChild, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as htmlToImage from 'html-to-image';
import { Task, TASK_STATUSES } from 'src/app/models/task';
import html2canvas from 'html2canvas';

interface TimelineEvent {
  date: string;
  title: string;
  state: string; // agregado para filtrar
}


@Component({
  selector: 'app-task-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-timeline.component.html',
  styleUrls: ['./task-timeline.component.scss']
})



export class TaskTimelineComponent {
  @Input() task: Task | null = null;
  @ViewChild('timelineRef') timelineRef!: ElementRef<HTMLElement>;

  statuses = TASK_STATUSES;

  currentIndex = computed(() => {
    if (!this.task) return -1;
    return this.statuses.indexOf(this.task.estado);
  });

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

  async exportAsPng() {
    const node = this.timelineRef?.nativeElement;
    if (!node) return;

    // Aumenta la nitidez del PNG exportado
    const dataUrl = await htmlToImage.toPng(node, {
      backgroundColor: '#ffffff',
      pixelRatio: 2,
      cacheBust: true,
    });

    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `timeline-${this.task?.id ?? 'tarea'}.png`;
    a.click();
  }

  // Lista de estados disponibles
  states = ['Todo', 'En proceso', 'Completado', 'Pendiente'];

  // Estado seleccionado
  selectedState = 'Todo';

  // Eventos con estado
  events: TimelineEvent[] = [
    { date: '2024-01-01', title: 'Inicio del proyecto', state: 'Completado' },
    { date: '2024-02-15', title: 'Primer entrega', state: 'En proceso' },
    { date: '2024-03-10', title: 'Revisión interna', state: 'Pendiente' },
    { date: '2024-04-20', title: 'Entrega final', state: 'Completado' }
  ];

  // Filtrado dinámico
  get filteredEvents() {
    if (this.selectedState === 'Todo') return this.events;
    return this.events.filter(e => e.state === this.selectedState);
  }

  // Exportar como PNG
  exportToPNG() {
    const element = document.getElementById('timeline');
    if (!element) return;
    html2canvas(element).then((canvas: { toDataURL: (arg0: string) => string; }) => {
      const link = document.createElement('a');
      link.download = 'timeline.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }
}
