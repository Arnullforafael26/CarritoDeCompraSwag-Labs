// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Pruebas de Inicio de Sesión', () => {
  test('Inicio de Sesión Exitoso con Usuario Estándar', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Navegar a https://www.saucedemo.com/
    await loginPage.goto();

    // Verificar que el campo de nombre de usuario esté visible
    await loginPage.expectUsernameVisible();

    // Verificar que el campo de contraseña esté visible
    await loginPage.expectPasswordVisible();

    // 2. Ingresar 'standard_user' en el campo de nombre de usuario
    await loginPage.enterUsername('standard_user');

    // 3. Ingresar 'secret_sauce' en el campo de contraseña
    await loginPage.enterPassword('secret_sauce');

    // 4. Hacer clic en el botón 'Login'
    await loginPage.clickLogin();

    
    // Verificar que la URL cambia a https://www.saucedemo.com/inventory.html
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // Verificar que la página muestra listados de productos
    await expect(page.locator('[data-test="title"]')).toBeVisible();
  });
});