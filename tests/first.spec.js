    const { test, expect } = require('@playwright/test');

    const url = 'https://playwright.dev/';
    const linkName = 'Get started';
    const expectedTitle = /Playwright/;

    async function openWebsite(page) {
        await page.goto(url);
    }

    async function clickLink(page, linkName) {
        await page.getByRole('link', { name: linkName }).click();
    }

    test('should have title', async ({ page }) => {
        await openWebsite(page);
        await expect(page).toHaveTitle(expectedTitle);
    });

    test('get started link opens intro page', async ({ page }) => {
        await openWebsite(page);
        await clickLink(page, linkName);
        await expect(page).toHaveURL(/.*intro/);
    });

    test('Docs link opens docs page', async ({ page }) => {
        await openWebsite(page);
        await clickLink(page, 'Docs');
        await expect(page).toHaveURL(/.*docs\/intro/);
    });

    test('API link opens API page', async ({ page }) => {
        await openWebsite(page);
        clickLink(page, 'API');
        await expect(page).toHaveURL(/.*docs\/api/);
    });



