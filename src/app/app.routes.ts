import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'categorias', // Redirección a nuestra página principal
    pathMatch: 'full',
  },
  {
    path: 'categorias',
    loadComponent: () => import('./categorias/categorias.page').then(m => m.CategoriasPage)
  },
  {
    path: 'lista-cocteles',
    loadComponent: () => import('./lista-cocteles/lista-cocteles.page').then(m => m.ListaCoctelesPage)
  }
];