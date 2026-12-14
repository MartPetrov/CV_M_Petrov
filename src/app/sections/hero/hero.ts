import { Component } from '@angular/core';
import { SITE } from '../../data/site-data';

@Component({
  selector: 'app-hero',
  template: `
    <header class="section dark hero">
      <div class="wrap hero-row">
        <div class="hero-text">
          <p class="eyebrow on-dark">{{ site.eyebrow }}</p>
          <h1>
            @for (line of site.headline; track line) {
              <span>{{ line }}</span>
            }
          </h1>
          <p class="intro">{{ site.intro }}</p>
          <div class="actions">
            <a class="btn btn-accent" href="#contact">Свържи се с мен</a>
            <a class="btn btn-ghost" href="#services">Виж услугите</a>
          </div>
        </div>
        <img class="avatar" [src]="site.avatar" width="340" height="340"
          alt="Аватар на Мартин: къдраво човече, което намига" />
      </div>
    </header>
  `,
  styles: `
    .hero { padding-block: 96px; }
    .hero-row { display: flex; flex-wrap: wrap; gap: 56px; align-items: center; justify-content: space-between; }
    .hero-text { flex: 999 1 480px; min-width: 0; display: flex; flex-direction: column; gap: 24px; }
    h1 { margin: 0; font-size: clamp(2.5rem, 6vw, 3.75rem); line-height: 1.05; font-weight: 800; letter-spacing: -0.02em; }
    h1 span { display: block; }
    .intro { margin: 0; font-size: 1.1875rem; line-height: 1.6; color: var(--on-dark-muted); max-width: 560px; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px; }
    .avatar { flex: 0 1 340px; width: 340px; max-width: 100%; height: auto; margin-inline: auto; }
    @media (max-width: 760px) { .hero { padding-block: 64px; } .avatar { width: 240px; } }
  `,
})
export class Hero {
  protected readonly site = SITE;
}
