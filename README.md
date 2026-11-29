<a name="readme-top"></a>
<div align="center">
  <img src="assets/logo.jpg" alt="Ecuador Validator - validar cédula, RUC y placas de Ecuador" height="auto" />
  <h1>Ecuador Validator: validar cédula, RUC, celular y placas de Ecuador en JavaScript</h1>

  <p>
    <a href="https://www.npmjs.com/package/ecuador-validator"><img src="https://img.shields.io/npm/v/ecuador-validator" alt="Versión en npm" /></a>
    <a href="https://www.npmjs.com/package/ecuador-validator"><img src="https://img.shields.io/npm/dw/ecuador-validator" alt="Descargas semanales en npm" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/npm/l/ecuador-validator" alt="Licencia" /></a>
  </p>

  <p>
    Paquete de JavaScript para validar datos de la cédula, RUC, celular, teléfono, placas y más datos de Ecuador.
  </p>
</div>

Valida la **cédula ecuatoriana** (código de provincia y dígito verificador), el **RUC** de personas naturales, entidades públicas y sociedades privadas o extranjeras, números de **celular** y de **teléfono convencional**, y **placas** de autos, motos, diplomáticas, de internación temporal y de Fuerzas Armadas. Funciona en Node.js y en el navegador, incluye tipos de TypeScript y no tiene dependencias.

## In English

Ecuador ID (cédula), RUC (tax ID), phone number and license plate validator for JavaScript and TypeScript. Zero dependencies, ships its own type definitions, ESM only.

