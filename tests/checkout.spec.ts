import { test, expect } from './baseTest';

test.describe('checkout', () => {

    test('TC-01: buy random item', async ({ page, inventoryPage, cartPage }) => {
        await inventoryPage.addToCartAnyItem();
        await inventoryPage.goToCart();

        await cartPage.proceedToCheckout();
        await cartPage.fillInformation('Taro', 'Yamada', '12345');
        await cartPage.finishCheckout();

        const completeHeader = page.locator('.complete-header');
        await expect(completeHeader).toHaveText('Thank you for your order!');
        await expect(page).toHaveURL(/.*checkout-complete.html/);
    });
});