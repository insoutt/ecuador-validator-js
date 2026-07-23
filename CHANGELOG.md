# ecuador-validator

## 2.1.0

### Minor Changes

- ecda00f: placaCar y placaMoto aceptan un segundo parámetro opcional `strict` (por defecto `false`); con `strict: true` se rechazan placas en minúsculas.

## 2.0.0

### Major Changes

- a27e7ab: ESM-only rewrite in TypeScript; CommonJS require() no longer supported on Node < 20.19. Validators unchanged behaviorally (stricter validation from 1.x fix series included).
