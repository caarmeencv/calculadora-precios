# Calculadora de precios

Pequeña librería en JavaScript (Node.js) para calcular precios de productos:
aplicar descuentos y, en próximas versiones, calcular el IVA y el precio final. Todos los importes se expresan en euros.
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
node index.js
```

Usar las funciones desde otro fichero:

```js
const { aplicarDescuento } = require('./src/precios');

aplicarDescuento(50, 10); // 45
```

## Autora

Carmen - 2.º DAW, curso 2026/2027.