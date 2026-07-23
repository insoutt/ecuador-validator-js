<a name="readme-top"></a>
<div align="center">
  <img src="assets/logo.jpg" alt="logo" height="auto" />
  <h1>Ecuador Validator Javascript</h1>

  <p>
    Paquete de JavaScript para validar datos de la cédula, RUC, celular, teléfono, placas y más datos de Ecuador.
  </p>
</div>

## Getting Started

### Installation

Install the package with npm:

```bash
npm install ecuador-validator
```

You can import the validator in your project with the following code:

```js
import * as validator from 'ecuador-validator';
// or import only what you need:
import { ci, ruc } from 'ecuador-validator';
```

This package is ESM-only as of v2.0.0. CommonJS `require('ecuador-validator')` works on Node.js 20.19+ / 22.12+ (native `require()` of ES modules); older Node versions must stay on v1.x.

## Usage

Validator is available with the following methods:

```ts
validator.ci(ci: string | number): boolean;
validator.ruc(ruc: string | number): boolean;
validator.cellphone(cellphone: string | number, type?: 'simple' | 'code'): boolean;
validator.telephone(telephone: string | number, type?: 'simple' | 'code' | 'international'): boolean;
validator.placaCar(placa: string): boolean;
validator.placaMoto(placa: string): boolean;
```

And you can use it like this:

```js
validator.ci('1710034065'); // true
validator.ruc('1713175071001'); // true
validator.cellphone('0991234567'); // true, type is simple by default
validator.cellphone('0991234567', 'code'); // false
validator.cellphone('+593991234567', 'code'); // true
validator.cellphone('593991234567', 'code'); // true
validator.telephone('2123456'); // true, type is simple by default
validator.telephone('022123456', 'code'); // true
validator.telephone('+59322123456', 'international'); // true
validator.telephone('59322123456', 'international'); // true
validator.placaCar('ABC-123'); // false
validator.placaCar('ABC0123'); // true
validator.placaMoto('AA012E'); // true
```

## Run Locally

1. Clone the repo
   ```sh
   git clone git@github.com:insoutt/ecuador-validator-js.git
   ```
2. Install NPM packages
   ```sh
   npm install
   ```
3. Edit the `src/index.ts` file

### Running Tests

To run tests, run the following command

```bash
  npm run test
```

<!-- CONTACT -->

## Contact

Elvis Fernando - [@insoutt](https://twitter.com/insoutt) - [Website](https://elvisfernando.com)

Project Link: [https://github.com/insoutt/ecuador-validator-js](https://github.com/insoutt/ecuador-validator-js)

<p align="right">(<a href="#readme-top">back to top</a>)</p>
