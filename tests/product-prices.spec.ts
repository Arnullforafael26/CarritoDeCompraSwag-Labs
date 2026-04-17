// spec: specs/product-prices-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Product Prices', () => {
  test('Validar precios de productos', async ({ page }) => {
    // Inicializar páginas
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Navegar a https://www.saucedemo.com
    await loginPage.goto();

    // Verificar que la página de login está visible
    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toBeVisible();

    // 2. Ingresar 'standard_user' en username, 'secret_sauce' en password, y hacer clic en Login
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.clickLogin();

    // 3. Verificar navegación al inventario
    await inventoryPage.expectOnInventoryPage();

    // 4. Obtener todos los productos y verificar que hay 6
    const products = await inventoryPage.getAllProducts();
    expect(products).toHaveLength(6);

    // 5. Verificar precio del primer producto - Sauce Labs Backpack muestra $29.99
    await inventoryPage.expectProductPrice('Sauce Labs Backpack', '$29.99');

    // 6. Verificar precio del segundo producto - Sauce Labs Bike Light muestra $9.99
    await inventoryPage.expectProductPrice('Sauce Labs Bike Light', '$9.99');

    // 7. Verificar precio del tercer producto - Sauce Labs Bolt T-Shirt muestra $15.99
    await inventoryPage.expectProductPrice('Sauce Labs Bolt T-Shirt', '$15.99');

    // 8. Verificar precio del cuarto producto - Sauce Labs Fleece Jacket muestra $49.99
    await inventoryPage.expectProductPrice('Sauce Labs Fleece Jacket', '$49.99');

    // 9. Verificar precio del quinto producto - Sauce Labs Onesie muestra $7.99
    await inventoryPage.expectProductPrice('Sauce Labs Onesie', '$7.99');

    // 10. Verificar precio del sexto producto - Test.allTheThings() T-Shirt (Red) muestra $15.99
    await inventoryPage.expectProductPrice('Test.allTheThings() T-Shirt (Red)', '$15.99');

    // 11. Verificar que cada precio sea un número válido mayor a 0
    await inventoryPage.expectAllPricesAreValid();
  });
});