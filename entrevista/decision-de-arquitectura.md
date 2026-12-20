# Explícame una decisión de arquitectura que hayas tomado

**Una base de datos por empresa en lugar de una compartida para todas.**

**Opciones.** Una sola base con una columna de empresa, o una base por empresa.

**Por qué la segunda.** Son datos fiscales: un filtro olvidado no puede enseñarle a un cliente lo de otro. Además cada empresa crece
distinto y se puede respaldar o mover por separado.

**Lo que cuesta.** Los cambios de estructura se aplican muchas veces, los reportes entre empresas son más difíciles y hay que cuidar las
conexiones.

Con datos menos delicados y miles de clientes chicos habría escogido lo contrario. No hay arquitectura buena sin decir a cambio de qué.

[← Toda la entrevista](../README.md)
