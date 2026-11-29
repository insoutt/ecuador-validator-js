# ecuador-validator

## 2.2.0

### Minor Changes

- f45390b: Nuevos validadores `placaDiplomatica` (prefijos CC, CD, OI y AT), `placaTemporal` (internación temporal, prefijo IT) y `placaFuerzasArmadas` (Fuerzas Armadas), y `placa`, que acepta cualquier tipo de placa; todos aceptan el parámetro opcional `strict`. Los validadores de placa rechazan los caracteres no ASCII y ya no dependen de la configuración regional del entorno.

### Patch Changes

- f8e267d: README con preguntas frecuentes, tabla de formatos de placas y ejemplos de uso con React, Zod y Express; nueva descripción y palabras clave en npm.

## 2.1.0

### Minor Changes

- ecda00f: placaCar y placaMoto aceptan un segundo parámetro opcional `strict` (por defecto `false`); con `strict: true` se rechazan placas en minúsculas.

## 2.0.0

### Major Changes

- a27e7ab: ESM-only rewrite in TypeScript; CommonJS require() no longer supported on Node < 20.19. Validators unchanged behaviorally (stricter validation from 1.x fix series included).
