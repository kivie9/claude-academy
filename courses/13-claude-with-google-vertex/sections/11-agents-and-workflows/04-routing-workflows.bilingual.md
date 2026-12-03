# 11.4 — Routing workflows
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289242
- **Bản tiếng Anh nguyên gốc:** [`04-routing-workflows.en.md`](./04-routing-workflows.en.md)
- **Video bài giảng:** Video Player - 11 - 004 - Routing Workflows.mp4
- **File phụ đề (.srt):** [`11-04-routing-workflows.en.srt`](../../transcripts/11-04-routing-workflows.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI applications, you'll often need different approaches for different types of user requests. A routing workflow solves this by categorizing user input first, then directing it to specialized processing pipelines.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Problem with One-Size-Fits-All Prompts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Consider a social media marketing tool that generates video scripts from user topics. If someone enters "programming" versus "surfing", you'd want very different outputs:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Programming topic - Educational script with clear definitions, examples, and structured explanations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Surfing topic - Entertainment-focused script with engaging hooks and trendy language, not technical definitions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Using the same generic prompt for both topics would produce mediocre results that don't match the content's natural style.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Setting Up Content Categories
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Start by defining the different types of content your application might need to handle. For video scripts, you might use categories like:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Entertainment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Educational

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Comedy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Personal vlog

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Reviews

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Storytelling

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Creating Specialized Prompts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> For each category, write a specific prompt that captures the right tone and approach. Here's what the educational prompt might look like:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `Develop a clear, engaging script about [TOPIC] that transforms complex information into digestible insights using relatable examples and thought-provoking questions.`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Compare that to an entertainment prompt:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `Write a high-energy, culturally-relevant script about [TOPIC] using trendy language and engaging hooks that balance entertainment value with insider insights.`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Two-Step Process
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A routing workflow uses two separate calls to Claude:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 1: Categorization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Send the user's topic to Claude with a categorization prompt asking it to classify the content type.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, "Python functions" would likely be categorized as "Educational".

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 2: Specialized Processing
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Based on Claude's categorization, use the appropriate specialized prompt to generate the actual content.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Routing Workflow Architecture
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The general pattern looks like this:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - User provides input

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Router (usually Claude) categorizes the request

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Input gets forwarded to exactly one specialized pipeline

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Each pipeline has its own workflow, prompts, or tools

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key Benefits
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Better output quality - Each category gets prompts designed for that specific use case

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Specialized tools - Different categories can use different APIs, databases, or processing steps

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Scalable design - Easy to add new categories without affecting existing ones

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Cost efficiency - Only run the processing that's actually needed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When to Use Routing
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Routing workflows work best when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Your application handles distinctly different types of requests

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Different request types need different processing approaches

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You want to optimize for quality over simplicity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You can clearly define 3-10 meaningful categories

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The upfront complexity of building multiple specialized pipelines pays off with significantly better results than trying to handle everything with a single generic approach.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Our next workflow is going to show us one way of improving this social media marketing tool. So once again, we'll imagine that a user is going to enter in a topic, we're then going to produce some videos somehow, and post them to a user's social media account. Now, there's something I really want you to think about about the script generation process. In other words, the actual tone and language used in these different videos. Given two different topics, such as programming on the left hand side, and maybe surfing on the right hand side, we would really expect to get video scripts that are very, very different in nature. So on the left hand side with programming, we would want to get a lot of information, carefully explain definitions, and probably just overall a video that is meant to be educational in nature. And if user entered in surfing as a topic, we would probably want to get back a very different video script. Probably something that is much less educational in nature and doesn't have a long definition on what surfing is or anything like that. So let me show you a workflow that we could use to make sure that a given topic will result in a video script that fits the nature of that topic really well. First, we would sit down and think about all the different possible genres of

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:04]:** videos that users might ask us to create. So we might decide that the topics that users are going to give to us are going to fit into one of six different genres. Entertainment, educational, comedy, and so on. So in our example back over here, programming might be educational and surfing might be entertainment. Then for each of these different genres, we might write out a script generation prompt. So if someone asks for a topic that we categorize as being educational in nature, we would ask Claude to write a script using this prompt right here. And the prompt is asking Claude to make a clear, engaging script that has some interesting examples and interesting questions and so on. If the user gives us a topic of surfing, we might categorize that as being entertainment. So then we would take this prompt right here, put in the topic as surfing and feed the whole prompt into Claude and ask Claude to write a script about surfing that maybe has some trendy language and engaging hooks and so on. So let me show you what this entire flow would look like in practice.

**VI [01:04]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:01]:** We would initially send a request off to Claude that contained just the topic the user had entered, maybe something like Python functions, and ask Claude to categorize this topic into one of our different categories that we just came up with. In this scenario, Python functions might be most closely related to the category of educational. So then we would take this response from Claude and then make a follow up request asking Claude to write a script that has some clear, engaging information about Python functions that has thought provoking examples. And then presumably we would get back some script with those different qualities and a tone appropriate for an educational video. This is an example of a routing workflow. In a routing workflow, we are going to take the user's original input and feed it into a routing step. This routing step will probably be a call to Claude itself, asking Claude to categorize the user input or task in some way. Then, depending upon Claude's answer, we're going to forward the user's input onto some very particular follow up processing pipeline. So maybe this one right here, or this one right here, or this one right here, and so on. But probably only one of these different three.

**VI [02:01]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:05]:** Each of these different routing options might have a different workflow implemented inside of it or a customized prompt or a customized set of tools that are specialized for handling the exact task that the user is asking for.

**VI [03:05]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
