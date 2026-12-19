# [BUG-04] El enlace del fabricante lleva a una página 404

**Severidad:** Media · **Prioridad:** Media · **Caso:** CP-09
**Entorno:** Windows 11, Google Chrome, 1366 × 900, 19/12/2026

## Pasos para reproducir
1. Abrir https://academybugs.com/store/dnk-yellow-shoes/
2. Pulsar **DNK** en Manufacturer

## Resultado esperado
Se abre la página del fabricante.

## Resultado obtenido
Error **404** en `https://academybugs.com/stored/extra/dnk/`.

## Impacto y observaciones
No se pueden ver los productos del fabricante. La ruta usa `/stored/`, mientras que el resto de la tienda usa `/store/`: posible error de escritura.

## Evidencia
![BUG-04](../evidencias/CP-09_BUG-04_fabricante.png)
