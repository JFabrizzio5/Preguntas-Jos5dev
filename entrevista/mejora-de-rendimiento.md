# Dame un ejemplo de una mejora de rendimiento

**Importar facturas bajó de unos 7 minutos a segundos, sin cambiar de servidor.**

El proceso hacía todo dentro de una sola petición: recibir, abrir, validar y guardar, una factura tras otra. El usuario veía una pantalla
detenida.

Separé lo que el usuario tiene que esperar de lo que no. La petición solo recibe y confirma; el resto se procesa por lotes en segundo plano
y avisa el avance en vivo.

La lección es vieja y siempre sirve: antes de comprar más máquina, mide qué está esperando a qué.

[← Toda la entrevista](../README.md)
