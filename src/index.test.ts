import { describe, it, expect } from 'vitest';
import * as validator from './index.js';

describe('Validate CI', function () {
  it('Invalid CI', function () {
    expect(validator.ci(1)).toBe(false);
    expect(validator.ci('1')).toBe(false);
    expect(validator.ci('abcedfcdsd')).toBe(false);
    expect(validator.ci(-1709382786)).toBe(false);
    expect(validator.ci(4009382786)).toBe(false);
    expect(validator.ci(1000000000)).toBe(false);
    expect(validator.ci('09109859 3')).toBe(false);
    expect(validator.ci('1790012346')).toBe(false);
    expect(validator.ci('1760012340')).toBe(false);
  });

  it('Valid CI', function () {
    expect(validator.ci('3040017919')).toBe(true);
    expect(validator.ci('0910985993')).toBe(true);
    expect(validator.ci('1710034065')).toBe(true);
    expect(validator.ci('2400192148')).toBe(true);
    expect(validator.ci('3040017919')).toBe(true);
  });
});

describe('Validate RUC', function () {
  it('Invalid RUC', function () {
    expect(validator.ruc(1)).toBe(false);
    expect(validator.ruc('1')).toBe(false);
    expect(validator.ruc('abcedfcdsd')).toBe(false);
    expect(validator.ruc(-1709382786)).toBe(false);
    expect(validator.ruc(4009382786)).toBe(false);
    expect(validator.ruc(1000000000000)).toBe(false);
    expect(validator.ruc('0013175071001')).toBe(false);
    expect(validator.ruc('4713175071001')).toBe(false);
    expect(validator.ruc('17131750710O1')).toBe(false);
    expect(validator.ruc(1000000000001)).toBe(false);
    expect(validator.ruc('1000000000002')).toBe(false);
    expect(validator.ruc('1713175071000')).toBe(false);
    expect(validator.ruc('1773175071001')).toBe(false);
    expect(validator.ruc('1760012340000')).toBe(false);
  });

  it('Valid RUC', function () {
    expect(validator.ruc('1713175071001')).toBe(true);
    expect(validator.ruc('0791840299001')).toBe(true);
    expect(validator.ruc('0993366721001')).toBe(true);
    expect(validator.ruc('0993366551001')).toBe(true);
    expect(validator.ruc('1793189551001')).toBe(true);
    expect(validator.ruc('1793189543001')).toBe(true);
    expect(validator.ruc('0993366570001')).toBe(true);
    expect(validator.ruc('1793189537001')).toBe(true);
    expect(validator.ruc('1793189538001')).toBe(true);
    expect(validator.ruc('1793189552001')).toBe(true);
    expect(validator.ruc('1793189544001')).toBe(true);
    expect(validator.ruc('1793189546001')).toBe(true);
    expect(validator.ruc('1793189549001')).toBe(true);
    expect(validator.ruc('0993366563001')).toBe(true);
    expect(validator.ruc('0691784262001')).toBe(true);
    expect(validator.ruc('0993366554001')).toBe(true);
    expect(validator.ruc('0195088608001')).toBe(true);
    expect(validator.ruc('0993366556001')).toBe(true);
    expect(validator.ruc('0993366559001')).toBe(true);
    expect(validator.ruc('1291789518001')).toBe(true);
    expect(validator.ruc('0993366568001')).toBe(true);
    expect(validator.ruc('0993366553001')).toBe(true);
    expect(validator.ruc('1793189536001')).toBe(true);
  });
});

describe('Validate Cellphone', function () {
  it('Invalid Cellphone', function () {
    expect(validator.cellphone('984784667')).toBe(false);
    expect(validator.cellphone('0884784667')).toBe(false);
    expect(validator.cellphone('593084784667')).toBe(false);
    expect(validator.cellphone('09abc45678')).toBe(false);
    expect(validator.cellphone('09 8348466')).toBe(false);
    expect(validator.cellphone('+0991234567')).toBe(false);
  });

  it('Valid Cellphone', function () {
    expect(validator.cellphone('0983484667')).toBe(true);
    expect(validator.cellphone('593984784667', 'code')).toBe(true);
    expect(validator.cellphone('+593984784667', 'code')).toBe(true);
  });
});

