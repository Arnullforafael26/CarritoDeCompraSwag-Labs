import { Page, expect } from '@playwright/test';

export class CartPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navegar al carrito
  async goto() {
    await this.page.goto('https://www.saucedemo.com/cart.html');
  }

  // Hacer checkout
  async clickCheckout() {
    await this.page.locator('[data-test="checkout"]').click();
  }

  // Continuar comprando
  async continueShopping() {
    await this.page.locator('[data-test="continue-shopping"]').click();
  }

  // Obtener el nombre del primer producto en el carrito
  async getFirstItemName(): Promise<string> {
    return await this.page.locator('.inventory_item_name').first().textContent() || '';
  }

  // Verificar que el producto está en el carrito
  async expectItemVisible(productName: string) {
    await expect(this.page.locator('.inventory_item_name', { hasText: productName })).toBeVisible();
  }

  // Verificar que estamos en la página del carrito
  async expectOnCartPage() {
    await expect(this.page).toHaveURL(/.*cart.html/);
  }

  // Quitar producto del carrito
  async removeItem(productName: string) {
    const productId = productName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="remove-${productId}"]`).click();
  }
}