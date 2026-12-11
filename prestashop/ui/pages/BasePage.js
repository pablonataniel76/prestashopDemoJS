const { expect } = require('@playwright/test');

class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigateTo(url) {
        await this.page.goto(url);
    }

    async waitForElement(locator, timeout = 5000) {
        await expect(locator).toBeVisible({ timeout });
    }

    async clickElement(locator) {
        await this.waitForElement(locator);
        await locator.click();
    }

    async fillInput(locator, value) {
        await this.waitForElement(locator);
        await locator.fill(value);
    }

    // async getElementText(locator) {
    // }

    async getTitle() {
        return await this.page.title();
    }

    async executeStrategy(strategy) {
        await strategy();
    }
}

module.exports = { BasePage };