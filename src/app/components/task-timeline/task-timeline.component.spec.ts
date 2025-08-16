import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskTimelineComponent } from './task-timeline.component';

describe('TaskTimelineComponent', () => {
  let component: TaskTimelineComponent;
  let fixture: ComponentFixture<TaskTimelineComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TaskTimelineComponent]
    });
    fixture = TestBed.createComponent(TaskTimelineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
