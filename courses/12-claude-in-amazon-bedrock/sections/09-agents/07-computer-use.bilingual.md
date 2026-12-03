# 9.7 — Computer Use
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276807
- **Bản tiếng Anh nguyên gốc:** [`07-computer-use.en.md`](./07-computer-use.en.md)
- **Video bài giảng:** Video Player - 12 - 007 - Computer Use.mp4
- **File phụ đề (.srt):** [`09-07-computer-use.en.srt`](../../transcripts/09-07-computer-use.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Computer use is a powerful feature that lets Claude interact directly with desktop environments, essentially giving it the ability to control a computer like a human would. This opens up entirely new possibilities for automation, testing, and complex workflows that go beyond simple text generation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What Computer Use Can Do
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Instead of just describing what to do or generating code, Claude can actually perform tasks by:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Taking screenshots to see what's on screen

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Clicking buttons and links

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Typing text into forms and applications

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Navigating between different applications and browser tabs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Following multi-step processes that require visual feedback

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This makes it particularly valuable for tasks like quality assurance testing, where you need to interact with a user interface and verify that everything works as expected.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Real-World Example: Automated QA Testing
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's a practical scenario that shows the power of computer use. Imagine you've built a React component with an autocomplete feature - users can type `@` to mention files or resources. The component seems to work fine at first glance, but you want to thoroughly test it for edge cases.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Rather than manually testing every scenario yourself, you can set up Claude with computer use to handle the QA process. You provide Claude with specific test cases to run:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Verify that typing "Did you read @" displays autocomplete options

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Test that pressing Enter properly adds a mention to the text area

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Check that pressing backspace after adding mentions shows the autocomplete list in the correct position

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude will systematically work through each test case, taking screenshots, interacting with the interface, and documenting what happens. In this example, Claude discovered that while the first two tests passed, the third one failed - the autocomplete dropdown was appearing in the wrong location when users pressed backspace.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How the Testing Process Works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you give Claude a testing task, it follows a structured approach:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Opens a browser and navigates to your application

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Executes each test case step by step

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Takes screenshots to verify visual behavior

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Refreshes the page between tests to ensure clean state

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Documents results with specific details about what passed or failed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Provides a summary report with actionable findings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key advantage is that Claude can catch issues you might miss during manual testing, and it can run the same tests consistently every time you make changes to your code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Setting Up Computer Use
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Computer use runs in an isolated environment for security. The typical setup involves:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A Docker container running a desktop environment

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A browser instance that Claude can control

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A chat interface where you give Claude instructions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Complete isolation from your main system

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This isolation is crucial because it means Claude can interact with applications and websites without any risk to your personal data or system security.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Best Practices for Computer Use
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When working with computer use, keep these guidelines in mind:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Be specific about what you want Claude to test or accomplish

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Provide clear success criteria for each task

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Break complex workflows into smaller, manageable steps

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Always run computer use in isolated environments

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Review Claude's findings and verify important results manually

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Computer use represents a significant step forward in AI capabilities, moving from generating text about tasks to actually performing them. Whether you're doing QA testing, automating repetitive workflows, or exploring complex applications, it can save substantial time while providing consistent, documented results.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's take a look at the computer use feature inside of Claude. We're going to cover this in three different parts. I'm going to first give you a quick demonstration of computer use and help you understand why it's useful. We'll then take a look at some behind the scenes stuff and understand how computer use works. And then I'll show you how to set up the reference implementation, so you can test out computer use on your own. So let's get to it. Let's first go over a quick demonstration of computer use. For this demonstration, I've put together a very small web application. All it does is show a text area that supports the ability to mention a file or some kind of resource using the at symbol. So if I enter test and then at, I can scroll through a bunch of different options and eventually hit enter to select that particular option.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:41]:** Now, first glance, this thing appears to be working just fine. I can add in as many different mentions as I want. But if we use it a little bit more, we'll start to see a lot of janky behavior. For example, if I add in two mentions and then press the backspace key, I'll see that I suddenly get a pop up on the top left hand side of the screen. So it's clear that this thing doesn't quite work as expected. Now I could spend my time as a software engineer to sit here and figure out all the different cases in which this component fails. Or alternatively, I can delegate this task off to Claude's computer use. Let me show you how we do that. Now I have already set up a computer use environment in this window.

**VI [00:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:21]:** So this is a demo that you and I are going to eventually set up on your computer a little bit later on inside this section. On the right hand side is a browser that is running inside of a Docker container. So this browser is completely isolated from the rest of my system. And then on the left hand side, I have a chat interface where I can give direct instructions to Claude and get Claude to interact with this browser in some particular way. Inside of that chat interface, I'm going to enter in a rather large prompt to Claude. I'm going to tell Claude that it's going to do some QA testing on a React component hosted at some particular address. I then outline some testing process for Claude and then some different test cases to go through.

**VI [01:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:59]:** And at the very end, I'm asking Claude to write out a concise report that summarizes the output of all these different tests. So again, I'm using Claude computer use here to automate some QA testing, just to save myself some time. I'm going to take this big prompt, enter it into this chat interface. And then Claude is immediately going to spring into action. Claude is going to follow us in the instructions I listed inside there. So it's going to try to navigate to that site where I hosted this application and then go through each of those different test cases. The first test case will just verify that the autocomplete options appear. The second test case will verify that pressing enter will insert a mention.

**VI [01:59]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:38]:** And the third will make sure that pressing that backspace key shows the autocomplete options underneath the mention itself and not on the top left hand side. After all the test cases run, we'll see some output in the chat window. So it tells me that the first test and the second test passed, but the third one failed. So again, this is a sign to me that I probably need to go and investigate this test case myself and figure out how to fix this. Either way, Claude's computer use functionality saved me, the developer, a lot of time in this QA process.

**VI [02:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
