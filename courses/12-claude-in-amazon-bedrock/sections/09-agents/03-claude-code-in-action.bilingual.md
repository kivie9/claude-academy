# 9.3 — Claude Code in action
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811
- **Bản tiếng Anh nguyên gốc:** [`03-claude-code-in-action.en.md`](./03-claude-code-in-action.en.md)
- **Video bài giảng:** Video Player - 12 - 003 - Claude Code in Action.mp4
- **File phụ đề (.srt):** [`09-03-claude-code-in-action.en.srt`](../../transcripts/09-03-claude-code-in-action.en.srt)
- **Tệp đính kèm trên trang bài học:** [app_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude Code isn't just a tool for writing code - it's designed to be your coding partner throughout an entire project lifecycle. From initial setup to deployment and maintenance, Claude can help with every step of software development.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The /init Command
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When starting with a new project, the `/init` command is your first step. Claude Code will scan your codebase, noting project structure, dependencies, commands, and coding patterns. The findings get summarized in a `CLAUDE.md` file that Claude automatically reads in future conversations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can have multiple CLAUDE.md files for different scopes:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Project - checked into git, shared between engineers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Local - not checked into git, your particular notes to Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - User - used across all projects

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When running `/init`, you can add special directions for areas you want Claude to focus on. You can also use the `#` shortcut to add quick notes that get appended to your CLAUDE.md file.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Common Workflows
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude works best as an effort multiplier. The more context and structure you provide, the better results you'll get. Here are two effective approaches:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Planning-First Workflow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This three-step approach works well for complex features:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Feed context into Claude - Find files relevant to your feature and ask Claude to read them

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Tell Claude to plan a solution - Describe what you want built, but specifically ask Claude not to write code yet

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Ask Claude to implement the solution - Once you have a solid plan, Claude can write code based on the context and planning it already completed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, when building a document conversion tool, you might first ask Claude to examine existing tool examples and helper functions. Then ask it to plan out the implementation steps. Finally, request the actual code implementation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Test-Driven Development Workflow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This approach requires more upfront effort but dramatically increases Claude's effectiveness:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Feed context into Claude - Share relevant files for your feature

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Ask Claude to think of test cases - Tell Claude specifically not to write any code yet

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Ask Claude to implement those tests - Select only the tests that look relevant to your feature

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Ask Claude to write code that passes the tests - Claude will iterate on a solution until the tests pass

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This workflow helps ensure your code is robust and handles edge cases you might not have considered initially.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Practical Tips
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude can handle routine development tasks beyond just writing code. You can ask it to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Set up project environments and install dependencies

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Stage and commit changes with descriptive commit messages

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Run test suites and interpret results

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Clear conversation history with `/clear` to reset context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Remember that Claude Code reads your CLAUDE.md file automatically, so any coding standards, project-specific notes, or architectural decisions you document there will influence all future interactions. This makes Claude increasingly effective as it learns more about your project's patterns and requirements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [app_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To get you some hands-on experience with Claude Code, I created a small project for us to work on. You should find the source for this project in a zip file attached to this lecture. I would encourage you to download this zip, extract its contents, and then start up your code editor inside of this new project directory. I've already opened up the project inside of my editor. Once you have the project open, you might be tempted to look through the project contents, and maybe go through a little bit of setup, which is described inside the readme file. But before you do, there's something important I would like you to understand about Claude Code. Claude Code is not a tool that is just going to write code for you. Naturally, it absolutely can, but that's not the only thing that Claude Code is about.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:39]:** Instead, you really want to view Claude Code as another engineer who's working on this project alongside you. Every task that you would normally go through on a normal project can really be fully delegated off to Claude. So this includes everything from initially setting up a project, to designing new features, to deployment, and to support. As we go through this project, we're going to leverage Claude heavily to aid us in various steps. We will use Claude to set up the project for us, to plan out a new feature, to write tests and code, and then later on, on a slightly different project, I'll show you how we can use Claude Code to automatically discover and fix errors in a production environment.

**VI [00:39]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:16]:** So let's get to it. Back inside my editor, I'm going to open up my terminal, and then launch Claude Code inside there by executing Claude. Then, once I have this open, I'm going to put in my first directive to Claude. I'm going to ask it to read the contents of the README file, and go through any setup directions that are listed inside of here. I will ask Claude to read the contents of the README file and execute these setup directions listed in it. Claude will then use a variety of different tools to read that file and then execute a series of different commands. It will create a new virtual environment, activate the environment, and then install some dependencies. Once that is complete, we are going to run a command that will help Claude get a better understanding of our project.

