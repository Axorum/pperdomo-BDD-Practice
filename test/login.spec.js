import {chromium} from 'playwright';
import {expect} from 'chai';
import LoginPage from '../pages/LoginPage.js'
import { invalidLoginCases } from '../data/credentials.js';

describe('Check incorrect Login page scenarios', () => {
    let browser;
    let page;
    
    before( async () => {
        browser = await chromium.launch({headless: true, slowMo: 1500});
    });

    after( async () => {
        await browser.close();
    });

    describe('Check incorrect password', () => {

        let AuthPage;

        beforeEach(async () => {
            page = await browser.newPage();
            await page.goto('https://the-internet.herokuapp.com/login');
            AuthPage = new LoginPage(page);
        });

        afterEach(async () => {
            await page.close();
        });
        
        for (const testCase of invalidLoginCases) {
            it(`Show Errors: ${testCase.name}`, async () => {
                await AuthPage.setUsername(testCase.username);
                await AuthPage.setPassword(testCase.password);
                await AuthPage.login();
                expect(await AuthPage.getErrorMessage()).to.contain(testCase.expected);
            });
        }
        
    });
});