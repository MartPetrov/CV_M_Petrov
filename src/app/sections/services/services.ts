import { Component, inject } from '@angular/core';
import { PROFESSIONS } from '../../data/site-data';
import { ProfessionService } from '../../data/profession.service';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-services',
  imports: [Icon],
  template: `
    <section id="services" class="section">
      <div class="wrap stack">
        <div class="heading">
          <p class="eyebrow">С какво мога да помогна</p>
          <h2>Услуги</h2>
        </div>
        <div class="cards">
          @for (p of professions; track p.id) {
            <article class="card service">
              <div class="icon-box"><app-icon [name]="p.icon" [size]="26" /></div>
              <h3>{{ p.service.title }}</h3>
              <p class="muted">{{ p.service.text }}</p>
              <ul>
                @for (item of p.service.items; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
              <div class="card-actions">
                <a class="btn btn-small btn-outline" href="#experience" (click)="open(p.id)">Детайли</a>
                <a class="btn btn-small btn-accent" href="#contact" (click)="open(p.id)">Запитване</a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }
    .service { display: flex; flex-direction: column; gap: 18px; padding: 32px; }
    .icon-box { width: 52px; height: 52px; border-radius: 12px; background: var(--soft); color: var(--deep);
      display: flex; align-items: center; justify-content: center; }
    h3 { margin: 0; font-size: 1.375rem; font-weight: 700; }
    p { margin: 0; line-height: 1.55; }
    ul { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; font-size: 0.9375rem; line-height: 1.45; }
    .card-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 8px; }
  `,
})
export class Services {
  protected readonly professions = PROFESSIONS;
  private readonly selection = inject(ProfessionService);

  /** Opens the matching tab below and preselects it in the contact form. */
  open(id: string): void {
    this.selection.select(id);
  }
}
