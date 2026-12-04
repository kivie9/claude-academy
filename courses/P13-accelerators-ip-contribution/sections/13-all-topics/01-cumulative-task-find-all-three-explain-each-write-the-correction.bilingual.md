# 13.1 — Cumulative task: Find all three, explain each, write the correction
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 13:** All topics
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`01-cumulative-task-find-all-three-explain-each-write-the-correction.en.md`](./01-cumulative-task-find-all-three-explain-each-write-the-correction.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Cumulative · All topics · · · 6 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Below is a runnable packaged accelerator deployed across platforms. There are three planted defects: one in the packaging layer, one in the deployment-and-versioning layer, and one in the multi-component boundary layer. Your task is to find all three.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The deployment as shipped

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Packaged code-review accelerator, deployed for a regulated AWS customer def build_agent(): return Agent( model="opus", system_prompt=SYSTEM_PROMPT, repo_path="/home/acme/checkout", tools=[read_file, run_linter], ) deploy(platform="amazon_bedrock", identity=aws_role_arn) # multi-component step: Claude Code task fetches a customer page fetched = code_task.run(fetch_url=customer_page) next_call(input=fetched)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Carry your three corrected lines into the next screen, where you assemble and verify the fixed deployment.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In your own words, identify all three defects.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal model answer Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
