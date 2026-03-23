import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry, tap } from 'rxjs/operators';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskApiService {
    private readonly apiUrl = 'https://api.example.com/tasks';

    constructor(private http: HttpClient) { }

    getTasks(filters?: { status?: string; priority?: string }): Observable<Task[]> {
        let params = new HttpParams();
        if (filters?.status) params = params.set('status', filters.status);
        if (filters?.priority) params = params.set('priority', filters.priority);
        return this.http.get<Task[]>(this.apiUrl, { params }).pipe(
            retry({ count: 2, delay: 1000 }),
            tap(tasks => console.log(`Loaded ${tasks.length} tasks`)),
            catchError(this.handleError)
        );
    }

    getTask(id: number): Observable<Task> {
        return this.http.get<Task>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
    }

    createTask(task: Omit<Task, 'id'>): Observable<Task> {
        return this.http.post<Task>(this.apiUrl, task).pipe(
            tap(created => console.log('Created task:', created.id)),
            catchError(this.handleError)
        );
    }

    updateTask(task: Task): Observable<Task> {
        return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task).pipe(
            tap(() => console.log('Updated task:', task.id)),
            catchError(this.handleError)
        );
    }

    patchTask(id: number, changes: Partial<Task>): Observable<Task> {
        return this.http.patch<Task>(`${this.apiUrl}/${id}`, changes).pipe(catchError(this.handleError));
    }

    deleteTask(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            tap(() => console.log('Deleted task:', id)),
            catchError(this.handleError)
        );
    }

    private handleError(error: HttpErrorResponse): Observable<never> {
        let errorMessage = 'An unknown error occurred!';
        if (error.error instanceof ErrorEvent) {
            errorMessage = `Client Error: ${error.error.message}`;
        } else {
            errorMessage = `Server Error: ${error.status} - ${error.message}`;
        }
        console.error(errorMessage);
        return throwError(() => new Error(errorMessage));
    }
}
