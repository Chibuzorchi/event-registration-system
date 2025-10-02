const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

// Database path
const dbPath = path.join(__dirname, 'events.db');

// Read schema file
const schemaPath = path.join(__dirname, 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

// Create database and initialize
const db = new sqlite3.Database(dbPath);

console.log('Initializing database...');

db.serialize(() => {
  // Execute schema
  db.exec(schema, (err) => {
    if (err) {
      console.error('Error creating tables:', err);
    } else {
      console.log('Database initialized successfully!');
      console.log('Database file:', dbPath);
    }
  });
});

db.close((err) => {
  if (err) {
    console.error('Error closing database:', err);
  } else {
    console.log('Database connection closed.');
  }
});

module.exports = { dbPath };
