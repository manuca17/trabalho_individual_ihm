import { Component, inject } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { AppPreferencesService } from '../services/app-preferences.service';
import { BookCatalogService } from '../services/book-catalog.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  private readonly preferencesService = inject(AppPreferencesService);
  private readonly bookCatalog = inject(BookCatalogService);

  readonly author = {
    name: 'João Silva',
    birthDate: '14 de março de 2002',
    hometown: 'Viana do Castelo, Portugal',
    role: 'Autor da app e leitor assíduo',
  };

  get portrait(): string {
    return this.preferences().authorPortrait ?? 'assets/author/joao-silva.svg';
  }

  readonly books = this.bookCatalog.getAuthorHighlights();

  readonly preferences = this.preferencesService.preferences;

  constructor() {}

  get stats() {
    return [
      { label: 'Livros', value: String(this.bookCatalog.getBooks().length) },
      {
        label: 'Favoritos',
        value: String(this.bookCatalog.getFavoriteCount()),
      },
      {
        label: 'Quotes',
        value: String(this.bookCatalog.getSavedQuotesCount()),
      },
    ];
  }

  get quotes(): string[] {
    return this.bookCatalog.getAllFavoriteQuotes().map((quote) => quote.text);
  }

  get showQuotes(): boolean {
    return this.preferences().quotesExpanded && this.quotes.length > 0;
  }

  async changePortrait(): Promise<void> {
    try {
      const image = await Camera.getPhoto({
        quality: 85,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos,
      });

      if (image.dataUrl) {
        this.preferencesService.setAuthorPortrait(image.dataUrl);
      }
    } catch {
      // user cancelled
    }
  }
}
