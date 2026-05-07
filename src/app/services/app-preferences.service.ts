import { Injectable, signal } from '@angular/core';

export type ReadingMode = 'Só de leitura' | 'Detalhado';

export interface ThemeOption {
  id: string;
  label: string;
  swatch: string;
  accent: string;
  accentRgb: string;
  accentGradientStart: string;
  accentGradientEnd: string;
  accentHero: string;
  accentHighlight: string;
  accentSoft: string;
  accentSoftAlt: string;
  accentRing: string;
}

interface AppPreferences {
  themeId: string;
  notificationsEnabled: boolean;
  readingMode: ReadingMode;
  quotesExpanded: boolean;
  authorPortrait?: string;
}

const STORAGE_KEY = 'ihm-app-preferences';

@Injectable({
  providedIn: 'root',
})
export class AppPreferencesService {
  readonly themes: ThemeOption[] = [
    {
      id: 'violet',
      label: 'Violeta',
      swatch: '#8d2fff',
      accent: '#8d2fff',
      accentRgb: '141, 47, 255',
      accentGradientStart: '#b44cff',
      accentGradientEnd: '#7a27ff',
      accentHero: '#9735ff',
      accentHighlight: '#c98fff',
      accentSoft: '#efe7ff',
      accentSoftAlt: '#f6f2ff',
      accentRing: 'rgba(141, 47, 255, 0.18)',
    },
    {
      id: 'pink',
      label: 'Rosa',
      swatch: '#ef5ca8',
      accent: '#ef5ca8',
      accentRgb: '239, 92, 168',
      accentGradientStart: '#ff7fca',
      accentGradientEnd: '#d93d8d',
      accentHero: '#f25eb0',
      accentHighlight: '#ffc3e4',
      accentSoft: '#ffe5f2',
      accentSoftAlt: '#fff0f7',
      accentRing: 'rgba(239, 92, 168, 0.22)',
    },
    {
      id: 'green',
      label: 'Verde',
      swatch: '#33d492',
      accent: '#22bf7e',
      accentRgb: '34, 191, 126',
      accentGradientStart: '#57e4a8',
      accentGradientEnd: '#14b56b',
      accentHero: '#20c47f',
      accentHighlight: '#b9f6da',
      accentSoft: '#dff9ed',
      accentSoftAlt: '#eefcf5',
      accentRing: 'rgba(34, 191, 126, 0.2)',
    },
    {
      id: 'orange',
      label: 'Laranja',
      swatch: '#ffaf36',
      accent: '#ff9a1f',
      accentRgb: '255, 154, 31',
      accentGradientStart: '#ffc160',
      accentGradientEnd: '#ff7a00',
      accentHero: '#ff9d2f',
      accentHighlight: '#ffe0ad',
      accentSoft: '#fff0d8',
      accentSoftAlt: '#fff7eb',
      accentRing: 'rgba(255, 154, 31, 0.22)',
    },
    {
      id: 'red',
      label: 'Vermelho',
      swatch: '#ec4f2e',
      accent: '#e34828',
      accentRgb: '227, 72, 40',
      accentGradientStart: '#ff7a5e',
      accentGradientEnd: '#d33a1b',
      accentHero: '#f15d3c',
      accentHighlight: '#ffc3b6',
      accentSoft: '#ffe6e0',
      accentSoftAlt: '#fff1ed',
      accentRing: 'rgba(227, 72, 40, 0.2)',
    },
  ];

  readonly readingModes: ReadingMode[] = ['Só de leitura', 'Detalhado'];

  readonly preferences = signal<AppPreferences>(this.loadPreferences());

  constructor() {
    this.applyTheme(this.preferences().themeId);
    this.applyReadingMode(this.preferences().readingMode);
  }

  setTheme(themeId: string): void {
    this.patchPreferences({ themeId });
    this.applyTheme(themeId);
  }

  setNotifications(notificationsEnabled: boolean): void {
    this.patchPreferences({ notificationsEnabled });
  }

  setReadingMode(readingMode: ReadingMode): void {
    this.patchPreferences({ readingMode });
    this.applyReadingMode(readingMode);
  }

  setQuotesExpanded(quotesExpanded: boolean): void {
    this.patchPreferences({ quotesExpanded });
  }

  setAuthorPortrait(authorPortrait: string): void {
    this.patchPreferences({ authorPortrait });
  }

  private loadPreferences(): AppPreferences {
    const fallback: AppPreferences = {
      themeId: this.themes[0].id,
      notificationsEnabled: true,
      readingMode: 'Detalhado',
      quotesExpanded: true,
    };

    try {
      const rawPreferences = localStorage.getItem(STORAGE_KEY);

      if (!rawPreferences) {
        return fallback;
      }

      const parsedPreferences = {
        ...fallback,
        ...JSON.parse(rawPreferences),
      } as AppPreferences & { readingMode?: string };

      if (
        !this.readingModes.includes(
          parsedPreferences.readingMode as ReadingMode,
        )
      ) {
        parsedPreferences.readingMode = fallback.readingMode;
      }

      return parsedPreferences as AppPreferences;
    } catch {
      return fallback;
    }
  }

  private patchPreferences(patch: Partial<AppPreferences>): void {
    const nextPreferences = { ...this.preferences(), ...patch };
    this.preferences.set(nextPreferences);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextPreferences));
  }

  private applyTheme(themeId: string): void {
    const theme =
      this.themes.find((option) => option.id === themeId) ?? this.themes[0];
    const rootStyle = document.documentElement.style;

    rootStyle.setProperty('--app-accent', theme.accent);
    rootStyle.setProperty('--app-accent-rgb', theme.accentRgb);
    rootStyle.setProperty(
      '--app-accent-gradient-start',
      theme.accentGradientStart,
    );
    rootStyle.setProperty('--app-accent-gradient-end', theme.accentGradientEnd);
    rootStyle.setProperty('--app-accent-hero', theme.accentHero);
    rootStyle.setProperty('--app-accent-highlight', theme.accentHighlight);
    rootStyle.setProperty('--app-accent-soft', theme.accentSoft);
    rootStyle.setProperty('--app-accent-soft-alt', theme.accentSoftAlt);
    rootStyle.setProperty('--app-accent-ring', theme.accentRing);
  }

  private applyReadingMode(readingMode: ReadingMode): void {
    document.body.dataset['readingMode'] = readingMode;
  }
}
