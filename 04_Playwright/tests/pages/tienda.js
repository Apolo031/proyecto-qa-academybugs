// Page Object de la tienda: concentra los selectores en un solo lugar.
const { expect } = require('@playwright/test');

const aNumero = (texto) => Number(texto.replace(/[^0-9.]/g, ''));

class Tienda {
  constructor(page) {
    this.page = page;
    this.orden = page.locator('#sortfield');
    this.precios = page.locator('.ec_product_li .ec_price');
    this.nombres = page.locator('.ec_product_li h3.ec_product_title');
    this.buscador = page.locator('.ec_search_input');
    this.botonAgregar = page.locator('input[type=submit][value="ADD TO CART"]').first();
    this.cantidad = page.locator('input.ec_quantity:visible').first();
    this.botonActualizar = page.locator('.ec_cartitem_update_button:visible').first();
    // Por id: el texto "Cart Subtotal" también existe en un minicarrito oculto.
    this.subtotal = page.locator('#ec_cart_subtotal');
    this.envio = page.locator('.ec_cart_price_row', { hasText: 'Shipping' }).locator('.ec_cart_price_row_total').first();
    this.total = page.locator('#ec_cart_total');
  }

  // La página tarda en emitir "load" por recursos externos; basta con el DOM listo.
  async abrir(ruta) {
    await this.page.goto(ruta, { waitUntil: 'domcontentloaded' });
  }

  async abrirProducto(slug) {
    await this.abrir(`/store/${slug}/`);
    await expect(this.botonAgregar).toBeVisible();
  }

  async agregarAlCarrito(slug) {
    await this.abrirProducto(slug);
    await this.botonAgregar.click();
    await this.page.waitForURL(/my-cart/, { waitUntil: 'domcontentloaded' });
    await expect(this.subtotal).toBeVisible();
  }

  // Convierte "$45.00" en 45.
  async importe(campo) {
    return aNumero(await campo.innerText());
  }
}

module.exports = { Tienda, aNumero };
