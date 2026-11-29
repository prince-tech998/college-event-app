
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'tabs/home',
    pathMatch: 'full'
  },
  {
    path: 'tabs',
    loadComponent: () =>
      import('./tabs/tabs.page').then(m => m.TabsPage),
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./home/home.page').then(m => m.HomePage)
      },
      {
        path: 'events',
        loadComponent: () =>
          import('./events/events.page').then(m => m.EventsPage)
      },
      {
        path: 'registrations',
        loadComponent: () =>
          import('./registrations/registrations.page')
            .then(m => m.RegistrationsPage)
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./settings/settings.page').then(m => m.SettingsPage)
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'tabs/home'
  }
];
