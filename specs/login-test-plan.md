# Plan de Pruebas de Inicio de Sesión de SauceDemo

## Resumen de la Aplicación

Este plan de pruebas cubre la funcionalidad de inicio de sesión de la aplicación SauceDemo, un sitio de comercio electrónico de demostración. Incluye escenarios de ruta feliz, casos extremos y manejo de errores para la autenticación.

## Escenarios de Prueba

### 1. Pruebas de Inicio de Sesión

**Seed:** `tests/seed.spec.ts`

#### 1.1. Inicio de Sesión Exitoso con Usuario Estándar

**Archivo:** `tests/successful-login.spec.ts`

**Pasos:**
  1. Navegar a https://www.saucedemo.com/
    - expect: La página de inicio de sesión se carga con los campos de nombre de usuario y contraseña visibles
  2. Ingresar 'standard_user' en el campo de nombre de usuario
  3. Ingresar 'secret_sauce' en el campo de contraseña
  4. Hacer clic en el botón 'Login'
    - expect: El usuario es redirigido a la página de inventario
    - expect: La URL cambia a https://www.saucedemo.com/inventory.html
    - expect: La página muestra listados de productos

#### 1.2. Inicio de Sesión con Credenciales Inválidas

**Archivo:** `tests/invalid-credentials.spec.ts`

**Pasos:**
  1. Navegar a https://www.saucedemo.com/
    - expect: La página de inicio de sesión se carga
  2. Ingresar 'invalid_user' en el campo de nombre de usuario
  3. Ingresar 'wrong_password' en el campo de contraseña
  4. Hacer clic en el botón 'Login'
    - expect: Se muestra el mensaje de error 'Epic sadface: Username and password do not match any user in this service'
    - expect: El usuario permanece en la página de inicio de sesión

