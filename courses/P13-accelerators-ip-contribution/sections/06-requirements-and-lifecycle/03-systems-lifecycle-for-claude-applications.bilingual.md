# 6.3 — Systems lifecycle for Claude applications
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 6:** Requirements & Lifecycle
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`03-systems-lifecycle-for-claude-applications.en.md`](./03-systems-lifecycle-for-claude-applications.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Requirements & Lifecycle · · · 8 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The requirements you just captured are the first phase of a longer arc. This screen names that arc as the systems lifecycle, so the deployment, versioning, and boundary work in the rest of this module sits in the right phase rather than arriving as unrelated tasks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The lifecycle phases applied to a Claude application
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A Claude application moves through the same lifecycle as any engineered system, with the model work mapped onto it:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 1**Requirements:** capture functional and infrastructure needs
> - 2**Design:** choose the platform, the model, and the trust boundaries
> - 3**Build:** write the agent, tools, and prompts
> - 4**Test:** evals, unit, integration, and end-to-end checks
> - 5**Deploy:** pin the version, gate promotion on the eval
> - 6**Operate:** instrument cost, latency, and errors; enforce guardrails
> - 7**Iterate:** feed production findings back into requirements

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The phases are the same ones the earlier modules taught one at a time. Identifying them as a lifecycle is what shows how they connect.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Gating between phases
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A gate is a decision to move from one phase to the next, and it is where a regulated engagement keeps control. You do not move from design to build until the platform satisfies the residency requirement; you do not move from deploy toward full production until the new version clears the eval against the pinned baseline. Placing engineering work in the right phase, and refusing to skip a gate, is what keeps a Claude application reviewable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Handles well

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Placing each piece of engineering work in the lifecycle phase it belongs to, with a defined artifact and gate.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adds cost or complexity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Gating between phases adds checkpoints a team under deadline is tempted to skip.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use a different approach

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A one-off experiment may collapse phases, but a regulated deployment cannot.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
