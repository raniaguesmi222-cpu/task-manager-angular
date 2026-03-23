import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
    private tasksSubject = new BehaviorSubject<Task[]>([
        {
            id: 1, title: 'Setup project', priority: 'high', completed: false,
            description: 'Initialize the Angular project with routing and SCSS',
            dueDate: new Date(Date.now() + 86400000 * 2), tags: ['angular', 'setup']
        },
        {
            id: 2, title: 'Create components', priority: 'medium', completed: false,
            description: 'Build TaskCard and Dashboard components',
            dueDate: new Date(Date.now() + 86400000 * 5), tags: ['components']
        },
        {
            id: 3, title: 'Add routing', priority: 'medium', completed: true,
            description: 'Configure routes for dashboard, task list, and task detail',
            dueDate: new Date(Date.now() - 86400000), tags: ['routing']
        },
        {
            id: 4, title: 'Implement forms', priority: 'low', completed: false,
            description: 'Build reactive task form with validation',
            dueDate: new Date(Date.now() + 86400000 * 7), tags: ['forms', 'validation']
        },
        {
            id: 5, title: 'Write documentation', priority: 'low', completed: true,
            description: 'Document the API and component usage',
            dueDate: new Date(Date.now() - 86400000 * 3), tags: ['docs']
        }
    ]);

    readonly tasks$ = this.tasksSubject.asObservable();
    readonly pendingTasks$ = this.tasks$.pipe(map(tasks => tasks.filter(t => !t.completed)));
    readonly completedCount$ = this.tasks$.pipe(map(tasks => tasks.filter(t => t.completed).length));

    getTasks(): Task[] { return [...this.tasksSubject.getValue()]; }
    getTaskById(id: number): Task | undefined { return this.tasksSubject.getValue().find(t => t.id === id); }

    addTask(task: Omit<Task, 'id'>): void {
        const tasks = this.getTasks();
        const newTask: Task = { ...task, id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1 };
        this.tasksSubject.next([...tasks, newTask]);
    }

    updateTask(updated: Task): void {
        this.tasksSubject.next(this.getTasks().map(t => t.id === updated.id ? updated : t));
    }

    deleteTask(id: number): void {
        this.tasksSubject.next(this.getTasks().filter(t => t.id !== id));
    }

    markComplete(taskId: number): void {
        this.tasksSubject.next(this.getTasks().map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
    }
}
