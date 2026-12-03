# 5.8 — Adding multiple tools
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276761
- **Bản tiếng Anh nguyên gốc:** [`08-adding-multiple-tools.en.md`](./08-adding-multiple-tools.en.md)
- **Video bài giảng:** Video Player - 08 - 008 - Adding Multiple Tools.mp4
- **File phụ đề (.srt):** [`05-08-adding-multiple-tools.en.srt`](../../transcripts/05-08-adding-multiple-tools.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we have one tool working, it's time to add the remaining two tools to complete our project: `add_duration_to_datetime` and `set_reminder`. The good news is that once you have the foundation in place, adding new tools is straightforward.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Pre-built Functions and Schemas
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To save time, the implementations for both additional functions are already provided, along with their JSON schema specifications. You can find these in the earlier code cells:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - add_duration_to_datetime - Handles date arithmetic for various time units

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - set_reminder - Creates reminders (currently just prints output, but could be extended to integrate with actual reminder systems)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each function comes with a corresponding JSON schema that defines the expected parameters and their types.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Adding Tools to the Conversation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The first step is to include the new tool schemas in your conversation function. In the `run_conversation` function, add the additional schemas to the tools array:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
tools=[
get_current_datetime_schema,
add_duration_to_datetime_schema,
set_reminder_schema
]
```

## Wiring Up the Tool Functions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Next, you need to update the `run_tool` function to handle the new tool names. Add two additional conditional branches:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def run_tool(tool_name, tool_input):
if tool_name == "get_current_datetime":
return get_current_datetime(**tool_input)
elif tool_name == "set_reminder":
return set_reminder(**tool_input)
elif tool_name == "add_duration_to_datetime":
return add_duration_to_datetime(**tool_input)
else:
raise Exception(f"Unknown tool name: {tool_name}")
```

## Testing the Complete System
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> With all tools connected, you can now test complex workflows that require multiple tool calls. For example, asking Claude to "Set a reminder to go to the doctor. The appointment is in 100 days" will trigger a sequence of operations:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Get today's date using `get_current_datetime`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add 100 days to that date using `add_duration_to_datetime`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Create the reminder using `set_reminder`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude automatically breaks down the request into logical steps and explains its plan before executing each tool call. The output shows the complete workflow, including the calculated future date and confirmation of the reminder being set.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key Takeaway
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once you have the foundational tool use infrastructure in place, adding new tools requires just two simple steps: including the schema in your tools array and adding a case to handle the tool name in your routing function. The initial setup might feel complex, but scaling to multiple tools becomes very manageable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** You might recall that the original goal of this project was to add in three separate tools, and right now we have only done one, just the get current date time. So now in this video, we're going to add in those two remaining tools, add duration to date time and set a reminder. Now I have already provided implementations of these other two functions for you, along with JSON schema specs, just to save us a lot of time with a lot of typing that we would need. So let's take a look at how we would wire up these additional functions along with their accompanying JSON schema specs. Now as a reminder, I've already got these implemented inside of one of the earlier code cells. So right here is add duration to date time. And then if you scroll down a little bit, there is set reminder. All it does is print out the timestamp and some content.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:43]:** So there's not an actual reminder system here, but you can kind of imagine a couple of different ways in which we might implement that. And then underneath that, the existing schema, here is the add duration to date time schema. And then finally, the set reminders schema. So again, all we really have to do is touch a couple of places to add in these schemas and wire the actual tool functions up to our run tools function. So let's get to it. Step one, I'm going to find the run conversation function. Here it is right here, and I'm going to add in those two additional schema that we just saw. So I have add duration to date time schema and set reminder schema.

**VI [00:43]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:27]:** Then in the cell right above it, which is where we have all the tool running code, I will find the run tool function. And we need to add in two additional cases to this if statement to handle the case where Claude asked to use those two additional functions that we were just looking at. So one will be L if tool name is set reminder. And if that's the case, then I'm going to return a call to set reminder. And then L if tool name, add duration to date time. And if that's the case, we will call the appropriate function.

**VI [01:27]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:14]:** And that should be it. So now I'm going to make sure I rerun the cell . I will scroll down. I'll make sure I run run conversation. And now we should be able to test out the entire process of setting a reminder. So I'm going to say set a reminder to go to the doctor. The appointment is in 100 days. And run it. Now I might run into a rate limit here rather quickly, because at present, I have a rather low service quota. But I should at least be able to see a couple of steps here. Notice how right away Claude is giving us a great plan of what it needs to do.

**VI [02:14]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:53]:** So it's going to try to get today's date. And that kind of like happens in between these two messages. We don't see it printed, but it does happen. Then Claude says, I need to add 100 days. So it's going to use the add duration to date time. And then finally, it calls the set reminder function as well. And so we see correctly right here, setting the following reminder for 100 days from my current date. Go to the doctor appointment. And that's it. So as you can see, once we write out all that kind of base code for implementing tool use, adding additional tools is really, really easy and straightforward. It's just that first little bit is a little bit challenging. And I hope you didn't lose your patience with me earlier on inside this module when we had to go over all that different message and part handling stuff.

**VI [02:53]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
