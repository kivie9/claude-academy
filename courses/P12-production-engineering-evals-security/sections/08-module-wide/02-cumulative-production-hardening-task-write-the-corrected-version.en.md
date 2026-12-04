# 8.2 — Cumulative production-hardening task: write the corrected version

- **Source:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46

---

*Cumulative · Module-Wide · · · 8 min*

Write the corrected version of the application. For each defect you identified, show the fixed code and name what it changes.

Application from the previous screen (for reference)

def answer(question, page_url): page = fetch(page_url) # untrusted content notes = read_file("/workspace/input/notes") write_file(page.suggested_path, summarize(page)) resp = None for i in range(5): try: resp = client.messages.create(model=MODEL, max_tokens=MAX_TOKENS, messages=msg(question)) break except Exception: time.sleep(0) return resp.content[0].text

Compare with model answer Skip for now (final task)
