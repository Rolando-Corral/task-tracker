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
    { estado: 'analisis' },
    { estado: 'validacion recursos' },
    { estado: 'en progreso' },
    { estado: 'en revision' },
    { estado: 'corrigiendo' },
    { estado: 'entregado' },
    { estado: 'deployado' },
  ];

  public taskForm = this.fb.group({
    Description: [''],
  });

  public taskDesc: Task = { estado: '' };

  constructor(private fb: FormBuilder) {}

 ngOnInit(): void {
    this.taskForm.get('Description')?.valueChanges.subscribe(value => {
      const objectToSend = this.taskDescs.find(task => task.estado === value);
      this.taskDesc = objectToSend ?? { estado: '' };
    });
  }

}
