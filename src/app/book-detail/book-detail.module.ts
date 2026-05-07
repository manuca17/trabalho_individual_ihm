import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { BookDetailPageRoutingModule } from './book-detail-routing.module';
import { BookDetailPage } from './book-detail.page';

@NgModule({
  imports: [IonicModule, CommonModule, BookDetailPageRoutingModule],
  declarations: [BookDetailPage],
})
export class BookDetailPageModule {}
