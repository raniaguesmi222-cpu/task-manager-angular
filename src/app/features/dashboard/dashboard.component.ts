import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskService } from '../tasks/services/task.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    private taskService = inject(TaskService);

    tasks$ = this.taskService.tasks$;
    pendingTasks$ = this.taskService.pendingTasks$;
    completedCount$ = this.taskService.completedCount$;

    trackByTaskId(index: number, task: any): number {
        return task.id;
    }
}
