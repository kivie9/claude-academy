# 5.4 — Structure with XML tags
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289171
- **Bản tiếng Anh nguyên gốc:** [`04-structure-with-xml-tags.en.md`](./04-structure-with-xml-tags.en.md)
- **Video bài giảng:** Video Player - 05 - 004 - Structure with XML Tags.mp4
- **File phụ đề (.srt):** [`05-04-structure-with-xml-tags.en.srt`](../../transcripts/05-04-structure-with-xml-tags.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you're building prompts that include a lot of content, Claude can sometimes struggle to understand which pieces of text belong together or what different sections are supposed to represent. XML tags provide a simple way to add structure and clarity to your prompts, especially when you're interpolating large amounts of data.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Structure Matters
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Consider a prompt where you need to analyze 20 pages of sales records. Without clear boundaries, Claude might have trouble distinguishing between your instructions and the actual data you want analyzed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The example above shows how unclear boundaries can make it difficult for Claude to parse your intent. By wrapping different content sections in XML tags, you create clear delimiters that help Claude understand the structure of your prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Using XML Tags for Clarity
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> XML tags act as containers that separate distinct portions of your prompt. You can create custom tag names that describe the content they contain:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In this case, wrapping the sales data in `<sales_records>` tags makes it immediately clear what that content represents. The tag name itself provides context about the data type.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A Practical Example
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's a more dramatic example that shows why structure matters. On the left, you have a debugging request with mixed code and documentation:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Without clear boundaries, Claude has to guess which parts are the buggy code and which parts are documentation. The improved version on the right uses XML tags to separate these concerns:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
<my_code>
from datavortex import Pipeline, DataSource

def process_data(input_file, output_file):
    pipeline = Pipeline()
    source = DataSource.from_csv(input_file)
</my_code>

<docs>
# Creating a data source from data vortex
csv_source = DataSource.from_csv("data.csv")
</docs>
```

> **EN:**
> Now Claude can easily identify what needs debugging versus what serves as reference material.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Applying Structure to Your Prompts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Even when your interpolated content isn't massive, XML tags can still improve clarity. For example, when generating meal plans, you might group athlete information together:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
<athlete_information>
- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}
</athlete_information>
```

> **EN:**
> This makes it explicit that these values represent external input about the athlete, rather than part of your instructions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key Benefits
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Most useful when including large amounts of context or data

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Help serve as clear delimiters for Claude to parse different content types

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Improve Claude's ability to understand the relationship between different parts of your prompt

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Make your prompts more maintainable and easier to debug

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> XML tags are particularly valuable when you're working with complex prompts that mix instructions, data, examples, and other content types. The clearer you can make the structure, the better Claude can understand and respond to your specific needs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next topic we are going to examine is the idea of providing structure in your prompt by using XML tags. Now, let me give you a little bit of backstory on this. Very often, whenever we write out a prompt, we're going to interpolate some amount of content into it. And we've been doing that already. Inside of our example, we have been interpolating some heights, weight, goal, and restrictions. Now each of these values are rather small, but it's entirely possible that we might eventually write a prompt where we need to put in a lot of content into a prompt. For example, examine the prompt on the right-hand side. We might decide to paste in 20 pages of sales records and try to get Claude to analyze them in some way. Whenever we dump a lot of content into a prompt, it can be a little bit challenging for Claude to figure out exactly what text really means what or how text is actually grouped together. One way that we can make the structure of our prompt a little bit more obvious is by wrapping different pieces of content in XML tags. So for example, I might provide a little bit more structure to this prompt on the right by wrapping the sales records right here with an XML tag of sales records. Like

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:06]:** so. Now, there is no official XML tag called specifically sales records. This is a name of a tag that I just made up that will probably give Claude a little bit of insight into the nature of the content that exists inside these tags. I could have just as well called this records, or perhaps even data. But of course, being a little bit more specific here is definitely better. So providing a tag of something like sales records would probably get us the best output. Now I want to make sure it's really clear why XML tags like this are necessary. So let me show you a little exaggerated example. In the prompt on the left hand side, I have a leading line of debug my code below using the provided documentation. So this kind of implies two things. It implies that underneath this header statement right here, I have some amount of code that was written by me, that is buggy, and some amount of documentation as well. And if you just look at the code that's listed out here, it's absolutely not very clear what content is the code and what content is the actual documentation. One way that

**VI [01:06]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:08]:** we could clarify this to Claude would be to wrap each chunk of code with appropriate XML tags. For example, on the right-hand side, I might wrap my code with some XML tags that simply say my code being very direct and obvious, and then the code that represents some amount of documentation in a docstag, again, being very clear and obvious. Now it is much easier for Claude to understand what code it is trying to debug and which code provides some source of documentation. Let's take this idea of providing structure via XML tags and try to use it to improve our prompt that we are working on back inside of our notebook. Now, unfortunately in this particular scenario, we don't really have a big blob of content that we really need to delineate in any way.

**VI [02:08]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:51]:** All of our interpolated content like the height, weight, goal, and restrictions are sufficiently short that Claude is probably not going to be confused by them in any way. Regardless, we can still use some XML tags to make it really clear that this is some kind of external input or maybe some information about the athlete that should be considered when generating the meal plan. So we might decide to wrap this entire block right here with some XML tags that just make it really clear that this is information about the athlete. So I might put in tags like athlete information. and then a closing tag on the other side. Now let's try to measure and see whether or not this has any kind of impact on the quality of output. So I'm going to rerun the cell, I'll go down to my eval cell and run this one. And then you might recall that before adding in those XML tags, I had a score of 7.3.

**VI [02:51]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:40]:** So let's see if we go up or down. And I end up going up quite a bit. Now, you probably not going to see an improvement quite this large. As a reminder, I'm using a little bit more simple and basic model just so I get some exaggerated returns in these improvements to the prompt. So if you do not see quite a big a jump in quality, that is totally fine.

**VI [03:40]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
