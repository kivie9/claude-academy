# 1.5 — Build an eval from the client&#x27;s questions
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Upgrade a client's build to the Claude 5.5 models · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/bring-the-claude-55-models-to-your-clients/488613
- **Bản tiếng Anh nguyên gốc:** [`05-build-an-eval-from-the-clientand-x27-s-questions.en.md`](./05-build-an-eval-from-the-clientand-x27-s-questions.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 14 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In this lesson

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Build an eval from the client's own questions, with a golden answer and a grader for each, before any new setup runs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tallyweir's head of finance has asked two things about moving the everyday questions to Claude Sonnet 5.5: what will it cost, and would paying more buy better answers? Larkstone can't answer either until it can tell a better setup from a worse one on Tallyweir's own work. A setup here is the model a step runs on and the settings it sends. Telling setups apart takes an eval: a set of Tallyweir's real questions, each with a check that passes or fails. With an eval in place, Larkstone can try any new model against the same checks. Tallyweir and Larkstone are fictional, and every Tallyweir figure in this lesson is invented to show the method.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Write down what a good answer is
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> An eval starts from what a good answer looks like, written down before any question goes in and specific enough to test. "The answers should be good" can't be tested. Each row says, on the right, what a check can pass or fail:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Vague | Testable at Tallyweir |
> | --- | --- |
> | Answers should be accurate | The filing date in the answer matches the date in the accountant's reference |
> | Explanations should be helpful | An explanation of a deduction names the rule, says whether this client meets it, and says why |
> | Answers should be quick | 95% of answers back in full within 20 seconds |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How many right answers are enough comes in the next lesson, from runs of today's build.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Time to first token is how long until the first token of the reply, which matters most when the answer streams onto the screen. Total time is how long until the whole answer is back. Tallyweir's assistant shows an accountant each answer whole, so its limit is on total time: 19 answers in every 20 back within 20 seconds, and one in 20 can take longer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Test cases and the checks that grade them
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each question becomes a test case: the input sent to the model, the output that comes back, a golden answer to compare it with, and a score. Here are two of Tallyweir's, and the checks that could grade them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
