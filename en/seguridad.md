# How do you handle security?

**From the design: who gets in, what they see, where the keys live and how everything is recovered.**

In systems holding tax data I have implemented credential encryption with a gradual migration, so nobody lost access while it rolled out.

What I always check: permissions enforced on the server and not only on the screen, keys outside the code, backups that can actually be
restored, and access for people who no longer work there.

When I find a risk I put it in writing, with its cost and priority. Deciding is up to the company; knowing is not optional.

[← Full interview](README.md) · [En español](../entrevista/seguridad.md)