describe('Validate Placa Car', function () {
  it('Invalid Placa Car', function () {
    expect(validator.placaCar('PBA038')).toBe(false);
    expect(validator.placaCar('ABC938')).toBe(false);
    expect(validator.placaCar('DAB0389')).toBe(false);
  });

  it('Valid Placa Car', function () {
    expect(validator.placaCar('PBA0389')).toBe(true);
    expect(validator.placaCar('LBA3987')).toBe(true);
    expect(validator.placaCar('ABC1234')).toBe(true);
  });
});

describe('Validate Placa Moto', function () {
  it('Invalid Placa Moto', function () {
    expect(validator.placaMoto('PBA038')).toBe(false);
    expect(validator.placaMoto('ABC938')).toBe(false);
    expect(validator.placaMoto('DA039E')).toBe(false);
    expect(validator.placaMoto('AA0394')).toBe(false);
    expect(validator.placaMoto('LA0394')).toBe(false);
    expect(validator.placaMoto('A20394')).toBe(false);
    expect(validator.placaMoto('A2039E')).toBe(false);
  });

  it('Valid Placa Moto', function () {
    expect(validator.placaMoto('AA049E')).toBe(true);
    expect(validator.placaMoto('LA049E')).toBe(true);
    expect(validator.placaMoto('PA049E')).toBe(true);
  });
});

describe('Validate Placa Diplomatica', function () {
  it('Invalid Placa Diplomatica', function () {
    expect(validator.placaDiplomatica('CX0012')).toBe(false);
    expect(validator.placaDiplomatica('CD012')).toBe(false);
    expect(validator.placaDiplomatica('CD00123')).toBe(false);
    expect(validator.placaDiplomatica('CD-0012')).toBe(false);
    expect(validator.placaDiplomatica('IT0654')).toBe(false);
  });

  it('Valid Placa Diplomatica', function () {
    expect(validator.placaDiplomatica('CD0012')).toBe(true);
    expect(validator.placaDiplomatica('CC0001')).toBe(true);
    expect(validator.placaDiplomatica('OI1234')).toBe(true);
    expect(validator.placaDiplomatica('AT0500')).toBe(true);
  });
});

describe('Validate Placa Temporal', function () {
  it('Invalid Placa Temporal', function () {
    expect(validator.placaTemporal('IT654')).toBe(false);
    expect(validator.placaTemporal('IT-0654')).toBe(false);
    expect(validator.placaTemporal('CD0012')).toBe(false);
    expect(validator.placaTemporal('IX0654')).toBe(false);
    expect(validator.placaTemporal('IT06540')).toBe(false);
  });

  it('Valid Placa Temporal', function () {
    expect(validator.placaTemporal('IT0654')).toBe(true);
  });
});

describe('Validate Placa Fuerzas Armadas', function () {
  it('Invalid Placa Fuerzas Armadas', function () {
    expect(validator.placaFuerzasArmadas('FXA1234')).toBe(false);
    expect(validator.placaFuerzasArmadas('FA1234')).toBe(false);
    expect(validator.placaFuerzasArmadas('FAB1234')).toBe(false);
    expect(validator.placaFuerzasArmadas('FTA12')).toBe(false);
    expect(validator.placaFuerzasArmadas('FTA12345')).toBe(false);
    expect(validator.placaFuerzasArmadas('FTA-1234')).toBe(false);
    expect(validator.placaFuerzasArmadas('PTA1234')).toBe(false);
    expect(validator.placaFuerzasArmadas('FTA123')).toBe(false);
    expect(validator.placaFuerzasArmadas('FAE123')).toBe(false);
    expect(validator.placaFuerzasArmadas('FNB123')).toBe(false);
  });

  it('Valid Placa Fuerzas Armadas', function () {
    expect(validator.placaFuerzasArmadas('FTA1234')).toBe(true);
    expect(validator.placaFuerzasArmadas('FNB0123')).toBe(true);
    expect(validator.placaFuerzasArmadas('FAE0001')).toBe(true);
  });
});

