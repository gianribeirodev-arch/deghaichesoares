import { Component } from '@angular/core';
import { ContactModalService } from '../../services/contact-modal.service';

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials {
  readonly items = [
    {
      name: '[Nome do Cliente]',
      case: 'Divórcio consensual',
      quote:
        '“Me senti acolhido do primeiro contato até a conclusão do processo. Explicaram cada etapa com clareza.”',
    },
    {
      name: '[Nome do Cliente]',
      case: 'Ação trabalhista',
      quote: '“Profissionalismo e agilidade. Recomendo o escritório para quem busca segurança jurídica.”',
    },
    {
      name: '[Nome do Cliente]',
      case: 'Contrato empresarial',
      quote: '“Suporte fundamental para estruturar nossos contratos com tranquilidade.”',
    },
  ];

  constructor(private readonly contactModal: ContactModalService) {}

  openContact(): void {
    this.contactModal.open();
  }
}
