# 5.2 — Tool functions
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757
- **Bản tiếng Anh nguyên gốc:** [`02-tool-functions.en.md`](./02-tool-functions.en.md)
- **Video bài giảng:** Video Player - 08 - 002 - Tool Functions.mp4
- **File phụ đề (.srt):** [`05-02-tool-functions.en.srt`](../../transcripts/05-02-tool-functions.en.srt)
- **Tệp đính kèm trên trang bài học:** [001_tools.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757), [002_tools_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Building tools for Claude requires solving several challenges that aren't immediately obvious. When you want Claude to set reminders for future dates, you quickly discover that while Claude knows the current date, it doesn't always know the exact time, struggles with complex date arithmetic, and has no built-in way to actually set reminders.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The solution is to create custom tools that handle these specific tasks. For a reminder system, you'll need three separate tools: one to get the current date and time, another to add durations to dates, and a third to actually set the reminder.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why This Is Challenging
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude has some limitations when it comes to time-based tasks:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude might know the current date, but not the exact time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude doesn't always handle time-based addition well, especially when looking many days into the future

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude doesn't know how to set a reminder

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Tools You Need
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To solve these problems, you'll create three dedicated tools:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Get the current date time - Claude needs to know the current date and time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add duration to date time - Claude isn't perfect with date time addition

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Set a reminder - Need a way to set a reminder

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How Tool Functions Work
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The tool system follows a specific flow between your server and Claude. You write functions that Claude can call when it needs additional information, and Claude receives the results to help formulate its response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The process involves several steps: writing the tool function, creating a JSON schema specification, calling Claude with that schema, running the tool when Claude requests it, and providing the results back to Claude.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Writing Tool Functions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Tool functions are plain Python functions that get executed when Claude decides it needs additional information to help the user. Here's how to write them effectively:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Best Practices
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Use well-named, descriptive arguments (this becomes important later)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Validate the inputs, raising an error if they fail validation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Return meaningful errors - Claude will try to call your function a second time if it gets an error

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Creating Your First Tool
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Let's start with the simplest tool - getting the current date and time. This function takes a date format parameter and returns the current timestamp:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
from datetime import datetime, timedelta

def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
return datetime.now().strftime(date_format)
```

> **EN:**
> This function is straightforward but follows the key principles: it has a descriptive name, takes a well-named parameter with a sensible default, and returns exactly what it promises.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## JSON Schema Specification
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once you have your function, you need to write a JSON Schema that describes it to Claude. This schema tells Claude what arguments the function requires and helps it understand when and how to use the tool.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The JSON Schema serves two purposes: it helps Claude understand what arguments your function requires, and it's not just an LLM concept - JSON Schema is commonly used for data validation across many programming contexts. There are plenty of online tools to help you generate schemas.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Schema Best Practices
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Explain what the tool does, when to use it, and what it returns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Aim for 3 to 4 sentences in your descriptions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Provide detailed descriptions for parameters

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With your tool function written and schema defined, you're ready to integrate it with Claude and start building more sophisticated AI interactions that can handle real-world tasks like setting reminders.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [001_tools.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [002_tools_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To learn more about tools, we are going to set ourselves a little goal. This is going to be a small project that we implement inside of a Jup yter Notebook. We are going to try to teach Claude how to set reminders that occur at some point in time in the future. This is going to require us to implement several different tools. And for right now, we're just going to focus on one tool at a time, but just know that we're going to eventually have to deal with multiple tools. So I want to eventually be able to send a message to Claude of something like "set a reminder for my doctor's appointment, it's a week from Thursday." And I want Claude to respond to something like, "Okay, I will remind you at that point in time." When you first look at this task, you might think it seems really easy, but it turns out that there are actually several different challenges that we're going to need to tackle, and we're going to solve all of them through the use of tools.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:47]:** So in particular, Claude does know the current date. In other words, if you open up a prompt right now, you could ask it what the current date is, and it will give you an exactly correct answer. However, Claude doesn't always know the exact time of day. So if we were to ask Claude to do something like, "set a reminder for 24 hours from now, expecting it to be exactly 24 hours," Claude doesn't really know what 24 hours from now actually is because it doesn't know the current time. Secondly, Claude does not always perfectly handle time-based addition . So if I were to ask it, what is 379 days from January 13th, 1973, Claude will very often give you the correct answer, but sometimes it will get that addition incorrect.

**VI [00:47]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:32]:** And finally, Claude just doesn't know what it means to set a reminder . It has no concept of it. It does know conceptually what setting a reminder is, but there's no mechanism inside of Claude whatsoever for setting reminders in the future. To solve each of these issues, we are going to make a dedicated tool. So we have three issues right here. We are going to make three separate tools, one at a time. Here's what each tool is going to do. We're going to have a very simple tool that we're going to get started with. Its only job is to get the current date time. So that means the current date plus the time. The second tool we will make will add a duration to a date time. So this will allow us to say something like, take the current date and add 20 days to it and what would the resulting day be.

**VI [01:32]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:18]:** And then finally, we will make a reminder setting tool as well. And then finally, we will make a reminder setting tool as well. The first tool that we are going to create and test is the get current date time tool. There are several different steps that go into making one of these tools and I've listed them all out at the very top of this diagram. So one step one right now, writing out a tool function. If we go back over to this diagram we had looked at previously. We are currently in this step over here where we are going to write out a function that will eventually be called on our server at some point in time. So for these tool functions, we're going to write out a plain Python function and it will be called automatically at some point in time.

**VI [02:18]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:57]:** There are several best practices around these functions that we will go into very shortly. But for right now, let's go over to our Jupyter notebook and get started on this get current date time function. And again, it's going to be really easy for us to put together. All right, so back over here. I am inside of a new notebook and I've called it 001 tools. It has a lot of very familiar code. I would really recommend you download this copy or that kind of the starter version of this notebook regardless because I have added in a rather long function down here just to save us a whole lot of time. It's called add duration to date.

**VI [02:57]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:33]:** This is going to be one of our critical functions later on. But as you can see, it has a lot of code for it. So I did not want you to have to write it all out yourself. So make sure you download this kind of starter version of the notebook. I'm going to add in a new cell and we are going to immediately start to implement our tool function. So this is a function that will be called automatically at some point in time. I'm going to call it get current date time. I'm going to take in an argument of date format and I will give this a default value of percent capital Y percent lowercase M percent D.

**VI [03:33]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:14]:** And then just a little bit more percent capital H percent capital M percent capital S. Then inside of here, I'm going to return date time dot now SDRF time. And I will put in that date format string. I'm then going to test this out very quickly by calling it current date time. And sure enough, there we go. There is my date time. Whenever we write out these tool functions, there are a couple of best practices. I really recommend you follow first off and by far the most important . I really recommend you use well named and descriptive arguments. You're going to see later on that this step is really important.

**VI [04:14]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:55]:** Secondly, if possible, validate the inputs that are passed into the function and raise an error if they fail validation. So in the case of this get weather example on the right hand side, if we get a empty location, so just an empty string, well, that's probably a mistake. We can't really get weather for a unknown location. So we might want to immediately raise an error and just say, sorry, but the location can't be empty in our particular case with the get current date time function. We could just validate the date format input to make sure that it is a string. But beyond that, technically we could put in any string here and everything is going to work out OK. And there are scenarios where you would want to allow strings like this.

**VI [04:55]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:34]:** So I would be a little bit hesitant to try to strictly validate the input string in this particular case. Well, we've got our first tool function put together. Let's come back in just a moment and understand how to write out a JSON schema spec to describe this tool function.

**VI [05:34]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
