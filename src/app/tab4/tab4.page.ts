import { Component } from '@angular/core';

@Component({
  selector: 'app-tab4',
  templateUrl: 'tab4.page.html',
  styleUrls: ['tab4.page.scss'],
  standalone: false,
})
export class Tab4Page {
  readonly summary = [
    { label: 'Lidos este ano', value: '47', accent: 'violet' },
    { label: 'Em curso', value: '32', accent: 'green' },
    { label: 'Meta mensal', value: '15', accent: 'orange' },
    { label: 'Média', value: '4.3', accent: 'blue' },
  ];

  readonly genres = [
    { label: 'Ficção científica', value: 64, color: '#8d2fff' },
    { label: 'Romance', value: 48, color: '#ee2e96' },
    { label: 'Suspense', value: 39, color: '#ff3347' },
    { label: 'Biografia', value: 31, color: '#2f7bf2' },
  ];

  readonly months = [34, 51, 40, 66, 59, 74];
}
