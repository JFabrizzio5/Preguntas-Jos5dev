# Walk me through an architecture decision you made

**One database per company instead of one shared by all.**

**Options.** A single database with a company column, or one database per company.

**Why the second.** This is tax data: a forgotten filter must never show one client another client's records. Each company also grows
differently and can be backed up or moved on its own.

**The cost.** Schema changes run many times, cross-company reports are harder, and connections need care.

With less sensitive data and thousands of small clients I would have chosen the opposite. No architecture is good unless you say what you
gave up for it.

[← Full interview](README.md) · [En español](../entrevista/decision-de-arquitectura.md)
