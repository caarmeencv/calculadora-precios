/**
 * Utilidades para calcular precios de productos.
 * @module precios
 */

/**
 * Aplica un descuento porcentual a un precio.
 * @param {number} precio - Precio original, en euros.
 * @param {number} porcentaje - Descuento en porcentaje, entre 0 y 100.
 * @returns {number} Precio con el descuento aplicado, redondeado a dos decimales.
 * @throws {RangeError} Si el precio es negativo o el porcentaje no está entre 0 y 100.
 * @example
 * aplicarDescuento(50, 10); // 45
 */
function aplicarDescuento(precio, porcentaje) {
  if (precio < 0) {
    throw new RangeError('El precio no puede ser negativo');
  }
  if (porcentaje < 0 || porcentaje > 100) {
    throw new RangeError('El porcentaje debe estar entre 0 y 100');
  }
  const resultado = precio - (precio * porcentaje) / 100;
  return Math.round(resultado * 100) / 100;
}

/**
 * Calcula el importe del IVA de una base imponible.
 * @param {number} base - Importe sin impuestos, en euros.
 * @param {number} [tipo=21] - Tipo de IVA en porcentaje (21 general, 10 reducido, 4 superreducido).
 * @returns {number} Importe del IVA, en euros, redondeado a dos decimales.
 * @throws {RangeError} Si la base o el tipo son negativos.
 * @example
 * calcularIVA(100);     // 21
 * calcularIVA(100, 10); // 10
 * calcularIVA(19.99);   // 4.2
 */
function calcularIVA(base, tipo = 21) {
  if (base < 0 || tipo < 0) {
    throw new RangeError('La base y el tipo de IVA no pueden ser negativos');
  }
  const iva = (base * tipo) / 100;
  return Math.round(iva * 100) / 100;
}

/**
 * Calcula el precio final de un producto: aplica el descuento y suma el IVA.
 * @param {number} base - Precio sin impuestos, en euros.
 * @param {number} [descuento=0] - Descuento en porcentaje, entre 0 y 100.
 * @param {number} [tipo=21] - Tipo de IVA en porcentaje.
 * @returns {number} Precio final con IVA, redondeado a dos decimales.
 * @throws {RangeError} Si algún dato está fuera de rango.
 * @example
 * precioFinal(100);     // 121
 * precioFinal(100, 10); // 108.9
 */
function precioFinal(base, descuento = 0, tipo = 21) {
  const conDescuento = aplicarDescuento(base, descuento);
  const total = conDescuento + calcularIVA(conDescuento, tipo);
  return Math.round(total * 100) / 100;
}

module.exports = { aplicarDescuento, calcularIVA, precioFinal };