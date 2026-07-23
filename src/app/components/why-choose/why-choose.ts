import { Component } from '@angular/core';

@Component({
  selector: 'app-why-choose',
  imports: [],
  templateUrl: './why-choose.html',
  styleUrl: './why-choose.scss',
})
export class WhyChoose {
  readonly reasons = [
    {
      title: 'Atendimento próximo e humano',
      description: 'Cada cliente é acompanhado diretamente pela equipe responsável pelo caso, do início ao fim.',
    },
    {
      title: 'Transparência em cada etapa',
      description: 'Comunicação clara sobre prazos, estratégia e custos, sem letras miúdas.',
    },
    {
      title: 'Experiência multidisciplinar',
      description: 'Times especializados em diferentes áreas do Direito trabalhando de forma integrada.',
    },
    {
      title: 'Resultados comprovados',
      description: 'Histórico consistente de casos bem-sucedidos para pessoas físicas e empresas.',
    },
  ];
}
