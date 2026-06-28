import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    // Load the layout shell
    loadComponent: () => import('./layout/shell/shell').then((m) => m.ShellComponent),
    children: [
      {
        path: '',        
        loadChildren: () => import('./features/home/home.routes').then((m) => m.HOME_ROUTES),
      },      
    ],
  },
  { path: '**', redirectTo: '' },
];
