

import LoginPage from '../pages/LoginPage.js';
import { ROUTES, TITLES } from '../utils/constants/constants.js';
import { test, expect } from "../fixtures/baseFixture.js"; // 👈 our file
import { logger } from "../utils/logging/logger.js";
import env from "../config/env.config.js";


test('Login Functionality Test', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://www.saucedemo.com/');

    // Fill in the username and password fields
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");

    // Click the login button
    await page.click('#login-button');

    // Assert that the user is redirected to the dashboard
    await expect(page).toHaveURL(
        new URL(ROUTES.INVENTORY, env.baseURL).toString(),
    );

});

test('Login Functionality with POM', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

});

test('Login Functionality with POM 1', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('.title')).toHaveText(TITLES.PRODUCTS);
    logger.info(`Opened login page: ${loginPage.page.url()}`);

});

test("Fixtures", async ({ loginPage, inventoryPage }) => {

    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");
})

