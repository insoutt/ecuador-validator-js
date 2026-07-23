import validator = require('../../src/index.js');

const a: boolean = validator.ci('1710034065');
const b: boolean = validator.ci(1710034065);
const c: boolean = validator.cellphone('0999999999', 'code');
const d: boolean = validator.placaCar('PBA0389');
// @ts-expect-error placaCar does not accept numbers
validator.placaCar(1234567);
// @ts-expect-error invalid type literal
validator.telephone('2895741', 'nope');
