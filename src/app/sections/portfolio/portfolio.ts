import { Component, HostListener, computed, signal } from '@angular/core';
import { PORTFOLIO, SITE } from '../../data/site-data';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-portfolio',
  imports: [Icon],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  protected readonly portfolio = PORTFOLIO;
  protected readonly instagram = SITE.instagram;
  protected readonly photos = PORTFOLIO.photos;

  /** Index of the photo open in full screen, or null. */
  protected readonly openIndex = signal<number | null>(null);
  protected readonly current = computed(() => {
    const i = this.openIndex();
    return i === null ? null : this.photos[i];
  });

  open(i: number): void {
    this.openIndex.set(i);
  }

  close(): void {
    this.openIndex.set(null);
  }

  step(delta: number): void {
    const i = this.openIndex();
    if (i === null) return;
    const n = this.photos.length;
    this.openIndex.set((i + delta + n) % n);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (this.openIndex() === null) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'ArrowLeft') this.step(-1);
    if (event.key === 'ArrowRight') this.step(1);
  }
}
