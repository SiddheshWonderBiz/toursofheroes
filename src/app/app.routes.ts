import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: 'heroess' , loadComponent: () => import('./components/heroes/heroes.component').then(c => c.HeroesComponent)},
    {path: 'dashboard' , loadComponent: () => import('./components/dashboard/dashboard.component').then(c => c.DashboardComponent)},
    {path: '' , redirectTo: '/dashboard' , pathMatch: 'full'},
    {path: 'details/:id' , loadComponent: () => import('./components/hero-detail/hero-detail.component').then(c => c.HeroDetailComponent)}
];
