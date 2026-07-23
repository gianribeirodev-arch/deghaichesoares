import { Component } from '@angular/core';
import { ContactModalService } from '../../services/contact-modal.service';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly partners = [
    {
      initials: 'DS',
      name: '[Nome do Sócio]',
      role: 'Sócio-fundador · OAB/UF [000000]',
      bio: 'Especialista em Direito Empresarial e Cível, com pós-graduação em [Área de Formação].',
    },
    {
      initials: 'AS',
      name: '[Nome do Sócio]',
      role: 'Sócia-fundadora · OAB/UF [000000]',
      bio: 'Atuação focada em Direito de Família e Sucessões, com pós-graduação em [Área de Formação].',
    },
  ];

  constructor(private readonly contactModal: ContactModalService) {}

  openContact(): void {
    this.contactModal.open();
  }
}
