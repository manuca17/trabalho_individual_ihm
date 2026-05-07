import { Injectable } from '@angular/core';

export interface BookQuote {
  id: string;
  text: string;
  favorite: boolean;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  accent: 'violet' | 'pink' | 'green' | 'blue' | 'orange';
  genre: string;
  pagesRead: number;
  progress: number;
  status: 'Lido' | 'A ler';
  favorite: boolean;
  pages: number;
  year: number;
  rating: number;
  userRating: number;
  synopsis: string;
  quotes?: BookQuote[];
  quote?: string;
  quoteSaved?: boolean;
}

type BookPreferences = Record<
  string,
  {
    favorite: boolean;
    quoteSaved?: boolean;
    favoriteQuoteIds: string[];
    userRating: number;
    pagesRead: number;
    quotes?: BookQuote[];
    coverImage?: string;
  }
>;

const BOOK_PREFERENCES_KEY = 'ihm-book-preferences';

@Injectable({
  providedIn: 'root',
})
export class BookCatalogService {
  private readonly books: Book[] = [
    {
      id: 'hobbit',
      title: 'O Hobbit',
      author: 'J. R. R. Tolkien',
      coverImage: 'assets/books/hobbit.svg',
      accent: 'green',
      genre: 'Fantasia',
      pagesRead: 310,
      progress: 100,
      status: 'Lido',
      favorite: true,
      pages: 310,
      year: 1937,
      rating: 4.9,
      userRating: 0,
      synopsis:
        'Bilbo Baggins é arrastado para uma aventura improvável entre montanhas, anões e um dragão.',
      quotes: [
        {
          id: 'hobbit-1',
          text: 'Há muito mais em ti do que imaginas, Bilbo Bolseiro.',
          favorite: true,
        },
        {
          id: 'hobbit-2',
          text: 'As aventuras nunca acabam? Creio que não, alguém tem sempre de continuar a história.',
          favorite: false,
        },
      ],
    },
    {
      id: 'lotr',
      title: 'O Senhor dos Anéis',
      author: 'J. R. R. Tolkien',
      coverImage: 'assets/books/lotr.svg',
      accent: 'violet',
      genre: 'Aventura épica',
      pagesRead: 754,
      progress: 64,
      status: 'A ler',
      favorite: true,
      pages: 1178,
      year: 1954,
      rating: 5,
      userRating: 0,
      synopsis:
        'Uma irmandade improvável atravessa a Terra Média para destruir o Um Anel e travar Sauron.',
      quotes: [
        {
          id: 'lotr-1',
          text: 'Nem todos os que vagueiam estão perdidos.',
          favorite: true,
        },
        {
          id: 'lotr-2',
          text: 'Há bem neste mundo, e vale a pena lutar por ele.',
          favorite: false,
        },
      ],
    },
    {
      id: 'sapiens',
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      coverImage: 'assets/books/sapiens.svg',
      accent: 'blue',
      genre: 'História',
      pagesRead: 215,
      progress: 42,
      status: 'A ler',
      favorite: false,
      pages: 512,
      year: 2011,
      rating: 4.4,
      userRating: 0,
      synopsis:
        'Uma visão ampla da evolução humana, das revoluções cognitivas ao impacto das instituições modernas.',
      quotes: [
        {
          id: 'sapiens-1',
          text: 'A história não é o estudo do passado, mas sim do que muda.',
          favorite: false,
        },
        {
          id: 'sapiens-2',
          text: 'As grandes revoluções nasceram quando muitos passaram a acreditar na mesma ficção.',
          favorite: false,
        },
      ],
    },
    {
      id: '1984',
      title: '1984',
      author: 'George Orwell',
      coverImage: 'assets/books/1984.svg',
      accent: 'pink',
      genre: 'Distopia',
      pagesRead: 328,
      progress: 100,
      status: 'Lido',
      favorite: true,
      pages: 328,
      year: 1949,
      rating: 4.8,
      userRating: 0,
      synopsis:
        'Num regime totalitário, Winston Smith tenta preservar memória, verdade e autonomia.',
      quotes: [
        {
          id: '1984-1',
          text: 'A liberdade é a liberdade de dizer que dois e dois são quatro.',
          favorite: true,
        },
        {
          id: '1984-2',
          text: 'Quem controla o passado controla o futuro; quem controla o presente controla o passado.',
          favorite: false,
        },
      ],
    },
    {
      id: 'duna',
      title: 'Duna',
      author: 'Frank Herbert',
      coverImage: 'assets/books/duna.svg',
      accent: 'orange',
      genre: 'Ficção científica',
      pagesRead: 115,
      progress: 28,
      status: 'A ler',
      favorite: false,
      pages: 412,
      year: 1965,
      rating: 4.7,
      userRating: 0,
      synopsis:
        'Paul Atreides entra numa luta política e espiritual num planeta desértico que controla o futuro.',
      quotes: [
        {
          id: 'duna-1',
          text: 'O medo é o assassino da mente.',
          favorite: false,
        },
        {
          id: 'duna-2',
          text: 'Um começo é o momento mais delicado de qualquer trabalho.',
          favorite: false,
        },
      ],
    },
    {
      id: 'codigo-da-vinci',
      title: 'O Código Da Vinci',
      author: 'Dan Brown',
      coverImage: 'assets/books/codigo-da-vinci.svg',
      accent: 'orange',
      genre: 'Suspense',
      pagesRead: 372,
      progress: 76,
      status: 'A ler',
      favorite: false,
      pages: 489,
      year: 2003,
      rating: 4.1,
      userRating: 0,
      synopsis:
        'Um professor de simbologia segue pistas por Paris e Londres para desvendar um segredo milenar.',
      quotes: [
        {
          id: 'codigo-da-vinci-1',
          text: 'Nada é mais criativo nem mais destrutivo do que uma mente brilhante com um propósito.',
          favorite: false,
        },
        {
          id: 'codigo-da-vinci-2',
          text: 'Os símbolos escondem-se melhor à vista de todos.',
          favorite: false,
        },
      ],
    },
  ];

