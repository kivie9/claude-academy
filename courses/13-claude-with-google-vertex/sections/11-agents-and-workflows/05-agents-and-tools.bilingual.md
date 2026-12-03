# 11.5 — Agents and tools
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289243
- **Bản tiếng Anh nguyên gốc:** [`05-agents-and-tools.en.md`](./05-agents-and-tools.en.md)
- **Video bài giảng:** Video Player - 11 - 005 - Agents and Tools.mp4
- **File phụ đề (.srt):** [`11-05-agents-and-tools.en.srt`](../../transcripts/11-05-agents-and-tools.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Agents represent a shift from the structured workflows we've explored earlier. While workflows excel when you know the exact steps needed to complete a task, agents shine when the path forward isn't clear. Instead of defining a rigid sequence, you give Claude a goal and a set of tools, then let it figure out how to combine those tools to achieve the objective.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This flexibility makes agents attractive for developers. You can build an agent once, ensure it works reasonably well, and then deploy it to handle a wide variety of tasks. However, this approach comes with significant drawbacks around reliability and cost that we'll explore later.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How Tools Make the Agent
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The real power of agents lies in their ability to combine simple tools in unexpected ways. Consider a basic set of datetime tools we covered earlier in the course:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `get_current_datetime` - Returns the current date and time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `add_duration_to_datetime` - Adds time to a given date

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `set_reminder` - Creates a reminder for a specific time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each tool is simple on its own, but Claude can combine them to handle diverse requests:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For "What's the time?", Claude simply calls `get_current_datetime`. For "What day of the week is it in 11 days?", it chains `get_current_datetime` followed by `add_duration_to_datetime`. More complex requests like "Set a reminder to go to the gym next Wednesday" require all three tools in sequence.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude can even recognize when it needs additional information. When asked "When does my 90-day warranty expire?", it first asks the user when they obtained the warranty, then uses that information with `add_duration_to_datetime` to calculate the expiration date.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Tools Should Be Abstract
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The key insight for building effective agents is providing reasonably abstract tools rather than hyper-specialized ones. Claude Code demonstrates this principle perfectly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Code has access to generic, flexible tools:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `bash` - Run commands

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `glob` - Find files

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `grep` - Search file contents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `read` - Read a file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `write` - Create a file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `edit` - Edit a file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `webfetch` - Fetch a URL

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Notice what Claude Code doesn't have - specialized tools like "Refactor" or "Run Tests" or "Install Dependencies". Instead, it figures out how to accomplish these tasks by combining the basic tools available. To install dependencies, it reads project files to understand the configuration, then uses bash to run the appropriate installation commands.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Best Practice: Provide Reasonably Abstract Tools
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When building agents, focus on tools that Claude can combine creatively rather than tools that solve one specific problem. Consider a social media video creation agent:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Effective tools for this agent might include:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `bash` - Provides access to FFMPEG for video processing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `generate_image` - Creates images from text prompts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `text_to_speech` - Converts text to audio

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `post_media` - Publishes content to social media

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This tool set enables both simple and complex interactions. A user might request "Create and post a video on Python programming," and the agent handles everything automatically. Alternatively, the interaction could be more collaborative:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The user might say "I want you to make a video on Python, but first I want to pick out an initial image for the video." The agent can generate a sample image, show it to the user for approval, then proceed with video creation once confirmed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This flexibility emerges naturally from providing the right level of abstraction in your tools. Each tool should be general enough to be useful in multiple contexts, but specific enough to accomplish meaningful work when combined with others.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we have taken a look at several different workflows, we are going to pivot and start to discuss agents. Understanding agents is easiest if you think back to workflows, specifically when we would actually use them. Workflows were most effective when we knew the precise series of steps required to complete a given task. Agents, on the other hand, are more effective when we don't really know exactly what steps are required. So in these scenarios, we give Claude a task and a set of tools. And then we rely upon Claude to create a plan to complete the task using the given tools. This flexibility around agents is what makes them really attractive for building. The thought process is that you can make an agent, make sure it works reasonably well, and then the agent can solve a wide variety of different tasks. However, there are some major drawbacks to this approach, which we will discuss in a little bit. A key aspect of agents is their ability to make use of tools in different combinations.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:50]:** So to help you understand this, I want to think back to an earlier example that we went through earlier on inside this course, where we put together three different tools. We created tools like Get Current Date Time, Add Duration to Date Time, and Set Reminder. Each of these tools were rather simple in nature, but Claude was able to combine them in different, kind of surprising ways to achieve a wide variety of different tasks that we might not really have planned out ahead of time. Let me show you some examples. So on the left hand side of this diagram, I've got some example tasks that we could feed into Claude along with those three different tools. And then on the right hand portion is a series of different tool calls that Claude might make to complete the given task. So for example, if we ask Claude what's the given time, easy enough, Claude can just call the Get Current Date Time tool by itself and answer the question. If we ask Claude what day of the week is in 11 days, it could first call Get Current Date Time and then Add Duration to Date Time.

**VI [00:50]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:42]:** If we ask Claude to say, set a reminder to go to the gym next Wednesday, Claude could first figure out the current day of the week, add a duration onto it, and then Set Reminder for that particular day. Finally, Claude can also figure out when it needs some extra information in order to successfully call a tool. So if a user asks, when does my 90-day warranty expire? Well, there's really no guarantee that the user got the warranty today. So Claude might first ask the user for a bit of extra information, particularly when they actually obtain the warranty. Once the user gives them that information, then Claude can call Add Duration to Date Time and figure out when the warranty will expire. These are all examples of ways in which Claude can take a set of tools and combine them together in an interesting fashion in order to solve a given task. And this is going to lead us into our first big lesson or understanding around agents. And that is that the set of tools we provide to an agent need to be a reasonably abstract. And a great example of this and to help you understand what I really mean hereby abstract is to go back and look at Claude code and specifically some of the tools that are provided to it.

