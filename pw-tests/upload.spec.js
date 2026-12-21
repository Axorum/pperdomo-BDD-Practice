import {test, expect} from '@playwright/test';

test.describe('Upload workflows', () => {

    const filename = 'UploadTestFile.txt'

    test.beforeEach( async ({page}) => {

        await page.goto('/upload');

    });

    test('Upload a file', async ({page}) => {

        await page.locator('#file-upload').setInputFiles({name: filename, mimeType: 'text/plain', buffer: Buffer.from('Lorem Ipsum')});

        await page.getByRole('button', {name: 'Upload'}).click();

        await expect(page.getByText('File Uploaded!')).toBeVisible();

        await expect(page.locator('#uploaded-files')).toHaveText(`${filename} mondongo`);

    });

});