import { Component } from '@angular/core';

@Component({
  selector: 'app-specialties',
  imports: [],
  templateUrl: './specialties.html',
  styleUrl: './specialties.scss',
})
export class Specialties {
  readonly areas = [
    { title: 'Direito Empresarial', items: ['Contratos societários', 'Compliance', 'Fusões e aquisições'] },
    { title: 'Direito de Família', items: ['Divórcio e guarda', 'Pensão alimentícia', 'Inventário e partilha'] },
    { title: 'Direito Cível', items: ['Ações indenizatórias', 'Cobranças', 'Contratos em geral'] },
    { title: 'Direito Trabalhista', items: ['Defesa de empregadores', 'Ações trabalhistas', 'Acordos e rescisões'] },
    { title: 'Direito Imobiliário', items: ['Regularização de imóveis', 'Usucapião', 'Contratos de locação'] },
    { title: 'Direito Tributário', items: ['Planejamento tributário', 'Defesa em autuações', 'Recuperação de créditos'] },
    { title: 'Direito Previdenciário', items: ['Aposentadorias', 'Revisão de benefícios', 'Auxílios e pensões'] },
    { title: 'Direito do Consumidor', items: ['Voos cancelados', 'Cobranças indevidas', 'Fraudes bancárias'] },
  ];
}
