# Employee Hub - Modern Team Management System

## Project Description

Employee Hub is a modern, full-stack CRUD application for managing employee data. Built with Node.js/Express backend and React frontend, it features a beautiful glassmorphism UI with smooth animations and interactive elements. The application provides complete employee management functionality with real-time search, form validation, and responsive design.

## Local Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm package manager

### Installation & Setup

1. **Clone and navigate to project directory**
2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

### Running the Application

1. **Start backend server (Terminal 1):**
   ```bash
   npm run dev
   ```
   - Server runs on: http://localhost:5000
   - API endpoints available at: http://localhost:5000/api/employees

2. **Start frontend application (Terminal 2):**
   ```bash
   npm run client
   ```
   - React app runs on: http://localhost:3000
   - Automatically opens in browser

## Running Test Cases

**Execute backend API tests:**
```bash
npm test
```

**Test Coverage Includes:**
- All CRUD endpoint functionality (GET, POST, PUT, DELETE)
- Input validation and error handling
- Database operations and data persistence
- Edge cases and error scenarios

## Design Choices & Assumptions

### Technical Architecture
- **Backend**: Express.js with RESTful API design
- **Database**: SQLite for simplicity and portability (no external DB setup required)
- **Frontend**: React with functional components and hooks
- **Styling**: Pure CSS with modern design patterns

### Key Design Decisions

1. **SQLite Database Choice**
   - Assumption: Lightweight, file-based database suitable for demo/development
   - No external database server setup required
   - Easy to deploy and distribute

2. **Modern UI/UX Design**
   - Glassmorphism design with backdrop blur effects
   - Gradient backgrounds and smooth animations
   - Interactive hover states and micro-animations
   - Mobile-responsive design

3. **Form Validation Strategy**
   - Frontend validation for immediate user feedback
   - Backend validation for data integrity
   - Real-time error display with shake animations

4. **State Management**
   - React hooks (useState, useEffect) for simplicity
   - No external state management library needed for this scope
   - Local component state with prop drilling

5. **API Design**
   - RESTful endpoints following standard conventions
   - Consistent error response format
   - Proper HTTP status codes

### Assumptions Made

- **Single User Environment**: No authentication/authorization implemented
- **Development Focus**: Optimized for local development and demonstration
- **Data Scope**: Employee records with basic fields (name, email, position)
- **Browser Support**: Modern browsers with ES6+ support
- **Network**: Application runs on localhost with reliable connection

## Core Features Implemented

### ✅ Required Features
- **Complete CRUD Operations**: Create, Read, Update, Delete employees
- **RESTful API**: Full backend API with proper endpoints
- **Database Persistence**: SQLite database with automatic table creation
- **React Frontend**: Modern UI with table display and forms
- **Modal Editing**: Edit employees in overlay modal

### ✨ Bonus Features
- **Real-time Search**: Filter employees by name instantly
- **Form Validation**: Frontend validation with error messages
- **Comprehensive Tests**: Backend API test coverage
- **Modern UI**: Glassmorphism design with animations
- **Responsive Design**: Mobile-friendly layout

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Retrieve all employees |
| GET | `/api/employees/:id` | Get specific employee |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/:id` | Update existing employee |
| DELETE | `/api/employees/:id` | Delete employee |

**Employee Data Structure:**
```json
{
  "id": "integer (auto-generated)",
  "name": "string (required)",
  "email": "string (required, unique)",
  "position": "string (required)"
}
```

## Technology Stack

- **Backend**: Node.js, Express.js, SQLite3
- **Frontend**: React 18, Modern CSS3
- **Testing**: Jest, Supertest
- **Development**: Nodemon for auto-restart

## Project Structure

```
employee-hub/
├── server.js              # Express API server
├── employees.db           # SQLite database (auto-created)
├── server.test.js         # API test suite
├── package.json           # Backend dependencies
├── client/                # React frontend
│   ├── public/
│   │   └── index.html     # HTML template with favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.js    # Add employee form
│   │   │   ├── EmployeeTable.js   # Employee data table
│   │   │   └── EditModal.js       # Edit modal component
│   │   ├── App.js         # Main application
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Modern styling
│   └── package.json       # Frontend dependencies
└── README.md
```

## Development Notes

### Database Schema
SQLite table auto-created with:
- `id`: Primary key (auto-increment)
- `name`: Text, not null
- `email`: Text, not null, unique
- `position`: Text, not null

### Performance Considerations
- CSS animations use transform/opacity for 60fps performance
- React functional components with proper dependency arrays
- Debounced search for optimal filtering
- Minimal re-renders with efficient state management

---

**Built with ❤️ using modern web technologies**