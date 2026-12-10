import { Given, When, Then } from '@cucumber/cucumber';
import LoginPage from '../../pages/LoginPage.js';
import { expect } from 'chai';

Given('I am on the login page', async function () {
  await this.page.goto('https://the-internet.herokuapp.com/login');
  this.loginPage = new LoginPage(this.page);
});

When('I log in with user {string} and password {string}', async function (username, password) {
    await this.loginPage.setUsername(username);
    await this.loginPage.setPassword(password);
    await this.loginPage.login();
});

When('I log in with a {userType} user', async function (userType) {
    await this.loginPage.setUsername(userType.username);
    await this.loginPage.setPassword(userType.password);
    await this.loginPage.login();
});

Then('I see the error {string}', async function (message) {
  expect(await this.loginPage.getErrorMessage()).to.contain(message);
});