
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss']
})
export class SettingsPage {
  studentName = 'Student Name';
  email = 'student@example.com';
  rollNumber = 'Your Roll Number';

  eventNotifications = true;
  reminderNotifications = true;
  emailNotifications = false;

  saved = false;

  saveSettings(): void {
    this.saved = true;
  }
}
