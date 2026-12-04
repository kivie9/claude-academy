# 3.1 — Connectors and Uploaded Knowledge

- **Source:** https://anthropic-partners.skilljar.com/configuration-knowledge-management/486640/scorm/20y8x3tomwpec

---

*Teaching · Connectors & Uploaded Knowledge · · · 8 min*

Connectors extend Claude's reach into the data you already work in, like Google Drive and Gmail. They are powerful, and they have boundaries.

Managing them as curated sources, and knowing exactly what each one can and cannot do, is what keeps them useful instead of frustrating.

## Connecting external sources

A connector lets Claude reach an external system you authorize, such as searching your Drive for a document or finding a relevant email. You manage what is accessible, and you keep that set deliberate rather than connecting everything by default.

## Capability boundaries

Each connector has a defined boundary and knowing it prevents wasted time. A mail connector may let Claude search and read messages but not send them. Expecting an action a connector cannot perform produces a confusing failure, not a clear error, so learn each connector's boundaries before you build a workflow on it.

## Two field-observed pitfalls

Click each to expand.

Wrong path to add a connector

The obvious add-connector path can route to a public directory rather than your organization's vetted connectors. Confirm the right path with your admin, especially on Team or Enterprise, so you connect the approved source and not a look-alike.

Boundary confusion misroutes fixes

When a connector hits its capability boundary, the failure can look like a bug, a pattern reported from field use rather than documented product behavior. Reports then go to the wrong team and the fix stalls. Knowing where each connector's capability ends keeps the issue from being mislabeled.

## Keeping uploaded knowledge current

Uploaded knowledge needs the same care as a connected source: keep it current, relevant, and free of duplicates. A knowledge base with three versions of the same policy invites Claude to cite the wrong one. Curate it the way you would a shared drive, removing deprecated versions as you add new ones.
