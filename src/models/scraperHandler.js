import { chromium } from 'playwright';



export class scraperHandler {

    constructor(url) {
        this.options = { headless: false }
        this.browser = null
        this.page = null
        this.url = url
    }

    async init() {
        this.browser = await chromium.launch(this.options);
        this.page = await this.browser.newPage();
        await this.page.goto(this.url)
    }

    async getTitles() {
        await this.page.waitForSelector('[data-testid="title"]');
        return await this.page.locator('[data-testid="title"]').allTextContents();
    }

    async close() {
        await this.browser.close();
    }
}