# How do you ensure the quality of what you ship?

**Tests where it hurts, automated checks, and comparison against the previous system.**

On a pricing platform for used trucks I ported the calculation engine from one language to another. "It looks right" was not enough: we
compared 6,960 cases against the original and left more than 300 automated tests.

My rule: the deepest testing goes where a mistake costs money. Every change also goes through continuous integration and static analysis
before production.

[← Full interview](README.md) · [En español](../entrevista/calidad.md)
