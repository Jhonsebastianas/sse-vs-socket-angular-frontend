# SSE vs Socket.io Demo - Frontend (Angular)

This project is a Proof of Concept (PoC) designed to compare two real-time communication technologies: **Server-Sent Events (SSE)** and **Socket.io (WebSockets)**.

## 🚀 Features
- **Notification Bell**: A real-time counter that increments as notifications arrive from either channel.
- **SSE Comparison Panel**: Displays real-time logs and status for Server-Sent Events.
- **Socket.io Comparison Panel**: Displays real-time logs and status for Socket.io (WebSockets).
- **Subscription Controls**: Buttons to start/stop each subscription independently.
- **Trigger Form**: A form to send messages to the backend, which then broadcasts them to all connected clients (simulating another tab).

## 🛠️ Tech Stack
- **Angular 17+**
- **Socket.io-client**
- **Bootstrap 5**
- **RxJS**

## 📋 Prerequisites
- Node.js 18+
- NPM 9+

## ⚙️ Installation & Running
1. Clone the repository.
2. Navigate to the `frontend` directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the application:
   ```bash
   npm start
   ```

The application will be available at: `http://localhost:4200`

## 📡 Communication Details
- **SSE Connection**: Connects to `http://localhost:8080/api/notifications/sse/subscribe`
- **Socket.io Connection**: Connects to `http://localhost:9092` using the WebSocket transport.
- **Trigger API**: Sends POST requests to `http://localhost:8080/api/notifications/send`