```bash
npm install ecuador-validator
```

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
validator.placaCar(placa: string, strict?: boolean): boolean;
validator.placaMoto(placa: string, strict?: boolean): boolean;
validator.placaDiplomatica(placa: string, strict?: boolean): boolean;
validator.placaTemporal(placa: string, strict?: boolean): boolean;
validator.placaFuerzasArmadas(placa: string, strict?: boolean): boolean;
validator.placa(placa: string, strict?: boolean): boolean;
```

Todos los métodos aceptan `string` (recomendado) y, salvo las placas, también `number`. Ojo: un `number` pierde los ceros iniciales (`ci(0910985993)` se convierte en `'910985993'`), así que usa siempre `string` para valores que empiezan con cero. Cualquier otro tipo de dato lanza un `Error`. Los métodos de placas solo aceptan caracteres ASCII: una placa con letras como `ı`, `ñ` o `á` devuelve `false`, y el resultado no depende del idioma configurado en el entorno.

### Validar cédula ecuatoriana — `ci()`

Valida una cédula de identidad ecuatoriana: 10 dígitos, código de provincia válido (01–24, o 30 para registrados en el exterior), tercer dígito entre 0 y 5 (las personas naturales nunca usan 6–9) y dígito verificador módulo 10.

```js
validator.ci('1710034065'); // true
validator.ci(1710034065); // true — acepta number si no empieza con cero
validator.ci('1790012346'); // false — tercer dígito 9 (es un prefijo de RUC jurídico, no una cédula)
validator.ci('1710034060'); // false — dígito verificador incorrecto
validator.ci('123'); // false — longitud inválida
```

### Validar RUC — `ruc()`

Valida el **formato** del RUC (13 dígitos), no su existencia en el registro del SRI:

- **Estructura general**: 13 dígitos, código de provincia válido (01–24, o 30).
- **Tercer dígito 0–5 (persona natural)**: los primeros 10 dígitos deben ser una cédula válida (incluye el dígito verificador módulo 10) y el establecimiento (últimos 3 dígitos) no puede ser `000`.
- **Tercer dígito 6 (entidad pública)**: validación estructural; el establecimiento (últimos 4 dígitos) no puede ser `0000`.
- **Tercer dígito 9 (sociedad privada o extranjera)**: validación estructural; el establecimiento (últimos 3 dígitos) no puede ser `000`.
- **Tercer dígito 7 u 8**: inválido (ningún tipo de RUC los usa).

```js
validator.ruc('1713175071001'); // true — persona natural, establecimiento 001
validator.ruc('1713175071010'); // true — establecimiento 010 (válido)
validator.ruc('0791840299001'); // true — sociedad (tercer dígito 9)
validator.ruc('1000000000001'); // false — la cédula no pasa el dígito verificador
validator.ruc('1713175071000'); // false — establecimiento 000
validator.ruc('1760012340000'); // false — entidad pública con establecimiento 0000
```

**¿Por qué no se aplica el algoritmo módulo 11?** El SRI cambió la generación de RUC para sociedades y personas naturales extranjeras (oficio Nro. SRI-NAC-SGD-2020-0092-O del 6 de julio de 2020) y, mediante comunicado del 20 de octubre de 2021, aclaró que el dígito verificador módulo 11 ya no se aplica cuando el número secuencial supera los 6 dígitos, recomendando expresamente **no aplicar la validación módulo 11** para no rechazar RUCs válidos. Además, no existe normativa que exija la validación algorítmica del RUC. Por eso este paquete valida la estructura y, en el caso de personas naturales, el dígito verificador de la cédula (que sí sigue vigente).

### Validar número de celular — `cellphone()`

Valida números de celular ecuatorianos. Dos formatos según el segundo parámetro (`'simple'` por defecto):

- `'simple'`: `09xxxxxxxx` (10 dígitos).
- `'code'`: con código de país, `5939xxxxxxxx` o `+5939xxxxxxxx` (12 dígitos sin el `+`).

```js
validator.cellphone('0991234567'); // true — tipo 'simple' por defecto
validator.cellphone('099123456'); // false — longitud inválida
validator.cellphone('+593991234567', 'code'); // true
validator.cellphone('593991234567', 'code'); // true — el + es opcional
validator.cellphone('0991234567', 'code'); // false — formato 'simple' con tipo 'code'
```

### Validar teléfono convencional — `telephone()`

Valida teléfonos fijos. Tres formatos según el segundo parámetro (`'simple'` por defecto):

- `'simple'`: 7 dígitos empezando con 2.
- `'code'`: con código de área, 9 dígitos (`022xxxxxx`, `032xxxxxx`, …, `072xxxxxx`).
- `'international'`: con código de país, `59322xxxxxx` o `+59322xxxxxx` (11 dígitos sin el `+`).

```js
validator.telephone('2123456'); // true — tipo 'simple' por defecto
validator.telephone('022123456', 'code'); // true
validator.telephone('+59322123456', 'international'); // true
validator.telephone('59322123456', 'international'); // true — el + es opcional
validator.telephone('2123456', 'code'); // false — falta el código de área
```

### Validar placa de vehículo — `placaCar()`

Valida placas de vehículos: 3 letras + 4 dígitos, sin guion. La primera letra debe corresponder a una provincia (no se usan `D` ni `F`). Acepta un segundo parámetro opcional `strict` (por defecto `false`). En modo normal no distingue mayúsculas de minúsculas; con `strict: true` solo se aceptan mayúsculas.

```js
validator.placaCar('ABC0123'); // true
validator.placaCar('abc0123'); // true — acepta minúsculas
validator.placaCar('ABC-123'); // false — no se acepta el guion
validator.placaCar('DAB0389'); // false — D no es un código de provincia
validator.placaCar('abc0123', true); // false — strict solo acepta mayúsculas
validator.placaCar('ABC0123', true); // true
```

### Validar placa de moto — `placaMoto()`

Valida placas de motos: 2 letras + 3 dígitos + 1 letra. La primera letra debe corresponder a una provincia. Acepta un segundo parámetro opcional `strict` (por defecto `false`). En modo normal no distingue mayúsculas de minúsculas; con `strict: true` solo se aceptan mayúsculas.

```js
validator.placaMoto('AA012E'); // true
validator.placaMoto('aa012e'); // true — acepta minúsculas
validator.placaMoto('AA0123'); // false — formato incorrecto
validator.placaMoto('DA039E'); // false — D no es un código de provincia
validator.placaMoto('aa012e', true); // false — strict solo acepta mayúsculas
validator.placaMoto('AA012E', true); // true
```

### Validar placa diplomática — `placaDiplomatica()`

Valida placas diplomáticas y de organismos: prefijo `CC` (Cuerpo Consular), `CD` (Cuerpo Diplomático), `OI` (Organismo Internacional) o `AT` (Asistencia Técnica) + 4 dígitos, sin guion. Acepta un segundo parámetro opcional `strict` (por defecto `false`). En modo normal no distingue mayúsculas de minúsculas; con `strict: true` solo se aceptan mayúsculas.

```js
validator.placaDiplomatica('CD0012'); // true
validator.placaDiplomatica('cd0012'); // true — acepta minúsculas
validator.placaDiplomatica('CX0012'); // false — prefijo inválido
validator.placaDiplomatica('CD-0012'); // false — no se acepta el guion
validator.placaDiplomatica('cd0012', true); // false — strict solo acepta mayúsculas
validator.placaDiplomatica('CD0012', true); // true
```

### Validar placa de internación temporal — `placaTemporal()`

Valida placas de internación temporal: prefijo `IT` + 4 dígitos, sin guion. Acepta un segundo parámetro opcional `strict` (por defecto `false`). En modo normal no distingue mayúsculas de minúsculas; con `strict: true` solo se aceptan mayúsculas.

```js
validator.placaTemporal('IT0654'); // true
validator.placaTemporal('it0654'); // true — acepta minúsculas
validator.placaTemporal('IT654'); // false — faltan dígitos
validator.placaTemporal('IT-0654'); // false — no se acepta el guion
validator.placaTemporal('it0654', true); // false — strict solo acepta mayúsculas
validator.placaTemporal('IT0654', true); // true
```

### Validar placa de Fuerzas Armadas — `placaFuerzasArmadas()`

Valida placas de las Fuerzas Armadas: `F` + `T` (Ejército) o `N` (Armada) + una letra, o `FAE` (Fuerza Aérea), seguido de 4 dígitos, sin guion. Acepta un segundo parámetro opcional `strict` (por defecto `false`). En modo normal no distingue mayúsculas de minúsculas; con `strict: true` solo se aceptan mayúsculas.

```js
validator.placaFuerzasArmadas('FTA1234'); // true — Ejército
validator.placaFuerzasArmadas('FNB0123'); // true — Armada
validator.placaFuerzasArmadas('FAE0001'); // true — Fuerza Aérea
validator.placaFuerzasArmadas('FAE123'); // false — solo 4 dígitos
validator.placaFuerzasArmadas('fta1234'); // true — acepta minúsculas
validator.placaFuerzasArmadas('FXA1234'); // false — prefijo inválido
validator.placaFuerzasArmadas('FTA-1234'); // false — no se acepta el guion
validator.placaFuerzasArmadas('fta1234', true); // false — strict solo acepta mayúsculas
validator.placaFuerzasArmadas('FTA1234', true); // true
```

### Validar cualquier placa — `placa()`

Valida una placa de cualquier tipo: auto, moto, diplomática, de internación temporal o de Fuerzas Armadas. Acepta un segundo parámetro opcional `strict` (por defecto `false`). En modo normal no distingue mayúsculas de minúsculas; con `strict: true` solo se aceptan mayúsculas.

```js
validator.placa('PBA0389'); // true — auto
validator.placa('AA049E'); // true — moto
validator.placa('CD0012'); // true — diplomática
validator.placa('IT0654'); // true — internación temporal
validator.placa('FAE1234'); // true — Fuerzas Armadas
validator.placa('PBA-0389'); // false — no se acepta el guion
validator.placa('pba0389', true); // false — strict solo acepta mayúsculas
```

## Preguntas frecuentes

### ¿Cómo se valida una cédula ecuatoriana?

`ci()` comprueba cuatro cosas:

1. Tiene exactamente 10 dígitos.
2. Los dos primeros dígitos son un código de provincia válido: del `01` al `24`, o `30` para ecuatorianos registrados en el exterior.
3. El tercer dígito está entre 0 y 5.
4. El último dígito es el verificador (módulo 10): los 9 primeros dígitos se multiplican alternadamente por 2 y por 1; a cada producto mayor que 9 se le resta 9; se suman los resultados y el verificador es lo que falta para llegar a la siguiente decena (`0` si la suma ya es múltiplo de 10).

Por ejemplo, para `1710034065` la suma es 25, así que el verificador es 5.

### ¿Cómo se valida un RUC?

`ruc()` valida el formato: 13 dígitos y un código de provincia válido. Según el tercer dígito:

- **0–5 (persona natural)**: los 10 primeros dígitos deben ser una cédula válida y los 3 últimos no pueden ser `000`.
- **6 (entidad pública)**: los 4 últimos dígitos no pueden ser `0000`.
- **9 (sociedad privada o extranjera)**: los 3 últimos dígitos no pueden ser `000`.
- **7 u 8**: siempre inválido.

No aplica el módulo 11 ni consulta al SRI si el RUC existe (ver [por qué](#validar-ruc--ruc)).

### Formatos de placas en Ecuador

| Tipo                 | Formato                                                              | Ejemplo   | Método                  |
| -------------------- | -------------------------------------------------------------------- | --------- | ----------------------- |
| Auto                 | 3 letras + 4 dígitos; la primera letra no puede ser D ni F           | `PBA0389` | `placaCar()`            |
| Moto                 | 2 letras + 3 dígitos + 1 letra; la primera letra no puede ser D ni F | `AA012E`  | `placaMoto()`           |
| Diplomática          | `CC`, `CD`, `OI` o `AT` + 4 dígitos                                  | `CD0012`  | `placaDiplomatica()`    |
| Internación temporal | `IT` + 4 dígitos                                                     | `IT0654`  | `placaTemporal()`       |
| Fuerzas Armadas      | `FT` o `FN` + 1 letra + 4 dígitos, o `FAE` + 4 dígitos               | `FTA1234` | `placaFuerzasArmadas()` |

Todas se escriben sin guion. `placa()` acepta cualquiera de estos formatos.

## Ejemplos

### Formulario en React

```jsx
import { useState } from 'react';
import { ci } from 'ecuador-validator';

export function CedulaInput() {
  const [cedula, setCedula] = useState('');
  const invalida = cedula.length > 0 && !ci(cedula);

  return (
    <label>
      Cédula
      <input value={cedula} onChange={(e) => setCedula(e.target.value)} />
      {invalida && <span>Cédula inválida</span>}
    </label>
  );
}
```

### Esquema con Zod

```ts
import { z } from 'zod';
import { ci, ruc } from 'ecuador-validator';

const clienteSchema = z.object({
  cedula: z.string().refine(ci, { message: 'Cédula inválida' }),
  ruc: z.string().refine(ruc, { message: 'RUC inválido' }),
});
```

### Validar una petición en Express

```js
import express from 'express';
import { cellphone } from 'ecuador-validator';

const app = express();
app.use(express.json());

app.post('/contactos', (req, res) => {
  const { celular } = req.body;
  // cellphone() lanza un Error si recibe algo que no es string ni number
  if (typeof celular !== 'string' || !cellphone(celular)) {
    return res.status(400).json({ error: 'Celular inválido' });
  }
  res.status(201).json({ celular });
});

app.listen(3000);
```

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
