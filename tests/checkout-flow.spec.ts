// spec: specs/checkout-flow-test-plan.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Flow', () => {
  test('Flujo completo de compra con POM', async ({ page }) => {
    // Inicializar páginas (Page Object Model)
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Login
    await loginPage.goto();
    await loginPage.expectUsernameVisible();
    await loginPage.expectPasswordVisible();
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.clickLogin();
    await inventoryPage.expectOnInventoryPage();

    // 2. Agregar producto al carrito
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.expectCartBadgeToHaveText('3');

    // 3. Ir al carrito
    await inventoryPage.openCart();
    await cartPage.expectOnCartPage();
    await cartPage.expectItemVisible('Sauce Labs Backpack');

    // 4. Checkout - Step One
    await cartPage.clickCheckout();
    await checkoutPage.expectOnStepOne();

    // 5. Completar datos del cliente
    await checkoutPage.fillCustomerInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinue();
    await checkoutPage.expectOnStepTwo();

    // 6. Verificar resumen del pedido
    await checkoutPage.expectPaymentInfoContains('SauceCard #31337');
    await checkoutPage.expectShippingInfoContains('Free Pony Express Delivery!');
    await checkoutPage.expectTotalContains('Total: $60.45');

    // 7. Finalizar compra
    await checkoutPage.clickFinish();
    await checkoutPage.expectOnComplete();
    await checkoutPage.expectSuccessHeaderToHaveText('Thank you for your order!');
    await checkoutPage.expectSuccessTextVisible();
  });
});