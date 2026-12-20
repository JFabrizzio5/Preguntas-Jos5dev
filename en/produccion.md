# What do you do when production goes down?

**First the client can work, then the cause, and finally making sure it never repeats silently.**

1. **Restore service,** even partially or by going back to the previous version.
2. **Communicate** in plain language: what is happening, who is affected, and when I will update them.
3. **Find the cause** with logs and metrics, not by gut feeling.
4. **Leave an alarm** so we find out before the client does.

For a network of gas stations I set up monitoring with Grafana, Loki and Uptime Kuma, and fixed critical payment and access failures.
Without visibility, every outage starts from zero.

[← Full interview](README.md) · [En español](../entrevista/produccion.md)
