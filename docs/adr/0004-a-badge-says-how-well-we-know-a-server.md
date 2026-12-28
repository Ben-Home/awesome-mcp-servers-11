# 0004. A badge says how well we know a server from outside

Status: Accepted (2026-12-28). The owner asked for the badges that roadmap.flisk.si has.

## Context

Companies and people we do not know send their servers to this list, and a listing looked like our own yes. The ethics gate
([connectors 0174](https://github.com/flisk-sh/connectors/blob/main/docs/adr/0174-an-ethics-gate-for-everything-that-comes-in.md)) says
that only a person can make an MCP server trusted.

## Options

ICE is impact, confidence and ease, each from 1 to 10, multiplied. The scores are our judgement.

| Option | Impact | Confidence | Ease | ICE | Why |
| --- | --- | --- | --- | --- | --- |
| **A. A badge we set, in `docs/ranks.json`** | 7 | 6 | 8 | **336** | A reader sees what is new to us, and nobody is turned away for being new |
| B. List only what is trusted | 6 | 5 | 9 | 270 | Clean. Good new servers would wait with no date |
| C. A field in the server's own file | 7 | 4 | 6 | 168 | The author would choose their own badge |

## Decision

- **Option A.** Adopt, Trial or Assess, as on roadmap.flisk.si. There is no badge that says "avoid": such a server is not listed.
- The words are about what we know, not about how good a server is.
- A new server from outside starts at Assess, unless a known company runs it and says on a clear page where the data goes.

## Consequences

- A person looks at each new server and writes one line in `docs/ranks.json`. Without a line a server has no badge.
- Nothing checks a badge again by itself. The monthly check still finds what stops answering.
