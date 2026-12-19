const { test, expect } = require('@playwright/test');
const { Tienda, aNumero } = require('./pages/tienda');

const ZAPATOS = 'dnk-yellow-shoes'; // $45.00, máximo 10 unidades por compra

test.describe('Funcionalidades que cumplen lo esperado', () => {
  test('MAN-01 Ordenar el catálogo por precio ascendente', async ({ page }) => {
    const tienda = new Tienda(page);
    await tienda.abrir('/find-bugs/');
    await tienda.orden.selectOption({ label: 'Price Low-High' });
    await page.waitForURL(/filternum=1/, { waitUntil: 'domcontentloaded' });

    const precios = (await tienda.precios.allInnerTexts()).map(aNumero);
    expect(precios.length).toBeGreaterThan(5);
    expect(precios).toEqual([...precios].sort((a, b) => a - b));
  });

  test('MAN-02 Buscar productos por palabra clave', async ({ page }) => {
    const tienda = new Tienda(page);
    await tienda.abrirProducto(ZAPATOS);
    await tienda.buscador.fill('jeans');
    await page.locator('input[type=submit][value="Search"]').click();
    await page.waitForURL(/ec_search=jeans/, { waitUntil: 'domcontentloaded' });

    await expect(tienda.nombres).toHaveCount(3);
    for (const nombre of await tienda.nombres.allInnerTexts()) {
      expect(nombre.toLowerCase()).toContain('jeans');
    }
  });

  test('MAN-03 Agregar un producto al carrito', async ({ page }) => {
    const tienda = new Tienda(page);
    await tienda.agregarAlCarrito(ZAPATOS);

    await expect(page.locator('.ec_cartitem_title')).toHaveText('DNK Yellow Shoes');
    await expect(tienda.cantidad).toHaveValue('1');
    expect(await tienda.importe(tienda.subtotal)).toBe(45);
  });

  test('MAN-04 Rechazar una cantidad superior al máximo (11 de 10)', async ({ page }) => {
    const tienda = new Tienda(page);
    await tienda.abrirProducto(ZAPATOS);
    await page.waitForLoadState('load');
    const mensaje = () => tienda.cantidad.evaluate((campo) => campo.validationMessage);

    await tienda.cantidad.fill('10'); // valor límite permitido
    expect(await mensaje()).toBe('');
    await tienda.cantidad.fill('11'); // primer valor no permitido
    expect(await mensaje()).toContain('no more than 10');

    await tienda.botonAgregar.click();
    await expect(page).toHaveURL(/dnk-yellow-shoes/);
    await tienda.abrir('/my-cart/');
    await expect(page.getByText('There are no items in your cart.')).toBeVisible();
  });

  test('MAN-05 Eliminar un producto del carrito', async ({ page }) => {
    const tienda = new Tienda(page);
    await tienda.agregarAlCarrito(ZAPATOS);
    await page.locator('[class*="ec_cartitem_delete"]:visible').first().click();

    await expect(page.getByText('There are no items in your cart.')).toBeVisible();
  });
});

// test.fail(): la prueba comprueba el comportamiento CORRECTO y hoy falla por un
// defecto conocido. Cuando lo corrijan, Playwright avisará de que hay que quitar la marca.
test.describe('Defectos conocidos', () => {
  test('MAN-06 El total es subtotal + envío [BUG-01]', async ({ page }) => {
    const tienda = new Tienda(page);
    await tienda.agregarAlCarrito(ZAPATOS);
    const esperado = (await tienda.importe(tienda.subtotal)) + (await tienda.importe(tienda.envio));
    const obtenido = await tienda.importe(tienda.total);
    test.info().annotations.push({ type: 'BUG-01', description: `Esperado ${esperado}, obtenido ${obtenido}` });

    test.fail(true, 'BUG-01: el total suma 100 USD de más');
    expect(obtenido).toBeCloseTo(esperado, 2);
  });

  test('MAN-07 Actualizar la cantidad a 3 [BUG-02]', async ({ page }) => {
    const tienda = new Tienda(page);
    await tienda.agregarAlCarrito(ZAPATOS);
    await tienda.cantidad.fill('3');
    await tienda.botonActualizar.click();
    // El subtotal deja de ser 45 cuando el servidor ya respondió.
    await expect.poll(() => tienda.importe(tienda.subtotal)).not.toBe(45);
    const obtenido = { cantidad: await tienda.cantidad.inputValue(), subtotal: await tienda.importe(tienda.subtotal) };
    test.info().annotations.push({ type: 'BUG-02', description: `Esperado 3 y 135, obtenido ${obtenido.cantidad} y ${obtenido.subtotal}` });

    test.fail(true, 'BUG-02: la cantidad siempre queda en 2');
    expect(obtenido).toEqual({ cantidad: '3', subtotal: 135 });
  });

  test('MAN-09 El enlace del fabricante abre su página [BUG-04]', async ({ page }) => {
    const tienda = new Tienda(page);
    await tienda.abrirProducto(ZAPATOS);
    const [respuesta] = await Promise.all([
      page.waitForResponse((r) => r.request().isNavigationRequest() && r.url().includes('/dnk/')),
      page.getByRole('link', { name: 'DNK', exact: true }).click(),
    ]);
    test.info().annotations.push({ type: 'BUG-04', description: `HTTP ${respuesta.status()}` });

    test.fail(true, 'BUG-04: el enlace responde 404');
    expect(respuesta.status()).toBe(200);
  });
});
