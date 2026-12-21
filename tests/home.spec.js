
const { test, expect } = require('@playwright/test');

test('Verify AutoIVI home screen', async ({ page }) => {

    // Open infotainment application

    await page.goto('/');


    // Verify page title

    await expect(page).toHaveTitle(
        'AutoIVI Infotainment System'
    );


    // Verify welcome message

    await expect(
        page.getByRole('heading', {
            name: 'Welcome to AutoIVI'
        })
    ).toBeVisible();


    // Verify all seven application buttons

    await expect(
        page.locator('.app-card')
    ).toHaveCount(7);


    // Verify Audio application

    await expect(
        page.locator('[data-page="audio"]')
    ).toBeVisible();


    // Verify Bluetooth application

    await expect(
        page.locator('[data-page="bluetooth"]')
    ).toBeVisible();

});


test('Verify navigation to Bluetooth screen', async ({ page }) => {

    await page.goto('/');

    await page.locator('[data-page="bluetooth"]').click();

    await expect(
        page.getByRole('heading', {
            name: 'Bluetooth Settings'
        })
    ).toBeVisible();

});


test('Verify Home button', async ({ page }) => {

    await page.goto('/');

    await page.locator('[data-page="audio"]').click();

    await page.getByRole('button', {
        name: 'Home'
    }).click();

    await expect(
        page.getByRole('heading', {
            name: 'Infotainment Home'
        })
    ).toBeVisible();

});
