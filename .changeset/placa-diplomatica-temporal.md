---
'ecuador-validator': minor
---

Nuevos validadores `placaDiplomatica` (prefijos CC, CD, OI y AT), `placaTemporal` (internación temporal, prefijo IT) y `placaFuerzasArmadas` (Fuerzas Armadas), y `placa`, que acepta cualquier tipo de placa; todos aceptan el parámetro opcional `strict`. Los validadores de placa rechazan los caracteres no ASCII y ya no dependen de la configuración regional del entorno.
