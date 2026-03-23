import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { TimeAgoPipe } from './pipes/time-ago.pipe';
import { PriorityLabelPipe } from './pipes/priority-label.pipe';
import { HighlightDirective } from './directives/highlight.directive';

@NgModule({
    imports: [
        CommonModule,
        SpinnerComponent,
        EmptyStateComponent,
        TimeAgoPipe,
        PriorityLabelPipe,
        HighlightDirective
    ],
    exports: [
        CommonModule,
        SpinnerComponent,
        EmptyStateComponent,
        TimeAgoPipe,
        PriorityLabelPipe,
        HighlightDirective
    ]
})
export class SharedModule { }
