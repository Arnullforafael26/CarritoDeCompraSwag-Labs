import { Page, expect } from '@playwright/test';

export class InventoryPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Navegar a la página de inventario
  async goto() {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

  // Agregar producto al carrito por nombre
  async addToCart(productName: string) {
    const productId = productName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  // Quitar producto del carrito
  async removeFromCart(productName: string) {
    const productId = productName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="remove-${productId}"]`).click();
  }

  // Abrir el carrito de compras
  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }

  // Obtener el texto del contador del carrito
  async getCartBadgeText(): Promise<string> {
    return await this.page.locator('.shopping_cart_badge').textContent() || '';
  }

  // Verificar que el contador del carrito muestra el valor esperado
  async expectCartBadgeToHaveText(expectedText: string) {
    await expect(this.page.locator('.shopping_cart_badge')).toHaveText(expectedText);
  }

  // Verificar que estamos en la página de inventario
  async expectOnInventoryPage() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
  }

  // ========== Métodos para validar precios ==========

  // Obtener todos los productos con sus precios
  async getAllProducts(): Promise<Array<{ name: string; price: string }>> {
    const products: Array<{ name: string; price: string }> = [];
    const items = await this.page.locator('.inventory_item').all();

    for (const item of items) {
      const name = await item.locator('.inventory_item_name').textContent();
      const price = await item.locator('.inventory_item_price').textContent();
      products.push({ name: name?.trim() || '', price: price?.trim() || '' });
    }

    return products;
  }

  // Verificar que un producto específico tiene el precio esperado
  async expectProductPrice(productName: string, expectedPrice: string) {
    const priceLocator = this.page.locator('.inventory_item', { hasText: productName })
      .locator('.inventory_item_price');
    await expect(priceLocator).toHaveText(expectedPrice);
  }

  // Verificar que todos los precios son válidos (mayor a 0)
  async expectAllPricesAreValid() {
    const products = await this.getAllProducts();
    for (const product of products) {
      const priceValue = parseFloat(product.price.replace('$', ''));
      expect(priceValue).toBeGreaterThan(0);
    }
  }
}