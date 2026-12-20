# Give me an example of a performance improvement

**Invoice imports went from around 7 minutes to seconds, on the same server.**

The process did everything inside a single request: receive, open, validate and store, one invoice after another. The user stared at a
frozen screen.

I separated what the user has to wait for from what they do not. The request only receives and confirms; the rest runs in batches in the
background and reports progress live.

It is an old lesson that always works: before buying more hardware, measure what is waiting for what.

[← Full interview](README.md) · [En español](../entrevista/mejora-de-rendimiento.md)
