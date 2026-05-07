import { Component, inject } from '@angular/core';
import { AppPreferencesService } from '../services/app-preferences.service';
import { Book, BookCatalogService } from '../services/book-catalog.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  private readonly preferencesService = inject(AppPreferencesService);
  private readonly bookCatalog = inject(BookCatalogService);

  readonly filters = ['Todos', 'Lidos', 'A ler', 'Favoritos'];
  readonly genres = ['Todos', ...this.bookCatalog.getGenres()];
  readonly preferences = this.preferencesService.preferences;
  activeFilter = 'Todos';
  activeGenre = 'Todos';
  searchTerm = '';

  constructor() {}

  selectFilter(filter: string): void {
    this.activeFilter = filter;
  }

  selectGenre(genre: string): void {
    this.activeGenre = genre;
  }

  get filteredBooks(): Book[] {
    const normalizedQuery = this.searchTerm.trim().toLowerCase();
    let books = this.bookCatalog.getBooks();

    if (this.activeFilter === 'Lidos') {
      books = books.filter((book) => book.status === 'Lido');
    }

    if (this.activeFilter === 'A ler') {
      books = books.filter((book) => book.status === 'A ler');
    }

    if (this.activeFilter === 'Favoritos') {
      books = books.filter((book) => book.favorite);
    }

    if (this.preferences().readingMode === 'Só de leitura') {
      books = books.filter((book) => book.status === 'A ler');
    }

    if (this.activeGenre !== 'Todos') {
      books = books.filter((book) => book.genre === this.activeGenre);
    }

    if (normalizedQuery) {
      books = books.filter((book) => {
        const haystack =
          `${book.title} ${book.author} ${book.genre}`.toLowerCase();
        return haystack.includes(normalizedQuery);
      });
    }

    return books;
  }

  get filteredQuotes() {
    if (!this.preferences().quotesExpanded) {
      return [];
    }

    const visibleBookIds = new Set(this.filteredBooks.map((book) => book.id));

    return this.bookCatalog
      .getAllFavoriteQuotes()
      .filter((quote) => visibleBookIds.has(quote.bookId))
      .map((quote) => ({
        book: quote.bookTitle,
        text: quote.text,
        id: quote.bookId,
      }));
  }

  get isDetailedMode(): boolean {
    return this.preferences().readingMode === 'Detalhado';
  }
}
