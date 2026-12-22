import {test, expect} from '@playwright/test'

test.describe('Loading elements', () => {

    test('Wait for the Element to Load on assertion', async({page}) => {

        await page.goto('/dynamic_loading/1');

        await page.getByRole('button',{name: 'Start'}).click();

        await expect(page.locator('#finish')).toHaveText('Hello World!',{timeout: 15000});
    });

    test('Start System workflow', async({page}) => {

        await page.goto('/dynamic_loading/2');

        const finish = page.locator('#finish');
        const loading = page.locator('#loading');
        const startButton = page.getByRole('button',{name: 'Start'});

        await test.step('Check that loading and result are hidden', async() => {
            await expect(finish).not.toBeVisible();
            await expect(loading).not.toBeVisible();
        });
        await test.step('Start Button initialize loading bar', async() => {
            await startButton.click();
            await expect(loading).toBeVisible({timeout: 10000})
        });
        await test.step('Wait for the loading to show the result and hide bar', async() => {
            await finish.waitFor({state: 'visible', timeout: 10000});
            await expect(loading).not.toBeVisible();
        });

        await test.step('Check that the result is displayed', async() => {
            await expect(finish).toHaveText('Hello World!',{timeout:10000});
        });
        
    });

});