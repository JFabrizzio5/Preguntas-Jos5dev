# Tell me about a very hard technical problem

**Migrating an insurer's system with no source code while the server was failing.**

**Situation.** A Visual Basic .NET system that managed insurance policies. The person who wrote it had passed away, there were contract
disputes, and only the compiled version existed.

**What I did.** I treated it as a closed box: what goes in, what comes out, and what rule sits in between. For undocumented dependencies I
searched everywhere, even Chinese forums. I moved it from a local server to AWS.

**Result.** The system kept running, now in the cloud.

**What I learned.** The risk was not the old server. It was that nobody asked where the code was while there was still someone to ask. It
is now my first question.

---

I told this story on video (in Spanish): [Instagram](https://www.instagram.com/jos5dev/reel/Df4Mv__vv6h/)

[← Full interview](README.md) · [En español](../entrevista/reto-tecnico.md)
