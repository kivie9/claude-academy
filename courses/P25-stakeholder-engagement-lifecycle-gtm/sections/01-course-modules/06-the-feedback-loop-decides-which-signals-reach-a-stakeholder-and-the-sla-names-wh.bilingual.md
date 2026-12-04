# 1.6 — The feedback loop decides which signals reach a stakeholder, and the SLA names what you owe when one breaks
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Stakeholder Engagement, Lifecycle & GTM · **Chương 1:** Course Modules
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/stakeholder-engagement-lifecycle-gtm/486650/scorm/xdrwlkyjtpf
- **Bản tiếng Anh nguyên gốc:** [`06-the-feedback-loop-decides-which-signals-reach-a-stakeholder-and-the-sla-names-wh.en.md`](./06-the-feedback-loop-decides-which-signals-reach-a-stakeholder-and-the-sla-names-wh.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Feedback Loops

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Production observability and the audit trail record what a live deployment is doing. This topic covers filtering those signals, deciding when to escalate beyond the team, and defining what the SLA requires when performance falls below standard. The system is live; keeping it trustworthy over time what takes effort. In lifecycle terms, the feedback loop is the monitoring-and-iteration stage of the deployment lifecycle.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A live deployment drifts without active monitoring

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Imagine a customer support assistant that is launched in solid shape. It answers quickly, stays in a tone, and handles the most common questions well. First, everything looks stable. But over time, usage patterns change, new prompt styles appear, and customer issues become more complex. Some responses merely slow down, and some answers start missing the mark entirely.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Nothing breaks dramatically, which is what makes drift hard to catch. Quality erodes gradually rather than all at once. A team without a feedback loop may not see the decline until users already feel it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The feedback loop is a decision layer that sits above the observability stack

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Observability gives you the raw material: latency, error rates, eval scores, usage patterns, and other signals from the system. But a signal by itself is not yet a decision. One spike may be noise. Another may point to a real problem. A third may be important only if it keeps happening.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The feedback loop sits on top of observability to answer five questions:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Signals → Triage → Decide → Act → Review**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 1**Signals:** What is the system showing us?
> - 2**Triage:** What needs attention now, and what can wait?
> - 3**Decide:** Does the issue need a team fix, a stakeholder review, or no action?
> - 4**Act:** What correction, guardrail update, or escalation is required?
> - 5**Review:** Did the response work and does the rule need to change?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Think of it like a control room in a train station. The sensors can tell you where the trains are late, but someone still must decide whether a delay is minor, whether passengers need to be informed, and whether the schedule needs to change. That judgment layer is what makes the system manageable instead of just measurable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An SLA names three things, and the thresholds come from somewhere tangible.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Once the feedback loop decides that something matters, the SLA defines what happens when it crosses the line. An SLA is a commitment that makes three things clear:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 1What are we measuring?
> - 2What counts as a breach?
> - 3What happens when a breach occurs?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The threshold should never be arbitrary. It should trace back to something tangible:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 1Latency should reflect the user experience expectation identified earlier
> - 2Availability should reflect how critical the deployment is to the business
> - 3Quality should reflect the eval results and acceptance criteria already established

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> That traceability matters because it keeps the SLA defensible. If the number cannot be tied to one of those sources, it is probably just a target someone chose because it sounded reasonable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cost is the expectation that breaks most often after launch.** Production volume routinely runs one to two orders of magnitude above the pilot, so a cost that looked trivial in the proof of concept becomes a five-figure monthly line at scale. Pre-empt it: give the stakeholder a consumption forecast at expected production volume, name the spend-control posture (caching, model tiering, budget alerts), and frame the model-tiering narrative before the first invoice rather than after it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Regulated deployments add review checkpoints that run on a schedule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Observability records what happened; the feedback loop determines what to do about it. In regulated deployments, some reviews must happen even when nothing has gone wrong. A healthcare workflow with a documentation obligation may require periodic output audits on a defined schedule. A data-residency deployment may need scheduled confirmation that the environment still meets residency rules. These are design-time obligations rather than tasks to be added later. If they are not built early, they become far more expensive to establish when someone asks for proof.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Build a governance table that maps each signal to its trigger, the Architect's response, and any regulatory checkpoint. The table should exist before launch. It is the mechanism that turns policy into an operating routine.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Production-signal governance table

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Signal type | Review trigger | Architect action | Regulated-industry checkpoint |
> | --- | --- | --- | --- |
> | Output quality (eval score) | Score crosses the threshold drawn from the eval suite. | Diagnose whether the cause is prompt, data, or model drift, then decide to iterate versus re-architect. | Periodic output audit against the documentation standard, on an established schedule, regardless of score. |
> | Latency p95 | Crosses the budget set from user-experience requirements. | Investigate the bottleneck, then tune or escalate to a stakeholder review if the budget itself is wrong. | Usually none, unless latency is masking a logging or traceability gap. |
> | Cost per interaction | Crosses the budget envelope agreed in discovery. | Identify the driver, then bring a tradeoff to the stakeholder if the budget needs revisiting. | Usually none, unless cost controls are part of a regulated operating constraint. |
> | Data-residency configuration | Scheduled confirmation. | Confirm and record residency posture and flag any drift immediately. | Residency confirmation on the established schedule. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cost · Complexity · Risk**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Cost:** The loop creates an ongoing architect effort. Note that this is cheaper than discovering decline in a quarterly review after every dashboard looked good.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Complexity:** The hardest part is the deciding which signals deserve attention, and which are noise, because observability tooling cannot make that judgment for you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Risk:** The biggest failure mode is a compliance checkpoint that was never wired to a trigger, allowing a documented-standard violation to run for weeks before a routine review catches it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
