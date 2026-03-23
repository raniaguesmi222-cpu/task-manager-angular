import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-reports',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="reports-page">
      <h1>📈 Reports</h1>
      <p>Reports feature coming soon...</p>
    </div>
  `,
    styles: [`
    .reports-page {
      max-width: 800px;
      margin: 0 auto;
      padding: 32px 20px;
      text-align: center;
    }
    h1 { font-size: 1.8rem; color: #1a1a2e; margin-bottom: 12px; }
    p { color: #888; }
  `]
})
export class ReportsComponent { }