describe('Validate Placa', function () {
  it('Invalid Placa', function () {
    expect(validator.placa('PBA038')).toBe(false);
    expect(validator.placa('DAB0389')).toBe(false);
    expect(validator.placa('CX0012')).toBe(false);
    expect(validator.placa('IT-0654')).toBe(false);
    expect(validator.placa('PBA-0389')).toBe(false);
    expect(validator.placa('')).toBe(false);
    expect(validator.placa('FTA123')).toBe(false);
  });

  it('Valid Placa of any type', function () {
    expect(validator.placa('PBA0389')).toBe(true);
    expect(validator.placa('AA049E')).toBe(true);
    expect(validator.placa('CD0012')).toBe(true);
    expect(validator.placa('IT0654')).toBe(true);
    expect(validator.placa('FAE1234')).toBe(true);
  });

  it('Respects strict mode', function () {
    expect(validator.placa('pba0389')).toBe(true);
    expect(validator.placa('pba0389', true)).toBe(false);
    expect(validator.placa('PBA0389', true)).toBe(true);
    expect(validator.placa('aa049e')).toBe(true);
    expect(validator.placa('aa049e', true)).toBe(false);
    expect(validator.placa('AA049E', true)).toBe(true);
    expect(validator.placa('cd0012')).toBe(true);
    expect(validator.placa('cd0012', true)).toBe(false);
    expect(validator.placa('CD0012', true)).toBe(true);
    expect(validator.placa('it0654')).toBe(true);
    expect(validator.placa('it0654', true)).toBe(false);
    expect(validator.placa('IT0654', true)).toBe(true);
    expect(validator.placa('fae1234')).toBe(true);
    expect(validator.placa('fae1234', true)).toBe(false);
    expect(validator.placa('FAE1234', true)).toBe(true);
  });

  it('Rejects non-ASCII lookalikes', function () {
    expect(validator.placaCar('pıa0389')).toBe(false);
    expect(validator.placaDiplomatica('oı1234')).toBe(false);
    expect(validator.placaTemporal('ıt0654')).toBe(false);
    expect(validator.placaFuerzasArmadas('FTı1234')).toBe(false);
    expect(validator.placaFuerzasArmadas('FNſ1234')).toBe(false);
    expect(validator.placa('pıa0389')).toBe(false);
    expect(validator.placa('oı1234')).toBe(false);
    expect(validator.placa('ıt0654')).toBe(false);
    expect(validator.placa('FTı1234')).toBe(false);
    expect(validator.placa('FNſ1234')).toBe(false);
  });

  it('Accepts lowercase ASCII i regardless of locale', function () {
    expect(validator.placaCar('pia0389')).toBe(true);
    expect(validator.placaTemporal('it0654')).toBe(true);
    expect(validator.placa('pia0389')).toBe(true);
    expect(validator.placa('it0654')).toBe(true);
  });

  it('Throws on non-string input', function () {
    expect(() => validator.placa(null as unknown as string)).toThrow(
      'El número de placa debe ser un string',
    );
    expect(() => validator.placa(120654 as unknown as string)).toThrow(
      'El número de placa debe ser un string',
    );
  });
});

describe('Validate Telephone', function () {
  it('Invalid Telephone', function () {
    expect(validator.telephone('28947980')).toBe(false);
    expect(validator.telephone('98947980')).toBe(false);
    expect(validator.telephone('02947980')).toBe(false);
    expect(validator.telephone('2I947980')).toBe(false);
    expect(validator.telephone('2895741', 'code')).toBe(false);
    expect(validator.telephone('022895741', 'simple')).toBe(false);
    expect(validator.telephone('+59322895741', 'simple')).toBe(false);
    expect(validator.telephone('59322895741', 'simple')).toBe(false);
    expect(validator.telephone('2I94798')).toBe(false);
    expect(validator.telephone('+2895741')).toBe(false);
  });

  it('Valid Telephone', function () {
    expect(validator.telephone('2895741')).toBe(true);
    expect(validator.telephone('2895741', 'simple')).toBe(true);
    expect(validator.telephone('022895741', 'code')).toBe(true);
    expect(validator.telephone('+59322895741', 'international')).toBe(true);
    expect(validator.telephone('59322895741', 'international')).toBe(true);
  });
});

