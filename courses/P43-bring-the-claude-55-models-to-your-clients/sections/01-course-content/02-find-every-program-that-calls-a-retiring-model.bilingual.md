# 1.2 — Find every program that calls a retiring model
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Upgrade a client's build to the Claude 5.5 models · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/bring-the-claude-55-models-to-your-clients/488602
- **Bản tiếng Anh nguyên gốc:** [`02-find-every-program-that-calls-a-retiring-model.en.md`](./02-find-every-program-that-calls-a-retiring-model.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 14 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In this lesson

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Find every program that calls a model that is retiring, including ones your firm did not build, and plan each move before its retirement date.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In *Pick a Claude 5.5 model and effort for each step*, Larkstone picked a 5.5 model for each of Tallyweir's three steps. For the everyday questions the move also has a deadline, because Claude Sonnet 4.5, the model behind them, retires on the Claude API on November 30, 2026. Tallyweir's engineering lead forwarded Anthropic's notice and asked Larkstone, "What do we have to change before then?" Tallyweir and Larkstone are fictional.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What fails on retirement day
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Every request names the model it calls, usually by its [model ID](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions) and sometimes by an alias. The everyday questions go out with `claude-sonnet-4-5-20250929`, the ID Larkstone wrote into the build. On the Claude API that model also has a shorter alias, `claude-sonnet-4-5`, which is another name for the same model, so a request that uses the alias reaches the retiring model as well.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A deprecated model is "still functional but no longer recommended", and it comes with a recommended replacement and a retirement date. A retired model is "no longer available for use. Requests to retired models will fail." Sonnet 4.5 has been deprecated since September 30, 2026, with Claude Sonnet 5.5 as its recommended replacement, and on the Claude API, where the assistant runs, it retires on November 30, 2026. So if the ID stays as it is, the everyday step fails on every question from that date.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
