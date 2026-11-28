# Calculadora de precios

Pequeña librería en JavaScript (Node.js) para calcular precios de productos:
aplicar descuentos, calcular el IVA y obtener el precio final. Todos los importes se expresan en euros.
Proyecto realizado para la Práctica 2 del módulo MP0614 Despliegue de Aplicaciones Web
(2.º DAW, IES San Clemente).

## Requisitos

- [Node.js](https://nodejs.org) 20 o superior (incluye npm)
- [Git](https://git-scm.com)

## Instalación

```bash
git clone https://github.com/caarmeencv/calculadora-precios.git
cd calculadora-precios
npm install
```

## Uso

Ejecutar el programa de ejemplo:

```bash
npm start
```

Usar las funciones desde otro fichero:

```js
const { aplicarDescuento, calcularIVA, precioFinal } = require('./src/precios');

aplicarDescuento(50, 10); // 45
calcularIVA(100);         // 21  (IVA general del 21 %)
calcularIVA(100, 10);     // 10  (IVA reducido del 10 %)
precioFinal(100, 10);     // 108.9  (descuento del 10 % y después IVA del 21 %)
```

### Funciones disponibles

| Función | Descripción |
| ------- | ----------- |
| `aplicarDescuento(precio, porcentaje)` | Aplica un descuento porcentual al precio. |
| `calcularIVA(base, tipo = 21)` | Devuelve el importe del IVA de la base indicada. |
| `precioFinal(base, descuento = 0, tipo = 21)` | Aplica el descuento y suma el IVA. |

## Autora

Carmen - 2.º DAW, curso 2026/2027.