**VI [01:16]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:57]:** We're going to do so by running the init command. This is a command that we're going to execute inside of Claude Code itself. When you execute this command, Claude will automatically scan your code base to understand your project's general architecture, coding style, and so on. Once complete, Claude will write all of its findings into a special file named Claude.md. Whenever we run Claude again in the future, this file will be automatically included as context. Just so you know, there are three different Claude files. Project, local, and user. We're going to see some references to these in a minute, so we'll discuss what they're all about then. Whenever you run this init command, you can also optionally add in some special directions for some areas for Claude to focus on.

**VI [01:57]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:38]:** So let's try this out right now and see what is generated for our project. I'm going to run the init command, and when I do, I'm going to pass in some special instructions. I'm going to ask Claude to include some detailed notes on defining MCP tools. Once it is all done, I'm going to take a look at the newly generated Claude.md file. So this is a summary of what Claude thinks of our code base. At the top, it will list out some important commands that it might need to run in the future. We'll get some listing around our coding style that we've used inside this project, and then as I specially requested, it also included some information around defining MCP tools. As I mentioned a moment ago, this file is going to be included as context for Claude in any follow-up request we make in the future.

**VI [02:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:19]:** Now, projects change over time. We might change our coding style or add in some additional commands. So if that ever happens, we can very easily manually edit this file, or we can choose to rerun the init command. If you rerun this command, Claude will update the contents of the Claude.md file. Finally, as a very small shortcut, we can put in a pound and then type in some specific note that we want to be appended into the contents of that file. So we can use this as a tool to give very specific small directions to Claude that will be included in all follow-up requests. So for me, I might add in a direction here that says something like always apply appropriate types to function arcs.

**VI [03:19]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:01]:** If I run that, I'll then be asked where I want to add this little note. This is where we see that project memory, local memory, and user memory appear. In my case, this is a note that I want to be shared with everyone who is working on this project, so I will add it to project memory. Once I add that in, I can then check the contents of my Claude.md file, and either somewhere under a code style or perhaps at the very bottom, I'll probably see whatever note I just added in. At this point, we have added a new file to our project, and this project is being managed by Git. So normally, we would open up our terminal, stage this new file that we just created into Git and then commit those changes.

**VI [04:01]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:37]:** We could do all that manually, but it'd be a lot faster if we just ask Claude to do it for us. So I'll ask Claude to stage and commit all changes. Claude will then take a look at all the different changes we have made to the code base, write a descriptive commit message, and commit those files. Next up, I would like to show you some techniques for increasing Claude's effectiveness when writing code. We are going to add a new feature into this project. As a reminder, this project is a very small, very simple MCP server. We are going to ask Claude to add in a new tool to the server that will read a Word document or a PDF file and convert the contents to Markdown. Now, we absolutely could just type in directions for that to Claude, something like make a Word doc plus PDF file to Markdown conversion tool.

**VI [04:37]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:21]:** But before doing that, I want you to know that we can dramatically increase the effectiveness of Claude by putting in a little bit more effort. So let me show you how. Think of Claude code as being an effort multiplier. If you put a little effort into how you direct Claude, you will get back significantly better results. I'm going to show you two different workflows, two different ways of instructing Claude on how to approach a task. Both of these workflows require a little bit of effort on your side, but they allow Claude to tackle much more complex problems. In this first workflow, we're going to go through three distinct steps. First, we're going to identify some areas of our code base that we know are relevant to a feature that we are trying to work on.

**VI [05:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:02]:** We're then going to ask Claude to specifically read and analyze those files. Second, we're going to tell Claude about the feature we want to build and ask it to plan out a solution. So the steps will actually go through to implement whatever feature or problem you're trying to solve. And then finally, after Claude has gone through that planning step, we will ask Claude to actually implement these solution. Let me show you how we would do this for our particular feature of adding in some new document conversion tool. So first, I'm going to go through my code base and identify some different relevant files. You'll notice there is a tools directory and inside there is a math.py file. This is an example of a tool that has already been put together.

**VI [06:02]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:41]:** So this might be some file that is relevant for the feature that we are trying to build just because it gives Claude a better idea of how to author a tool. Second, we might ask Claude to take a look at the document.py file, which includes a very helpful function, binary document to markdown. So this will take in some amount of binary data and convert it to markdown. So we can tell Claude to take a look at these files and Claude will get a better idea of how to write a tool in the first place and then how to actually do the conversion. So I'm going to add in some instructions to Claude and ask it to just read the contents of those files. Next, I'm going to ask Claude to plan out the implementation of a new tool called document path to markdown, which will take in a path to a PDF or Word document, read the file, convert the contents to markdown and return the result.

**VI [06:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:28]:** I'm also going to tell Claude specifically to just plan the feature out and not to write any code just yet. In response, Claude is going to give us a pretty well detailed plan that's going to go through a couple of different steps that will be required to implement this entire thing. Finally, I

**VI [07:28]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
