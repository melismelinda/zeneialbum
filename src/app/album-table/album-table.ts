/*
* File: zeneialbum
* Author: Melis Melinda
* Copyright: 2026, Melis Melinda
* Group: Szoft II-E
* Date: 2026-12-06
* Github: https://github.com/melismelinda/
* Licenc: MIT
*/


import { Component, inject } from '@angular/core';
import { Album } from '../album';
import { AlbumService } from '../album-service';

const DUPLA_ALBUM_HATAR_PERC = 50;

@Component({
  imports: [],
  selector: 'app-album-table',
  styleUrl: './album-table.css',
  templateUrl: './album-table.html',
})
export class AlbumTable {

  private readonly albumService = inject(AlbumService);

  protected readonly albumok: Album[] = this.albumService.getAlbumok();
  protected readonly osszesPerc: number = this.szamoldOsszesPerc();

  protected isDuplaAlbum(album: Album): boolean {
    return album.hossz > DUPLA_ALBUM_HATAR_PERC;
  }

  private szamoldOsszesPerc(): number {
    return this.albumok.reduce((osszeg, album) => osszeg + album.hossz, 0);
  }
  
}
