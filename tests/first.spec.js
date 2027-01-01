    const { test, expect } = require('@playwright/test');

    const url = 'https://playwright.dev/';
    const linkname = 'Get started';
    const expectedtitle = /Playwright/;

    test('should have title', async ({ page }) => {
        await page.goto(url);
        await expect(page).toHaveTitle(expectedtitle);
    });

    test('get started link opens intro page', async ({ page }) => {
        await page.goto(url);
        await page.getByRole('link', { name: linkname }).click();
        await expect(page).toHaveURL(/.*intro/);
    });
