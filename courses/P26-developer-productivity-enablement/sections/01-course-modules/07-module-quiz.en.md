# 1.7 — Module quiz

- **Source:** https://anthropic-partners.skilljar.com/developer-productivity-enablement/486651/scorm/hcovwu46vojp

---

Module · Quiz

Five scenario questions across the three topics. Choose the best answer; the feedback names the principle.

Question 1 · Team setup

A team is rolling Claude out to four departments at once and adoption is uneven. What is the best next move?

AMandate daily usage targets for everyone. BEnable a champion in each department first, prove the workflow, then seed adoption in batches. CWait until each department asks for help. DGive the strongest model to everyone to encourage use.

Question 2 · Skills distribution

A procedure must be run identically by every department and be revocable from one place. How should it be distributed?

APasted into each team's chat as a prompt. BBundled into an organization-managed plugin distributed to all departments, with group/org targeting, version-controlled updates, and rollback. CA Claude Code project config in one team's repo. DEmailed as a document for people to follow.

Question 3 · Developer workflows

A team ships AI-generated code faster but a security issue slips through. What was most likely missing?

AA code-review SLA that exempted small AI-generated changes from security review. BA linter configured to flag known vulnerability patterns before merge. CA verification checklist that AI-generated code must pass before production, including a security dimension. DMore frequent model updates to incorporate recent security patterns.

Question 4 · Judgment

In review, a developer cannot explain why an AI-generated change handles an input the way it does, but the tests pass. What should happen?

AMerge it; the tests are green. BHold it until the author can explain the behavior and its rationale, the human-understanding check. CDelete the tests and rewrite by hand. DEscalate to the Architect for every merge.

Question 5 · Operational support

Output quality on a live deployment has degraded over two months with no code changes. Where does the Architect look first?

AIncrease the model tier; a more capable model will compensate for retrieval gaps. BA model or prompt change, or retrieval drift as the corpus grew, connect the symptom to an architecture cause. CDisable caching to ensure every call pulls fresh content. DRoll back the last code deployment and re-run integration tests.

Submit quiz Skip for now
