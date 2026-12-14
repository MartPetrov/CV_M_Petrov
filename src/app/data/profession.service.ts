import { Injectable, computed, signal } from '@angular/core';
import { PROFESSIONS } from './site-data';

const PARAM = 'career';

/** Which profession tab is open. A link with ?career=construction opens that tab. */
@Injectable({ providedIn: 'root' })
export class ProfessionService {
  readonly professions = PROFESSIONS;

  readonly selectedId = signal<string>(this.readFromUrl());

  readonly selected = computed(
    () => this.professions.find((p) => p.id === this.selectedId()) ?? this.professions[0],
  );

  select(id: string): void {
    this.selectedId.set(id);
    const url = new URL(window.location.href);
    if (id === this.professions[0].id) {
      url.searchParams.delete(PARAM);
    } else {
      url.searchParams.set(PARAM, id);
    }
    window.history.replaceState(null, '', url);
  }

  private readFromUrl(): string {
    const value = new URLSearchParams(window.location.search).get(PARAM);
    return this.professions.some((p) => p.id === value) ? value! : this.professions[0].id;
  }
}
