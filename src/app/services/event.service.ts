import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface EventItem {
  id: number;
  name: string;
  category: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

export interface Registration {
  name: string;
  rollNumber: string;
  event: EventItem;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {
  events: EventItem[] = [
    {
      id: 1,
      name: 'Tech Fest 2026',
      category: 'Technical',
      date: '15 December 2026',
      time: '10 AM',
      location: 'Auditorium',
      description: 'Coding and technical competitions.'
    },
    {
      id: 2,
      name: 'Cultural Night',
      category: 'Cultural',
      date: '18 December 2026',
      time: '5 PM',
      location: 'Main Stage',
      description: 'Dance and music performances.'
    },
    {
      id: 3,
      name: 'Cricket Tournament',
      category: 'Sports',
      date: '20 December 2026',
      time: '9 AM',
      location: 'College Ground',
      description: 'College cricket tournament.'
    },
    {
      id: 4,
      name: 'Hackathon',
      category: 'Technical',
      date: '22 December 2026',
      time: '10 AM',
      location: 'Computer Lab',
      description: 'Technical innovation competition.'
    }
  ];

  private subject = new BehaviorSubject<Registration[]>([]);
  registrations$ = this.subject.asObservable();

  getRegistrations(): Registration[] {
    return this.subject.value;
  }

  register(name: string, roll: string, event: EventItem): boolean {
    const exists = this.subject.value.some(
      r => r.event.id === event.id && r.rollNumber === roll
    );

    if (exists) return false;

    this.subject.next([
      ...this.subject.value,
      { name, rollNumber: roll, event }
    ]);

    return true;
  }

  cancelRegistration(id: number, roll: string): void {
    this.subject.next(
      this.subject.value.filter(
        r => !(r.event.id === id && r.rollNumber === roll)
      )
    );
  }
}
