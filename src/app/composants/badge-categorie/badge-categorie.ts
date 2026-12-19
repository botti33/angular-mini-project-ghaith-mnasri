import { Component, Input } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Categorie } from '../../modeles/evenement';

@Component({
  selector: 'app-badge-categorie',
  imports: [UpperCasePipe],
  template: `
    @switch (categorie) {
      @case ('atelier') { <span class="badge badge--atelier">{{ categorie | uppercase }}</span> }
      @case ('conference') { <span class="badge badge--conference">{{ categorie | uppercase }}</span> }
      @case ('competition') { <span class="badge badge--competition">{{ categorie | uppercase }}</span> }
      @case ('sortie') { <span class="badge badge--sortie">{{ categorie | uppercase }}</span> }
      @default { <span class="badge badge--autre">{{ categorie | uppercase }}</span> }
    }
  `,
  styles: [`
    .badge { padding: 4px 10px; border-radius: 4px; font-size: 12px; font-weight: bold; }
    .badge--atelier { background: #e0f7fa; color: #00695c; }
    .badge--conference { background: #fff3e0; color: #e65100; }
    .badge--competition { background: #fce4ec; color: #880e4f; }
    .badge--sortie { background: #e8f5e9; color: #1b5e20; }
    .badge--autre { background: #eee; color: #333; }
  `]
})
export class BadgeCategorie {
  @Input() categorie!: Categorie;
}