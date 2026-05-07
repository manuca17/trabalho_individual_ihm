import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { AppPreferencesService } from '../services/app-preferences.service';
import {
    BookCatalogService,
    BookQuote,
} from '../services/book-catalog.service';

@Component({
  selector: 'app-book-detail',
  templateUrl: 'book-detail.page.html',
  styleUrls: ['book-detail.page.scss'],
  standalone: false,
})
export class BookDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly bookCatalog = inject(BookCatalogService);
  private readonly preferencesService = inject(AppPreferencesService);

  readonly preferences = this.preferencesService.preferences;
  readonly reviewStars = [1, 2, 3, 4, 5];
  newQuoteText = '';
  readonly book = this.bookCatalog.getBookById(
    this.route.snapshot.paramMap.get('id'),
  );

  constructor() {
    if (!this.book) {
      this.router.navigateByUrl('/tabs/tab2');
    }
  }

  get showQuote(): boolean {
    return this.preferences().quotesExpanded && this.quotes.length > 0;
  }

  get isFavorite(): boolean {
    return Boolean(this.book?.favorite);
  }

  get quotes(): BookQuote[] {
    return this.book?.quotes ?? [];
  }

  get userRating(): number {
    return this.book?.userRating ?? 0;
  }

  get pagesRead(): number {
    return this.book?.pagesRead ?? 0;
  }

  toggleFavorite(): void {
    if (!this.book) {
      return;
    }

    this.bookCatalog.toggleFavorite(this.book.id);
  }

  toggleQuoteFavorite(quoteId: string): void {
    if (!this.book) {
      return;
    }

    this.bookCatalog.toggleQuoteFavorite(this.book.id, quoteId);
  }

  setUserRating(rating: number): void {
    if (!this.book) {
      return;
    }

    this.bookCatalog.setUserRating(this.book.id, rating);
  }

  updatePagesRead(value: number): void {
    if (!this.book) {
      return;
    }

    this.bookCatalog.setPagesRead(this.book.id, value);
  }

  changePagesRead(delta: number): void {
    this.updatePagesRead(this.pagesRead + delta);
  }

  onPagesReadInput(event: Event): void {
    const input = event.target as HTMLInputElement | null;

    this.updatePagesRead(Number(input?.value ?? 0));
  }

  onNewQuoteInput(event: Event): void {
    const input = event.target as HTMLTextAreaElement | null;

    this.newQuoteText = input?.value ?? '';
  }

  addQuote(): void {
    if (!this.book) {
      return;
    }

    const normalizedText = this.newQuoteText.trim();

    if (!normalizedText) {
      return;
    }

    this.bookCatalog.addQuote(this.book.id, normalizedText);
    this.newQuoteText = '';
  }

  removeQuote(quoteId: string): void {
    if (!this.book) {
      return;
    }

    this.bookCatalog.removeQuote(this.book.id, quoteId);
  }

  async changeCover(): Promise<void> {
    if (!this.book) {
      return;
    }

    try {
      const image = await Camera.getPhoto({
        quality: 85,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos,
      });

      if (image.dataUrl) {
        this.bookCatalog.setCoverImage(this.book.id, image.dataUrl);
      }
    } catch {
      // user cancelled
    }
  }
}
