# Proyecto final de QA: AcademyBugs y API local

Pruebas manuales y automatizadas de la tienda de práctica [AcademyBugs](https://academybugs.com/find-bugs/), y pruebas de servicios y rendimiento de la API local entregada por el docente.

**Repositorio:** https://github.com/Apolo031/proyecto-qa-academybugs

## Equipo y aportes
| Integrante | Aportes |
|---|---|
| Adrián Camilo Aragón Rangel | Trabajo individual. Responsable del proyecto, de la entrega y de la sustentación en video. El apoyo de IA se detalla al final de este documento. |

## Contenido
| Carpeta | Contenido |
|---|---|
| `01_Plan` | Plan de pruebas en PDF y Word |
| `02_Casos` | Matriz de 10 casos en Excel |
| `03_Hallazgos` | Índice, 5 defectos, enlaces a los issues y capturas |
| `04_Playwright` | 8 pruebas, configuración y reporte HTML |
| `05_Postman` | Colección, API local y resumen de ejecución |
| `06_k6` | Escenarios de humo y carga, con sus resultados |
| `07_Evidencias` | Capturas identificadas por ID |
| `08_Informe` | Informe final en PDF y Word |

## Requisitos
Windows, Google Chrome, Node.js 20 o superior, Postman de escritorio y k6. Para instalar k6:

```
winget install k6 --source winget
```

## Ejecutar Playwright
```
cd 04_Playwright
npm ci
npm test
npm run report
```

Resultado esperado: `8 passed`. Cinco pruebas confirman funciones correctas. Las otras tres (MAN-06, MAN-07 y MAN-09) comprueban el comportamiento correcto y hoy fallan por defectos conocidos. Están marcadas con `test.fail()`, así que Playwright cuenta ese fallo como el resultado previsto. Si corrigen el defecto, la prueba avisa.

`npm run evidencias` vuelve a generar las capturas.

## Ejecutar la API, Postman y k6
1. En una terminal, iniciar la API y dejarla abierta:
   ```
   node 05_Postman/api.cjs
   ```
2. En Postman, importar `05_Postman/ESEIT_API_productos.postman_collection.json` y ejecutar la colección completa, en orden. No necesita un entorno: la URL base está en las variables de la colección. También se puede ejecutar con `npm run postman` desde `04_Playwright`.
3. En otra terminal, desde la raíz del proyecto, ejecutar los escenarios uno después del otro:
   ```
   k6 run 06_k6/humo.js
   k6 run 06_k6/carga.js
   ```

k6 solo apunta a la API local; no se envía carga a sitios públicos.

## Uso de inteligencia artificial
Se usó Claude para redactar los documentos, escribir el código de Playwright, Postman y k6, recorrer los 10 casos en Chrome y tomar las capturas.

Cómo se verificó:
- Los resultados provienen de ejecuciones reales del 19/12/2026, guardadas en `04_Playwright/playwright-report`, `05_Postman/resultados`, `06_k6/resultados` y `07_Evidencias`.
- Cada defecto tiene pasos para reproducirlo y una captura.
- La hoja "Ejecución" de `Casos.xlsx` incluye columnas para anotar quién repitió cada caso a mano.
