# 5.1 — Introducing tool use
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276756
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-tool-use.en.md`](./01-introducing-tool-use.en.md)
- **Video bài giảng:** Video Player - 08 - 001 - Introducing Tool Use.mp4
- **File phụ đề (.srt):** [`05-01-introducing-tool-use.en.srt`](../../transcripts/05-01-introducing-tool-use.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Tools allow Claude to access information from the outside world, solving one of its key limitations. By default, Claude only has access to information it was trained on, which means it can't provide current information like today's weather or recent news.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a user asks "What's the weather in San Francisco, California?" Claude will typically respond with "I'm sorry, but I don't have access to up-to-date weather information." Tools fix this problem by creating a bridge between Claude and external data sources.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How Tool Use Works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The tool use process follows a specific flow that involves multiple back-and-forth communications between your server and Claude:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Initial Request: You send Claude a question along with instructions on how to get extra data

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Tool Request: Claude analyzes the question and asks for specific external data it needs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Data Retrieval: Your server runs code to fetch the requested information

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Final Response: Claude uses the external data to provide a complete, informed answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Weather Example in Practice
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's how the tool use flow works for a weather query:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When a user asks about weather, you include details on how to retrieve current weather data in your initial request to Claude. Claude recognizes it needs current weather information and asks your server to get it. Your server calls a weather API, retrieves the live data, and sends it back to Claude. Finally, Claude combines the original question with the fresh weather data to provide an accurate, current response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementation Challenges
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Tool use can feel confusing because there's a disconnect between the logical flow and how you actually write the code. The implementation doesn't follow the same order as the conceptual steps:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In practice, you often need to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Write the tool function first

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Create a JSON schema specification

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Handle the ToolUse and ToolResult parts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Include the schema with your request

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This jumping around between different parts of the implementation is why tool use initially seems complex. The key is understanding that each step in the logical flow requires specific code components that you'll build in a different order than they execute.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In the following videos, we'll implement tool use step by step, frequently referencing this flow diagram to keep track of which piece we're currently building.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module we are going to discuss tool use. Tools allow Claude to access information from the outside world. Understanding tool use can be a little bit challenging, so in this video I'm going to give you a really soft introduction. We are going to walk through the entire flow of tool use and understand what it's all about. I want to first begin by giving you an example of where Claude can, unfortunately, sometimes hit its limits. Remember, by default Claude only has access to information that was actually trained on. So, in general, it doesn't really have any information about very recent current events. As an example of this, if we had a user making use of our chatbot, ask a question of something like, "What's the weather in San Francisco, California right now?" and sent that off to Claude, we would probably get a response back of something like, "I'm sorry, but I don't have access to up-to-date weather information like that." To fix this and give the user a better response, we can make use of tools.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:53]:** Let me show you a diagram that's going to break down tools with really simple terminology. And then I'll show you another one that's going to give you an example of how we would solve this specific weather problem. Okay, so here's the entire flow that we're going to eventually implement when we start to make use of tools. We're going to send off an initial request to Claude. We're going to ask a question or maybe give Claude a task. And along with that, we're going to include instructions on how Claude can get some extra data from the outside world. Claude will then take a look at whatever question it was asked or whatever task it was given, and it might decide that it needs to ask for some extra data. So it'll send a response back to us where it asks for some extra data 35 00:01:31,000 --> 00:01:34,510 and it's going to give us some details on exactly what information it needs.

**VI [00:53]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:35]:** Then on our server, we are going to run a little bit of code that will go and get the information that Claude asked for, and then respond with that on a follow-up request back to Claude. Now Claude has all the information it needs, in theory, to give us a response. So it will generate a final response that will be hopefully augmented or improved by that extra data. Now I'm going to show you the same exact flow, but I'm going to customize each of these little steps for this scenario where a user asks us for some current weather in a particular location. So here's what happened. We would send an initial query off to Claude, and it would include a prompt where the user asks about the weather. And inside of that initial request, we're going to include details on specifically how to retrieve current weather data.

**VI [01:35]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:19]:** Claude would take a look at the prompt and decide, "Hey, to answer this question, I need to get some current weather data." It sends a response back to us where we would then run some code that would reach out to some maybe third-party weather API and actually get some live details on what the current weather is for a particular location. Once we have those details from that outside API, we would then make a follow-up request to Claude with that current weather data. And now Claude has all the information it needs. It has the original prompt along with the up-to-date weather data so it can generate a final response and send it back to us. Now, this entire process seems really simple. That's fantastic. And if it seems really confusing, that's totally fine as well.

**VI [02:19]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:02]:** As I mentioned earlier, understanding tool use can be a little bit challenging. And I think one of the reasons for that is that there's a really big disconnect between the order in which things actually occur, so like this diagram you see right here, and the actual code that we write to implement this process. You see, each of these different steps needs to be implemented with some actual code that you and I write. And it turns out that the way we actually often structure our code inside of real projects doesn't quite match this flow. So we end up kind of jumping all over the place. We very often start off by first writing a tool function and then we go up to writing out the JSON schema spec, and then we might actually handle the actual tool use part in a tool result, and then actually go back and make sure that we include the original JSON schema spec with request.

**VI [03:02]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:48]:** So very often we end up jumping all around as we implement this stuff , and that tends to be a big reason on why this ends up being complicated. So in the coming videos, when we start to implement tool use ourselves in a Jupyter notebook, I'm going to do my best to come back to this diagram rather frequently and make sure it's really clear what piece of the puzzle we are currently implementing. All right, so with that in mind, let's come back in the next video and we're going to start to implement our own tool use pipeline.

**VI [03:48]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
