import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'priorityLabel', pure: true, standalone: true })
export class PriorityLabelPipe implements PipeTransform {
    transform(priority: string): string {
        switch (priority) {
            case 'high': return '🔴 High';
            case 'medium': return '🟠 Medium';
            case 'low': return '🟢 Low';
            default: return priority;
        }
    }
}
