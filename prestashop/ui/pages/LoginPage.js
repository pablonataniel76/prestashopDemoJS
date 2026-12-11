const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        console.log('LoginPage constructor called');

        this.usernameInput = page.locator('#field-email');
        this.passwordInput = page.locator('#field-password');
        this.loginButton = page.locator('#submit-login');
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await fillInput(this.passwordInput, password);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

module.exports = { LoginPage };