<a name="readme-top"></a>
<div align="center">
  <img src="assets/logo.jpg" alt="logo" height="auto" />
  <h1>Ecuador Validator Javascript</h1>

  <p>
    Paquete de JavaScript para validar datos de la cédula, RUC, celular, teléfono, placas y más datos de Ecuador.
  </p>
</div>

## Comenzando

### Instalación

Instala el paquete con npm:

```bash
npm install ecuador-validator
```

Puedes importar el validador en tu proyecto de la siguiente manera:

```js
import * as validator from 'ecuador-validator';
// o importa solo lo que necesitas:
import { ci, ruc } from 'ecuador-validator';
```

Este paquete es solo ESM a partir de la v2.0.0. `require('ecuador-validator')` (CommonJS) funciona en Node.js 20.19+ / 22.12+ gracias al `require()` nativo de módulos ES; en versiones anteriores de Node.js usa la v1.x.

## Uso

El validador dispone de los siguientes métodos:

```ts
validator.ci(ci: string | number): boolean;
validator.ruc(ruc: string | number): boolean;
validator.cellphone(cellphone: string | number, type?: 'simple' | 'code'): boolean;
validator.telephone(telephone: string | number, type?: 'simple' | 'code' | 'international'): boolean;
validator.placaCar(placa: string): boolean;
validator.placaMoto(placa: string): boolean;
```

Y puedes usarlo así:

```js
validator.ci('1710034065'); // true
validator.ruc('1713175071001'); // true
validator.cellphone('0991234567'); // true, el tipo por defecto es 'simple'
validator.cellphone('0991234567', 'code'); // false
validator.cellphone('+593991234567', 'code'); // true
validator.cellphone('593991234567', 'code'); // true
validator.telephone('2123456'); // true, el tipo por defecto es 'simple'
validator.telephone('022123456', 'code'); // true
validator.telephone('+59322123456', 'international'); // true
validator.telephone('59322123456', 'international'); // true
validator.placaCar('ABC-123'); // false
validator.placaCar('ABC0123'); // true
validator.placaMoto('AA012E'); // true
```

## Validación de RUC

`validator.ruc()` valida el **formato** del RUC (13 dígitos), no su existencia en el registro del SRI:

- **Estructura general**: 13 dígitos, código de provincia válido (01–24, o 30 para ecuatorianos registrados en el exterior).
- **Tercer dígito 0–5 (persona natural)**: los primeros 10 dígitos deben ser una cédula válida (incluye el dígito verificador módulo 10) y el establecimiento (últimos 3 dígitos) no puede ser `000`.
- **Tercer dígito 6 (entidad pública)**: validación estructural; el establecimiento (últimos 4 dígitos) no puede ser `0000`.
- **Tercer dígito 9 (sociedad privada o extranjera)**: validación estructural; el establecimiento (últimos 3 dígitos) no puede ser `000`.
- **Tercer dígito 7 u 8**: inválido (ningún tipo de RUC los usa).

**¿Por qué no se aplica el algoritmo módulo 11?** El SRI cambió la generación de RUC para sociedades y personas naturales extranjeras (oficio Nro. SRI-NAC-SGD-2020-0092-O del 6 de julio de 2020) y, mediante comunicado del 20 de octubre de 2021, aclaró que el dígito verificador módulo 11 ya no se aplica cuando el número secuencial supera los 6 dígitos, recomendando expresamente **no aplicar la validación módulo 11** para no rechazar RUCs válidos. Además, no existe normativa que exija la validación algorítmica del RUC. Por eso este paquete valida la estructura y, en el caso de personas naturales, el dígito verificador de la cédula (que sí sigue vigente).

Para verificar que un RUC **existe y está activo**, usa los servicios web del SRI o la consulta pública en [www.sri.gob.ec](https://www.sri.gob.ec).

## Ejecutar localmente

1. Clona el repositorio
   ```sh
   git clone git@github.com:insoutt/ecuador-validator-js.git
   ```
2. Instala los paquetes de NPM
   ```sh
   npm install
   ```
3. Edita el archivo `src/index.ts`

### Ejecutar las pruebas

Para ejecutar las pruebas usa el siguiente comando:

```bash
npm run test
```

<!-- CONTACT -->

## Contacto

Elvis Fernando - [@insoutt](https://twitter.com/insoutt) - [Sitio web](https://elvisfernando.com)

Enlace del proyecto: [https://github.com/insoutt/ecuador-validator-js](https://github.com/insoutt/ecuador-validator-js)

<p align="right">(<a href="#readme-top">volver arriba</a>)</p>