**VI [01:42]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:44]:** Claude Code gets access to a very small set of abstract tools. And when I say abstract, I mean generic or general or kind of vague in purpose. They are not hyper specialized in any way. So Claude Code gets access to tools like Bash in order to run commands, web fetch to fetch URL, write to create a file, and so on. And Claude Code can figure out how to modify and add features to an existing codebase in really amazing ways by combining together these different tools. Claude Code does not have access to hyper-specialized tools that just fulfill one very specific task in one specific scenario. So for example, on the right-hand side of this diagram, these are all tools that Claude Code notably does not have. So there is no refactor tool that will just magically refactor a file.

**VI [02:44]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:29]:** Instead, Claude Code should figure out how to make use of the tools on the left-hand side in order to refactor something. Likewise, there is no install dependencies tool. Instead, Claude Code needs to read files to understand the project configuration and then run the Bash tool to run the appropriate command to install the dependencies. The lesson that we can take from this is that whenever we create an agent, we want to make sure that we provide reasonably abstract tools that Claude can somehow figure out how to piece together in order to achieve some goal. So for example, if we go back to our example of building some kind of social media video creation agent, we might provide it for different tools. One might be Bash, which would give it access to FFmpeg. That's a commonly used CLI tool that you can use to generate videos, given some input images or videos or text or audio and so on. We might also give it a Generate Image tool, a text to speech tool, just to augment the video generation process, and then finally, a Post Media tool so that it can take the generated content, whatever it made, and post that content to a social media account. Claude can use

**VI [03:29]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:31]:** that set of tools in rather unexpected ways. So for example, it would enable a flow like what you see on the left-hand side, where a user might chat with our agent and ask it to create and post a video on Python programming. But this set of tools might also allow for more dynamic interactions with the user. For example, on the right-hand side, a user might ask for a video, but first ask the agent to generate a sample cover image to use in the video. Then our agent could first generate an image, show it to the user, get the user's approval, and then go into the video generation process.

**VI [04:31]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
