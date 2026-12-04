# 1.9 — Models and agents
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Introduction to selling with Claude - Part 1 · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/selling-claude-to-enterprises/488752
- **Bản tiếng Anh nguyên gốc:** [`09-models-and-agents.en.md`](./09-models-and-agents.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 06 Models and agents (models). Paste into a Skilljar HTML lesson. Made by engine/skilljar.py on 2026-11-09 from the course build.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 11 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In this lesson

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Explain what a model is, and why the model a task runs on changes its cost
> - Answer "Which model should we start on?"
> - Explain what an agent is, and why agents make usage grow

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Customers will ask which model to start on, and why some AI work costs more than other work. To answer, you need to know what a model and an agent are.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What's a model?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A model is the brain of the AI. It's trained on huge amounts of text and code, so it can understand a request, then write, analyze, or reason its way to an answer. Anthropic's models are all called Claude, and they come in four tiers: Haiku, Sonnet, Opus, and Fable. Each tier offers a different balance of capability, speed, and cost. Every Claude product runs on one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A more capable model costs more to use, so match the right model to each of the customer's use cases. For example, rebuilding a company's old software system, which can run for hours across thousands of files, calls for a more capable model. Sorting thousands of customer emails runs well on the fastest, cheapest one.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Match the model tier to the work
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Model names and versions change every few months, but the trade-off is similar: a more capable model usually costs more and can take longer. What matters is how capable the model is, how fast it is, and how much it costs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Tier | Best for | Trade-off |
> | --- | --- | --- |
> | Fable | The most demanding work | Most capable, and costs the most |
> | Opus | Complex work | Highly capable, and costs less than Fable |
> | Sonnet | Everyday work that also needs speed | Balances capability, speed, and cost |
> | Haiku | Simple work at high volume | Fastest and cheapest, for work that doesn't need more |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## If your customer asks which model to start on
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> It depends on where they use Claude:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Where | Who picks the model |
> | --- | --- |
> | Claude Enterprise | New conversations start on a default model. Admins can keep Anthropic's recommended default, which switches to newer models as they're released. Or they can pick a specific model, which stays the same until they change it. |
> | Claude API | Their developers choose, with help from your solutions engineer. Anthropic's guide, Choosing the right model , suggests starting most work on Opus, or on Haiku when cost or speed matters most. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Businesses should start with Anthropic's recommended model for the task. Then they should test it on their own work, using real examples and an agreed definition of a good result. This test is called an evaluation, or "eval."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The right model is the one that gives good enough results at the lowest total cost. Businesses can use a smaller model for simple, high-volume work and a larger one for harder work. This is called model routing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What's an agent?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> An agent is Claude running a process from start to finish, with people approving key steps and checking the results. This is pillar two (faster processes).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An agent can look up a record, search for information, or create a file, and then decide what to do next. In the Claude app, Claude works through a multi-step task across files and connected apps, shows its steps, and can pause for a person to approve. The customer's admins decide how much Claude can do on its own and when a person has to approve.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Agents are also why usage grows. Usage is billed as Claude does work, and an agent takes many steps to finish a process, so it costs more.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Summary
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Match the model to the use case by how capable, fast, and costly it needs to be, so the business gets the results it needs without overpaying. An agent is Claude running a process from start to finish, with people approving key steps and checking the results.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The customer scenarios in this course are invented examples. Don't quote their numbers to customers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
