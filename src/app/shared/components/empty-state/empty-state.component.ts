import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-empty-state',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="empty-state">
      <span class="empty-icon">{{ icon }}</span>
      <h3>{{ title }}</h3>
      <p *ngIf="message">{{ message }}</p>
      <ng-content></ng-content>
    </div>
  `,
    styles: [`
    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #888;
    }
    .empty-icon {
      font-size: 3rem;
      display: block;
      margin-bottom: 12px;
    }
    h3 {
      font-size: 1.2rem;
      color: #555;
      margin-bottom: 8px;
    }
    p {
      font-size: 0.9rem;
      color: #999;
    }
  `]
})
export class EmptyStateComponent {
    @Input() icon = '📭';
    @Input() title = 'Nothing here';
    @Input() message = '';
}
