// spec: specs/login-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('1. Pruebas de Inicio de Sesión', () => {
  test('1.2. Inicio de Sesión con Credenciales Inválidas', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // 1. Navegar a https://www.saucedemo.com/
    await loginPage.goto();

    // 2. Ingresar 'invalid_user' en el campo de nombre de usuario
    await loginPage.enterUsername('invalid_user');

    // 3. Ingresar 'wrong_password' en el campo de contraseña
    await loginPage.enterPassword('wrong_password');

    // 4. Hacer clic en el botón 'Login'
    await loginPage.clickLogin();

    // expect: Se muestra el mensaje de error 'Epic sadface: Username and password do not match any user in this service'
    await expect(loginPage.getErrorMessage()).toContainText(
      'Epic sadface: Username and password do not match any user in this service'
    );

    // expect: El usuario permanece en la página de inicio de sesión
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});