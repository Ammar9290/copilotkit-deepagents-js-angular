// ADDED: Angular scaffold entry (the doc assumes an existing Angular app and does not show it).
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
// ADDED (harness, 2026-12-08): the Components and surfaces sub-pages, each its own root, picked by URL path
// (see app/components/sub-pages.ts). Any other path, "/" included, boots the main page as before.
import { SUB_PAGES, showLoadError } from './app/components/sub-pages';

const subPage = SUB_PAGES[location.pathname.replace(/\/+$/, '')]; // ADDED (harness)

(subPage // ADDED (harness)
  ? subPage().then((page) => bootstrapApplication(page.App, page.appConfig))
  : bootstrapApplication(App, appConfig))
  .catch((err) => {
    console.error(err);
    showLoadError(err); // ADDED (harness): a sub-page that throws while loading shows its error
  });
