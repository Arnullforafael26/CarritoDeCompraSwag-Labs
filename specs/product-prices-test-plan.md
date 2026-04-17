# Product Prices Test Plan

## Application Overview

Plan de pruebas para validar los precios de los productos en la página de inventario de Saucedemo. Se verificará que cada producto muestre el precio correcto y que todos los precios sean valores numéricos válidos.

## Test Scenarios

### 1. Product Prices

**Seed:** `tests/seed.spec.ts`

#### 1.1. Validar precios de productos

**File:** `tests/product-prices.spec.ts`

**Steps:**
  1. Navegar a https://www.saucedemo.com
    - expect: La página muestra el formulario de login
  2. Ingresar 'standard_user' en username, 'secret_sauce' en password, y hacer clic en Login
    - expect: El usuario puede iniciar sesión
  3. Verificar navegación al inventario
    - expect: La URL cambia a /inventory.html y muestra la lista de productos
  4. Obtener todos los productos y verificar que hay 6
    - expect: Se muestran 6 productos en la página
  5. Verificar precio del primer producto
    - expect: Sauce Labs Backpack muestra $29.99
  6. Verificar precio del segundo producto
    - expect: Sauce Labs Bike Light muestra $9.99
  7. Verificar precio del tercer producto
    - expect: Sauce Labs Bolt T-Shirt muestra $15.99
  8. Verificar precio del cuarto producto
    - expect: Sauce Labs Fleece Jacket muestra $49.99
  9. Verificar precio del quinto producto
    - expect: Sauce Labs Onesie muestra $7.99
  10. Verificar precio del sexto producto
    - expect: Test.allTheThings() T-Shirt (Red) muestra $15.99
  11. Verificar que cada precio sea un número válido mayor a 0
    - expect: Todos los precios son valores numéricos mayores a cero
