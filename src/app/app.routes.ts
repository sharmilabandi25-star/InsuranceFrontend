import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { 
    path: 'register', 
    loadComponent: () => import('./components/register/register.component').then(m => m.RegisterComponent)
  },
  { 
    path: 'login', 
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent)
  },
  { 
    path: 'submit-claim', 
    loadComponent: () => import('./components/submit-claim/submit-claim.component').then(m => m.SubmitClaimComponent)
  },
  { 
    path: 'view-claims', 
    loadComponent: () => import('./components/view-claims/view-claims.component').then(m => m.ViewClaimsComponent)
  },
  { 
    path: 'approval-dashboard', 
    loadComponent: () => import('./components/approval-dashboard/approval-dashboard.component').then(m => m.ApprovalDashboardComponent)
  }
];
