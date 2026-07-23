import { Component, signal } from '@angular/core';
import { ContactModalService } from '../../services/contact-modal.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly menuOpen = signal(false);

  readonly links = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Áreas de Atuação', href: '#areas' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contato', href: '#contato' },
  ];

  constructor(private readonly contactModal: ContactModalService) {}

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  openContact(): void {
    this.closeMenu();
    this.contactModal.open();
  }
}
