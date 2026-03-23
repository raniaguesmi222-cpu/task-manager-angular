import {
    Component, Input, Output, EventEmitter,
    OnInit, OnChanges, OnDestroy, AfterViewInit, AfterContentInit,
    AfterViewChecked, AfterContentChecked, SimpleChanges,
    ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';
import { HighlightDirective } from '../../../../shared/directives/highlight.directive';

@Component({
    selector: 'app-task-card',
    standalone: true,
    imports: [CommonModule, TimeAgoPipe, HighlightDirective],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './task-card.component.html',
    styleUrls: ['./task-card.component.scss']
})
export class TaskCardComponent implements OnInit, OnChanges, OnDestroy,
    AfterViewInit, AfterContentInit, AfterViewChecked, AfterContentChecked {

    @Input({ required: true }) task!: Task;
    @Output() statusChanged = new EventEmitter<number>();
    @Output() taskDeleted = new EventEmitter<number>();

    isLoading = false;
    today = new Date();

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['task'] && !changes['task'].firstChange) {
            console.log('Task changed from', changes['task'].previousValue, 'to', changes['task'].currentValue);
        }
    }
    ngOnInit(): void { console.log('TaskCard initialized for:', this.task?.title); }
    ngAfterContentInit(): void { console.log('TaskCard content initialized'); }
    ngAfterContentChecked(): void { }
    ngAfterViewInit(): void { console.log('TaskCard view initialized'); }
    ngAfterViewChecked(): void { }
    ngOnDestroy(): void { console.log('TaskCard destroyed for:', this.task?.title); }

    onComplete(): void { this.statusChanged.emit(this.task.id); }
    onDelete(): void { this.taskDeleted.emit(this.task.id); }

    getPriorityColor(): string {
        switch (this.task.priority) {
            case 'high': return '#e53935';
            case 'medium': return '#ff9800';
            case 'low': return '#4caf50';
            default: return '#333';
        }
    }
}
