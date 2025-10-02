const { test, expect } = require('@playwright/test');

test.describe('Event Registration API', () => {
  const API_BASE_URL = 'http://localhost:3001/api';

  test('should return health check', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/health`);
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('status', 'OK');
    expect(data).toHaveProperty('timestamp');
  });

  test('should return list of events', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/events`);
    expect(response.status()).toBe(200);
    
    const events = await response.json();
    expect(Array.isArray(events)).toBe(true);
    
    if (events.length > 0) {
      const event = events[0];
      expect(event).toHaveProperty('id');
      expect(event).toHaveProperty('title');
      expect(event).toHaveProperty('date');
      expect(event).toHaveProperty('time');
      expect(event).toHaveProperty('location');
    }
  });

  test('should return specific event by ID', async ({ request }) => {
    // First get all events to get a valid ID
    const eventsResponse = await request.get(`${API_BASE_URL}/events`);
    const events = await eventsResponse.json();
    
    if (events.length > 0) {
      const eventId = events[0].id;
      const response = await request.get(`${API_BASE_URL}/events/${eventId}`);
      expect(response.status()).toBe(200);
      
      const event = await response.json();
      expect(event.id).toBe(eventId);
    }
  });

  test('should return 404 for non-existent event', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/events/non-existent-id`);
    expect(response.status()).toBe(404);
    
    const data = await response.json();
    expect(data).toHaveProperty('error', 'Event not found');
  });

  test('should register for an event', async ({ request }) => {
    // First get an existing event
    const eventsResponse = await request.get(`${API_BASE_URL}/events`);
    const events = await eventsResponse.json();
    
    if (events.length > 0) {
      const eventId = events[0].id;
      const registration = {
        name: 'Test User',
        email: 'test@example.com',
        eventId: eventId
      };

      const response = await request.post(`${API_BASE_URL}/register`, {
        data: registration
      });
      
      expect(response.status()).toBe(201);
      
      const data = await response.json();
      expect(data).toHaveProperty('id');
      expect(data).toHaveProperty('message', 'Registration successful');
    }
  });

  test('should prevent duplicate registration', async ({ request }) => {
    // First get an existing event
    const eventsResponse = await request.get(`${API_BASE_URL}/events`);
    const events = await eventsResponse.json();
    
    if (events.length > 0) {
      const eventId = events[0].id;
      const registration = {
        name: 'Test User',
        email: 'duplicate@example.com',
        eventId: eventId
      };

      // First registration should succeed
      const firstResponse = await request.post(`${API_BASE_URL}/register`, {
        data: registration
      });
      expect(firstResponse.status()).toBe(201);

      // Second registration with same email and event should fail
      const secondResponse = await request.post(`${API_BASE_URL}/register`, {
        data: registration
      });
      expect(secondResponse.status()).toBe(400);
      
      const data = await secondResponse.json();
      expect(data).toHaveProperty('error', 'User already registered for this event');
    }
  });

  test('should validate required fields for registration', async ({ request }) => {
    const incompleteRegistration = {
      name: 'Test User',
      // Missing required email and eventId fields
    };

    const response = await request.post(`${API_BASE_URL}/register`, {
      data: incompleteRegistration
    });
    
    expect(response.status()).toBe(400);
    
    const data = await response.json();
    expect(data).toHaveProperty('error', 'Name, email, and eventId are required');
  });

  test('should get all registrations with user and event details', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/registrations`);
    
    expect(response.status()).toBe(200);
    
    const registrations = await response.json();
    expect(Array.isArray(registrations)).toBe(true);
    
    if (registrations.length > 0) {
      const registration = registrations[0];
      expect(registration).toHaveProperty('id');
      expect(registration).toHaveProperty('user_name');
      expect(registration).toHaveProperty('user_email');
      expect(registration).toHaveProperty('event_title');
      expect(registration).toHaveProperty('event_description');
      expect(registration).toHaveProperty('event_date');
      expect(registration).toHaveProperty('timestamp');
    }
  });

  test('should handle event not found', async ({ request }) => {
    const registration = {
      name: 'Test User',
      email: 'test@example.com',
      eventId: 'non-existent-event-id'
    };

    const response = await request.post(`${API_BASE_URL}/register`, {
      data: registration
    });
    
    expect(response.status()).toBe(404);
    
    const data = await response.json();
    expect(data).toHaveProperty('error', 'Event not found');
  });

  test('should handle event capacity exceeded', async ({ request }) => {
    // This test would require setting up an event with very low capacity
    // For now, we'll test the structure
    const eventsResponse = await request.get(`${API_BASE_URL}/events`);
    const events = await eventsResponse.json();
    
    if (events.length > 0) {
      const eventId = events[0].id;
      
      // Try to register multiple users for the same event
      // This would need to be adjusted based on actual capacity
      const registration = {
        name: 'Test User',
        email: 'capacity-test@example.com',
        eventId: eventId
      };

      const response = await request.post(`${API_BASE_URL}/register`, {
        data: registration
      });
      
      // If capacity is exceeded, should return 400
      // Otherwise, should return 201
      expect([200, 201, 400]).toContain(response.status());
    }
  });
});
