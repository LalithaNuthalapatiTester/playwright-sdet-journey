    const {test,expect} = require('@playwright/test');

    test('Get started link opens intro page', async ({ page }) => {
        await page.goto('https://playwright.dev/');
        await page.getByRole('link', { name: 'Get started' }).click();
        await expect(page).toHaveURL('https://playwright.dev/docs/intro');
    });

    test('home page has the right title', async ({ page }) => {
        await page.goto('https://playwright.dev/');
        await expect(page).toHaveTitle(/Playwright/);
});