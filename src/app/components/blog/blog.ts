import { Component } from '@angular/core';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.html',
  styleUrl: './blog.scss',
})
export class Blog {
  readonly posts = [
    { tag: 'Direito do Consumidor', title: 'O que fazer quando um voo é cancelado?' },
    { tag: 'Direito Empresarial', title: 'Quanto custa contratar um advogado empresarial?' },
    { tag: 'Direito de Família', title: 'Como funciona a nova licença-paternidade' },
    { tag: 'Direito do Agronegócio', title: 'Prorrogação de dívida rural: entenda seus direitos' },
    { tag: 'Direito Bancário', title: 'Golpe do Pix: é possível reaver o valor?' },
    { tag: 'Direito Cível', title: 'Indenização por danos morais: quando cabe?' },
  ];
}
