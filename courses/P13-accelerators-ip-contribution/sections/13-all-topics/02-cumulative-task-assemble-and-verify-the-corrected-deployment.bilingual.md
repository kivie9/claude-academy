# 13.2 — Cumulative task: assemble and verify the corrected deployment
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 13:** All topics
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`02-cumulative-task-assemble-and-verify-the-corrected-deployment.en.md`](./02-cumulative-task-assemble-and-verify-the-corrected-deployment.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Cumulative · All topics · · · 6 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You have identified three defects across this module. Now assemble the fix: in your own words, describe what each defect was, what you changed, and why the corrected version is deployable. Then review the corrected code below and confirm your reasoning holds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you are ready, reveal the model answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The corrected deployment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> def build_agent(repo_path): # parameterized for reuse return Agent( model="us.anthropic.claude-opus-4-8", # pinned full Bedrock model ID system_prompt=SYSTEM_PROMPT, repo_path=repo_path, # set per engagement tools=[read_file, run_linter], ) deploy(platform="amazon_bedrock", identity=aws_role_arn, retain_previous_pinned_version=True) # rollback target kept fetched = code_task.run(fetch_url=customer_page) next_call(input=treat_as_data(fetched)) # untrusted -> data, not instructions # verify before promoting: gate the version through the bundled eval assert eval_suite.run(model="us.anthropic.claude-opus-4-8") >= baseline_score

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Model answer:** The first defect was a hardcoded repository path. Parameterizing it restores reuse: a new engagement sets the value rather than editing the loop. The second defect was a moving model alias. Pinning the full Bedrock model ID (with the anthropic. prefix) with a retained previous version restores controlled rollout and gives a rollback target if the new version regresses. The third defect was fetched content passed directly as instructions. Wrapping it in treat_as_data() closes the trust boundary: content from an untrusted source is treated as data, not as something the agent should act on. The eval assertion gates promotion on a proven baseline score before the version ships.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All three defects landed · pass I missed one or more · retry

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
