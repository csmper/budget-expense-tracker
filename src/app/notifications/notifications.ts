import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [],
  templateUrl: './notifications.html',
  styleUrls: ['./notifications.scss']
})

export class Notifications {
  // Example notification structure
  private readonly notifications = signal<{
    id: number;
    type: 'alert' | 'reminder';
    message: string;
    read: boolean;
  }[]>([
    { id: 1, type: 'alert', message: 'You are nearing your budget limit!', read: false },
    { id: 2, type: 'reminder', message: 'Rent is due tomorrow.', read: false }
  ]);

  // Computed for unread notifications
  readonly unreadCount = computed(() =>
    this.notifications().filter(n => !n.read).length
  );

  // Mark notification as read
  markAsRead(id: number) {
    this.notifications.update(list =>
      list.map(n => n.id === id ? { ...n, read: true } : n)
    );
  }

  // Add a new notification
  addNotification(type: 'alert' | 'reminder', message: string) {
    const nextId = Math.max(0, ...this.notifications().map(n => n.id)) + 1;
    this.notifications.update(list => [
      ...list,
      { id: nextId, type, message, read: false }
    ]);
  }

  // Remove a notification
  removeNotification(id: number) {
    this.notifications.update(list => list.filter(n => n.id !== id));
  }

  // Get all notifications
  get all() {
    return this.notifications();
  }
}
