import {test, expect} from '@playwright/test';

test.describe('System accepts Click methods', () => {

    test.beforeEach(async ({page}) => {

        await page.goto('/context_menu');

    });

    test('Dialog Text appears on a right click', async ({page}) => {

        let dialogText;

        page.once('dialog', async (dialog) => {
            dialogText = dialog.message();
            await dialog.accept();
        });

        await page.locator('#hot-spot').click({button: 'right'});

        expect(dialogText).toBe('You selected a context menu');
    });

});