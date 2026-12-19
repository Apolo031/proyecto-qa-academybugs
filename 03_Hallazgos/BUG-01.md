# [BUG-01] El total del carrito suma 100 USD de más

**Tipo:** Defecto · **Severidad:** Crítica · **Prioridad:** Alta · **Caso:** MAN-06
**Entorno:** Windows 11, Google Chrome, 1366 × 900, 19/12/2026

## Pasos para reproducir
1. Abrir https://academybugs.com/store/dnk-yellow-shoes/
2. Pulsar **ADD TO CART**
3. Revisar **Cart Totals**

## Resultado esperado
Grand Total = subtotal + envío: $45.00 + $7.99 = **$52.99**.

## Resultado obtenido
Grand Total muestra **$152.99**, 100 USD de más.

## Impacto
El cliente vería un cobro mayor al real. También ocurre con Blue Hoodie: subtotal $111.00 y total $211.00, así que no depende del producto.

## Severidad y prioridad
- **Severidad crítica:** afecta el dinero que paga el cliente y no se encontró forma de evitarlo desde el carrito.
- **Prioridad alta:** se corrige primero, porque ocurre con un solo producto y sin pasos especiales, y se repitió en los dos productos probados.

## Evidencia
![BUG-01](evidencias/BUG-01_MAN-06_total.png)

Issue: https://github.com/Apolo031/proyecto-qa-academybugs/issues/1
