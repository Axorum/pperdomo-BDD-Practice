export default class LoginPage {

    constructor(page) {
        this.page = page;
        this.title = page.getByRole('heading', {name: 'Login Page'});
        this.username = page.getByRole('textbox', {name: 'username'});
        this.password = page.getByLabel('password');
        this.button = page.getByRole('button', {name: 'Login'})
        this.errorMessage = page.locator('#flash');
    };

    async setUsername(username) {
        await this.username.fill(username);
    };

    async setPassword(password) {
        await this.password.fill(password);
    };

    async login() {
        await this.button.click();
    };

    async getErrorMessage() {
        return await this.errorMessage.textContent();
    };

}