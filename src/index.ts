const PLACA_CODES = [
  'A',
  'B',
  'C',
  'E',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];
const PHONE_CODES = ['022', '032', '042', '052', '062', '072'];

export function ci(ci: string | number): boolean {
  if (typeof ci === 'number') {
    ci = ci.toString();
  }
  if (typeof ci !== 'string') {
    throw new Error('El número de cédula debe ser un string');
  }
  if (!isNumber(ci)) return false;
  if (ci.length !== 10) return false;

  const code = parseInt(ci.substring(0, 2));
  if (code <= 0 || (code >= 25 && code !== 30)) return false;

  const thirdDigitChar = ci[2];
  if (thirdDigitChar === undefined) return false;
  const thirdDigit = parseInt(thirdDigitChar);
  if (thirdDigit > 5) return false;

  const digits = ci.split('').map(Number);
  const verifier = digits.pop();
  if (verifier === undefined) return false;

  const calculated =
    digits.reduce(
      (previous, current, index) =>
        previous -
        ((current * (2 - (index % 2))) % 9) -
        (current === 9 ? 1 : 0) * 9,
      1000,
    ) % 10;
  return calculated === verifier;
}

export function ruc(ruc: string | number): boolean {
  if (typeof ruc === 'number') {
    ruc = ruc.toString();
  }
  if (typeof ruc !== 'string') {
    throw new Error('El RUC debe ser un string');
  }
  if (!isNumber(ruc)) return false;
  if (ruc.length !== 13) return false;

  const code = parseInt(ruc.substring(0, 2));
  if (code <= 0 || (code >= 25 && code !== 30)) return false;

  const thirdDigitChar = ruc[2];
  if (thirdDigitChar === undefined) return false;
  const thirdDigit = parseInt(thirdDigitChar);

  if (thirdDigit <= 5) {
    // persona natural: cédula + establecimiento
    if (!ci(ruc.substring(0, 10))) return false;
    return ruc.substring(10, 13) !== '000';
  }
  if (thirdDigit === 6) {
    // entidad pública
    return ruc.substring(9, 13) !== '0000';
  }
  if (thirdDigit === 9) {
    // persona jurídica / extranjera
    return ruc.substring(10, 13) !== '000';
  }
  return false; // tercer dígito 7 u 8: no existe
}

export function cellphone(
  cellphone: string | number,
  type?: 'simple' | 'code',
): boolean {
  type = type || 'simple';

  if (typeof cellphone === 'number') {
    cellphone = cellphone.toString();
  }
  if (typeof cellphone !== 'string') {
    throw new Error('El número de celular debe ser un string');
  }

  if (type === 'simple') {
    // 09xxxxxxxx
    if (!isNumber(cellphone)) return false;
    const start = cellphone.substring(0, 2);
    if (start !== '09') return false;
    return cellphone.length === 10;
  }
  if (type === 'code') {
    // 5939xxxxxxxxx | +5939xxxxxxxxx
    if (cellphone[0] === '+') {
      cellphone = cellphone.substring(1);
    }
    if (!isNumber(cellphone)) return false;
    const code = cellphone.substring(0, 4);
    if (code !== '5939') return false;
    return cellphone.length === 12;
  }

  throw new Error(
    'El tipo de celular no es válido, se aceptan los valores: simple, code',
  );
}

export function telephone(
  telephone: string | number,
  type?: 'simple' | 'code' | 'international',
): boolean {
  type = type || 'simple';

  if (typeof telephone === 'number') {
    telephone = telephone.toString();
  }
  if (typeof telephone !== 'string') {
    throw new Error('El número de teléfono debe ser un string');
  }

  if (type === 'simple') {
    // 2xxxxxxx
    if (!isNumber(telephone)) return false;
    const start = telephone[0];
    if (start !== '2') return false;
    return telephone.length === 7;
  }
  if (type === 'code') {
    // 022xxxxxxxxx
    if (!isNumber(telephone)) return false;
    const code = telephone.substring(0, 3);
    if (!PHONE_CODES.includes(code)) return false;
    return telephone.length === 9;
  }
  if (type === 'international') {
    // +59322xxxxxxxxx
    if (telephone[0] === '+') {
      telephone = telephone.substring(1);
    }
    if (!isNumber(telephone)) return false;
    const code = telephone.substring(0, 3);
    if (code !== '593') return false;
    const codeRegion = telephone.substring(3, 5);
    if (!PHONE_CODES.includes(0 + codeRegion)) return false;
    return telephone.length === 11;
  }

  throw new Error(
    'El tipo de teléfono no es válido, se aceptan los valores: simple, code, international',
  );
}

const NON_ASCII = /[\u0080-\uFFFF]/;

export function placaCar(placa: string, strict = false): boolean {
  if (typeof placa !== 'string') {
    throw new Error('El número de placa debe ser un string');
  }

  if (NON_ASCII.test(placa)) return false;

  if (placa.length !== 7) return false;
  if (strict && placa !== placa.toUpperCase()) return false;

  placa = placa.toUpperCase();

  const code = placa[0];
  if (code === undefined || !PLACA_CODES.includes(code)) return false;

  return placa.search(/^[a-z]{3}[0-9]{4}$/i) !== -1;
}

export function placaMoto(placa: string, strict = false): boolean {
  if (typeof placa !== 'string') {
    throw new Error('El número de placa debe ser un string');
  }

  if (NON_ASCII.test(placa)) return false;

  if (placa.length !== 6) return false;
  if (strict && placa !== placa.toUpperCase()) return false;

  placa = placa.toUpperCase();
  const code = placa[0];
  if (code === undefined || !PLACA_CODES.includes(code)) return false;

  return placa.search(/^[a-z]{2}[0-9]{3}[a-z]$/i) !== -1;
}

export function placaDiplomatica(placa: string, strict = false): boolean {
  if (typeof placa !== 'string') {
    throw new Error('El número de placa debe ser un string');
  }

  if (NON_ASCII.test(placa)) return false;

  if (strict && placa !== placa.toUpperCase()) return false;

  return /^(CC|CD|OI|AT)[0-9]{4}$/.test(placa.toUpperCase());
}

export function placaTemporal(placa: string, strict = false): boolean {
  if (typeof placa !== 'string') {
    throw new Error('El número de placa debe ser un string');
  }

  if (NON_ASCII.test(placa)) return false;

  if (strict && placa !== placa.toUpperCase()) return false;

  return /^IT[0-9]{4}$/.test(placa.toUpperCase());
}

export function placaFuerzasArmadas(placa: string, strict = false): boolean {
  if (typeof placa !== 'string') {
    throw new Error('El número de placa debe ser un string');
  }

  if (NON_ASCII.test(placa)) return false;

  if (strict && placa !== placa.toUpperCase()) return false;

  return /^F(T[A-Z]|N[A-Z]|AE)[0-9]{3,4}$/.test(placa.toUpperCase());
}

export function placa(placa: string, strict = false): boolean {
  return (
    placaCar(placa, strict) ||
    placaMoto(placa, strict) ||
    placaDiplomatica(placa, strict) ||
    placaTemporal(placa, strict) ||
    placaFuerzasArmadas(placa, strict)
  );
}

function isNumber(value: string): boolean {
  return /^\d+$/.test(value);
}
