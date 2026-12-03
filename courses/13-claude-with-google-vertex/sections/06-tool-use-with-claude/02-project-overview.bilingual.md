# 6.2 — Project overview
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289175
- **Bản tiếng Anh nguyên gốc:** [`02-project-overview.en.md`](./02-project-overview.en.md)
- **File phụ đề (.srt):** [`06-02-project-overview.en.srt`](../../transcripts/06-02-project-overview.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> We're going to build a practical project that teaches Claude how to set reminders for future dates. This might sound simple at first, but it reveals several interesting challenges that we'll solve using custom tools.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The goal is to have a conversation like this: you tell Claude "Set a reminder for my doctor's appointment. It's a week from Thursday," and Claude responds "OK, I will remind you." To make this work, we need to understand why this is actually harder than it looks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why This Is Challenging
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude has some built-in knowledge about dates and times, but it also has some significant limitations:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude might know the current date, but not the exact time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude doesn't always handle time-based addition well, especially if looking many days into the future

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude doesn't know how to set a reminder!

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> These limitations mean that even a simple request like "set a reminder for 24 hours from now" becomes problematic. Claude doesn't know what "24 hours from now" actually means without knowing the current time. And even if it could calculate the right date, it has no mechanism to actually create a reminder.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Tools We Need
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To solve these problems, we'll create three custom tools that work together:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Get the Current Date Time
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This is our starting tool - it gives Claude access to both the current date and the exact time. This solves the problem of Claude not knowing when "now" actually is.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Add Duration to Date Time
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This tool handles the math of adding time periods to dates. Instead of relying on Claude to correctly calculate "what date is 379 days from January 13th, 1973," we give it a reliable tool that can handle these calculations accurately.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Set a Reminder
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Finally, we need a way for Claude to actually create reminders. This tool will provide the mechanism that Claude lacks for setting up future notifications.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> We'll implement these tools one at a time, starting with the datetime tool to understand how tool calling works, then building up to the more complex functionality. By the end, Claude will be able to handle natural language requests about setting reminders and convert them into actual scheduled notifications.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To learn more about tools, we are going to set ourselves a little goal. This is going to be a small project that we implement inside of a Jupyter notebook. We are going to try to teach Claude how to set reminders that occur at some point in time in the future. This is going to require us to implement several different tools. And right now, we're just going to focus on one tool at a time, but just know that we're going to eventually have to deal with multiple tools. So I want to eventually be able to send a message to Claude of something like, set a reminder for my doctor's appointment, it's a week from Thursday. And I want Claude to respond to something like, okay, I will remind you at that point in time. When you first look at this task, you might think it seems really easy, but it turns out that there are actually several different challenges that we're going to need to tackle, and we're going to solve all of them through the use of tools. So in particular, Claude does know the current date. In other words, if you open up a prompt right now, you could ask it what the current date is and it will give you an exactly correct answer.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:57]:** However, Claude doesn't always know the exact time of day. So if we were to ask Claude to do something like set a reminder for 24 hours from now and expecting it to be exactly 24 hours, Claude doesn't really know what 24 hours from now actually is because it doesn't know the current time. Secondly, Claude does not always perfectly handle time-based addition. So if I were to ask it, what is 379 days from January 13, 1973? Claude will very often give you the correct answer, but sometimes it will get that addition incorrect. And finally, Claude just doesn't know what it means to set a reminder, as no concept of it. It does know conceptually what setting a reminder is, but there's no mechanism inside of Claude whatsoever for setting reminders in the future. To solve each of these issues, we are going to make a dedicated tool.

**VI [00:57]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:49]:** So we have three issues right here. We are going to make three separate tools, one at a time. Here's what each tool is going to do. We're going to have a very simple tool that we're going to get started with. It's going to help us understand what tool calling is all about. Its only job is to get the current date time. So that means the current date plus the time. The second tool we will make will add a duration to a date time. So this will allow us to say something like take the current date and add 20 days to it and what would the resulting day be. And then finally, we will make a reminder setting tool as well.

**VI [01:49]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
