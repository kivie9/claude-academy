# 2.3 — The Adoption Reality: What's Actually Blocking Your Clients
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Partner Basecamp · **Chương 2:** Course Modules
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/partner-basecamp/478260/scorm/3h2n6n52f5v2x
- **Bản tiếng Anh nguyên gốc:** [`03-the-adoption-reality-what-s-actually-blocking-your-clients.en.md`](./03-the-adoption-reality-what-s-actually-blocking-your-clients.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Three things are slowing enterprise AI adoption, and none of them are the model. These are the objections you'll hear in your next client meeting, with the specific Anthropic answers that move the conversation forward.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Blocker 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Security and permissions processes haven't caught up to the technology.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Enterprise clients know the model is capable. What stops them is the question they keep asking: "How do I bring this into my enterprise securely?" The concerns are specific and they come up every time. Will you train on our data? Can anyone at your company access my proprietary code? What happens if the AI executes a destructive command on production infrastructure?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The answers are specific, not hand-wavy. Anthropic has an explicit policy: they never train on customer data. For conservative organizations, deploy through Bedrock or Vertex so data stays in the client's VPC. For standard deployment, there's zero data storage beyond the prompt-response cycle. Employee access is locked. Anthropic staff can't access customer data, with a narrow exception for safety-triggered review through a four-step process. `Claude Code`'s hooks provide deterministic guardrails. You can prevent destructive commands (like `rm -rf`) at the infrastructure level. Enterprise permission settings let you allow or disallow capabilities across the organization.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The client move:** Lead the security conversation proactively. Don't wait for the CISO to raise objections. Walk them through: deployment options (VPC vs. standard), data handling policies, hooks for guardrails, and enterprise permissions. Addressing it in meeting one earns trust that lasts through procurement.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Blocker 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Organizations flip on AI without teaching anyone how to use it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Too many enterprises roll out seats, turn on the tool, and call it transformation. Everyone becomes a chat user. Prompting back and forth, maybe getting 10% acceleration, but nobody is delegating large projects or building agentic workflows. The technology shipped. The organizational capability didn't.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic's recommendation is staged adoption, not spray-and-pray. Start with the dev team. They get it fastest. Pick an elite group who will push the organization forward. Once they see what `Claude Code` does for technical tasks, they naturally identify where else in the business it applies. Then transition to internal agentic workflows, then customer-facing products. Get teams into real workflows now so they already understand the uplift when new models and capabilities launch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The client move:** When a client wants to "roll out AI to the whole company," push back. Propose a 30-day sprint with 15 power users instead. Targeted adoption that demonstrates value beats broad deployment that demonstrates nothing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Blocker 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Leadership alignment and team-level buy-in must happen simultaneously.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Two failure modes: top-down mandates that meet bottom-up resistance ("they're afraid it will replace their job"), or bottom-up shadow IT where developers use `Claude Code` on personal accounts without management awareness. You need both. Leadership alignment sets the direction. Team-level engagement proves the value. Either alone stalls out.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cost predictability is a real part of this. Clients want to know what this will cost at scale. Anthropic provides general guidance (average and 90th-percentile usage benchmarks, up to roughly $200/month per user for code) and enterprise admins can set per-user monthly spend limits through role-based access controls. Transparent benchmarks plus configurable limits. That's what moves the budget conversation forward.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The client move:** Map the client's AI readiness on both axes: leadership alignment and ground-level capability. If either is missing, the engagement starts there, not with architecture.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The model is not the bottleneck. Security processes, organizational readiness, and adoption strategy are. The partners who solve those three problems drive consumption and earn the long-term relationship.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
