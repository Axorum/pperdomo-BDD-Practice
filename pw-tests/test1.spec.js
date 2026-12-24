import {expect, test} from '@playwright/test';

test.describe('Check Logo and Login on Main Page', () => {

    test.beforeEach( async ({page}) => {
        await page.goto('https://www.saucedemo.com/');
    })

    test('Check Logo is displayed', async ({page, context})=> {

        await expect(page.getByText('Swag Labs')).toBeVisible();

        await page.locator('#user-name').fill('standard_user');
        
        await page.locator('#password').fill('secret_sauce');

        await page.getByRole('button',{name: 'Login'}).click();

        await page.waitForLoadState();

        await expect(page.locator('.header_secondary_container')).toBeVisible({timeout: 20000});

        const linkenIdpage = context.waitForEvent('page');

        await page.getByRole('link',{name: 'LinkedIn'}).click();

        const newLinkenIDpage = await linkenIdpage;

        expect(newLinkenIDpage.url()).toBe('https://www.linkedin.com/company/sauce-labs/');

    });

});