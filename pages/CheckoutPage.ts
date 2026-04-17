import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ========== STEP ONE: Customer Information ==========

  // Navegar a la página de información del cliente
  async goto() {
    await this.page.goto('https://www.saucedemo.com/checkout-step-one.html');
  }

  // Llenar información del cliente
  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string) {
    await this.page.locator('[data-test="firstName"]').fill(firstName);
    await this.page.locator('[data-test="lastName"]').fill(lastName);
    await this.page.locator('[data-test="postalCode"]').fill(postalCode);
  }

  // Continuar al siguiente paso
  async clickContinue() {
    await this.page.locator('[data-test="continue"]').click();
  }

  // Cancelar y volver al carrito
  async clickCancel() {
    await this.page.locator('[data-test="cancel"]').click();
  }

  // Verificar que estamos en la página de información
  async expectOnStepOne() {
    await expect(this.page).toHaveURL(/.*checkout-step-one.html/);
  }

  // ========== STEP TWO: Overview ==========

  // Obtener información de pago
  async getPaymentInfo(): Promise<string> {
    return await this.page.locator('[data-test="payment-info-value"]').textContent() || '';
  }

  // Obtener información de envío
  async getShippingInfo(): Promise<string> {
    return await this.page.locator('[data-test="shipping-info-value"]').textContent() || '';
  }

  // Obtener el total (incluye impuestos)
  async getTotal(): Promise<string> {
    return await this.page.locator('[data-test="total-label"]').textContent() || '';
  }

  // Verificar información de pago
  async expectPaymentInfoContains(expectedText: string) {
    await expect(this.page.locator('[data-test="payment-info-value"]')).toContainText(expectedText);
  }

  // Verificar información de envío
  async expectShippingInfoContains(expectedText: string) {
    await expect(this.page.locator('[data-test="shipping-info-value"]')).toContainText(expectedText);
  }

  // Verificar total
  async expectTotalContains(expectedText: string) {
    await expect(this.page.locator('[data-test="total-label"]')).toContainText(expectedText);
  }

  // Verificar que estamos en la página de overview
  async expectOnStepTwo() {
    await expect(this.page).toHaveURL(/.*checkout-step-two.html/);
  }

  // Finalizar la compra
  async clickFinish() {
    await this.page.locator('[data-test="finish"]').click();
  }

  // ========== STEP THREE: Complete ==========

  // Obtener mensaje de éxito (header)
  async getSuccessHeader(): Promise<string> {
    return await this.page.locator('[data-test="complete-header"]').textContent() || '';
  }

  // Obtener mensaje de despacho
  async getSuccessText(): Promise<string> {
    return await this.page.locator('[data-test="complete-text"]').textContent() || '';
  }

  // Verificar mensaje de éxito
  async expectSuccessHeaderVisible() {
    await expect(this.page.locator('[data-test="complete-header"]')).toBeVisible();
  }

  // Verificar mensaje de éxito con texto específico
  async expectSuccessHeaderToHaveText(expectedText: string) {
    await expect(this.page.locator('[data-test="complete-header"]')).toHaveText(expectedText);
  }

  // Verificar mensaje de despacho visible
  async expectSuccessTextVisible() {
    await expect(this.page.locator('[data-test="complete-text"]')).toBeVisible();
  }

  // Verificar que estamos en la página de completado
  async expectOnComplete() {
    await expect(this.page).toHaveURL(/.*checkout-complete.html/);
  }

  // Volver al inicio
  async clickBackHome() {
    await this.page.locator('[data-test="back-to-products"]').click();
  }
}