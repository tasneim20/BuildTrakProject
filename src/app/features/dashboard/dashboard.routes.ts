import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/dashboard-home/dashboard-home').then((m) => m.DashboardHomeComponent),
    title: 'Dashboard | BuildTrack',
  },
  {
    path: 'projects',
    loadChildren: () => import('../projects/projects.routes').then((m) => m.PROJECTS_ROUTES),
  },
];
