import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';

@Component({
    selector: 'app-task-detail',
    standalone: true,
    imports: [CommonModule, RouterModule, TimeAgoPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './task-detail.component.html',
    styleUrls: ['./task-detail.component.scss']
})
export class TaskDetailComponent implements OnInit {
    task?: Task;

    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private taskService = inject(TaskService);

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.task = this.taskService.getTaskById(id);
    }

    goBack(): void { this.router.navigate(['/tasks']); }

    toggleComplete(): void {
        if (this.task) {
            this.taskService.markComplete(this.task.id);
            this.task = this.taskService.getTaskById(this.task.id);
        }
    }

    deleteTask(): void {
        if (this.task) {
            this.taskService.deleteTask(this.task.id);
            this.router.navigate(['/tasks']);
        }
    }
}