  constructor() {
    this.applyStoredPreferences();
    this.books.forEach((book) => this.syncReadingState(book));
  }

  getBooks(): Book[] {
    return this.books;
  }

  addBook(
    book: Omit<
      Book,
      'pagesRead' | 'progress' | 'status' | 'favorite' | 'userRating' | 'quotes'
    >,
  ): void {
    const newBook: Book = {
      ...book,
      pagesRead: 0,
      progress: 0,
      status: 'A ler',
      favorite: false,
      userRating: 0,
      quotes: [],
    };

    this.books.push(newBook);
    this.storePreferences();
  }

  getBookById(id: string | null): Book | undefined {
    return this.books.find((book) => book.id === id);
  }

  getAuthorHighlights(): Book[] {
    return this.books.filter((book) =>
      ['hobbit', 'lotr', 'sapiens'].includes(book.id),
    );
  }

  getFavoriteCount(): number {
    return this.books.filter((book) => book.favorite).length;
  }

  getSavedQuotes(): string[] {
    return this.books.reduce<string[]>((quotes, book) => {
      (book.quotes ?? []).forEach((quote) => {
        if (quote.favorite) {
          quotes.push(quote.text);
        }
      });

      return quotes;
    }, []);
  }

  getSavedQuotesCount(): number {
    return this.books.reduce(
      (total, book) =>
        total + (book.quotes ?? []).filter((quote) => quote.favorite).length,
      0,
    );
  }

  getFavoriteQuotesByBook(bookId: string): BookQuote[] {
    return this.getBookById(bookId)?.quotes ?? [];
  }

  getAllFavoriteQuotes(): Array<{
    bookId: string;
    bookTitle: string;
    quoteId: string;
    text: string;
  }> {
    return this.books.reduce<
      Array<{
        bookId: string;
        bookTitle: string;
        quoteId: string;
        text: string;
      }>
    >((quotes, book) => {
      (book.quotes ?? []).forEach((quote) => {
        if (quote.favorite) {
          quotes.push({
            bookId: book.id,
            bookTitle: book.title,
            quoteId: quote.id,
            text: quote.text,
          });
        }
      });

      return quotes;
    }, []);
  }

  getGenres(): string[] {
    return Array.from(new Set(this.books.map((book) => book.genre)));
  }

  toggleFavorite(bookId: string): void {
    const book = this.getBookById(bookId);

    if (!book) {
      return;
    }

    book.favorite = !book.favorite;
    this.storePreferences();
  }

