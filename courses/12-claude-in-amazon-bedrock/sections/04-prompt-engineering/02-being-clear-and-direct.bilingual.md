# 4.2 — Being clear and direct
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 4:** Prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276743
- **Bản tiếng Anh nguyên gốc:** [`02-being-clear-and-direct.en.md`](./02-being-clear-and-direct.en.md)
- **Video bài giảng:** Video Player - 07 - 002 - Being Clear and Direct.mp4
- **File phụ đề (.srt):** [`04-02-being-clear-and-direct.en.srt`](../../transcripts/04-02-being-clear-and-direct.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The first line of your prompt is the most important part of your entire request. This is where you set the stage for everything that follows, and getting it right can dramatically improve your results.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Being Clear and Direct
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When crafting that crucial first line, you want to focus on two key principles: clarity and directness. This means using simple language that leaves no room for ambiguity about what you want Claude to do.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Clear Communication
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Being "clear" means:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use simple language that anyone can understand

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - State exactly what you want without beating around the bush

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Lead with a straightforward statement of Claude's task

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Instead of writing something vague like "I need to know about those things people put on their roofs that use sun - those solar panel things, I think they're called," be direct and write: "Write three paragraphs about how solar panels work."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Direct Instructions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Being "direct" focuses on how you structure your request:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use instructions, not questions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Start with direct action verbs like "Write," "Create," or "Generate"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Rather than asking "I was reading about renewable energy and geothermal energy sounds neat. What countries use it?" try: "Identify three countries that use geothermal energy. Include generation stats for each."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Putting It Into Practice
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Let's see this technique in action. Starting with a weak prompt that simply asked "What should this person eat?" we can apply our clear and direct approach.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The improved version becomes: `Generate a one-day meal plan for an athlete that meets their dietary restrictions.`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This revision immediately tells Claude:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - What action to take (generate)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - What to create (a meal plan)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Key constraints (one day, for an athlete, considering restrictions)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Results Matter
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This simple change can make a significant difference in output quality. In our example, the evaluation score jumped from 2.32 to 3.92 - a substantial improvement from just restructuring that opening line.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key takeaway is that Claude responds best when you treat it like a capable assistant who needs clear direction rather than someone who has to guess what you want. Start strong with a direct action verb, be specific about the task, and you'll see better results right away.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** With a starting grade of 2.32, we can definitely only go up. So with that in mind, let's take a look at our first prompt engineering technique that we're going to use to improve our prompt. All right, so we're going to be discussing the idea of being clear and direct. These two rules are really talking about the very first line of your prompt. The first line of your prompt tends to be the most important. In that first line, you want to use simple and direct language and tell Claude, with a kind of action verb, exactly what its task is. So for example, we might want to have a first line of a prompt be something like write three paragraphs about how solar panels work. That tells Claude that it's going to have a job and needs to write or generate or create something. It also clarifies a little bit of information about the expected output and exactly what that output should contain.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:46]:** So we're really setting an action and providing a task in that very first line. Another great example would be identify three countries that use ge- othermal energy and for each include generation stats. Again, we are telling Claude to do something or giving it an immediate task and a little bit of information about the expected output. Let's take this idea of being clear and direct in the very first line of our prompt and see if we can't use it to improve the outcomes of our prompt that we're currently working on. Using that rule that we just learned, I might update this line to say something like generate a one day meal plan for an athlete that meets their dietary restrictions. So again, I'm being direct by making use of a action verb at the very start and then in very simple language, I'm providing a direct task for Claude to fulfill. Now, let's rerun the cell to get our updated prompt and then rerun the eval itself and see if this does anything to improve our score. And I bet as you can guess, yeah, we're

**VI [00:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:47]:** probably going to do a little bit better than we did previously. So I think before I had a 2.32. Now I'm up to a 3.92, definitely an improvement, but still not great. So let's move on to the next video and take a look at our next prompt engineering topic in order to improve our prompt a little bit

**VI [01:47]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
