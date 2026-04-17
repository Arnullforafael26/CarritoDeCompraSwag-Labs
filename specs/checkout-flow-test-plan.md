# Checkout Flow Test Plan

## Application Overview

Plan de pruebas para el flujo completo de compra en Saucedemo: login, agregar producto al carrito, checkout, completar datos del cliente y validar mensaje de éxito.

## Test Scenarios

### 1. Checkout Flow

**Seed:** `tests/seed.spec.ts`

#### 1.1. Flujo completo de compra

**File:** `tests/checkout-flow.spec.ts`

**Steps:**
  1. Navegar a https://www.saucedemo.com
    - expect: La página muestra el formulario de login con campos de username y password
  2. Ingresar 'standard_user' en el campo de username, luego 'secret_sauce' en el campo de password, y hacer clic en el botón 'Login'
    - expect: El usuario debe poder iniciar sesión exitosamente
  3. Verificar que la navegación fue exitosa
    - expect: La URL debe cambiar a /inventory.html y mostrar la lista de productos
  4. Hacer clic en el botón 'Add to cart' del primer producto (Sauce Labs Backpack)
    - expect: El contador del carrito debe mostrar '1' y el botón debe cambiar a 'Remove'
  5. Hacer clic en el icono del carrito de compras (.shopping_cart_link)
    - expect: La página debe mostrar el carrito con el producto agregado
  6. Verificar que el producto 'Sauce Labs Backpack' aparece en el carrito
    - expect: La URL debe ser /cart.html y mostrar el producto en el carrito
  7. Hacer clic en el botón 'Checkout'
    - expect: La página debe mostrar el formulario de información de envío
  8. Completar First Name: 'John', Last Name: 'Doe', Zip/Postal Code: '12345', y hacer clic en el botón 'Continue'
    - expect: Los campos deben estar vacíos y listos para ser completados
  9. Verificar que aparece 'Payment Information: SauceCard #31337', 'Shipping Information: Free Pony Express Delivery!' y 'Total: $32.39'
    - expect: La página debe mostrar el resumen del pedido con totales
  10. Hacer clic en el botón 'Finish'
    - expect: La página debe mostrar el mensaje de éxito
  11. Verificar que el heading 'Thank you for your order!' es visible y que el mensaje 'Your order has been dispatched...' aparece
    - expect: La URL debe ser /checkout-complete.html y mostrar 'Thank you for your order!'
