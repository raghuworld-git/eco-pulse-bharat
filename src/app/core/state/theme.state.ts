import { signal, computed, Injectable, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeState {
  private themeSignal = signal<'light' | 'dark'>(this.getInitialTheme());
  isDark = computed(() => this.themeSignal() === 'dark');

  constructor() {
    effect(() => {
      const isDark = this.isDark();
      document.documentElement.classList.toggle('dark', isDark);
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  toggleTheme() {
    this.themeSignal.update(current => current === 'light' ? 'dark' : 'light');
  }

  private getInitialTheme(): 'light' | 'dark' {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
      if (saved) return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
}