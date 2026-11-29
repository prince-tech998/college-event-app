
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService, Registration } from '../services/event.service';

@Component({
  selector: 'app-registrations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './registrations.page.html',
  styleUrls: ['./registrations.page.scss']
})
export class RegistrationsPage {
  registrations: Registration[] = [];

  constructor(public eventService: EventService) {
    this.eventService.registrations$.subscribe(data => {
      this.registrations = data;
    });
  }

  cancel(item: Registration): void {
    this.eventService.cancelRegistration(
      item.event.id,
      item.rollNumber
    );
  }
}
