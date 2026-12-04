# 2.2 — The eval suite that measured the wrong thing
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Enterprise Integration & Production · **Chương 2:** Evals
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/enterprise-integration-production/486648/scorm/v95o12hftmxa
- **Bản tiếng Anh nguyên gốc:** [`02-the-eval-suite-that-measured-the-wrong-thing.en.md`](./02-the-eval-suite-that-measured-the-wrong-thing.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Evals · 5 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this mistake happens

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a demo is working, declaring it "good enough" feels like a reasonable call. Manual spot-checks take time, and the system seems to respond correctly on every input tested. What makes this an issue is that teams can only test inputs they thought of, whereas production surfaces the rest.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### A partner postmortem that needs to be reconstructed
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The following is a composite postmortem representing a pattern that appears repeatedly in field deployments. The team built a contract review assistant for a professional services firm. They manually tested the assistant against ten contracts their team knew well, declared the system ready, and then moved to production. The regression arrived two weeks later.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What the postmortem found

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The system was failing on a class of contracts it had never been tested against, namely those with non-standard obligation structures. The model was extracting obligations from the wrong section.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The eval suite existed. It was built at the start of the project and had been built from the ten contracts the team used during development. This was not a representative sample of the full contract population.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When the prompt changed, the eval suite kept passing, but only because the golden dataset still reflected the old prompt's expected outputs. It had never been updated to account for the new behavior.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### The decisions that led us here
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - **The eval dataset was built from convenient inputs rather than a representative sample.** An eval suite that does not cover the input distribution it will face in production is measuring a different system than the one you are shipping.
> - **The eval input set was not updated after the prompt was changed.** The eval was still passing every time because it was assessing behavior the prompt no longer produced. The scores looked stable because nothing was testing what had changed.
> - **Manual spot-checks were treated as an eval substitute.** Spot-checks can confirm that a specific input produces a specific output, but they cannot tell you whether the system behaves correctly on unknown inputs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What to Watch Out for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The eval suite was present but misconfigured in two ways: the dataset was not representative, and it was not kept current. Both problems are invisible until production exposes the gap. The system looked healthy in development because it was only tested on inputs it was already optimized for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
