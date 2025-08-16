import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import html2canvas from 'html2canvas';
import { Task } from 'src/app/models/task';

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.scss']
})
export class TimelineComponent implements OnInit, OnChanges {

   public taskDescs: Task[] = [
    { estado: 'analisis', porcentaje: 14 },
    { estado: 'validacion recursos', porcentaje: 28 },
    { estado: 'en_progreso', porcentaje: 42 },
    { estado: 'en_revision', porcentaje: 56 },
    { estado: 'corrigiendo', porcentaje: 70 },
    { estado: 'entregado', porcentaje: 84 },
    { estado: 'deployado', porcentaje: 100 },
  ];


   @Input() taskDescription: Task = { estado: '', porcentaje: 0 };

  public progressValue: number = 0;
  public progressDescription: string = '';

  ngOnInit(): void {
    console.log('TaskDescription init:', this.taskDescription);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['taskDescription']) {
      this.progressDescription = this.taskDescription?.estado ?? '';
      this.progressValue = this.taskDescription?.porcentaje ?? 0;
      console.log('TaskDescription change:', this.taskDescription);
    }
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
