/*
* File: zeneialbum
* Author: Melis Melinda
* Copyright: 2026, Melis Melinda
* Group: Szoft II-E
* Date: 2026-12-06
* Github: https://github.com/melismelinda/
* Licenc: MIT
*/


import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AlbumTable } from './album-table/album-table';
import { About } from './about/about';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'albumok', component: AlbumTable },
    { path: 'about', component: About }
];

