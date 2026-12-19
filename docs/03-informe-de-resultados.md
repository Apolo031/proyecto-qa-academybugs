# Informe de resultados: AcademyBugs

> **Versión parcial.** Faltan los resultados de Postman y k6, que requieren la API local suministrada por el docente.

| Dato | Valor |
|---|---|
| Integrantes | _Completar_ |
| Repositorio | https://github.com/Apolo031/proyecto-qa-academybugs |
| Fecha de ejecución | 19 de diciembre de 2026 |

## 1. Resumen
Se ejecutaron 10 casos sobre la tienda de práctica AcademyBugs: 5 pasaron y 5 fallaron. Cada fallo tiene su hallazgo en GitHub Issues. El más grave es que el total del carrito suma 100 USD de más. Con ese defecto, la tienda no estaría lista para vender.

## 2. Resultados de los casos
| Área | Casos | Pasaron | Fallaron |
|---|---|---|---|
| Catálogo y búsqueda | CP-01, CP-02 | 2 | 0 |
| Carrito | CP-03 a CP-07 | 3 | 2 |
| Moneda y enlaces | CP-08 a CP-10 | 0 | 3 |
| **Total** | **10** | **5** | **5** |

El detalle está en `docs/02-casos-de-prueba.md` y las capturas en `evidencias/`.

## 3. Hallazgos
| ID | Hallazgo | Severidad | Issue |
|---|---|---|---|
| BUG-01 | El total suma 100 USD de más | Crítica | [1](https://github.com/Apolo031/proyecto-qa-academybugs/issues/1) |
| BUG-02 | La cantidad del carrito siempre queda en 2 | Alta | [2](https://github.com/Apolo031/proyecto-qa-academybugs/issues/2) |
| BUG-03 | Cambiar a EUR no convierte el precio | Media | [3](https://github.com/Apolo031/proyecto-qa-academybugs/issues/3) |
| BUG-04 | El enlace del fabricante da error 404 | Media | [4](https://github.com/Apolo031/proyecto-qa-academybugs/issues/4) |
| BUG-05 | La imagen de Hot Item no termina de cargar | Media | [5](https://github.com/Apolo031/proyecto-qa-academybugs/issues/5) |

## 4. Automatización con Playwright
Se automatizaron 8 de los 10 casos y la suite completa pasa: 8 de 8.
- Cinco pruebas confirman funciones que trabajan bien.
- Tres comprueban defectos conocidos (BUG-01, BUG-02 y BUG-04) con `test.fail()`. Verifican el comportamiento correcto y se espera que fallen mientras exista el defecto.

Los selectores están en un Page Object (`tests/pages/tienda.js`), así que un cambio en la página se corrige en un solo lugar.

## 5. Pruebas de API con Postman
**Pendiente.**

## 6. Pruebas de rendimiento con k6
**Pendiente.**

## 7. Conclusiones
- Buscar, ordenar, agregar y eliminar productos funciona según lo esperado.
- Los defectos más graves se concentran en el carrito: el total y la cantidad.
- Se recomienda corregir primero BUG-01 y BUG-02, y repetir los casos CP-03 a CP-07.

## 8. Uso de inteligencia artificial
Se usó Claude como apoyo para redactar los documentos, escribir las pruebas automatizadas y ejecutar los recorridos que generaron las evidencias.
