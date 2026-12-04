# 5.3 — Critique the integration diagram

- **Source:** https://anthropic-partners.skilljar.com/enterprise-integration-production/486648/scorm/v95o12hftmxa

---

*Checkpoint · Integration · 5 min*

The diagram below shows a Claude deployment for a customer-service agent at a multi-tenant SaaS company. Review the labeled components and connections, and select every one that represents an integration problem.

*Select all problems. Leave sound components unselected.*

✓

Problem

Claude Code used as the backend for the customer-facing chat product

↓

↓

↓

✓

Problem

Shared API key used for all tenants

✓

Problem

Capability check based on "I am a premium customer" in the user message

✓

Problem

Account number and email passed in the user message and appearing in request logs

↓

↓

↓

✓

Sound

Server-side authentication layer in front of the API

↓

✓

Sound

Tenant data isolated per tenant at the storage layer

↓

✓

Problem

Claude response passed to the downstream CRM with no logging at the integration layer

Check answers Skip for now
