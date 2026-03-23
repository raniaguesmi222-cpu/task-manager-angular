import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    FormBuilder, FormGroup, FormArray, Validators,
    AbstractControl, ReactiveFormsModule
} from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
    selector: 'app-task-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './task-form.component.html',
    styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent {
    taskForm: FormGroup;
    priorities = ['low', 'medium', 'high'];

    private fb = inject(FormBuilder);
    private taskService = inject(TaskService);
    private router = inject(Router);

    constructor() {
        this.taskForm = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
            description: ['', Validators.maxLength(500)],
            priority: ['medium', Validators.required],
            dueDate: [null, [Validators.required, this.futureDateValidator]],
            tags: this.fb.array([])
        });
    }

    get tags(): FormArray { return this.taskForm.get('tags') as FormArray; }
    addTag(): void { this.tags.push(this.fb.control('', [Validators.required, Validators.minLength(2)])); }
    removeTag(index: number): void { this.tags.removeAt(index); }

    futureDateValidator(control: AbstractControl) {
        const date = new Date(control.value);
        return date > new Date() ? null : { pastDate: true };
    }

    onSubmit(): void {
        if (this.taskForm.valid) {
            const formValue = this.taskForm.value;
            this.taskService.addTask({
                title: formValue.title, description: formValue.description,
                priority: formValue.priority, dueDate: new Date(formValue.dueDate),
                completed: false, tags: formValue.tags
            });
            this.taskForm.reset({ priority: 'medium' });
            this.router.navigate(['/tasks']);
        } else {
            this.taskForm.markAllAsTouched();
        }
    }
}
