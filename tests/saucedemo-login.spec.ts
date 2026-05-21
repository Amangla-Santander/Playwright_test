import { test, expect } from '@playwright/test';

test.describe('SauceDemo Login Page Tests', () => {

  test('Successful login with valid credentials', async ({ page }) => {
    // Step 1: Navigate to the SauceDemo login page
    await page.goto('https://www.saucedemo.com/');

    // Verify the login page has loaded correctly
    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();

    // Step 2: Enter the username as "standard_user"
    await page.locator('#user-name').fill('standard_user');

    // Step 3: Enter the password as "secret_sauce"
    await page.locator('#password').fill('secret_sauce');

    // Step 4: Click the Login button
    await page.locator('#login-button').click();

    // Step 5: Verify that the user has successfully logged in
    // Check the URL contains /inventory.html
    await expect(page).toHaveURL(/.*inventory\.html/);

    // Check for the presence of the products page title
    await expect(page.locator('.title')).toBeVisible();
    await expect(page.locator('.title')).toHaveText('Products');

    // Verify inventory items are displayed on the products page
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Step 6: Take a screenshot after a successful login
    await page.screenshot({ path: 'tests/screenshots/successful-login.png', fullPage: true });
  });

});
