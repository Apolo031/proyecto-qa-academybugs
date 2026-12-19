# [BUG-03] Cambiar la moneda a EUR no convierte el precio

**Tipo:** Defecto · **Severidad:** Media · **Prioridad:** Media · **Caso:** MAN-08
**Entorno:** Windows 11, Google Chrome, 1366 × 900, 19/12/2026

## Pasos para reproducir
1. Abrir https://academybugs.com/store/dnk-yellow-shoes/
2. Elegir **EUR** en Select a Currency
3. Revisar el precio

## Resultado esperado
El precio se muestra convertido a euros.

## Resultado obtenido
El selector marca EUR, pero el precio sigue en **$45.00**. Al abrir otro producto, el selector vuelve a USD.

## Impacto
El selector de moneda no tiene efecto y puede confundir al cliente.

## Severidad y prioridad
- **Severidad media:** falla una función secundaria; se puede comprar en USD.
- **Prioridad media:** el precio en USD sigue siendo correcto, pero quien elija EUR puede interpretar mal el importe.

## Evidencia
![BUG-03](evidencias/BUG-03_MAN-08_moneda.png)

Issue: https://github.com/Apolo031/proyecto-qa-academybugs/issues/3
