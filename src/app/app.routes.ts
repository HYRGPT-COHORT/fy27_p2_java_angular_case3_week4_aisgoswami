import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

const ownerGuard = authGuard;
const assigneeGuard = authGuard;

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./modules/auth/login/login').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./modules/auth/signup/signup').then(m => m.SignupComponent)
  },

  // ── Owner routes ──────────────────────────────────────────────────
  { path: 'owner', redirectTo: '/owner/dashboard', pathMatch: 'full' },
  {
    path: 'owner/dashboard',
    canActivate: [ownerGuard],
    data: { role: 'Project Owner' },
    loadComponent: () =>
      import('./modules/owner/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'owner/create-project',
    canActivate: [ownerGuard],
    data: { role: 'Project Owner' },
    loadComponent: () =>
      import('./modules/owner/create-project/create-project').then(m => m.CreateProjectComponent)
  },
  {
    path: 'owner/create-issue',
    canActivate: [ownerGuard],
    data: { role: 'Project Owner' },
    loadComponent: () =>
      import('./modules/owner/create-issue/create-issue').then(m => m.CreateIssueComponent)
  },
  {
    path: 'owner/issues',
    canActivate: [ownerGuard],
    data: { role: 'Project Owner' },
    loadComponent: () =>
      import('./modules/owner/issues/issues').then(m => m.IssuesComponent)
  },
  {
    path: 'owner/issue/:id',
    canActivate: [ownerGuard],
    data: { role: 'Project Owner' },
    loadComponent: () =>
      import('./modules/owner/issue-detail/issue-detail').then(m => m.IssueDetailComponent)
  },

  // ── Assignee routes ───────────────────────────────────────────────
  { path: 'assignee', redirectTo: '/assignee/dashboard', pathMatch: 'full' },
  {
    path: 'assignee/dashboard',
    canActivate: [assigneeGuard],
    data: { role: 'Assignee' },
    loadComponent: () =>
      import('./modules/assignee/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'assignee/issue/:id',
    canActivate: [assigneeGuard],
    data: { role: 'Assignee' },
    loadComponent: () =>
      import('./modules/assignee/issue-detail/issue-detail').then(m => m.IssueDetailComponent)
  },

  { path: '**', redirectTo: '/login' }
];
