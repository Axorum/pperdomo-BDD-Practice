import { test, expect } from '@playwright/test'

test.describe('Check iframe', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('/iframe');
        await expect(page.locator('#mce_0_ifr')).toBeVisible();
    });

    test('Check that iframe is editable', async ({page}) => {

        const iFrame = page.frameLocator('#mce_0_ifr');
        const editorIFrame = iFrame.locator('#tinymce');

        await editorIFrame.fill('1234test');
        await expect(editorIFrame).toHaveText('1234test');

        
    });
});