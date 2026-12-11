

class Header {
    constructor(page) {
        console.log('Header constructor called');

        this.page = page;
        this.logoutButton = page.locator('.logout');
        this.homeButton = page.locator('a .logo');
    }

    async logout() {
        await this.logoutButton.click();
    }

    async goHomePage() {
        await this.homeButton.click();
    }
}

module.exports = { Header };