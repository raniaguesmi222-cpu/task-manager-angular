import { Routes } from '@angular/router';

export const routes: Routes = [
    // Redirect root to dashboard
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

    // Dashboard
    {
        path: 'dashboard',
        loadComponent: () =>
            import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },

    // Tasks feature (lazy loaded via child routes)
    {
        path: 'tasks',
        loadChildren: () =>
            import('./features/tasks/tasks-routing.module').then(m => m.tasksRoutes)
    },

    // Reports feature
    {
        path: 'reports',
        loadComponent: () =>
            import('./features/reports/reports.component').then(m => m.ReportsComponent)
    },

    // Wildcard - must always be last!
    { path: '**', redirectTo: '/dashboard' }
];
