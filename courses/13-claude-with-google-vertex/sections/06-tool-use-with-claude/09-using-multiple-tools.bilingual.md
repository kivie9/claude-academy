# 6.9 — Using multiple tools
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289185
- **Bản tiếng Anh nguyên gốc:** [`09-using-multiple-tools.en.md`](./09-using-multiple-tools.en.md)
- **Video bài giảng:** Video Player - 06 - 009 - Using Multiple Tools.mp4
- **File phụ đề (.srt):** [`06-09-using-multiple-tools.en.srt`](../../transcripts/06-09-using-multiple-tools.en.srt)
- **Tệp đính kèm trên trang bài học:** [001_tools_009.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289185)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:00

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03:38

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adding multiple tools to your Claude implementation becomes straightforward once you have the core tool-handling infrastructure in place. This tutorial shows how to integrate additional tools by following a simple pattern.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Tools We're Adding
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> We need three main capabilities for our reminder system:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Get current date time - Claude needs to know the current date and time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add duration to date time - Claude isn't perfect with date time addition

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Set a reminder - Need a way to set a reminder

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The good news is that most of the implementation work is already done. The `add_duration_to_datetime` function handles various time units (seconds, minutes, hours, days, weeks, months) and returns properly formatted datetime strings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The `set_reminder` function is a simple placeholder that prints out confirmation details rather than actually setting system reminders.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Adding Tools to the Conversation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The process follows the same pattern we established earlier. First, update the `run_conversation` function to include the new tool schemas:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
response = chat(messages, tools=[
    get_current_datetime_schema,
    add_duration_to_datetime_schema,
    set_reminder_schema
])
```

> **EN:**
> This tells Claude about all available tools it can use during the conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Handling Tool Execution
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Next, update the `run_tool` function to handle the new tool calls:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def run_tool(tool_name, tool_input):
    if tool_name == "get_current_datetime":
        return get_current_datetime(**tool_input)
    elif tool_name == "add_duration_to_datetime":
        return add_duration_to_datetime(**tool_input)
    elif tool_name == "set_reminder":
        return set_reminder(**tool_input)
```

> **EN:**
> The pattern is consistent: check the tool name, call the corresponding function with the provided input, and return the result.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing Multiple Tool Usage
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Let's test with a complex request that requires multiple tools: "Set a reminder for my doctors appointment. Its 177 days after Jan 1st, 2050."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This request forces Claude to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Calculate the date 177 days after January 1st, 2050

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Set a reminder for that calculated date

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude handles this by first explaining what it needs to do, then using the `add_duration_to_datetime` tool to calculate June 27, 2050, and finally calling `set_reminder` with the correct date.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding the Message Flow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Looking at the conversation history reveals how Claude manages multiple tools in a single response. The assistant message contains both a text block explaining the process and a tool use block for the first calculation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After receiving the tool result, Claude continues with another message containing both text and another tool use block for setting the reminder. This demonstrates how Claude can chain multiple tool calls together to complete complex tasks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key Takeaways
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once you have the basic tool infrastructure set up, adding new tools follows a simple three-step process:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add the tool schema to the tools list in `run_conversation`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add a case for the new tool in the `run_tool` function

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Implement the actual tool function

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The framework handles all the message passing, tool result formatting, and conversation flow automatically. This makes it easy to build sophisticated AI assistants that can perform multiple related tasks in sequence.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [001_tools_009.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289185) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The last thing we need to do is add in the Add Duration to DateTime tool and the Set Reminder tool. This is going to be a little bit anti-climactic because last video was rather challenging. This one is going to be really easy, short and straightforward. Turns out I've already put together a lot of the code that we need for this inside of the Tools and Schemas cell. You'll find that I've already got an implementation of add_duration_to_datetime, but together inside of here. And if you scroll down, you'll see I've also got our set_reminder function put together. Now set_reminder doesn't actually set a reminder or anything like that. It's just going to print out a statement that says, hey, we set a reminder at this time with some given content. I've also provided us a add_duration_to_datetime schema and a set_reminder schema.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:41]:** So all we really need to do is pass these two schemas into Claude, and we also need to make sure that if Claude ever asks to use either tool, we call the appropriate tool function. So let's get to it. Should be pretty straightforward. First off, I'm going to find the run_conversation function. Inside of here, I'm going to find the list of tools, and I'm going to add into it, add_duration_to_datetime, schema and the set_reminder schema as well. So now Claude is aware of the existence of these two other tools. Next, all I have to do is go up a little bit here to the run_tool function. So this is the function where we're going to get a tool name and some arguments. All we have to do is find the appropriate tool function call, call it, and return result. So adding into the thing is really easy. Let's add in an if case. So check and see if the tool name is add_duration_to_datetime.

**VI [00:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:34]:** And if it is, we'll return a call to add_duration_to_datetime and **tool_input. I'll then repeat that for the other tool. So the tool name is set_reminder, return set_reminder with **tool_input. And that's it. So as soon as you put together this run_tool function and the run_conversation function, after that initial difficulty, everything around tool use starts to become really easy and straightforward, because adding in additional tools is super simple. Just update run_tool, add in a tool schema, add in an implementation for the actual tool function itself, and that's it. You're all done. So now let's test this out. I'm going to make sure I rerun that cell.

**VI [01:34]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:22]:** I'm going to rerun run_conversation. And then down here at the very bottom, let's update our query. I'm going to ask Claude to set a reminder. And I'm going to say that the reminder needs to be set 177 days after January 1st, 2050. This is definitely going to result in more than one tool call. Claude is going to first have to add_duration_to_datetime, and then set a reminder after that. Let's then run this and see how it does. Claude initially tells us that it needs to figure out 177 days after January 1st. Once it figures that out, it's then going to attempt to set the reminder. Then we see a log statement right here. This log statement is coming from the set_reminder function. Remember, set_reminder doesn't actually do anything, it just prints out the arguments that it's given. And then finally, we get a response from Claude telling us that our appointment has been set on the correct date of Monday, June 27th of 2050.

**VI [02:22]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:10]:** We can also go down to the message conversation history. So once again, we've got the user message, the assistant right here that has a text block. And in addition to the text block, once again, a tool use block. So yet again, we're seeing an example here of a message with multiple different blocks inside of it. We then respond with the tool results. We then get some follow up. And from there, I think you understand the process. All right, so that's it. We have wired in multiple different tools to our notebook. Excellent progress.

**VI [03:10]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
