# 4.3 — Repair the broken error and retry path

- **Source:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46

---

*Checkpoint · Failure Handling · · · 8 min*

The block below has one defect. Identify it and write the corrected version.

Broken code shown to the learner

def call_with_retry(make_call, max_attempts=5): for attempt in range(max_attempts): try: return make_call() except Exception: time.sleep(0) raise RetryBudgetExhausted()

Compare with model answer Skip for now
