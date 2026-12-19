# [BUG-05] La imagen de Hot Item abre una página que no termina de cargar

**Severidad:** Media · **Prioridad:** Media · **Caso:** CP-10
**Entorno:** Windows 11, Google Chrome, 1366 × 900, 19/12/2026

## Pasos para reproducir
1. Abrir https://academybugs.com/store/dnk-yellow-shoes/
2. Pulsar la **imagen** del producto en Hot Item

## Resultado esperado
Se abre la ficha de Silver Heart Bracelet.

## Resultado obtenido
Se abre `https://academybugs.com/anchor-bracelet/` con un indicador de carga; a los 15 s sigue sin contenido.

## Impacto y observaciones
No se llega al producto destacado desde su imagen. El nombre, debajo, sí enlaza a la ficha correcta (`/store/heart-bracelet/`).

## Evidencia
![BUG-05](../evidencias/CP-10_BUG-05_hot_item.png)
