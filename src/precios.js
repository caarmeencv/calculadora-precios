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

module.exports = { aplicarDescuento };