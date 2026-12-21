import { BeforeAll, AfterAll, After, Before, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium } from "playwright";

setDefaultTimeout(30000);

let browser;

BeforeAll(async function() {
    browser = await chromium.launch();
    
});

Before(async function() {
    this.page = await browser.newPage();
});

After(async function() {
    await this.page.close();
});

AfterAll(async function() {
    await browser.close();
});