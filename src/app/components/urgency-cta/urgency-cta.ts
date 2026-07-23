import { Component } from '@angular/core';
import { ContactModalService } from '../../services/contact-modal.service';

@Component({
  selector: 'app-urgency-cta',
  imports: [],
  templateUrl: './urgency-cta.html',
  styleUrl: './urgency-cta.scss',
})
export class UrgencyCta {
  constructor(private readonly contactModal: ContactModalService) {}

  openContact(): void {
    this.contactModal.open();
  }
}