  toggleQuoteFavorite(bookId: string, quoteId: string): void {
    const book = this.getBookById(bookId);

    if (!book) {
      return;
    }

    const quote = (book.quotes ?? []).find((item) => item.id === quoteId);

    if (!quote) {
      return;
    }

    quote.favorite = !quote.favorite;
    this.storePreferences();
  }

  addQuote(bookId: string, text: string): void {
    const book = this.getBookById(bookId);
    const normalizedText = text.trim();

    if (!book || !normalizedText) {
      return;
    }

    const nextQuote: BookQuote = {
      id: `${bookId}-user-${Date.now()}`,
      text: normalizedText,
      favorite: false,
    };

    book.quotes = [...(book.quotes ?? []), nextQuote];
    this.storePreferences();
  }

  setCoverImage(bookId: string, dataUrl: string): void {
    const book = this.getBookById(bookId);

    if (!book) {
      return;
    }

    book.coverImage = dataUrl;
    this.storePreferences();
  }

  removeQuote(bookId: string, quoteId: string): void {
    const book = this.getBookById(bookId);

    if (!book) {
      return;
    }

    book.quotes = (book.quotes ?? []).filter((q) => q.id !== quoteId);
    this.storePreferences();
  }

  setUserRating(bookId: string, rating: number): void {
    const book = this.getBookById(bookId);

    if (!book) {
      return;
    }

    book.userRating = Math.max(0, Math.min(5, Math.round(rating)));
    this.storePreferences();
  }

  setPagesRead(bookId: string, pagesRead: number): void {
    const book = this.getBookById(bookId);

    if (!book) {
      return;
    }

    book.pagesRead = Math.max(0, Math.min(book.pages, Math.round(pagesRead)));
    this.syncReadingState(book);
    this.storePreferences();
  }

  private applyStoredPreferences(): void {
    try {
      const rawPreferences = localStorage.getItem(BOOK_PREFERENCES_KEY);

      if (!rawPreferences) {
        return;
      }

      const preferences = JSON.parse(rawPreferences) as Record<
        string,
        Partial<BookPreferences[string]> & { progress?: number }
      >;

      this.books.forEach((book) => {
        const stored = preferences[book.id];

        if (!stored) {
          return;
        }

        book.favorite = stored.favorite ?? book.favorite;
        book.userRating = stored.userRating ?? 0;
        book.pagesRead =
          stored.pagesRead ??
          Math.round((book.pages * (stored.progress ?? book.progress)) / 100);

        if (stored.coverImage) {
          book.coverImage = stored.coverImage;
        }

        if (stored.quotes?.length) {
          book.quotes = stored.quotes.map((quote) => ({
            id: quote.id,
            text: quote.text,
            favorite: Boolean(quote.favorite),
          }));
        }

        const favoriteQuoteIds =
          stored.favoriteQuoteIds ??
          (stored.quoteSaved && book.quotes?.[0] ? [book.quotes[0].id] : []);

        (book.quotes ?? []).forEach((quote) => {
          quote.favorite = favoriteQuoteIds.includes(quote.id);
        });
      });
    } catch {
      // Ignore malformed persisted state and keep defaults.
    }
  }

  private storePreferences(): void {
    const preferences = this.books.reduce<BookPreferences>(
      (accumulator, book) => {
        accumulator[book.id] = {
          favorite: book.favorite,
          quoteSaved: Boolean(book.quotes?.[0]?.favorite),
          favoriteQuoteIds: (book.quotes ?? [])
            .filter((quote) => quote.favorite)
            .map((quote) => quote.id),
          userRating: book.userRating,
          pagesRead: book.pagesRead,
          quotes: (book.quotes ?? []).map((quote) => ({
            id: quote.id,
            text: quote.text,
            favorite: quote.favorite,
          })),
          coverImage: book.coverImage.startsWith('data:')
            ? book.coverImage
            : undefined,
        };

        return accumulator;
      },
      {},
    );

    localStorage.setItem(BOOK_PREFERENCES_KEY, JSON.stringify(preferences));
  }

  private syncReadingState(book: Book): void {
    book.pagesRead = Math.max(
      0,
      Math.min(book.pages, Math.round(book.pagesRead)),
    );
    book.progress = Math.round((book.pagesRead / book.pages) * 100);
    book.status = book.pagesRead >= book.pages ? 'Lido' : 'A ler';
  }
}
