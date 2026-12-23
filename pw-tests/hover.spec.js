import {test, expect} from '@playwright/test'

test.describe('hover test', () => {
    test('Hovercheck', async ({page}) => {
        await page.goto('/hovers');

        await page.locator('.figure').nth(0).hover();
        await expect(page.getByText('name: user1')).toBeVisible();
    });
});

test.describe('Dynamic', () => {

    test('Check Dynamic dowload', async ({page}) => {

        await page.goto('/dynamic_controls');

        const checkbox = page.locator('#checkbox');

        await expect(checkbox).toBeVisible();
        await page.getByRole('button',{name: 'Remove'}).click();

        await checkbox.waitFor({state: 'detached'})
        await expect(checkbox).toHaveCount(0);

        await expect(page.locator(`#message`)).toHaveText(`It's gone!`)

    });

});