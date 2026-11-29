
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventService, EventItem } from '../services/event.service';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './events.page.html',
  styleUrls: ['./events.page.scss']
})
export class EventsPage {
  searchText = '';
  selectedCategory = 'All';
  selectedEvent: EventItem | null = null;

  showForm = false;
  studentName = '';
  rollNumber = '';

  message = '';

  constructor(public eventService: EventService) {}

  get filteredEvents(): EventItem[] {
    return this.eventService.events.filter(event => {
      const matchesSearch =
        event.name.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'All' ||
        event.category === this.selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }

  openRegistration(event: EventItem): void {
    this.selectedEvent = event;
    this.showForm = true;
    this.message = '';
  }

  closeForm(): void {
    this.showForm = false;
    this.selectedEvent = null;
  }

  register(): void {
    if (!this.selectedEvent || !this.studentName.trim() ||
        !this.rollNumber.trim()) {
      this.message = 'Please fill in all fields.';
      return;
    }

    const success = this.eventService.register(
      this.studentName.trim(),
      this.rollNumber.trim(),
      this.selectedEvent
    );

    this.message = success
      ? 'Registration successful!'
      : 'You are already registered for this event.';

    if (success) {
      this.studentName = '';
      this.rollNumber = '';
    }
  }
}
