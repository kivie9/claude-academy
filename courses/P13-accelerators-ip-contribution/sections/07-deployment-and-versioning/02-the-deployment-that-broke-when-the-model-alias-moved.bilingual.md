# 7.2 — The deployment that broke when the model alias moved
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 7:** Deployment & Versioning
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`02-the-deployment-that-broke-when-the-model-alias-moved.en.md`](./02-the-deployment-that-broke-when-the-model-alias-moved.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · Deployment & Versioning · · · 3 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You shipped against the alias that pointed at the recommended version, because that was the convenient default and it gave you the latest model for free. It worked. Then the alias advanced, and what was free turned out to have a price.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is a trace excerpt from a production log, the kind you would scroll back through after an incident. It shows the day the output shape changed and why there was nothing to roll back to.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The log

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> --: deploy: model="opus" status=ok --: alias advanced -> new opus version (no app change) --: parser: KeyError "summary" in response payload --: Error: output shape changed; downstream parse failed --: rollback attempted -> no pinned prior version retained --: incident: hotfix parser; root cause = unpinned deployment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why it broke

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The application never changed, but the alias did. No pinned prior version had been retained, so there was nothing to roll back to. The hotfix repaired the parser but left the unpinned deployment in place.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What to Watch Out for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An alias resolves to a moving target; a pinned full model ID is a fixed snapshot. Pin the full model ID so an upstream update is something you adopt on purpose. Keep the prior pinned version available so a regression is a rollback rather than a hotfix. Gate the new version through your eval before you promote it, so the output-shape change shows up in a test run instead of in production.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
