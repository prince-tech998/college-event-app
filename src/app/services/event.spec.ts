
import { Injectable, signal, computed } from '@angular/core';

export interface CollegeEvent {
  id: number;
  name: string;
  category: string;
  date: string;
  venue: string;
  description: string;
  image: string;
  price: number;
}

export interface EventRegistration {
  id: number;
  studentName: string;
  rollNumber: string;
  email: string;
  eventId: number;
  eventName: string;
  registeredOn: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {

  events = signal<CollegeEvent[]>([
    {
      id: 1,
      name: 'Tech Fest 2026',
      category: 'Technology',
      date: '2026-12-10',
      venue: 'College Auditorium',
      description: 'Explore technology, coding and innovation.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87',
      price: 0
    },
    {
      id: 2,
      name: 'Cultural Fest',
      category: 'Cultural',
      date: '2026-12-15',
      venue: 'Main Campus',
      description: 'Enjoy music, dance and cultural performances.',
      image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a',
      price: 100
    },
    {
      id: 3,
      name: 'Sports Day',
      category: 'Sports',
      date: '2026-12-20',
      venue: 'College Ground',
      description: 'Participate in exciting sports activities.',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211',
      price: 50
    },
    {
      id: 4,
      name: 'Hackathon',
      category: 'Technology',
      date: '2026-12-25',
      venue: 'Computer Lab',
      description: 'Build innovative projects with your team.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
      price: 0
    },
    {
      id: 5,
      name: 'Photography Contest',
      category: 'Creative',
      date: '2026-12-28',
      venue: 'Seminar Hall',
      description: 'Show your creativity through photography.',
      image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d',
      price: 30
    }
  ]);

  registrations = signal<EventRegistration[]>(
    this.loadRegistrations()
  );

  totalRegistrations = computed(
    () => this.registrations().length
  );

  private loadRegistrations(): EventRegistration[] {
    try {
      const saved = localStorage.getItem('collegeRegistrations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  private saveRegistrations(): void {
    localStorage.setItem(
      'collegeRegistrations',
      JSON.stringify(this.registrations())
    );
  }

  getEventById(id: number): CollegeEvent | undefined {
    return this.events().find(event => event.id === id);
  }

  registerStudent(
    data: Omit<EventRegistration, 'id' | 'registeredOn' | 'eventName'>
  ): boolean {

    const alreadyRegistered = this.registrations().some(
      registration =>
        registration.rollNumber.toLowerCase() ===
        data.rollNumber.toLowerCase() &&
        registration.eventId === data.eventId
    );

    if (alreadyRegistered) {
      return false;
    }

    const selectedEvent = this.getEventById(data.eventId);

    if (!selectedEvent) {
      return false;
    }

    const newRegistration: EventRegistration = {
      ...data,
      id: Date.now(),
      eventName: selectedEvent.name,
      registeredOn: new Date().toISOString()
    };

    this.registrations.update(list => [
      ...list,
      newRegistration
    ]);

    this.saveRegistrations();

    return true;
  }

  deleteRegistration(id: number): void {
    this.registrations.update(list =>
      list.filter(registration => registration.id !== id)
    );

    this.saveRegistrations();
  }
}
