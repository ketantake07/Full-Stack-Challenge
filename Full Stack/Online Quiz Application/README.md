# Online Quiz Application 🧠

## Project Description

A modern, full-stack quiz application built with React and Node.js that allows users to take a timed quiz and receive detailed results. The application features a sleek glassmorphism design with smooth animations and responsive layout.

## Features

### Core Features ✅
- **Backend**: Express.js server with SQLite database
- **Frontend**: React SPA with modern UI/UX
- **Quiz Flow**: Start → Questions with navigation → Detailed results
- **API**: RESTful endpoints for questions and scoring

### Bonus Features ✨
- **Timer**: 5-minute countdown with auto-submit
- **Detailed Results**: Question-by-question breakdown
- **Modern Design**: Glassmorphism UI with gradients and animations
- **Responsive**: Mobile-friendly design
- **Test Coverage**: Comprehensive backend tests

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm

### Quick Start

1. **Clone and setup:**
   ```bash
   # Run the automated setup script
   setup.bat
   ```

2. **Manual setup (alternative):**
   ```bash
   # Backend setup
   cd backend
   npm install
   
   # Frontend setup (in new terminal)
   cd frontend
   npm install
   ```

### Running the Application

1. **Start Backend** (Terminal 1):
   ```bash
   cd backend
   npm start
   ```
   Server runs on http://localhost:5000

2. **Start Frontend** (Terminal 2):
   ```bash
   cd frontend
   npm start
   ```
   Application opens at http://localhost:3000

## Running Test Cases

```bash
cd backend
npm test
```

**Test Coverage:**
- ✅ Questions API endpoint validation
- ✅ Scoring logic accuracy
- ✅ Error handling for incorrect answers
- ✅ Database integrity

## Project Structure

```
Online Quiz Application/
├── backend/
│   ├── server.js          # Express server & API routes
│   ├── database.js        # SQLite setup & sample data
│   ├── server.test.js     # Jest test suite
│   └── package.json       # Backend dependencies
├── frontend/
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Modern styling
│   │   └── index.js       # React entry point
│   ├── public/
│   │   └── index.html     # HTML template
│   └── package.json       # Frontend dependencies
├── setup.bat              # Automated setup script
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/questions` | Fetch quiz questions (without answers) |
| POST | `/api/submit` | Submit answers and get detailed results |

## Design Choices & Assumptions

### Technical Decisions

1. **SQLite Database**: Chosen for simplicity and portability
   - In-memory database for tests
   - File-based for development
   - Auto-initialization with sample questions

2. **React State Management**: Used built-in hooks instead of Redux
   - Simpler for small application scope
   - useState for quiz state, answers, and navigation
   - useEffect for timer functionality

3. **API Design**: RESTful approach
   - Separate endpoints for questions and submission
   - Questions endpoint excludes correct answers for security
   - Detailed response format for results

### UI/UX Decisions

1. **Modern Design**: Glassmorphism with gradients
   - Professional appearance
   - Smooth animations and hover effects
   - Responsive design for all devices

2. **Timer Implementation**: 5-minute countdown
   - Auto-submit when time expires
   - Visual countdown display
   - Sticky header for constant visibility

3. **Navigation**: Previous/Next buttons
   - Non-linear navigation allowed
   - Submit button only on last question
   - Progress indicator in header

### Assumptions

1. **Single Quiz**: Application supports one quiz with 5 questions
2. **Question Format**: Multiple choice with 4 options (A, B, C, D)
3. **Scoring**: Simple correct/incorrect scoring (no partial credit)
4. **Browser Support**: Modern browsers with ES6+ support
5. **Network**: Local development environment

### Sample Data

Includes 5 diverse questions covering:
- Geography (2 questions)
- Science (1 question)
- Mathematics (1 question)
- Literature (1 question)

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Performance Considerations

- Lightweight SQLite database
- Minimal API calls (2 total per quiz session)
- Optimized React rendering
- CSS animations using transforms for better performance