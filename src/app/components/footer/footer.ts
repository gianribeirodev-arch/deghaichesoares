import { Component } from '@angular/core';
import { ContactModalService } from '../../services/contact-modal.service';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly year = 2026;

  readonly specialties = [
    'Direito Empresarial',
    'Direito de Família',
    'Direito Cível',
    'Direito Trabalhista',
    'Direito Imobiliário',
    'Direito Tributário',
    'Direito Previdenciário',
    'Direito do Consumidor',
  ];

  readonly socials = [
    { label: 'Instagram', href: '#' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Facebook', href: '#' },
  ];

  constructor(private readonly contactModal: ContactModalService) {}

  openContact(): void {
    this.contactModal.open();
  }
}
