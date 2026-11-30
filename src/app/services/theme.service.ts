import { Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'portfolio-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>('dark');

  constructor() {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch {
      // localStorage nicht verfügbar (z. B. privates Fenster) – einfach bei "dark" bleiben
    }
    this.apply(saved === 'light' ? 'light' : 'dark');
  }

  setTheme(theme: Theme): void {
    this.apply(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignorieren, falls Speicher nicht verfügbar ist
    }
  }

  private apply(theme: Theme): void {
    this.theme.set(theme);
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }
}
