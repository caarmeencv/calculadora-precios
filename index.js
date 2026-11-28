// Programa de ejemplo que usa las funciones de src/precios.js
const { aplicarDescuento, calcularIVA, precioFinal } = require('./src/precios');

const precio = 50;
const descuento = 10;
const precioConDescuento = aplicarDescuento(precio, descuento);

console.log(`Precio original: ${precio} €`);
console.log(`Con un ${descuento} % de descuento: ${precioConDescuento} €`);
console.log(`IVA (21 %): ${calcularIVA(precioConDescuento)} €`);
console.log(`Precio final: ${precioFinal(precio, descuento)} €`);