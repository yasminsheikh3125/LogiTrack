# LogiTrack – Logistics Management System

## Project Overview

LogiTrack is a web-based logistics management system designed to simplify shipment management and provide a centralized dashboard for monitoring logistics operations.

The application is being developed using the MERN technology stack. It features a modern, dark-themed user interface with shipment statistics, delivery performance charts, and dedicated sections for managing logistics activities.

## Objectives

- Develop a user-friendly logistics management dashboard.
- Organize and monitor shipment information.
- Provide shipment tracking and status management.
- Maintain customer and fleet information.
- Store and manage application data using MongoDB.
- Build a responsive and interactive web application.

## Technology Stack

**Frontend**
- React.js
- HTML5
- CSS3
- JavaScript
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git
- GitHub
- npm

## Main Modules

1. **Dashboard:** Displays shipment statistics and delivery performance.
2. **Shipments:** Provides an interface for managing shipment records.
3. **Tracking:** Designed for monitoring shipment progress.
4. **Fleet:** Organizes fleet-related information.
5. **Customers:** Maintains customer details.
6. **Analytics:** Provides an overview of logistics performance.
7. **Settings:** Contains application preferences.

## Project Structure

```text
LogiTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd LogiTrack
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the server folder and configure the MongoDB connection string.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Do not upload your actual database credentials to GitHub.

### 5. Run the Application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd client
npm run dev
```

Open the local development URL provided by Vite in your browser.

## Project Status

The initial frontend interface and dashboard have been developed. Backend and database integration, along with additional application functionality, are planned as subsequent development tasks.

## Future Enhancements

- User authentication and authorization.
- Complete shipment management operations.
- Real-time shipment status updates.
- Customer and fleet management.
- Database-driven analytics.
- Improved application security and validation.

## Developer

**Yasmin Sheikh**  
B.Tech – Computer Science and Engineering  
Jhulelal Institute of Technology, Nagpur

