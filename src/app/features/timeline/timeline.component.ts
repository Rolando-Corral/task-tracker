import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import html2canvas from 'html2canvas';
import { Estado, Task } from 'src/app/models/task';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.scss']
})
export class TimelineComponent implements OnChanges {

  @Input() tasks: Task[] = [];
  @Input() currentTask: Task = { estado: Estado.analisis };

  public activeIndex: number = - 1;

  ngOnChanges(): void {
    this.activeIndex = this.tasks.findIndex(t => t.estado === this.currentTask.estado);
  }

  // Exportar como PNG
  exportToPNG() {
    const element = document.getElementById('timeline');
    if (!element) {
      alert('No se pudo encontrar el elemento');
      return
    };
    html2canvas(element).then((canvas: { toDataURL: (arg0: string) => string; }) => {
      const link = document.createElement('a');
      link.download = 'timeline.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }
}
