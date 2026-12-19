# Proyecto final de QA: AcademyBugs

Pruebas funcionales de [AcademyBugs](https://academybugs.com/find-bugs/).

Repositorio: https://github.com/Apolo031/proyecto-qa-academybugs

| Carpeta | Contenido |
|---|---|
| `docs/` | Plan, casos de prueba e informe |
| `hallazgos/` | Texto de los 5 hallazgos para GitHub Issues |
| `tests/` | 8 pruebas de Playwright y su Page Object |
| `evidencias/` | Una captura por caso y los valores observados |
| `playwright-report/` | Último reporte HTML |

## Ejecutar
Requiere Node.js y Google Chrome.

```
npm install
npm test
npm run report
```

Resultado esperado: `8 passed`. Cinco pruebas confirman funciones correctas. Las otras tres comprueban defectos conocidos con `test.fail()`: la consola las marca con una `x`, pero cuentan como aprobadas porque el fallo es el esperado. Si corrigen el defecto, la prueba avisa.

`npm run evidencias` vuelve a generar las capturas.
