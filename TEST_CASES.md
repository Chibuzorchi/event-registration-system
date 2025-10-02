# Manual Test Cases - Event Registration System

This document outlines the manual test cases for the Event Registration System to ensure all functionality works as expected.

## Prerequisites

1. Backend server running on `http://localhost:3001`
2. Frontend application running on `http://localhost:3000`
3. Database initialized with sample data

## Test Cases

### TC001: Valid Registration Flow

**Objective:** Verify that a user can successfully register for an event.

**Steps:**
1. Open the application in a web browser
2. Navigate to `http://localhost:3000`
3. Ensure you're on the "Register" tab
4. Fill in the registration form:
   - Name: "John Doe"
   - Email: "john.doe@example.com"
   - Select Event: Choose any available event from the dropdown
5. Click the "Register" button

**Expected Result:**
- Success message "Registration successful!" appears
- Form fields are cleared
- User can switch to "View Registrations" tab to see their registration

**Status:** ✅ Pass/Fail

---

### TC002: Duplicate Registration (Same Email + Event)

**Objective:** Verify that the system prevents duplicate registrations for the same email and event.

**Steps:**
1. Complete TC001 successfully
2. Try to register the same email for the same event again:
   - Name: "John Doe" (or any name)
   - Email: "john.doe@example.com" (same as TC001)
   - Select Event: Same event as TC001
3. Click the "Register" button

**Expected Result:**
- Error message appears: "User already registered for this event"
- Registration is not created
- Form remains filled with the data

**Status:** ✅ Pass/Fail

---

### TC003: Missing Required Fields

**Objective:** Verify that the system validates required fields.

**Steps:**
1. Navigate to the registration form
2. Leave one or more required fields empty:
   - Test Case 3a: Leave name empty
   - Test Case 3b: Leave email empty
   - Test Case 3c: Leave event selection empty
3. Click the "Register" button

**Expected Result:**
- For 3a: Browser validation prevents submission (required field)
- For 3b: Browser validation prevents submission (required field)
- For 3c: Browser validation prevents submission (required field)
- Or custom validation message: "Please fill in all required fields."

**Status:** ✅ Pass/Fail

---

### TC004: Event Capacity Exceeded

**Objective:** Verify that the system prevents registration when event capacity is reached.

**Prerequisites:** This test requires either:
- An event with very low capacity (e.g., 1-2 people)
- Or manually filling the event to capacity

**Steps:**
1. Register users until the event reaches capacity
2. Try to register one more user for the same event
3. Click the "Register" button

**Expected Result:**
- Error message appears: "Event capacity exceeded"
- Registration is not created

**Status:** ✅ Pass/Fail

---

### TC005: View Registrations List

**Objective:** Verify that the "View Registrations" page displays all registrations correctly.

**Prerequisites:** At least one successful registration exists

**Steps:**
1. Navigate to the application
2. Click on the "View Registrations" tab
3. Verify the registrations list loads

**Expected Result:**
- All registrations are displayed
- Each registration shows:
  - User name
  - User email
  - Event title
  - Event description
  - Event date
  - Registration timestamp
- Registrations are ordered by most recent first

**Status:** ✅ Pass/Fail

---

### TC006: Cross-Browser Compatibility

**Objective:** Verify the application works across different browsers.

**Steps:**
1. Test the application in Chrome
2. Test the application in Firefox
3. Test the application in Safari (if on macOS)
4. Test the application in Edge

**Expected Result:**
- All functionality works consistently across browsers
- UI renders properly in all browsers
- No JavaScript errors in browser console

**Status:** ✅ Pass/Fail

---

### TC007: Responsive Design

**Objective:** Verify the application works on different screen sizes.

**Steps:**
1. Test on desktop (1920x1080 or similar)
2. Test on tablet (768x1024 or similar)
3. Test on mobile (375x667 or similar)
4. Use browser developer tools to test different viewport sizes

**Expected Result:**
- UI adapts properly to different screen sizes
- All buttons and forms are accessible
- Text remains readable
- Navigation works on all screen sizes

**Status:** ✅ Pass/Fail

---

### TC008: API Endpoint Testing

**Objective:** Verify all API endpoints work correctly.

**Steps:**
1. Test GET `/api/events`:
   - Should return list of events
   - Should include id, title, description, date, capacity
2. Test POST `/api/register`:
   - Should accept valid registration data
   - Should return success message
3. Test GET `/api/registrations`:
   - Should return list of registrations with user and event details
4. Test GET `/api/health`:
   - Should return status "OK"

**Expected Result:**
- All endpoints return expected data
- No server errors
- Proper HTTP status codes

**Status:** ✅ Pass/Fail

---

### TC009: Error Handling

**Objective:** Verify proper error handling for various scenarios.

**Steps:**
1. Test with invalid email format
2. Test with very long input values
3. Test with special characters in name field
4. Test API calls when backend is down

**Expected Result:**
- Appropriate error messages are shown
- Application doesn't crash
- User can recover from error states

**Status:** ✅ Pass/Fail

---

### TC010: Data Persistence

**Objective:** Verify that data persists correctly in the database.

**Steps:**
1. Register a user for an event
2. Restart the backend server
3. Check that the registration still exists in "View Registrations"
4. Verify the data matches what was entered

**Expected Result:**
- Data persists after server restart
- All registration details are accurate
- No data corruption

**Status:** ✅ Pass/Fail

---

## Test Execution Log

| Test Case | Date | Tester | Status | Notes |
|-----------|------|--------|--------|-------|
| TC001 | | | | |
| TC002 | | | | |
| TC003 | | | | |
| TC004 | | | | |
| TC005 | | | | |
| TC006 | | | | |
| TC007 | | | | |
| TC008 | | | | |
| TC009 | | | | |
| TC010 | | | | |

## Known Issues

- List any known issues or limitations discovered during testing
- Include workarounds if available

## Test Environment

- **OS:** [Operating System]
- **Browser:** [Browser and Version]
- **Backend Version:** [Version]
- **Frontend Version:** [Version]
- **Database:** SQLite

## Notes

- All test cases should be executed in a clean environment
- Reset the database between test runs if needed
- Document any deviations from expected behavior

