import {chromium} from 'playwright';
import {expect} from 'chai';

describe('Checking Title of Page', () => {
    let browser;
    let page;

    before( async () => {
        browser = await chromium.launch({headless: true, slowMo: 1000});
    });

    beforeEach( async () => {
        page = await browser.newPage();
    });

    it('Check Title is Correct', async () => {
        await page.goto('https://the-internet.herokuapp.com/');
        expect(await page.title(),'Title is Incorrect').to.equal('The Internet');
    });

    afterEach( async () => {
        await page.close();
    })

    after(async () => {
        await browser.close();
    });
})