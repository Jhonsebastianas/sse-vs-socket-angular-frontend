import { Injectable, NgZone } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { io, Socket } from 'socket.io-client';

export interface Notification {
  id: string;
  message: string;
  type: 'SSE' | 'SOCKET';
  timestamp: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private socket: Socket | null = null;
  private eventSource: EventSource | null = null;
  
  private notificationsSubject = new Subject<Notification>();
  notifications$ = this.notificationsSubject.asObservable();

  constructor(private zone: NgZone) {}

  // SSE Implementation
  subscribeToSse(userId: string): Observable<Notification> {
    this.stopSse();
    const url = `http://localhost:8080/api/notifications/sse/subscribe?userId=${userId}`;
    
    return new Observable(observer => {
      this.eventSource = new EventSource(url);

      this.eventSource.addEventListener('notification', (event: MessageEvent) => {
        this.zone.run(() => {
          const notification: Notification = JSON.parse(event.data);
          // We don't push to notificationsSubject here to avoid duplication 
          // if the component is already listening to the observable returned by this method
          observer.next(notification);
        });
      });

      this.eventSource.onerror = (error) => {
        this.zone.run(() => observer.error(error));
      };

      return () => this.stopSse();
    });
  }

  stopSse() {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
  }

  // Socket.io Implementation
  subscribeToSocket(): Observable<Notification> {
    this.stopSocket();
    this.socket = io('http://localhost:9092', {
      transports: ['websocket']
    });

    return new Observable(observer => {
      this.socket?.on('notification', (data: Notification) => {
        this.zone.run(() => {
          observer.next(data);
        });
      });

      this.socket?.on('connect_error', (error) => {
        this.zone.run(() => observer.error(error));
      });

      return () => this.stopSocket();
    });
  }

  stopSocket() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Trigger notification (simulating another tab)
  sendTestNotification(message: string): Observable<any> {
    return new Observable(observer => {
      fetch('http://localhost:8080/api/notifications/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message })
      }).then(response => {
        observer.next(response);
        observer.complete();
      }).catch(error => {
        observer.error(error);
      });
    });
  }
}
