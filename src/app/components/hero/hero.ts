import { Component } from '@angular/core';
import { ContactModalService } from '../../services/contact-modal.service';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  readonly stats = [
    { value: '+15', label: 'anos de atuação' },
    { value: '+500', label: 'casos conduzidos' },
    { value: '98%', label: 'satisfação dos clientes' },
  ];

  constructor(private readonly contactModal: ContactModalService) {}

  openContact(): void {
    this.contactModal.open();
  }
}
