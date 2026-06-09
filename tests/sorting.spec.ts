import { test, expect } from './baseTest';

test.describe('sorting', () => {

    test('TC-02: Check item sorting by price low to high', async ({ inventoryPage }) => {
        await inventoryPage.selectSortFilter('lohi');
        const actualPrices = await inventoryPage.getAllProductPrices();
        const expectedPrices = [...actualPrices].sort((a, b) => a - b);

        expect(actualPrices).toEqual(expectedPrices);
    });
});