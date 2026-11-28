// Programa de ejemplo que usa las funciones de src/precios.js
const { aplicarDescuento } = require('./src/precios');

const precio = 50;
const descuento = 10;

console.log(`Precio original: ${precio} €`);
console.log(`Con un ${descuento} % de descuento: ${aplicarDescuento(precio, descuento)} €`);