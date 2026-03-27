import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'articles', pathMatch: 'full' },
  {
    path: 'articles',
    loadComponent: () =>
      import('./components/article-list/article-list.component').then(m => m.ArticleListComponent)
  },
  {
    path: 'articles/:id',
    loadComponent: () =>
      import('./components/article-detail/article-detail.component').then(m => m.ArticleDetailComponent)
  },
  { path: '**', redirectTo: 'articles' }
];