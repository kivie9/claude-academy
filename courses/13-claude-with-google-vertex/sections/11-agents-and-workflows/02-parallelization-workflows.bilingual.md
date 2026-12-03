# 11.2 — Parallelization workflows
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289236
- **Bản tiếng Anh nguyên gốc:** [`02-parallelization-workflows.en.md`](./02-parallelization-workflows.en.md)
- **Video bài giảng:** Video Player - 11 - 002 - Parallelization Workflows.mp4
- **File phụ đề (.srt):** [`11-02-parallelization-workflows.en.srt`](../../transcripts/11-02-parallelization-workflows.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI applications, you'll often encounter tasks that seem straightforward but become complex when you try to handle everything in a single request. Let's explore a workflow pattern that can help you break down complex tasks and get better results from Claude.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Problem with Complex Single Requests
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Imagine you're building a material designer application where users upload images of parts and get recommendations for the best material to use. Your first instinct might be to send the image to Claude with a simple prompt asking it to choose between metal, polymer, ceramic, composite, elastomer, or wood.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This basic approach might work, but you're asking Claude to do a lot of analysis without giving it proper guidance. A natural improvement would be to expand the prompt with detailed criteria for each material type.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> However, this creates a new problem: you end up with an enormous prompt that can confuse Claude because it has to juggle multiple complex analyses simultaneously. The model might get distracted trying to consider all the different pros and cons of each material at once.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A Better Approach: Parallelization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Instead of cramming everything into one request, you can split the task into multiple specialized requests that run in parallel. Here's how it works:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Send the same image to Claude multiple times, but with different specialized prompts. Each request focuses on evaluating the part for just one material type:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - One request analyzes suitability for metal

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Another evaluates polymer options

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A third considers ceramic materials

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - And so on for each material type

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each prompt can be highly specialized for its specific material, including relevant criteria like strength requirements, temperature resistance, or manufacturing constraints.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Aggregating the Results
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once you receive all the individual analysis results, you make a final request to Claude that acts as an aggregator. This request takes all the specialized analyses and asks Claude to compare them and make a final recommendation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Now Claude doesn't need to worry about comparing materials from scratch. Instead, it can focus on evaluating the analysis results and identifying the most promising option based on the detailed evaluations you've already gathered.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Parallelization Pattern
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This approach follows a general pattern called parallelization workflow:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Split a single complex task into multiple specialized sub-tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Run the sub-tasks in parallel (simultaneously)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Aggregate the results together in a final step

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key insight is that the parallelized sub-tasks don't need to be identical. Each can have a specialized prompt, different tools, or unique approaches tailored to its specific purpose.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Benefits of Parallelization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This workflow pattern offers several advantages:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Focused attention: Claude can concentrate on one specific analysis at a time instead of juggling multiple complex considerations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Easier optimization: You can improve and test the prompt for each sub-task independently

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Better scalability: Adding new material types or criteria doesn't complicate existing sub-tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Faster execution: Since the sub-tasks run in parallel, the total time is often less than a sequential approach

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When to Use This Pattern
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Parallelization works well when you have a complex task that can be broken down into independent sub-problems. Look for situations where you're asking Claude to consider multiple options, perform several types of analysis, or handle different aspects of the same problem simultaneously.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The pattern is especially useful when each sub-task benefits from specialized prompting or when you want to ensure thorough coverage of different possibilities without overwhelming the model with too much complexity at once.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Thank you. Let's take a look at another workflow. We're going to change up our application a little bit this time around. We're still going to ask the user to drag and drop an image of a part onto the screen. But this time, we're going to give the user back an analysis, a report that's going to tell the user the best material to build their part out of, depending upon some various criteria. To implement this feature, we might take the user's supplied image and send it off to Claude along with a short prompt. And in the prompt, we might ask Claude to decide whether it would be best to make this part out of metal, polymer ceramic, and so on. Now, this would probably work, but we are really asking a lot out of Claude in this very simple prompt. For example, we haven't really told Claude any of the real considerations that it should take into account when deciding which material to use. So, even though this might work, we might not get the best results.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:46]:** So a natural improvement here would be probably to go back to this prompt and add in a lot more detail. Maybe tell Claude some of the different scenarios in which it should recommend metal or polymer and so on. So we might end up with a really, really large prompt like this. We might give some criteria for deciding when to use metal and then some criteria for deciding when to use polymer and then repeat with ceramic composite last mere wood and so on. We would end up with a really, really large prompt that might end up being a little bit confusing to Claude because it has to do a lot of analysis and a lot of work inside of one single step. So this might not lead to the best results. Let me show you a better way to approach implementing this feature. We could decide to make a series of different requests in parallel off to Claude whenever a user initially submits an image. Each individual request could then include a specialized prompt asking Claude if making this given part would be a good idea using metal or polymer or ceramic or composite and so on. So in each separate request, we are asking Claude for the suitability of building this part in one individual material. With this approach, we

**VI [00:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:50]:** could specialize each individual prompt for the given material. And now, Claude doesn't have to worry about all these different materials. It's really just focused on one individual material at a time. Now, when we eventually get some responses back from Claude, I'm going to change the structure of this diagram just a little bit so I can fit everything on one screen. So we're going to get back these individual analysis results from Claude. Each one is going to tell us the suitability of building out the given part in, say, metal, polymer, ceramic, composite, and so on. We can then take each of these analysis results and then feed them back into Claude in a follow request and ask Claude to consider each of the different analysis results and decide upon a final material to use. Now, Claude doesn't really have to worry about comparing all these different materials up front. Instead, it can just take a look at the analysis results that seem to be the most promising.

**VI [01:50]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:37]:** This is an example of a parallelization workflow. The idea behind a parallelization workflow is that we're going to take one task and break it up into multiple different subtasks. Each of these subtasks can be ran in parallel, so at the same time. We will then take the results from all those different subtasks and then join them all together in a final aggregator step. In our case, the aggregator was this final step with Claude right here. So we fed the results of each parallel task into the aggregator and Claude gave us this final recommendation. There are several benefits to this workflow. First, it allows Claude to focus on one task at a time. So remember just a moment ago when I told you that we could feed the original image part into Claude with a really large prompt that listed out some criteria for many different material types. In this scenario, Claude might get a little bit confused or distracted as it tried to consider all the different pros and cons of each material simultaneously.

**VI [02:37]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:28]:** The second benefit is that we can very easily improve and evaluate the prompts that are being used inside of each subtask. Finally, this flow can generally scale very well. We can add in additional subtasks at any point if we want to without really subtracting from the other subtasks that are being executed.

**VI [03:28]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
