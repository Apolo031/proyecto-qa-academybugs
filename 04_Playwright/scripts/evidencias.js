// Recorre los 10 casos en Chrome, guarda una captura de cada uno y escribe lo observado.
const { chromium } = require('@playwright/test');
const { Tienda } = require('../tests/pages/tienda');
const fs = require('fs');
const Z = 'dnk-yellow-shoes';
const casos = {
  'MAN-01_orden_precio': async (p, t) => { await t.abrir('/find-bugs/'); await t.orden.selectOption({ label: 'Price Low-High' }); await p.waitForURL(/filternum=1/, { waitUntil: 'domcontentloaded' }); return (await t.precios.allInnerTexts()).join(' '); },
  'MAN-02_busqueda': async (p, t) => { await t.abrirProducto(Z); await t.buscador.fill('jeans'); await p.locator('input[type=submit][value="Search"]').click(); await p.waitForURL(/ec_search/, { waitUntil: 'domcontentloaded' }); return (await t.nombres.allInnerTexts()).join(', '); },
  'MAN-03_agregar_carrito': async (p, t) => { await t.agregarAlCarrito(Z); return `cantidad ${await t.cantidad.inputValue()}, subtotal ${await t.importe(t.subtotal)}`; },
  'MAN-04_cantidad_maxima': async (p, t) => { await t.abrirProducto(Z); await p.waitForLoadState('load'); await t.cantidad.fill('11'); await t.botonAgregar.click(); const aviso = await t.cantidad.evaluate((c) => c.validationMessage); await p.waitForTimeout(500); await p.screenshot({ path: '../07_Evidencias/MAN-04_aviso.png' }); const url = p.url(); await t.abrir('/my-cart/'); await p.getByText('There are no items in your cart.').waitFor(); return `aviso "${aviso}", sigue en ${url}, carrito vacío`; },
  'MAN-05_eliminar': async (p, t) => { await t.agregarAlCarrito(Z); await p.locator('[class*="ec_cartitem_delete"]:visible').first().click(); await p.getByText('There are no items in your cart.').waitFor(); return 'carrito vacío'; },
  'MAN-06_total': async (p, t) => { await t.agregarAlCarrito(Z); return `subtotal ${await t.importe(t.subtotal)} envío ${await t.importe(t.envio)} total ${await t.importe(t.total)}`; },
  // El sitio abre un cuestionario sobre el carrito poco después: se captura antes y se conserva la otra aparte.
  'MAN-07_cantidad': async (p, t) => { await t.agregarAlCarrito(Z); await p.getByText('Functional only').click({ timeout: 4000 }).catch(() => {}); await t.cantidad.fill('3'); await t.botonActualizar.click(); await p.waitForFunction(() => document.querySelector('#ec_cart_subtotal').innerText !== '$45.00'); await p.screenshot({ path: '../07_Evidencias/MAN-07_cantidad_visible.png' }); return `pedido 3, queda ${await t.cantidad.inputValue()}, subtotal ${await t.importe(t.subtotal)}`; },
  'MAN-08_moneda': async (p, t) => { await t.abrirProducto(Z); await p.selectOption('#ec_currency_conversion', 'EUR'); await p.waitForTimeout(6000); await p.evaluate(() => scrollTo(0, 0)); return `moneda ${await p.inputValue('#ec_currency_conversion')}, precio ${(await p.locator('body').innerText()).match(/Your Price:\s*(\S+)/)?.[1]}`; },
  'MAN-09_fabricante': async (p, t) => { await t.abrirProducto(Z); const [r] = await Promise.all([p.waitForResponse((x) => x.request().isNavigationRequest() && x.url().includes('/dnk/')), p.getByRole('link', { name: 'DNK', exact: true }).click()]); await p.waitForLoadState('domcontentloaded'); return `HTTP ${r.status()} ${r.url()}`; },
  'MAN-10_hot_item': async (p, t) => { await t.abrirProducto(Z); await p.locator('a.ec_product_image:visible').first().click(); await p.waitForURL(/anchor/, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(15000); return `${p.url()} sin contenido tras 15 s: ${!(await p.locator('body').innerText()).includes('Model Number')}`; },
};
(async () => {
  const navegador = await chromium.launch({ channel: 'chrome' });
  // Uso opcional: node scripts/evidencias.js MAN-03 MAN-06 (solo esos casos)
  const pedidos = process.argv.slice(2);
  const cola = Object.entries(casos).filter(([n]) => !pedidos.length || pedidos.some((x) => n.startsWith(x)));
  const archivo = '../07_Evidencias/observado.json';
  const obs = pedidos.length && fs.existsSync(archivo) ? JSON.parse(fs.readFileSync(archivo, 'utf8')) : {};
  await Promise.all([1, 2, 3].map(async () => {
    while (cola.length) {
      const [nombre, pasos] = cola.shift();
      const ctx = await navegador.newContext({ baseURL: 'https://academybugs.com', viewport: { width: 1366, height: 900 } });
      const page = await ctx.newPage(); page.setDefaultTimeout(20000);
      try {
        obs[nombre] = await pasos(page, new Tienda(page));
        await page.getByText('Functional only').click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(700);
        await page.screenshot({ path: `../07_Evidencias/${nombre}.png` });
      } catch (e) { obs[nombre] = 'ERROR ' + e.message.slice(0, 200); }
      await ctx.close();
    }
  }));
  await navegador.close();
  fs.writeFileSync(archivo, JSON.stringify(obs, Object.keys(obs).sort(), 2));
  console.log(JSON.stringify(obs, Object.keys(obs).sort(), 2));
})();
