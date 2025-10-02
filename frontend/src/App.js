import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

function App() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [currentView, setCurrentView] = useState('register'); // 'register' or 'view'
  const [registrationForm, setRegistrationForm] = useState({
    name: '',
    email: '',
    eventId: ''
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/events`);
      setEvents(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching events:', error);
      setMessage('Error loading events. Please try again.');
      setLoading(false);
    }
  };

  const fetchRegistrations = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/registrations`);
      setRegistrations(response.data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
      setMessage('Error loading registrations. Please try again.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRegistrationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegistration = async (e) => {
    e.preventDefault();

    if (!registrationForm.name || !registrationForm.email || !registrationForm.eventId) {
      setMessage('Please fill in all required fields.');
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/register`, registrationForm);
      
      setMessage('Registration successful!');
      setRegistrationForm({ name: '', email: '', eventId: '' });
      
      // Refresh registrations if we're viewing them
      if (currentView === 'view') {
        fetchRegistrations();
      }
    } catch (error) {
      console.error('Registration error:', error);
      setMessage(error.response?.data?.error || 'Registration failed. Please try again.');
    }
  };

  const handleViewRegistrations = () => {
    setCurrentView('view');
    fetchRegistrations();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading events...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Event Registration System</h1>
        <p>Register for events and view registrations</p>
        <nav className="nav-buttons">
          <button 
            className={`nav-btn ${currentView === 'register' ? 'active' : ''}`}
            onClick={() => setCurrentView('register')}
          >
            Register
          </button>
          <button 
            className={`nav-btn ${currentView === 'view' ? 'active' : ''}`}
            onClick={handleViewRegistrations}
          >
            View Registrations
          </button>
        </nav>
      </header>

      {message && (
        <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      <main className="main-content">
        {currentView === 'register' ? (
          <div className="registration-form-container">
            <div className="registration-form">
              <h2>Register for an Event</h2>
              <form onSubmit={handleRegistration}>
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={registrationForm.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={registrationForm.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="eventId">Select Event *</label>
                  <select
                    id="eventId"
                    name="eventId"
                    value={registrationForm.eventId}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Choose an event...</option>
                    {events.map(event => (
                      <option key={event.id} value={event.id}>
                        {event.title} - {formatDate(event.date)} (Capacity: {event.capacity})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-actions">
                  <button type="submit">Register</button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="registrations-container">
            <h2>All Registrations</h2>
            {registrations.length === 0 ? (
              <div className="no-registrations">No registrations found.</div>
            ) : (
              <div className="registrations-list">
                {registrations.map(registration => (
                  <div key={registration.id} className="registration-card">
                    <div className="registration-info">
                      <h3>{registration.user_name}</h3>
                      <p><strong>Email:</strong> {registration.user_email}</p>
                      <p><strong>Event:</strong> {registration.event_title}</p>
                      <p><strong>Description:</strong> {registration.event_description}</p>
                      <p><strong>Event Date:</strong> {formatDate(registration.event_date)}</p>
                      <p><strong>Registered:</strong> {new Date(registration.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
