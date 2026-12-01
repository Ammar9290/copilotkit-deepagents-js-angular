import { Routes } from '@angular/router';

import { AppChrome } from './components/app-chrome';
import { ALL_ROUTES, demoPath } from './lib/nav-config';

/**
 * Built from `lib/nav-config.ts`, so adding a doc route there adds its page
 * and, with `hasDemo`, its chrome-free `/demo` route.
 *
 * Doc routes render inside the sidebar chrome; demo routes render outside it,
 * so a demo can be screen-recorded with no page furniture. Both receive the
 * doc route's path as the `path` input via route data.
 */
const strip = (path: string) => path.replace(/^\//, '');

const HAND_WRITTEN: Record<string, () => Promise<unknown>> = {
  '/': () => import('./pages/introduction'),
  '/doc-sync': () => import('./pages/doc-sync'),
};

const demoRoutes: Routes = ALL_ROUTES.flatMap((route) => {
  const demo = demoPath(route);
  return demo
    ? [
        {
          path: strip(demo),
          data: { path: route.path },
          loadComponent: () => import('./pages/demo-host'),
        },
      ]
    : [];
});

const docRoutes: Routes = ALL_ROUTES.map((route) => ({
  path: strip(route.path),
  data: { path: route.path },
  loadComponent: (HAND_WRITTEN[route.path] ??
    (() => import('./pages/section'))) as () => Promise<never>,
}));

export const routes: Routes = [
  ...demoRoutes,
  {
    path: '',
    component: AppChrome,
    children: [
      ...docRoutes,
      { path: 'status', loadComponent: () => import('./pages/status') },
      { path: '**', redirectTo: '' },
    ],
  },
];
