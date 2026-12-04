# 6.1 — From business requirements to functional and infrastructure requirements
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 6:** Requirements & Lifecycle
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`01-from-business-requirements-to-functional-and-infrastructure-requirements.en.md`](./01-from-business-requirements-to-functional-and-infrastructure-requirements.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Requirements & Lifecycle · · · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The deployment-platform decisions that follow all assume the requirements already exist: the residency rule, the latency target, the identity model. This screen is where those requirements come from: turning a business problem into the functional and infrastructure requirements a deployment decision can be defended against.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Capturing functional requirements from a business problem
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A functional requirement names what the system must do, stated with enough detail to check. A business problem (e.g. "help support agents answer faster") is not yet a requirement; the functional requirements derive from it (e.g. "classify each ticket into one of four queues; draft a reply citing the relevant policy; never auto-send without human approval"). The discipline is to write each as a checkable statement of behavior. A vague goal cannot be designed against or verified, while a specific one becomes a line in an eval and a criterion at review.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Deriving infrastructure requirements
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Infrastructure requirements are the non-functional constraints the deployment must satisfy. Most of them are not stated in the business problem; instead, you derive them by asking the questions the business problem implies. Latency: how fast does a response need to be, measured where the user is? Scale: how many requests, and at what peak? Residency: where must the data be processed, and under which regulation? Identity: who acts, under what credentials, and what must be auditable? Latency, scale, residency, and identity are the infrastructure requirements that most often decide the deployment platform, and they are easiest to capture at the start, before a platform is chosen for other reasons.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Documenting requirements so a decision can be defended
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Requirements are written down because the deployment decision will be reviewed by people who did not gather them. A short requirements record covering the functional behaviors, the infrastructure constraints, and the regulation each constraint comes from lets you defend a platform choice as following from the requirements rather than from familiarity. This record is the input the next screen's deployment decision reads from.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Handles well

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Turning a business problem into checkable functional and infrastructure requirements before any platform is chosen.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adds cost or complexity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Eliciting infrastructure constraints up front takes a scoping conversation the team is tempted to skip.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use a different approach

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For a throwaway prototype with no review and no regulated data, lightweight notes are enough.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
