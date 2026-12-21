import {test, expect} from '@playwright/test'

test.describe('Handling New Page', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('/windows');
    });


    test('New window appears when click on URL', async ({page, context}) => {
        const [newPage] = await Promise.all([
            context.waitForEvent('page'),
            page.getByRole('link',{name: 'Click Here'}).click()
        ]);
        await newPage.waitForLoadState();

        await expect(newPage).toHaveTitle('New Window');
        await expect(page).toHaveTitle('The Internet');

        expect(context.pages()).toHaveLength(2);
    });


});