describe('Throws on invalid input type', function () {
  it('Throws on non-string/non-number input', function () {
    expect(() => validator.ci(null as unknown as string)).toThrow(Error);
    expect(() => validator.ci(undefined as unknown as string)).toThrow(Error);
    expect(() => validator.ci({} as unknown as string)).toThrow(Error);
    expect(() => validator.ruc(null as unknown as string)).toThrow(Error);
    expect(() => validator.cellphone(null as unknown as string)).toThrow(Error);
    expect(() =>
      validator.cellphone(
        '0999999999',
        'badtype' as unknown as 'simple' | 'code',
      ),
    ).toThrow(Error);
    expect(() => validator.telephone(null as unknown as string)).toThrow(Error);
    expect(() =>
      validator.telephone(
        '2895741',
        'badtype' as unknown as 'simple' | 'code' | 'international',
      ),
    ).toThrow(Error);
    expect(() => validator.placaCar(null as unknown as string)).toThrow(Error);
    expect(() => validator.placaCar(1234567 as unknown as string)).toThrow(
      Error,
    );
    expect(() => validator.placaMoto(null as unknown as string)).toThrow(Error);
    expect(() => validator.placaMoto(123456 as unknown as string)).toThrow(
      Error,
    );
    const msg = 'El número de placa debe ser un string';
    expect(() => validator.placaDiplomatica(null as unknown as string)).toThrow(
      msg,
    );
    expect(() =>
      validator.placaDiplomatica(123456 as unknown as string),
    ).toThrow(msg);
    expect(() => validator.placaTemporal(null as unknown as string)).toThrow(
      msg,
    );
    expect(() => validator.placaTemporal(120654 as unknown as string)).toThrow(
      msg,
    );
    expect(() =>
      validator.placaFuerzasArmadas(null as unknown as string),
    ).toThrow(msg);
    expect(() =>
      validator.placaFuerzasArmadas(120654 as unknown as string),
    ).toThrow(msg);
  });
});

describe('Number input coercion', function () {
  it('Coerces number input to string', function () {
    expect(validator.ci(3040017919)).toBe(true);
    expect(validator.ruc(1713175071001)).toBe(true);
    expect(validator.cellphone(983484667)).toBe(false);
    expect(validator.telephone(2895741)).toBe(true);
  });
});

describe('Plate case-insensitivity and format', function () {
  it('Accepts lowercase and rejects malformed plates', function () {
    expect(validator.placaCar('pba0389')).toBe(true);
    expect(validator.placaMoto('aa049e')).toBe(true);
    expect(validator.placaCar('PBA-389')).toBe(false);
    expect(validator.placaCar('1BA0389')).toBe(false);
  });
});

describe('Strict plate validation', function () {
  it('Rejects lowercase input when strict is true', function () {
    expect(validator.placaCar('abc0123')).toBe(true);
    expect(validator.placaCar('abc0123', true)).toBe(false);
    expect(validator.placaCar('ABC0123', true)).toBe(true);
    expect(validator.placaMoto('aa012e')).toBe(true);
    expect(validator.placaMoto('aa012e', true)).toBe(false);
    expect(validator.placaMoto('AA012E', true)).toBe(true);
    expect(validator.placaCar('Abc0123', true)).toBe(false);
    expect(validator.placaMoto('aA012E', true)).toBe(false);
    expect(validator.placaDiplomatica('cd0012')).toBe(true);
    expect(validator.placaDiplomatica('cd0012', true)).toBe(false);
    expect(validator.placaDiplomatica('CD0012', true)).toBe(true);
    expect(validator.placaTemporal('it0654')).toBe(true);
    expect(validator.placaTemporal('it0654', true)).toBe(false);
    expect(validator.placaTemporal('IT0654', true)).toBe(true);
    expect(validator.placaFuerzasArmadas('fta1234')).toBe(true);
    expect(validator.placaFuerzasArmadas('fta1234', true)).toBe(false);
    expect(validator.placaFuerzasArmadas('FTA1234', true)).toBe(true);
  });
});

describe('Phone edge-length behavior', function () {
  it('Rejects incorrect lengths and invalid region codes', function () {
    expect(validator.cellphone('09834846671')).toBe(false);
    expect(validator.cellphone('+59398478466', 'code')).toBe(false);
    expect(validator.telephone('28957411')).toBe(false);
    expect(validator.telephone('082895741', 'code')).toBe(false);
    expect(validator.telephone('+59382895741', 'international')).toBe(false);
  });
});
