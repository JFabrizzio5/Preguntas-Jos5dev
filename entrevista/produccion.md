# ¿Qué haces cuando algo se cae en producción?

**Primero que el cliente pueda trabajar, luego la causa y al final que no se repita en silencio.**

1. **Regresar el servicio,** aunque sea a medias o volviendo a la versión anterior.
2. **Avisar** en lenguaje normal: qué pasa, a quién afecta y cuándo doy noticias.
3. **Buscar la causa** con registros y métricas, no por intuición.
4. **Dejar una alarma** para enterarnos antes que el cliente.

En una red de gasolineras armé el monitoreo con Grafana, Loki y Uptime Kuma, y corregí fallas críticas de cobro y de acceso. Sin
visibilidad, cada caída empieza desde cero.

[← Toda la entrevista](../README.md)
