# 9.8 — How Computer Use works
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276805
- **Bản tiếng Anh nguyên gốc:** [`08-how-computer-use-works.en.md`](./08-how-computer-use-works.en.md)
- **Video bài giảng:** Video Player - 12 - 008 - How Computer Use Works.mp4
- **File phụ đề (.srt):** [`09-08-how-computer-use-works.en.srt`](../../transcripts/09-08-how-computer-use-works.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Computer use in Claude works exactly like regular tool use - it's built on the same foundation you're already familiar with. The key difference is that instead of calling a weather API or database function, Claude is making requests to control a computer interface.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Tool Use Refresher
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before diving into computer use, let's quickly review how standard tool use works. When you want Claude to use a tool, you send a request that includes both a user message and a tool schema. The tool schema describes the additional functionality you want to expose to Claude.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's the typical flow:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You send Claude a question along with available tool schemas

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude analyzes the request and decides it needs to use a tool

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude responds with a tool use request containing the tool name and required inputs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Your server executes the tool function and returns the result

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You send the tool result back to Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, if you ask about weather in San Francisco, Claude might call a `get_weather` function with the location parameter, your server fetches the weather data, and you return the result to Claude.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Computer Use: Same Flow, Different Tool
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Computer use follows this exact same pattern. The difference is in what the "tool" actually does - instead of fetching weather data, it simulates computer interactions like mouse clicks and keyboard input.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you enable computer use, you send Claude a special tool schema that gets automatically expanded behind the scenes. What starts as a simple schema on your end becomes a comprehensive interface that tells Claude it can perform actions like:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Mouse movements and clicks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Keyboard input and key combinations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Taking screenshots

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Scrolling and other interface interactions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The tool schema you send is minimal, but it automatically converts into a detailed specification that includes all the computer interaction capabilities Claude needs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Technical Implementation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To make computer use work, you need a computing environment that can programmatically execute the actions Claude requests. The reference implementation uses a Docker container running Firefox, along with code that can simulate keypresses and mouse movements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When Claude decides to interact with the computer, it sends a tool use request just like any other tool. Your server receives this request and executes the corresponding action in the containerized environment - whether that's clicking a button, typing text, or taking a screenshot.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The important thing to understand is that Claude isn't directly controlling a computer. It's making tool requests, and your infrastructure translates those requests into actual computer interactions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Getting Started
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You don't need to build this infrastructure from scratch. Anthropic provides a reference implementation that handles all the complex parts for you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To set up computer use, you need:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A Docker runtime installed on your system

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - An AWS profile configured locally (usually "default")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The reference implementation from the Anthropic quickstarts repository

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Once you have these prerequisites, you can start the Docker container with a single command. This gives you access to the same interface shown in the demonstrations - a chat interface on the left where you can talk to Claude, and a browser environment on the right where Claude can interact with web pages and applications.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The setup process is straightforward, and the full setup guide is available in the Anthropic quickstarts repository on GitHub. This reference implementation provides everything you need to start experimenting with Claude's computer use capabilities in a safe, contained environment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we have seen a demonstration of computer use, let's get a better understanding of how computer use actually works behind the scenes. To help you understand computer use, we're going to first get a quick reminder on how tool use works with Claude. So whenever we want to use a tool, we will make a request off to Claude including a user message and some tool schema. This tool schema describes some additional functionality that we want to expose to Cl aude. So in this example, I might send across a tool schema of something like get weather that would presumably allow Claude to affect some weather in a particular location like maybe San Francisco. Claude is going to take a look at the user's message and realize that it can't really answer the question by itself, so it's going to decide to use that get weather tool. To use the tool , Claude will respond with a tool use part. So this will have a tool use ID, a name, and some input that it wants to feed into the tool. In this case, it would probably be a location of San Francisco. Then our server is going to have some amount of code written by you and me that will receive that location and then return the current weather at that spot. We're then going to take that result and send it back

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:02]:** to Claude inside of a tool result part. So we can summarize this entire process in a diagram like this. We initially send Claude some kind of question and a list of tools. Claude decides to use a tool. We run some code or do something on Claude's behalf and then send the result back to Claude. It turns out that computer use follows the exact same flow because computer use itself is actually implemented with this exact same tool system. So here's how computer use actually works. We send a request off to Claude that includes a very special tool schema. The schema we send is very small. It's exactly what you see on the left hand side and it doesn't match the typical structure of a tool schema. Behind the scenes, this schema will be expanded into a much, much larger structure like the one you see on the right. And this larger structure is what actually gets fed into Claude. This large schema tells Claude that it can call an action function. And that the action function takes arguments like mouse move, left click, screenshot, and more. Claude might then decide to make use of that tool in some way. So it will send a tool use part back to us. Remember what we

**VI [01:02]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:05]:** saw a moment ago with the get weather function. Whenever Claude decides to use a tool, it is up to us, the developers, to actually fulfill Claude's tool use request in some way. So to simulate a computing environment for Claude, we can set up a Docker container running some program that can programmatically execute key presses and mouse movements. Once we execute the requested key press or mouse movement, we then send a response back to Claude. So to summarize, this is exactly what's going on behind the scenes with computer use. Claude isn't actually directly manipulating a computer. Instead, computer use is implemented using the tool system, and it is up to us to provide the actual computing environment. The last thing I'd like to do is tell you how you can get started with computer use on your own. Luckily, you do not have to create that Docker container from scratch on your own. Anthropic has already implemented a reference implementation. This is a Docker container that already contains code to receive tool request from Cl aude and execute programmatic mouse movements and key presses inside of the container. I've provided a link to the reference implementation on the left hand side. Setting up this implementation

**VI [02:05]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:09]:** is really easy. All you need to do is get a Docker implementation. You might already have one installed. You then also need a local AWS profile. And once you have both of those, you'll execute a simple Docker command. And that's going to give you access to the same interface I showed you just a moment ago. You can then chat directly with Claude on the left hand side of the screen and test out Claude's computer use functionality.

**VI [03:09]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
