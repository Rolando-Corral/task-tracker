import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineComponent } from './features/timeline/timeline.component';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Task } from './models/task';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TimelineComponent, ReactiveFormsModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

   public taskDescs: Task[] = [
    { estado: 'analisis', porcentaje: 14 },
    { estado: 'validacion recursos', porcentaje: 28 },
    { estado: 'en_progreso', porcentaje: 42 },
    { estado: 'en_revision', porcentaje: 56 },
    { estado: 'corrigiendo', porcentaje: 70 },
    { estado: 'entregado', porcentaje: 84 },
    { estado: 'deployado', porcentaje: 100 },
  ];

  public taskForm = this.fb.group({
    Description: [''],
  });

  public taskDesc: Task = { estado: '', porcentaje: 0 };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Reacciona a los cambios del select
    this.taskForm.get('Description')?.valueChanges.subscribe(value => {
      const objectToSend = this.taskDescs.find(task => task.estado === value);
      this.taskDesc = objectToSend ?? { estado: '', porcentaje: 0 };
      console.log('Nuevo estado seleccionado:', this.taskDesc);
    });
  }

}
