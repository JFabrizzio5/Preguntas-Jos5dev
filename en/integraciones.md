# Have you integrated systems that do not talk to each other?

**Yes. I connected desktop accounting software to the cloud without opening a single port on the client side.**

The software lives on Windows machines inside each office. Opening the client's network to get in was not worth the risk.

I did it the other way around: a small agent installed inside asks the cloud whether there is work to do. It only reads, retries on
failure, and anything it cannot process is set aside for review. It was validated against 191 databases.

When two systems do not talk, the useful question is who should call whom.

[← Full interview](README.md) · [En español](../entrevista/integraciones.md)
