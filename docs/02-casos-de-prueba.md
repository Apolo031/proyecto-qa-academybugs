# Casos de prueba

**Precondición común:** Chrome abierto, sesión nueva (carrito vacío) y moneda en USD.
**Producto de prueba:** DNK Yellow Shoes, $45.00, máximo 10 unidades: https://academybugs.com/store/dnk-yellow-shoes/

> **Ejecución registrada:** 19/12/2026, recorriendo los pasos en Chrome con `scripts/evidencias.js`. El equipo debe repetirlos a mano y anotar quién ejecutó cada uno antes de entregar.

| ID | Caso | Pasos | Resultado esperado | Resultado obtenido | Estado | Automatizado | Ejecutado a mano por |
|---|---|---|---|---|---|---|---|
| CP-01 | Ordenar por precio ascendente | 1. Abrir Find Bugs. 2. Elegir "Price Low-High". | Precios de menor a mayor | De $15.14 a $478.00, en orden | Pasó | Sí | |
| CP-02 | Buscar por palabra clave | 1. Abrir el producto. 2. Escribir "jeans" en Product Search. 3. Pulsar Search. | Solo productos con "jeans" | 3 productos, todos con "jeans" | Pasó | Sí | |
| CP-03 | Agregar al carrito | 1. Abrir el producto. 2. Pulsar ADD TO CART. | Carrito con 1 unidad y subtotal $45.00 | 1 unidad, subtotal $45.00 | Pasó | Sí | |
| CP-04 | Superar la cantidad máxima | 1. Abrir el producto. 2. Escribir 11. 3. Pulsar ADD TO CART. | Se rechaza y se informa el máximo de 10 | El campo avisa "Please enter a quantity no more than 10." (el idioma depende del navegador), no avanza y el carrito sigue vacío | Pasó | Sí | |
| CP-05 | Eliminar del carrito | 1. Agregar el producto. 2. Pulsar la X de la fila. | Carrito vacío | "There are no items in your cart." | Pasó | Sí | |
| CP-06 | Verificar el total | 1. Agregar el producto. 2. Comparar subtotal + envío con Grand Total. | $45.00 + $7.99 = $52.99 | Grand Total $152.99 | **Falló** (BUG-01) | Sí | |
| CP-07 | Actualizar la cantidad | 1. Agregar el producto. 2. Escribir 3. 3. Pulsar UPDATE. | Cantidad 3, subtotal $135.00 | Cantidad 2, subtotal $90.00 | **Falló** (BUG-02) | Sí | |
| CP-08 | Cambiar la moneda | 1. Abrir el producto. 2. Elegir EUR en Select a Currency. | Precio convertido a euros | El selector marca EUR y el precio sigue en $45.00 | **Falló** (BUG-03) | No | |
| CP-09 | Abrir el fabricante | 1. Abrir el producto. 2. Pulsar "DNK" en Manufacturer. | Página del fabricante | Error 404 | **Falló** (BUG-04) | Sí | |
| CP-10 | Abrir el producto destacado | 1. Abrir el producto. 2. Pulsar la imagen de Hot Item. | Ficha de Silver Heart Bracelet | Indicador de carga sin contenido tras 15 s | **Falló** (BUG-05) | No | |

**Resumen:** 10 ejecutados, 5 pasaron, 5 fallaron. Cada captura está en `evidencias/` con el ID del caso.
