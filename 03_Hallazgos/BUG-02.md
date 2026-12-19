# [BUG-02] Al actualizar el carrito, la cantidad siempre queda en 2

**Tipo:** Defecto · **Severidad:** Alta · **Prioridad:** Alta · **Caso:** MAN-07
**Entorno:** Windows 11, Google Chrome, 1366 × 900, 19/12/2026

## Pasos para reproducir
1. Abrir https://academybugs.com/store/dnk-yellow-shoes/
2. Pulsar **ADD TO CART**
3. Escribir **3** en Quantity
4. Pulsar **UPDATE**

## Resultado esperado
Cantidad 3 y subtotal **$135.00**.

## Resultado obtenido
Cantidad 2 y subtotal **$90.00**.

## Impacto
Desde el carrito no se pueden comprar 3 o más unidades. También ocurre al pedir 5, que está dentro del máximo de 10.

## Severidad y prioridad
- **Severidad alta:** una función principal del carrito no hace lo que se pide.
- **Prioridad alta:** está en el flujo de compra y cambia el importe sin avisar al cliente.

## Evidencia
![BUG-02](evidencias/BUG-02_MAN-07_cantidad_visible.png)

Issue: https://github.com/Apolo031/proyecto-qa-academybugs/issues/2
