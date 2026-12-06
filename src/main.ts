/*
* File: zeneialbum
* Author: Melis Melinda
* Copyright: 2026, Melis Melinda
* Group: Szoft II-E
* Date: 2026-12-06
* Github: https://github.com/melismelinda/
* Licenc: MIT
*/


import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
