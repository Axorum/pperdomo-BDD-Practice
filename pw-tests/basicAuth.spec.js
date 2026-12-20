import {test, expect} from '@playwright/test';

test.describe('Basic Auth Workflows', () => {

    test.beforeEach(async ({page})=>{
        await page.goto('/basic_auth');
    });

    test.describe('Basic Auth with credentials', () => {
        
        test.use({httpCredentials: {username: 'admin', password: 'admin'}});

        test('Access with correct credentials', async ({page}) => {
            await expect(page.getByText('Congratulations! You must have the proper credentials.')).toBeVisible();
        });

    });

    test.describe('Basic Auth with empty credentials', () => {

        test('Access without credentials', async ({page}) => {
            await expect(page.getByText('Not authorized')).toBeVisible();
        });

    });

    test.describe.fixme('Basic Auth with incorrect credentials', () => { // WIP

        test.use({httpCredentials: {username: 'nouser', password: 'nopass'}});

        test('Access with wrong credentials', async ({page}) => {
            await expect(page.getByText('Not authorized')).toBeVisible();
        });

    });
});

