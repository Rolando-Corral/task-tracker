import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimelineComponent } from './features/timeline/timeline.component';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Estado, Task } from './models/task';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TimelineComponent, ReactiveFormsModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  public taskDescs: Task[] = [
    { estado: Estado.analisis },
    { estado: Estado.validacionRecursos },
    { estado: Estado.enProgreso },
    { estado: Estado.enRevision },
    { estado: Estado.corrigiendo },
    { estado: Estado.entregado },
    { estado: Estado.deployado },
  ];

  public taskForm = this.fb.group({
    Description: [''],
  });

  public taskDesc: Task = { estado: Estado.analisis };

  constructor(private fb: FormBuilder) {}

 ngOnInit(): void {
    this.taskForm.get('Description')?.valueChanges.subscribe(value => {
      const objectToSend = this.taskDescs.find(task => task.estado.toString() === value);
      this.taskDesc = objectToSend ?? { estado: Estado.analisis };
    });
  }

}
