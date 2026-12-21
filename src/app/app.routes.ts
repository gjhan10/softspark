import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'servicios', loadComponent: () => import('./pages/services/services').then((m) => m.Services) },
  { path: 'servicios/:area', loadComponent: () => import('./pages/area-detail/area-detail').then((m) => m.AreaDetail) },
  { path: 'academia', loadComponent: () => import('./pages/academy/academy').then((m) => m.Academy) },
  { path: 'nosotros', loadComponent: () => import('./pages/about/about').then((m) => m.About) },
  { path: 'soluciones', loadComponent: () => import('./pages/solutions/solutions').then((m) => m.Solutions) },
  { path: 'soluciones/:slug', loadComponent: () => import('./pages/solution-detail/solution-detail').then((m) => m.SolutionDetail) },
  { path: 'proyectos', loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects) },
  { path: 'proyectos/:slug', loadComponent: () => import('./pages/project-detail/project-detail').then((m) => m.ProjectDetail) },
  { path: 'lab', loadComponent: () => import('./pages/lab/lab').then((m) => m.Lab) },
  { path: 'planes', loadComponent: () => import('./pages/plans/plans').then((m) => m.Plans) },
  { path: 'proceso', loadComponent: () => import('./pages/process/process').then((m) => m.Process) },
  { path: 'preguntas-frecuentes', loadComponent: () => import('./pages/faq/faq').then((m) => m.FaqPage) },
  { path: 'que-necesito', loadComponent: () => import('./pages/guide/guide').then((m) => m.Guide) },
  { path: 'contacto', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },
  { path: 'privacidad', loadComponent: () => import('./pages/privacy/privacy').then((m) => m.Privacy) },
  { path: 'demo', pathMatch: 'full', redirectTo: 'demo/panel' },
  { path: 'demo/:modulo', loadComponent: () => import('./features/demo/demo-shell').then((m) => m.DemoShell) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
];
