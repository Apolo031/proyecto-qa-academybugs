// Escenario de carga: 10 usuarios virtuales durante 60s.
// Solo contra la API local. Antes: node ../05_Postman/api.cjs
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    carga: { executor: 'constant-vus', vus: 10, duration: '60s' },
  },
  summaryTrendStats: ['avg', 'min', 'med', 'p(90)', 'p(95)', 'max'],
  // Umbrales fijados antes de medir e iguales en los dos escenarios para compararlos:
  // - p95 < 100 ms: la API es local y en memoria; 100 ms es el límite en que una
  //   respuesta todavía se percibe como instantánea.
  // - errores < 1 %: una lectura simple no debería fallar; se tolera un corte aislado.
  // - checks > 99 %: el contenido debe ser correcto, no solo el código HTTP.
  thresholds: {
    http_req_duration: ['p(95)<100'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
};

export default function () {
  const respuesta = http.get('http://127.0.0.1:3035/productos');
  // Sin respuesta correcta no hay JSON que leer: los checks fallan sin detener la prueba.
  const productos = respuesta.status === 200 ? respuesta.json() : [];
  check(respuesta, {
    'estado 200': (r) => r.status === 200,
    'es un arreglo con productos': () => Array.isArray(productos) && productos.length > 0,
    'incluye Cuaderno': () => productos.some((p) => p.nombre === 'Cuaderno'),
  });
  sleep(1); // pausa de un usuario real entre consultas
}
