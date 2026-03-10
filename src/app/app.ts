import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService, Notification } from './services/notification.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  sseNotifications: Notification[] = [];
  socketNotifications: Notification[] = [];
  
  sseActive = false;
  socketActive = false;
  
  testMessage = 'Hello from another tab!';
  userId = 'user-' + Math.floor(Math.random() * 1000);

  private sseSub: Subscription | null = null;
  private socketSub: Subscription | null = null;

  constructor(
    private notificationService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {}

  toggleSse() {
    if (this.sseActive) {
      this.sseSub?.unsubscribe();
      this.sseActive = false;
    } else {
      this.sseActive = true;
      this.sseSub = this.notificationService.subscribeToSse(this.userId).subscribe({
        next: (n) => {
          this.sseNotifications = [n, ...this.sseNotifications];
          this.notifications = [n, ...this.notifications];
          this.cdr.detectChanges(); // Force UI update
        },
        error: (err) => {
          console.error('SSE Error:', err);
          this.sseActive = false;
          this.cdr.detectChanges();
        }
      });
    }
  }

  toggleSocket() {
    if (this.socketActive) {
      this.socketSub?.unsubscribe();
      this.socketActive = false;
    } else {
      this.socketActive = true;
      this.socketSub = this.notificationService.subscribeToSocket().subscribe({
        next: (n) => {
          this.socketNotifications = [n, ...this.socketNotifications];
          this.notifications = [n, ...this.notifications];
          this.cdr.detectChanges(); // Force UI update
        },
        error: (err) => {
          console.error('Socket Error:', err);
          this.socketActive = false;
          this.cdr.detectChanges();
        }
      });
    }
  }

  sendNotification() {
    this.notificationService.sendTestNotification(this.testMessage).subscribe();
  }

  clearNotifications() {
    this.notifications = [];
    this.sseNotifications = [];
    this.socketNotifications = [];
    this.cdr.detectChanges();
  }

  ngOnDestroy() {
    this.sseSub?.unsubscribe();
    this.socketSub?.unsubscribe();
  }
}
