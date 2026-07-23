import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  readonly items = [
    {
      icon: '⚖️',
      title: 'Consultoria Jurídica Empresarial',
      description:
        'Orientação estratégica para prevenir riscos e sustentar o crescimento do seu negócio.',
    },
    {
      icon: '👪',
      title: 'Direito de Família',
      description: 'Condução de divórcios, guarda e pensão alimentícia com cuidado e discrição.',
    },
    {
      icon: '🏠',
      title: 'Direito Imobiliário',
      description: 'Segurança jurídica em contratos, regularizações e disputas de imóveis.',
    },
    {
      icon: '📄',
      title: 'Contratos e Indenizações',
      description: 'Elaboração, revisão e defesa de contratos e ações indenizatórias.',
    },
  ];
}
