# [BUG-04] El enlace del fabricante lleva a una página 404

**Tipo:** Defecto · **Severidad:** Media · **Prioridad:** Media · **Caso:** MAN-09
**Entorno:** Windows 11, Google Chrome, 1366 × 900, 19/12/2026

## Pasos para reproducir
1. Abrir https://academybugs.com/store/dnk-yellow-shoes/
2. Pulsar **DNK** en Manufacturer

## Resultado esperado
Se abre la página del fabricante.

## Resultado obtenido
Error **404** en `https://academybugs.com/stored/extra/dnk/`.

## Impacto
No se pueden ver los productos del fabricante. La ruta usa `/stored/`, mientras que el resto de la tienda usa `/store/`: posible error de escritura.

## Severidad y prioridad
- **Severidad media:** el enlace no funciona, pero los productos se encuentran por catálogo o búsqueda.
- **Prioridad media:** no bloquea la compra y la corrección parece pequeña.

## Evidencia
![BUG-04](evidencias/BUG-04_MAN-09_fabricante.png)

Issue: https://github.com/Apolo031/proyecto-qa-academybugs/issues/4
