import { Page, expect } from '@playwright/test';

export class LoginPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Método para navegar a la página de login
  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  // Método para ingresar el nombre de usuario
  async enterUsername(username: string) {
    await this.page.locator('[data-test="username"]').fill(username);
  }

  // Método para ingresar la contraseña
  async enterPassword(password: string) {
    await this.page.locator('[data-test="password"]').fill(password);
  }

  // Método para hacer clic en el botón de login
  async clickLogin() {
    await this.page.locator('[data-test="login-button"]').click();
  }

  // Método para verificar que el campo de usuario esté visible
  async expectUsernameVisible() {
    await expect(this.page.locator('[data-test="username"]')).toBeVisible();
  }

  // Método para verificar que el campo de contraseña esté visible
  async expectPasswordVisible() {
    await expect(this.page.locator('[data-test="password"]')).toBeVisible();
  }

  // Método para obtener el mensaje de error
  getErrorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  // Método para obtener la URL actual
  getPageUrl(): string {
    return this.page.url();
  }
}