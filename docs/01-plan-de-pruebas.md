# Plan de pruebas: AcademyBugs

| Dato | Valor |
|---|---|
| Asignatura | Aseguramiento de calidad (QA), ESEIT |
| Integrantes | _Completar (máximo 3)_ |
| Sistema bajo prueba | https://academybugs.com/find-bugs/ |
| Fecha | 19 de diciembre de 2026 |

## 1. Objetivo
Comprobar que un visitante puede encontrar productos y preparar una compra correctamente en la tienda de práctica AcademyBugs, y documentar los defectos encontrados.

## 2. Por qué AcademyBugs
- No exige iniciar sesión, así que las pruebas no dependen de cuentas.
- Contiene defectos sembrados a propósito, lo que permite registrar hallazgos reales y reproducibles.
- Cubre un flujo conocido de comercio electrónico: catálogo, ficha de producto y carrito.

## 3. Alcance
**Incluido:** orden del catálogo, búsqueda, carrito (agregar, actualizar, eliminar, totales), límite de cantidad, cambio de moneda y enlaces de la ficha.

**Excluido:** registro e inicio de sesión, pago, publicación de comentarios, compatibilidad entre navegadores y seguridad. No se envían pedidos ni comentarios porque el sitio es público.

## 4. Estrategia
| Tipo | Herramienta | Aplicado a |
|---|---|---|
| Funcional manual | Chrome | 10 casos en AcademyBugs |
| Funcional automatizada | Playwright | 8 de esos casos |
| Servicios REST | Postman | API local suministrada |
| Rendimiento | k6 | API local suministrada |

Técnicas de diseño: valores límite (CP-04: 11 unidades con máximo 10), partición de equivalencia (CP-02) y pruebas basadas en flujo de usuario (CP-03, CP-05 a CP-07).

k6 se ejecuta solo contra la API local: lanzar carga contra un sitio público ajeno no sería correcto.

## 5. Entorno
Windows 11, Google Chrome a 1366 × 900, Node.js 26 y Playwright.

## 6. Criterios
- **Entrada:** el sitio responde y el catálogo muestra productos.
- **Salida:** los 10 casos ejecutados, cada fallo con un hallazgo registrado y la suite automatizada ejecutada completa.
- **Suspensión:** el sitio no está disponible durante más de 30 minutos.

## 7. Severidad
| Nivel | Significado |
|---|---|
| Crítica | Afecta el dinero que paga el cliente o impide comprar |
| Alta | Una función principal no hace lo que se pide |
| Media | Falla una función secundaria o hay otra forma de lograrlo |
| Baja | Detalle visual o de texto |

## 8. Riesgos
| Riesgo | Mitigación |
|---|---|
| El sitio público está lento o caído | Esperas por condición, un reintento y evidencias guardadas |
| Cambian precios o productos | Datos de prueba en un solo lugar del código |
| Corrigen un defecto conocido | `test.fail()` avisa cuando la prueba empieza a pasar |
