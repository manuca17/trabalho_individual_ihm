import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { BookCatalogService } from '../services/book-catalog.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  private readonly catalog = inject(BookCatalogService);
  private readonly router = inject(Router);

  coverDataUrl: string | null = null;

  readonly author = 'João Silva';

  title = '';
  pages = '';
  year = '';
  genre = '';
  synopsis = '';

  readonly genreOptions = [
    'Fantasia',
    'Ficção Científica',
    'Romance',
    'Thriller',
    'Aventura',
    'Biografia',
    'Ensaio',
    'Terror',
    'Histórico',
    'Outro',
  ];

  readonly accentOptions: Array<
    'violet' | 'pink' | 'green' | 'blue' | 'orange'
  > = ['violet', 'pink', 'green', 'blue', 'orange'];

  selectedAccent: 'violet' | 'pink' | 'green' | 'blue' | 'orange' = 'violet';

  async pickPhoto(): Promise<void> {
    try {
      const image = await Camera.getPhoto({
        quality: 85,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Photos,
      });

      this.coverDataUrl = image.dataUrl ?? null;
    } catch {
      // user cancelled — do nothing
    }
  }

  save(): void {
    const trimTitle = this.title.trim();

    if (!trimTitle) {
      return;
    }

    this.catalog.addBook({
      id: `user-${Date.now()}`,
      title: trimTitle,
      author: this.author,
      coverImage: this.coverDataUrl ?? 'assets/books/hobbit.svg',
      accent: this.selectedAccent,
      genre: this.genre.trim() || 'Outro',
      pages: Math.max(1, parseInt(this.pages, 10) || 100),
      year: Math.max(1, parseInt(this.year, 10) || new Date().getFullYear()),
      rating: 0,
      synopsis: this.synopsis.trim(),
    });

    this.reset();
    this.router.navigateByUrl('/tabs/tab2');
  }

  cancel(): void {
    this.reset();
    this.router.navigateByUrl('/tabs/tab2');
  }

  private reset(): void {
    this.coverDataUrl = null;
    this.title = '';
    this.pages = '';
    this.year = '';
    this.genre = '';
    this.synopsis = '';
    this.selectedAccent = 'violet';
  }
}
