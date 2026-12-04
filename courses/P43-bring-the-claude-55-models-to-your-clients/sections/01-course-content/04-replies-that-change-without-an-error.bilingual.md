# 1.4 — Replies that change without an error
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Upgrade a client's build to the Claude 5.5 models · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/bring-the-claude-55-models-to-your-clients/488612
- **Bản tiếng Anh nguyên gốc:** [`04-replies-that-change-without-an-error.en.md`](./04-replies-that-change-without-an-error.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 14 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In this lesson

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Find the changes that let a request succeed but break how the code reads the reply, and fix that code before anything ships.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After *Fix the request settings that return errors*, Tallyweir's old test script passes on both steps. Then Larkstone runs its eval on the new replies. On the everyday step the app breaks on some questions, and one answer stops in the middle of a sentence. No request returned an error, so the old test script could never have caught these. Tallyweir and Larkstone are fictional.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Thinking runs by default
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> On Claude Sonnet 4.5, a request with no `thinking` field ran without thinking, and Tallyweir's Claude Opus 5 step turned thinking off. On Claude Sonnet 5.5 and Claude Opus 5.5, [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) is on by default. Claude decides when to think and for how long, and on Opus 5.5 adaptive thinking can't be turned off. The film shows what that does to a reply.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
