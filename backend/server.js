const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database setup
const dbPath = path.join(__dirname, '../db/events.db');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    )
  `);

  // Events table
  db.run(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      date TEXT NOT NULL,
      capacity INTEGER NOT NULL
    )
  `);

  // Registrations table
  db.run(`
    CREATE TABLE IF NOT EXISTS registrations (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      event_id TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id),
      FOREIGN KEY (event_id) REFERENCES events (id)
    )
  `);
});

// API Routes

// Get all events
app.get('/api/events', (req, res) => {
  db.all('SELECT * FROM events ORDER BY date ASC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Register a new user for an event
app.post('/api/register', (req, res) => {
  const { name, email, eventId } = req.body;
  
  if (!name || !email || !eventId) {
    res.status(400).json({ error: 'Name, email, and eventId are required' });
    return;
  }

  // Check if event exists and has capacity
  db.get('SELECT * FROM events WHERE id = ?', [eventId], (err, event) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!event) {
      res.status(404).json({ error: 'Event not found' });
      return;
    }

    // Check current registrations for this event
    db.get('SELECT COUNT(*) as count FROM registrations WHERE event_id = ?', [eventId], (err, result) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      if (result.count >= event.capacity) {
        res.status(400).json({ error: 'Event capacity exceeded' });
        return;
      }

      // Check if user already exists
      db.get('SELECT * FROM users WHERE email = ?', [email], (err, existingUser) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }

        let userId;
        if (existingUser) {
          userId = existingUser.id;
        } else {
          // Create new user
          userId = uuidv4();
          db.run('INSERT INTO users (id, name, email) VALUES (?, ?, ?)', [userId, name, email], (err) => {
            if (err) {
              res.status(500).json({ error: err.message });
              return;
            }
          });
        }

        // Check if user is already registered for this event
        db.get('SELECT * FROM registrations WHERE user_id = ? AND event_id = ?', [userId, eventId], (err, existingRegistration) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          if (existingRegistration) {
            res.status(400).json({ error: 'User already registered for this event' });
            return;
          }

          // Create registration
          const registrationId = uuidv4();
          db.run(
            'INSERT INTO registrations (id, user_id, event_id) VALUES (?, ?, ?)',
            [registrationId, userId, eventId],
            function(err) {
              if (err) {
                res.status(500).json({ error: err.message });
                return;
              }
              res.status(201).json({ 
                id: registrationId, 
                message: 'Registration successful' 
              });
            }
          );
        });
      });
    });
  });
});

// Get all registrations with user and event details
app.get('/api/registrations', (req, res) => {
  db.all(`
    SELECT 
      r.id,
      r.timestamp,
      u.name as user_name,
      u.email as user_email,
      e.title as event_title,
      e.description as event_description,
      e.date as event_date
    FROM registrations r
    JOIN users u ON r.user_id = u.id
    JOIN events e ON r.event_id = e.id
    ORDER BY r.timestamp DESC
  `, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
