const http = require('http');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Test database connection
const dbPath = path.join(__dirname, 'db/events.db');
const db = new sqlite3.Database(dbPath);

console.log('Testing Event Registration System...\n');

// Test 1: Database connection and sample data
console.log('1. Testing database connection...');
db.all('SELECT COUNT(*) as count FROM events', (err, rows) => {
  if (err) {
    console.error('❌ Database error:', err.message);
  } else {
    console.log(`✅ Database connected. Found ${rows[0].count} events.`);
  }
});

// Test 2: Sample events
console.log('\n2. Checking sample events...');
db.all('SELECT id, title, date, location FROM events', (err, rows) => {
  if (err) {
    console.error('❌ Error fetching events:', err.message);
  } else {
    console.log('✅ Sample events found:');
    rows.forEach(event => {
      console.log(`   - ${event.title} (${event.date}) at ${event.location}`);
    });
  }
});

// Test 3: Backend server (if running)
console.log('\n3. Testing backend API...');
const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/health',
  method: 'GET',
  timeout: 2000
};

const req = http.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      console.log('✅ Backend API is running:', response.status);
    } catch (e) {
      console.log('❌ Backend API response error:', data);
    }
  });
});

req.on('error', (err) => {
  console.log('❌ Backend API not running. Start with: cd backend && npm start');
});

req.on('timeout', () => {
  console.log('❌ Backend API timeout. Start with: cd backend && npm start');
  req.destroy();
});

req.end();

// Test 4: Frontend (if running)
console.log('\n4. Testing frontend...');
const frontendOptions = {
  hostname: 'localhost',
  port: 3000,
  path: '/',
  method: 'GET',
  timeout: 2000
};

const frontendReq = http.request(frontendOptions, (res) => {
  console.log('✅ Frontend is running on http://localhost:3000');
});

frontendReq.on('error', (err) => {
  console.log('❌ Frontend not running. Start with: cd frontend && npm start');
});

frontendReq.on('timeout', () => {
  console.log('❌ Frontend timeout. Start with: cd frontend && npm start');
  frontendReq.destroy();
});

frontendReq.end();

// Close database after a short delay
setTimeout(() => {
  db.close();
  console.log('\n✅ System test completed!');
  console.log('\nTo start the full system:');
  console.log('1. Backend: cd backend && npm start');
  console.log('2. Frontend: cd frontend && npm start');
  console.log('3. Tests: cd tests && npm test');
}, 3000);
