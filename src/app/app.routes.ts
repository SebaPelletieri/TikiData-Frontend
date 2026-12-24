import { ApplicationConfig } from '@angular/core';
import {
  Routes,
  provideRouter,
  withInMemoryScrolling,
  withPreloading,
  PreloadAllModules,
} from '@angular/router';

import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';
import {
  championshipEditIdResolver,
  matchEditIdResolver,
  playerEditIdResolver,
  teamEditIdResolver,
} from './resolvers/edit-id.resolver';
import { HomePage } from './pages/home-page/home-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login').then((m) => m.Login) },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register').then((m) => m.Register),
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/profile/profile').then((m) => m.Profile),
    canActivate: [authGuard],
  },
  {
    path: 'profile/edit',
    loadComponent: () =>
      import('./components/profile-edit/profile-edit').then((m) => m.ProfileEdit),
    canActivate: [authGuard],
  },
  {
    path: 'profile/:id',
    loadComponent: () => import('./pages/profile/profile').then((m) => m.Profile),
    canActivate: [adminGuard],
  },
  { path: 'teams', loadComponent: () => import('./pages/teams/teams').then((m) => m.Teams) },

  /* Rutas de equipos */
  {
    // Solo administradores. La URL lleva el nombre y el resolver lo traduce al id
    path: 'team/edit/:slug',
    loadComponent: () =>
      import('./pages/team-edit-page/team-edit-page').then((m) => m.TeamEditPage),
    canActivate: [adminGuard],
    resolve: { id: teamEditIdResolver },
  },
  {
    path: 'team/:id',
    loadComponent: () => import('./pages/team-detail/team-detail').then((m) => m.TeamDetailPage),
  },
  {
    path: 'team/name/:name',
    loadComponent: () => import('./pages/team-detail/team-detail').then((m) => m.TeamDetailPage),
  },
  { path: 'teams/:id', redirectTo: 'team/:id', pathMatch: 'full' },

  /* Rutas de jugadores */
  {
    path: 'player/edit/:slug',
    loadComponent: () =>
      import('./pages/player-edit-page/player-edit-page').then((m) => m.PlayerEditPage),
    canActivate: [adminGuard],
    resolve: { id: playerEditIdResolver },
  },
  {
    path: 'players',
    loadComponent: () => import('./pages/players/players').then((m) => m.Players),
  },
  {
    path: 'player/:name',
    loadComponent: () =>
      import('./pages/player-detail/player-detail').then((m) => m.PlayerDetailPage),
  },
  { path: 'player/id/:id', redirectTo: 'player/:id', pathMatch: 'full' },
  { path: 'players/:name', redirectTo: 'player/:name', pathMatch: 'full' },

  /* Rutas de campeonatos */
  {
    path: 'championship/edit/:slug',
    loadComponent: () =>
      import('./pages/championship-edit-page/championship-edit-page').then(
        (m) => m.ChampionshipEditPage,
      ),
    canActivate: [adminGuard],
    resolve: { id: championshipEditIdResolver },
  },
  {
    path: 'championships',
    loadComponent: () => import('./pages/championships/championships').then((m) => m.Championships),
  },
  {
    path: 'championship/:name',
    loadComponent: () =>
      import('./pages/championship-detail/championship-detail').then(
        (m) => m.ChampionshipDetailPage,
      ),
  },
  { path: 'championships/:name', redirectTo: 'championship/:name', pathMatch: 'full' },

  /* Rutas de partidos */
  {
    path: 'match/edit/:slug',
    loadComponent: () =>
      import('./pages/match-edit-page/match-edit-page').then((m) => m.MatchEditPage),
    canActivate: [adminGuard],
    resolve: { id: matchEditIdResolver },
  },
  {
    path: 'match/:id',
    loadComponent: () => import('./pages/match-detail/match-detail').then((m) => m.MatchDetailPage),
  },
  {
    path: 'matches',
    loadComponent: () => import('./components/match-list/match-list').then((m) => m.MatchList),
  },

  /* Rutas de administración */
  {
    path: 'admin',
    loadComponent: () =>
      import('./components/admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
    canActivate: [adminGuard],
  },
  {
    path: 'admin/users',
    loadComponent: () => import('./components/user-list/user-list').then((m) => m.UserList),
    canActivate: [adminGuard],
  },
  { path: '**', redirectTo: '' },
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      // El resto de las páginas se descarga en segundo plano después de la primera carga
      withPreloading(PreloadAllModules),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
    ),
  ],
};
