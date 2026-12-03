# 4.1 — Prompt evaluation
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289159
- **Bản tiếng Anh nguyên gốc:** [`01-prompt-evaluation.en.md`](./01-prompt-evaluation.en.md)
- **Video bài giảng:** Video Player - 04 - 001 - Prompt Evaluation.mp4
- **File phụ đề (.srt):** [`04-01-prompt-evaluation.en.srt`](../../transcripts/04-01-prompt-evaluation.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with Claude, writing a good prompt is just the beginning. To build reliable AI applications, you need to understand two critical concepts: prompt engineering and prompt evaluation. Prompt engineering gives you techniques to write better prompts, while prompt evaluation helps you measure how well those prompts actually work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prompt Engineering vs Prompt Evaluation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Prompt engineering is your toolkit for writing and improving prompts. It's a set of best practices that help Claude understand exactly what you're asking for and how you want it to respond. Think of it as the craft of prompt writing - techniques like multishot prompting, structuring with XML tags, and many other approaches we'll explore.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt evaluation, on the other hand, is about measurement. It's automated testing that gives you objective metrics on whether your prompts are actually effective. Instead of guessing if your prompt works well, evaluation lets you:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Test against expected answers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Compare different versions of the same prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Review outputs for errors

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Three Paths After Writing a Prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once you've drafted a prompt, you typically face three options for what to do next:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Option 1: Test the prompt once and decide it's good enough. This carries a significant risk of breaking in production when users provide unexpected inputs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Option 2: Test the prompt a few times and tweak it to handle a corner case or two. While better than option 1, users will often provide very unexpected outputs that you haven't considered.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Option 3: Run the prompt through an evaluation pipeline to score it, then iterate on the prompt based on objective data. This requires more work and cost upfront, but gives you much more confidence in your prompt's reliability.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Most Engineers Fall Into Testing Traps
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Options 1 and 2 are traps that all engineers fall into - myself included. It's natural to write a prompt, test it a couple times with your own inputs, and think "this looks good enough." But when you're building serious applications, this approach often leads to problems in production.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The issue is that you can't predict all the ways users will interact with your prompt. What seems to work perfectly in your limited testing might fail completely when faced with real-world usage patterns.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Value of Systematic Evaluation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Option 3 - running your prompt through an evaluation pipeline - gives you objective data about performance. Instead of relying on gut feelings or limited manual testing, you get measurable scores that tell you how well your prompt handles a variety of inputs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This approach lets you iterate confidently. You can make changes to your prompt and immediately see whether those changes improve or hurt performance. It's the difference between guessing and knowing whether your prompt improvements actually work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> While evaluation requires more upfront investment in time and resources, it pays dividends when you need reliable, production-ready prompts that work consistently across diverse user inputs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand how to access Claude, we're going to shift our focus a little bit and look at two new topics, prompt engineering and prompt evaluation. These two topics are all about making sure that we are writing prompts that will get us the best possible output from Claude. Prompt Engineering is a series of techniques that we will use any time that we want to write or edit a prompt. These techniques will aid Claude in understanding what we're asking of it and how we want it to respond. Prompt evaluation, on the other hand, is where we do some automated testing of a prompt with a goal of getting some kind of objective metric that tells us if our prompt is effective or not. In this section, we're going to be mostly focused on prompt evaluation.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:40]:** After we understand how to measure the effectiveness of a prompt, we'll then take a look at some prompt engineering techniques. So let's get to it. The first thing I want to do is help you understand where prompt evaluation fits in to the prompt writing process in general. Whenever you first write a prompt, you generally have three different paths ahead of you. Three different ways you can go from there. With option number one, you might take that prompt you put together, maybe test it once or twice and decide it is good enough to use in production. With option number two, you might test the prompt a couple of times with your own custom inputs, and maybe tweak it a little bit to handle a corner case or two that you've noticed. Right away, I want you to understand that options, number one and number two, are kind of traps that all engineers fall into, myself included. It happens to everybody. We all start writing out prompts that are going to eventually be used in serious applications, and we don't really test them enough to make sure that they are working as expected.

**VI [00:40]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:32]:** So whenever you write a prompt, I highly recommend going with option number three. Run your prompt through an evaluation pipeline to get an objective score that will tell you how well your prompt is performing. You can then try to iterate on your prompt a little bit and make sure that it's performing as well as it possibly can.

**VI [01:32]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
