import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactModalService } from '../../services/contact-modal.service';

@Component({
  selector: 'app-contact-modal',
  imports: [FormsModule],
  templateUrl: './contact-modal.html',
  styleUrl: './contact-modal.scss',
})
export class ContactModal {
  readonly submitted = signal(false);

  name = '';
  email = '';
  whatsapp = '';
  message = '';

  constructor(readonly contactModal: ContactModalService) {}

  close(): void {
    this.contactModal.close();
    this.submitted.set(false);
    this.name = '';
    this.email = '';
    this.whatsapp = '';
    this.message = '';
  }

  submit(): void {
    if (!this.name || !this.whatsapp) {
      return;
    }
    this.submitted.set(true);
  }
}
