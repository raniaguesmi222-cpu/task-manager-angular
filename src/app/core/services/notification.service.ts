import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info' | 'warning';
    timestamp: Date;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
    private notificationsSubject = new BehaviorSubject<Notification[]>([]);
    notifications$ = this.notificationsSubject.asObservable();
    private nextId = 1;

    show(message: string, type: Notification['type'] = 'info'): void {
        const notification: Notification = {
            id: this.nextId++,
            message,
            type,
            timestamp: new Date()
        };
        const current = this.notificationsSubject.getValue();
        this.notificationsSubject.next([...current, notification]);

        // Auto-dismiss after 5 seconds
        setTimeout(() => this.dismiss(notification.id), 5000);
    }

    dismiss(id: number): void {
        const current = this.notificationsSubject.getValue();
        this.notificationsSubject.next(current.filter(n => n.id !== id));
    }

    clear(): void {
        this.notificationsSubject.next([]);
    }
}
