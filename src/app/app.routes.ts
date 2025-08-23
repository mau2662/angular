import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'dashboard',
    //El Lazy Loading hace que solo cargue la pagina cuando se entra en ella, es para mayor velocidad
    loadComponent: () => import('./gifs/pages/dashboard-page/dashboard-page.component'), //Esto hace el lazy loading

    //Lo del children es para que se mantenga en la pagina principal (dashboard) pero me lleve a las otras rutas como search
    children: [
      {
        path: 'trending',

        loadComponent: () => import('./gifs/pages/trending-page/trending-page.component'),
      },
      {
        path: 'search',

        loadComponent: () => import('./gifs/pages/search-page/search-page.component'),
      },

      {
        path: '**',
        redirectTo: 'trending',
      },

    ]

  },


  {
    path: '**',
    redirectTo: 'dashboard',
  }

];
