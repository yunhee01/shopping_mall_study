import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    //Login
    page: async ({ page }, use) => {
        const loginAction = new LoginPage(page);
        await loginAction.navigate();

        const username = process.env.SAUCE_USERNAME || 'standard_user';
        const password = process.env.SAUCE_PASSWORD || 'secret_sauce';

        await loginAction.login(username, password);

        await use(page);
    },
});

export { expect } from '@playwright/test';