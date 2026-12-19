# [BUG-05] La imagen de Hot Item abre una página que no termina de cargar

**Tipo:** Defecto · **Severidad:** Media · **Prioridad:** Media · **Caso:** MAN-10
**Entorno:** Windows 11, Google Chrome, 1366 × 900, 19/12/2026

## Pasos para reproducir
1. Abrir https://academybugs.com/store/dnk-yellow-shoes/
2. Pulsar la **imagen** del producto en Hot Item

## Resultado esperado
Se abre la ficha de Silver Heart Bracelet.

## Resultado obtenido
Se abre `https://academybugs.com/anchor-bracelet/` con un indicador de carga; a los 15 s sigue sin contenido.

## Impacto
No se llega al producto destacado desde su imagen. El nombre, debajo, sí enlaza a la ficha correcta (`/store/heart-bracelet/`).

## Severidad y prioridad
- **Severidad media:** la imagen no lleva al producto, pero el nombre que está debajo sí.
- **Prioridad media:** no bloquea la compra, aunque deja al visitante en una página sin salida clara.

## Evidencia
![BUG-05](evidencias/BUG-05_MAN-10_hot_item.png)

Issue: https://github.com/Apolo031/proyecto-qa-academybugs/issues/5
