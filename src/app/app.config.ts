/*
* File: zeneialbum
* Author: Melis Melinda
* Copyright: 2026, Melis Melinda
* Group: Szoft II-E
* Date: 2026-12-06
* Github: https://github.com/melismelinda/
* Licenc: MIT
*/

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes)],
};
