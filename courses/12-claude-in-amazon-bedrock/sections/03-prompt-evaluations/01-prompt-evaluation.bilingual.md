# 3.1 — Prompt evaluation
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 3:** Prompt evaluations
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276731
- **Bản tiếng Anh nguyên gốc:** [`01-prompt-evaluation.en.md`](./01-prompt-evaluation.en.md)
- **Video bài giảng:** Video Player - 06 - 001 - Prompt Evaluation.mp4
- **File phụ đề (.srt):** [`03-01-prompt-evaluation.en.srt`](../../transcripts/03-01-prompt-evaluation.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with Claude, writing a good prompt is just the beginning. To build reliable AI applications, you need to understand two critical concepts: prompt engineering and prompt evaluation. Prompt engineering gives you techniques for crafting better prompts, while prompt evaluation helps you measure how well those prompts actually work.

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
> Option 2: Test the prompt a few times and tweak it to handle a corner case or two. While better than option 1, this approach still leaves you vulnerable because users will often provide very unexpected outputs that you haven't considered.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Option 3: Run the prompt through an evaluation pipeline to score it, then iterate on the prompt based on objective data. This requires more work and cost upfront, but gives you much more confidence in your prompt's reliability.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Most Engineers Fall Into Testing Traps
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Options 1 and 2 are traps that all engineers fall into, myself included. It's natural to write a prompt for a serious application and not test it thoroughly enough. We tend to test with inputs that seem obvious to us, but real users will interact with your prompts in ways you never anticipated.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The solution is to embrace option 3: systematic evaluation. By running your prompts through proper evaluation pipelines, you get objective scores that tell you how well your prompt performs across a wide range of scenarios. This data-driven approach lets you iterate confidently and catch issues before they reach production.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Understanding evaluation first gives you the foundation to measure improvements as you apply prompt engineering techniques. Once you can reliably measure prompt effectiveness, you can experiment with different approaches and know definitively which ones work better.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand how to access Claude, we're going to shift our focus a little bit and look at two new topics, prompt engineering and prompt evaluation. These two topics are all about making sure that we are writing prompts that will get us the best possible output from Claude. Prompt engineering is a series of techniques that will use any time that we want to write or edit a prompt. These techniques will aid Claude in understanding what we're asking of it and how we want it to respond. Prompt evaluation, on the other hand, is where we do some automated testing of a prompt, with a goal of getting some kind of objective metric that tells us if our prompt is effective or not.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:37]:** In this section, we're going to be mostly focused on prompt evaluation. After we understand how to measure the effectiveness of a prompt, we 'll then take a look at some prompt engineering techniques, so let's get to it. The first thing I want to do is help you understand where prompt evaluation fits in to the prompt writing process in general. After you first write a prompt, you generally have three different paths ahead of you, three different ways you can go from there. With option number one, you might take that prompt you put together, maybe test it once or twice and decide it is good enough to use in production. With option number two, you might test the prompt a couple of times with your own custom inputs and maybe tweak it a little bit to handle a corner case or two that you notice.

**VI [00:37]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:14]:** Now right away, I want you to understand that options number one and number two are kind of traps that all engineers fall into, myself included. It happens to everybody. We all start writing out prompts that are going to eventually be used in serious applications and we don't really test them enough to make sure that they are working as expected. So whenever you write a prompt, I highly recommend going with option number three. Run your prompt through an evaluation pipeline to get an objective score that will tell you how well your prompt is performing. You can then try to iterate on your prompt a little bit and make sure that it's performing as well as it possibly can.

**VI [01:14]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
