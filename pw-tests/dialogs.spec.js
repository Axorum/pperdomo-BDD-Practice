import { test, expect } from '@playwright/test'

test.describe('Alert Handling', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/javascript_alerts');
    });

    test('a Javascript Alert can be triggered by the button', async ({ page }) => {
        let dialogText;
        page.once('dialog', async (dialog) => {
            dialogText = dialog.message();
            await dialog.accept();
        });
        await page.getByRole('button', { name: 'Click for JS Alert' }).click();
        expect(dialogText).toBe('I am a JS Alert');
        await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

    });

    test('a Javascript Confirm can be Accepted', async ({ page }) => {
        let dialogText;
        page.once('dialog', async (dialog) => {
            dialogText = dialog.message();
            await dialog.accept();
        });
        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
        expect(dialogText).toBe('I am a JS Confirm');
        await expect(page.locator('#result')).toHaveText('You clicked: Ok');

    });

    test('a Javascript Confirm can be Dismissed', async ({ page }) => {
        let dialogText;
        page.once('dialog', async (dialog) => {
            dialogText = dialog.message();
            await dialog.dismiss();
        });
        await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
        expect(dialogText).toBe('I am a JS Confirm');
        await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

    });

    test('a Javascript Prompt can be Accepted with a value entered', async ({ page }) => {
        let dialogText;
        const testText = '1234test';
        page.once('dialog', async (dialog) => {
            dialogText = dialog.message();
            await dialog.accept(testText);
        });
        await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
        expect(dialogText).toBe('I am a JS prompt');
        await expect(page.locator('#result')).toHaveText(`You entered: ${testText}`);

    });

})