# [BUG-03] Cambiar la moneda a EUR no convierte el precio

**Severidad:** Media · **Prioridad:** Media · **Caso:** CP-08
**Entorno:** Windows 11, Google Chrome, 1366 × 900, 19/12/2026

## Pasos para reproducir
1. Abrir https://academybugs.com/store/dnk-yellow-shoes/
2. Elegir **EUR** en Select a Currency
3. Revisar el precio

## Resultado esperado
El precio se muestra convertido a euros.

## Resultado obtenido
El selector marca EUR, pero el precio sigue en **$45.00**. Al abrir otro producto, el selector vuelve a USD.

## Impacto y observaciones
El selector de moneda no tiene efecto y puede confundir al cliente.

## Evidencia
![BUG-03](../evidencias/CP-08_BUG-03_moneda.png)
