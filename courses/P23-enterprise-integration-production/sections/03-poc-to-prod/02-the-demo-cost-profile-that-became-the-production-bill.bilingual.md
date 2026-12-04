# 3.2 — The demo cost profile that became the production bill
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Enterprise Integration & Production · **Chương 3:** POC to Prod
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/enterprise-integration-production/486648/scorm/v95o12hftmxa
- **Bản tiếng Anh nguyên gốc:** [`02-the-demo-cost-profile-that-became-the-production-bill.en.md`](./02-the-demo-cost-profile-that-became-the-production-bill.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Watch Out · POC to Prod · 5 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why this mistake is easy to make

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A POC is built to prove capability. It is not designed to model cost. The team builds against a small dataset, runs a few hundred requests, and the bill is negligible. A POC bill at low volume is a sample, and it does not reflect production spend.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Three quotes from post-launch review
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The quotes below are from a single team's post-deployment review, 60 days after moving a document triage system to production. Each quote identifies a different aspect of the same mistake.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Quote 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "A POC running 10–50 requests per day can still inform a production cost estimate, but only if the numbers are scaled to expected production volume with appropriate error bounds. Presenting raw demo costs to a client without that extrapolation is where risk lives."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Quote 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "We assumed the token distribution would be uniform. It wasn't. The long documents in the tail were consuming 80% of the total token spend."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Quote 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "When the endpoint returned a 529 error at peak on day three, the whole workflow went down. We had no fallback because we'd never tested what happened when the call failed."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### What broke and why
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each quote names a distinct failure, but they compound in order. The cost model was wrong because it was built at the incorrect volume. The token distribution assumption was wrong because it was built on the incorrect inputs. The reliability failure was invisible in development because failure cases were never tested.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All three failures share the same root cause: the POC was treated as a cost and reliability model, not just a capability demonstration. A POC answers the question "can the system do this", but it does not answer "what does it cost to do this at scale" or "what happens when a dependency fails."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What to Watch Out for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The POC was treated as a production model in three dimensions simultaneously: cost, input distribution, and reliability. All three are production-system properties that must be designed in separately, and a POC establishes none of them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
