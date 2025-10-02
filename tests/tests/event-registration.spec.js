const { test, expect } = require('@playwright/test');

test.describe('Event Registration System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the main page with header and navigation', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Event Registration System');
    await expect(page.locator('p')).toContainText('Register for events and view registrations');
    
    // Check navigation buttons
    await expect(page.locator('.nav-btn').first()).toContainText('Register');
    await expect(page.locator('.nav-btn').last()).toContainText('View Registrations');
  });

  test('should load and display events in dropdown', async ({ page }) => {
    // Wait for events to load
    await page.waitForSelector('select[name="eventId"]', { timeout: 10000 });
    
    // Check that events dropdown is populated
    const eventSelect = page.locator('select[name="eventId"]');
    await expect(eventSelect).toBeVisible();
    
    // Check that there are event options
    const options = eventSelect.locator('option');
    await expect(options).toHaveCountGreaterThan(1); // More than just the placeholder
    
    // Check that first option is placeholder
    await expect(options.first()).toContainText('Choose an event...');
  });

  test('should register for an event successfully', async ({ page }) => {
    // Wait for events to load
    await page.waitForSelector('select[name="eventId"]', { timeout: 10000 });
    
    // Fill out the registration form
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[name="email"]', 'john.doe@example.com');
    await page.selectOption('select[name="eventId"]', { index: 1 }); // Select first actual event
    
    // Submit the form
    await page.click('button[type="submit"]');
    
    // Check for success message
    await expect(page.locator('.message.success')).toBeVisible();
    await expect(page.locator('.message.success')).toContainText('Registration successful');
    
    // Check that form is cleared
    await expect(page.locator('input[name="name"]')).toHaveValue('');
    await expect(page.locator('input[name="email"]')).toHaveValue('');
  });

  test('should show error for duplicate registration', async ({ page }) => {
    // Wait for events to load
    await page.waitForSelector('select[name="eventId"]', { timeout: 10000 });
    
    // First registration
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[name="email"]', 'duplicate@example.com');
    await page.selectOption('select[name="eventId"]', { index: 1 });
    await page.click('button[type="submit"]');
    
    // Check for success message
    await expect(page.locator('.message.success')).toBeVisible();
    
    // Try to register again with same email and event
    await page.fill('input[name="name"]', 'Jane Doe');
    await page.fill('input[name="email"]', 'duplicate@example.com');
    await page.selectOption('select[name="eventId"]', { index: 1 });
    await page.click('button[type="submit"]');
    
    // Check for error message
    await expect(page.locator('.message.error')).toBeVisible();
    await expect(page.locator('.message.error')).toContainText('User already registered for this event');
  });

  test('should validate required fields', async ({ page }) => {
    // Wait for events to load
    await page.waitForSelector('select[name="eventId"]', { timeout: 10000 });
    
    // Try to submit empty form
    await page.click('button[type="submit"]');
    
    // Check that form validation prevents submission
    await expect(page.locator('.registration-form')).toBeVisible();
    
    // Fill only name, leave email empty
    await page.fill('input[name="name"]', 'John Doe');
    await page.click('button[type="submit"]');
    
    // Should still be on form (email is required)
    await expect(page.locator('.registration-form')).toBeVisible();
  });

  test('should switch to view registrations tab', async ({ page }) => {
    // Click on View Registrations tab
    await page.click('.nav-btn:has-text("View Registrations")');
    
    // Check that we're on the registrations view
    await expect(page.locator('.registrations-container')).toBeVisible();
    await expect(page.locator('.registrations-container h2')).toContainText('All Registrations');
  });

  test('should display registrations list', async ({ page }) => {
    // First, register a user
    await page.waitForSelector('select[name="eventId"]', { timeout: 10000 });
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.selectOption('select[name="eventId"]', { index: 1 });
    await page.click('button[type="submit"]');
    
    // Wait for success message
    await expect(page.locator('.message.success')).toBeVisible();
    
    // Switch to view registrations
    await page.click('.nav-btn:has-text("View Registrations")');
    
    // Check that registrations are displayed
    await expect(page.locator('.registrations-container')).toBeVisible();
    
    // Check that registration details are shown
    const registrationCards = page.locator('.registration-card');
    if (await registrationCards.count() > 0) {
      const firstCard = registrationCards.first();
      await expect(firstCard.locator('h3')).toBeVisible();
      await expect(firstCard.locator('p')).toContainText('test@example.com');
    }
  });

  test('should handle missing required fields validation', async ({ page }) => {
    // Wait for events to load
    await page.waitForSelector('select[name="eventId"]', { timeout: 10000 });
    
    // Test missing name
    await page.fill('input[name="email"]', 'test@example.com');
    await page.selectOption('select[name="eventId"]', { index: 1 });
    await page.click('button[type="submit"]');
    
    // Should show validation error or prevent submission
    await expect(page.locator('.registration-form')).toBeVisible();
    
    // Test missing email
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', '');
    await page.click('button[type="submit"]');
    
    // Should show validation error or prevent submission
    await expect(page.locator('.registration-form')).toBeVisible();
    
    // Test missing event selection
    await page.fill('input[name="email"]', 'test@example.com');
    await page.selectOption('select[name="eventId"]', '');
    await page.click('button[type="submit"]');
    
    // Should show validation error or prevent submission
    await expect(page.locator('.registration-form')).toBeVisible();
  });

  test('should handle event capacity exceeded', async ({ page }) => {
    // This test would require setting up an event with very low capacity
    // For now, we'll test the error handling structure
    
    await page.waitForSelector('select[name="eventId"]', { timeout: 10000 });
    
    // Register multiple users for the same event
    // (This would need to be set up with a low-capacity event)
    await page.fill('input[name="name"]', 'User 1');
    await page.fill('input[name="email"]', 'user1@example.com');
    await page.selectOption('select[name="eventId"]', { index: 1 });
    await page.click('button[type="submit"]');
    
    // If capacity is exceeded, should show error
    // This test case would need to be adjusted based on actual capacity limits
  });

  test('should display proper form elements', async ({ page }) => {
    // Check that all form elements are present
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('select[name="eventId"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
    
    // Check labels
    await expect(page.locator('label[for="name"]')).toContainText('Full Name *');
    await expect(page.locator('label[for="email"]')).toContainText('Email Address *');
    await expect(page.locator('label[for="eventId"]')).toContainText('Select Event *');
  });

  test('should handle navigation between tabs', async ({ page }) => {
    // Start on register tab
    await expect(page.locator('.nav-btn.active')).toContainText('Register');
    
    // Switch to view registrations
    await page.click('.nav-btn:has-text("View Registrations")');
    await expect(page.locator('.nav-btn.active')).toContainText('View Registrations');
    
    // Switch back to register
    await page.click('.nav-btn:has-text("Register")');
    await expect(page.locator('.nav-btn.active')).toContainText('Register');
  });
});
