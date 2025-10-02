# Event Registration System

A full-stack event registration system built with React frontend, Node.js/Express backend, and SQLite database.

## Project Structure

```
Event Registration/
├── frontend/          # React frontend application
├── backend/           # Node.js + Express API server
├── db/               # SQLite database and schema
├── tests/            # Playwright end-to-end tests
├── TEST_CASES.md     # Manual test cases documentation
└── README.md         # This file
```

## Features

- **User Registration**: Register users for events with validation
- **Event Management**: View available events with capacity information
- **Registration Tracking**: View all registrations with user and event details
- **Duplicate Prevention**: Prevents duplicate registrations for same user/event
- **Capacity Management**: Prevents over-registration beyond event capacity
- **Responsive Design**: Works on desktop and mobile devices
- **Comprehensive Testing**: Full test suite with Playwright

## How to Run the Project Locally

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Quick Setup

```bash
# Clone or navigate to the project directory
cd "Event Registration"

# Run the automated setup script
./setup.sh
```

### Manual Setup

#### 1. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install test dependencies
cd ../tests
npm install

# Install root dependencies
cd ..
npm install
```

#### 2. Initialize Database

```bash
cd db
node init.js
```

#### 3. Start the Application

**Option A: Start everything manually**

```bash
# Terminal 1 - Start backend
cd backend
npm start

# Terminal 2 - Start frontend
cd frontend
npm start
```

**Option B: Use root scripts**

```bash
# Start both frontend and backend
npm start

# Or start in development mode
npm run dev
```

#### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/api/health

## API Endpoints

### Events
- `GET /api/events` - Get all available events

### Registration
- `POST /api/register` - Register a new user for an event
  - Body: `{ name, email, eventId }`

### Registrations
- `GET /api/registrations` - Get all registrations with user and event details

### Health
- `GET /api/health` - Health check endpoint

## Database Schema

### Users Table
- `id` (TEXT, PRIMARY KEY)
- `name` (TEXT, NOT NULL)
- `email` (TEXT, NOT NULL, UNIQUE)

### Events Table
- `id` (TEXT, PRIMARY KEY)
- `title` (TEXT, NOT NULL)
- `description` (TEXT)
- `date` (TEXT, NOT NULL)
- `capacity` (INTEGER, NOT NULL)

### Registrations Table
- `id` (TEXT, PRIMARY KEY)
- `user_id` (TEXT, NOT NULL, FOREIGN KEY)
- `event_id` (TEXT, NOT NULL, FOREIGN KEY)
- `timestamp` (DATETIME, DEFAULT CURRENT_TIMESTAMP)

## How to Run Playwright Tests

### Prerequisites
- Backend and frontend servers must be running
- Database initialized with sample data

### Run Tests

```bash
# Navigate to tests directory
cd tests

# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests with UI mode
npm run test:ui

# Run tests in debug mode
npm run test:debug

# View test report
npm run report
```

### Test Configuration

The tests are configured to run across multiple browsers:
- Chrome (Chromium)
- Firefox
- Safari (WebKit)
- Mobile Chrome
- Mobile Safari

Tests automatically start the backend and frontend servers before running.

## Manual Test Cases

See `TEST_CASES.md` for comprehensive manual testing procedures including:

- Valid registration flow
- Duplicate registration prevention
- Missing required fields validation
- Event capacity exceeded handling
- View registrations functionality
- Cross-browser compatibility
- Responsive design testing

## Sample Data

The database is initialized with sample events for testing:
- **Tech Conference 2024** (March 15, 2024) - Capacity: 500
- **Workshop: React Fundamentals** (March 20, 2024) - Capacity: 30

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start  # Starts development server with hot reload
```

### Database Management
```bash
# Reset database
rm db/events.db
cd db
node init.js
```

## Known Issues and Limitations

1. **Event Capacity Testing**: Testing capacity exceeded scenarios requires manual setup of low-capacity events
2. **Database Reset**: No automated database reset functionality (manual process required)
3. **User Management**: No user profile management or password functionality
4. **Event Management**: No admin interface for creating/editing events
5. **Email Validation**: Basic email format validation only
6. **Concurrent Registration**: No handling of simultaneous registration attempts

## Troubleshooting

### Common Issues

1. **Port already in use**: 
   - Backend: Change PORT in backend/server.js
   - Frontend: Change port in frontend/package.json

2. **Database not found**: 
   ```bash
   cd db
   node init.js
   ```

3. **CORS errors**: 
   - Ensure backend is running on port 3001
   - Check frontend proxy configuration

4. **Tests failing**: 
   - Ensure both frontend and backend are running
   - Check database is initialized
   - Verify no port conflicts

5. **Module not found errors**:
   - Run `npm install` in each directory
   - Check Node.js version compatibility

### Reset Everything
```bash
# Stop all servers
# Remove node_modules and reinstall
rm -rf */node_modules
rm -rf node_modules
npm run install-all

# Reset database
rm db/events.db
cd db
node init.js
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3001
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `cd tests && npm test`
5. Run manual tests as per TEST_CASES.md
6. Submit a pull request

## License

MIT License - see LICENSE file for details
