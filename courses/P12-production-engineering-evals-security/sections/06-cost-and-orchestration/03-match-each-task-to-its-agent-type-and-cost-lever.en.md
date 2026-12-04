# 6.3 — Match each task to its agent type and cost lever

- **Source:** https://anthropic-partners.skilljar.com/production-engineering-evals-security/486745/scorm/1twknqoor0w46

---

*Checkpoint · Cost & Orchestration · · · 8 min*

Try it now. For each of the four scenarios below, select the configuration snippet that best matches it. Each snippet is labeled with its agent type and the primary cost lever it uses.

Labeled configuration snippets

A orchestrator_worker(lead=LARGE, workers=SMALL, n=5) # lever: parallel split B single_agent(model=SMALL, batch=True, cache=True) # lever: Message Batches API (~50% cost reduction) + prompt caching C single_agent(model=SMALL, retrieval="fetch_once") # lever: model choice D single_agent(model=SMALL, stream=True) # lever: streaming

Submit Skip for now
