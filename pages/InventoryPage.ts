import { Page } from '@playwright/test';

export class InventoryPage {
    constructor(private page: Page) {}

    async addToCartAnyItem() {
        await this.page.locator('[data-test^="add-to-cart"]').first().click();
    }

    async goToCart() {
        await this.page.locator('.shopping_cart_link').click();
    }

    async selectSortFilter(optionValue: string) {
        await this.page.locator('[data-test="product-sort-container"]').selectOption(optionValue);
    }

    async getAllProductPrices(): Promise<number[]> {
        const priceElements = await this.page.locator('.inventory_item_price').allInnerTexts();
        return priceElements.map(price => parseFloat(price.replace('$', '')));
    }
}