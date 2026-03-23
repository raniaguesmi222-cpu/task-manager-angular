import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskCardComponent } from '../task-card/task-card.component';
import { Task } from '../../models/task.model';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-task-list',
    standalone: true,
    imports: [CommonModule, RouterModule, TaskCardComponent, FormsModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './task-list.component.html',
    styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {
    private taskService = inject(TaskService);
    tasks$ = this.taskService.tasks$;
    searchTerm = '';

    trackByTaskId(index: number, task: Task): number { return task.id; }
    handleComplete(taskId: number): void { this.taskService.markComplete(taskId); }
    handleDelete(taskId: number): void { this.taskService.deleteTask(taskId); }
}
