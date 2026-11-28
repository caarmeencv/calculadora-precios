# Registro de cambios

Todos los cambios relevantes de este proyecto se documentan en este fichero.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el proyecto sigue el [Versionado Semántico](https://semver.org/lang/es/).

## [Sin publicar]

## [1.0.0] - 2026-11-28

### Añadido

- Función `calcularIVA(base, tipo = 21)` que devuelve el importe del IVA de una base imponible.
- Función `precioFinal(base, descuento = 0, tipo = 21)` que aplica el descuento y suma el IVA.
- Documentación de la API generada con JSDoc en `docs/api` mediante `npm run docs`.
- Este registro de cambios (`CHANGELOG.md`).

### Cambiado

- El programa de ejemplo (`index.js`) muestra el cálculo completo: descuento, IVA y precio final.
- El README documenta las nuevas funciones e indica que los importes se expresan en euros.

### Corregido

- `calcularIVA` redondea el resultado a dos decimales; antes podía devolver valores como 4.1979
  (detectado en la revisión de la solicitud de incorporación #1).

## [0.1.0] - 2026-11-28

### Añadido

- Función `aplicarDescuento(precio, porcentaje)` para aplicar descuentos porcentuales.
- Programa de ejemplo `index.js`, ejecutable con `npm start`.
- README con descripción, requisitos, instalación y uso.
- Configuración de npm con JSDoc como dependencia de desarrollo.
- `.gitignore` que excluye `node_modules/` y los ficheros de secretos `.env`.
- Plantilla de variables de entorno `.env.example`.

[Sin publicar]: https://github.com/caarmeencv/calculadora-precios/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/caarmeencv/calculadora-precios/compare/6e52429...v1.0.0
[0.1.0]: https://github.com/caarmeencv/calculadora-precios/commit/6e52429