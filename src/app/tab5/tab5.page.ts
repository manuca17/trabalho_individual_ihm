import { Component, inject } from '@angular/core';
import {
    AppPreferencesService,
    ReadingMode,
    ThemeOption,
} from '../services/app-preferences.service';

@Component({
  selector: 'app-tab5',
  templateUrl: 'tab5.page.html',
  styleUrls: ['tab5.page.scss'],
  standalone: false,
})
export class Tab5Page {
  private readonly preferencesService = inject(AppPreferencesService);

  readonly themes: ThemeOption[] = this.preferencesService.themes;
  readonly orientations: ReadingMode[] = this.preferencesService.readingModes;
  readonly preferences = this.preferencesService.preferences;

  selectTheme(themeId: string): void {
    this.preferencesService.setTheme(themeId);
  }

  updateNotifications(enabled: boolean): void {
    this.preferencesService.setNotifications(enabled);
  }

  setReadingMode(mode: ReadingMode): void {
    this.preferencesService.setReadingMode(mode);
  }

  setQuotesExpanded(expanded: boolean): void {
    this.preferencesService.setQuotesExpanded(expanded);
  }
}
