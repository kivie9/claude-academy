# 5.6 — Sending tool results
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276760
- **Bản tiếng Anh nguyên gốc:** [`06-sending-tool-results.en.md`](./06-sending-tool-results.en.md)
- **Video bài giảng:** Video Player - 08 - 006 - Sending Tool Results.mp4
- **File phụ đề (.srt):** [`05-06-sending-tool-results.en.srt`](../../transcripts/05-06-sending-tool-results.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now we're at the final step of the tool use workflow. After running our tools and getting the results, we need to send everything back to Claude so it can provide a complete response to the user.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The process is straightforward: take all the tool result parts we generated, package them into a user message, and send the entire conversation history back to Claude along with the original tool schemas.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Adding the Assistant Message
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> First, we need to make sure our conversation history is complete. After Claude's initial response with the tool use request, we need to add that response to our message history using `add_assistant_message()`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This ensures we have the complete conversation flow: user question → assistant tool request → tool results → final assistant response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Running Tools and Creating Tool Results
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The `run_tools()` function processes all the tool use requests from Claude's response and creates properly formatted tool result parts. Each tool result includes:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The tool use ID (matching the original request)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The actual output from running the tool

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A status indicating success or error

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The function handles both successful tool executions and errors gracefully, wrapping everything in the correct JSON structure that Claude expects.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Adding Tool Results to the Conversation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once we have our tool results, we add them to the conversation using `add_user_message()`:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
add_user_message(messages, run_tools(parts))
```

> **EN:**
> This creates a user message containing all the tool result parts. The conversation now has the complete back-and-forth needed for Claude to provide a final response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Final Call to Claude
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The last step is sending everything back to Claude. This requires two important elements:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The complete message history (user → assistant → user)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The original tool schemas

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
text, parts = chat(messages, tools=[get_current_datetime_schema])
```

> **EN:**
> Including the tool schemas is crucial. Without them, Claude would be confused about the tool references in the conversation history and wouldn't understand what `get_current_datetime` actually does.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Success
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When everything works correctly, Claude receives the tool results and can provide a complete, informed response. In our example, Claude successfully retrieved the current time and formatted it in a natural response: "The current date and time is 2025-04-03, 12:54:00."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This demonstrates that our tool integration is working properly. While Claude knows the current date, it doesn't have access to real-time information like the exact current time - which is exactly what our tool provided.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The complete tool use cycle is now working: Claude requests a tool, we execute it, return the results, and Claude incorporates that information into its final response to the user.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** On to the very last step. We are going to take that list of tool result parts that we just generated, add them all into a user message, and then take the entire conversation history and send it all off to Claude. So let's go back over to our notebooks and test this out really quickly. First, I'm going to scroll up to the cell right above. Now right up here, we called chat, and we got our list of parts, but we never actually added them into our message history. So in other words, right now, we do not have this part of the conversation inside of our list of messages. So I'm going to fix that really quickly. I will add in a add assistant message and put in the big list of parts.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:41]:** I'm then going to rerun that cell. Okay, next up, I'm going to go down. In the cell that we were just working in a moment ago, we had a call to run tools. Now it's totally fine to leave that in there, but I only have it in there for debug purposes. So I'm going to remove that call just to clean up my code in here. And then underneath, I'm going to take a look at messages and just to verify that I do in fact, have the original user message along with the follow-up assistant that has the tool use request. And there it is right there. So that definitely looks good. Next up, I'm going to add in a new code cell and call add user message.

**VI [00:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:21]:** And to my list of messages, I'm going to pass in run tools with all the parts we got out of our initial response. So this is where we are going to run all those individual tools. And it's going to generate our list of tool result parts. And we're going to add those all into our conversation history inside of a user message. So once again, I'm going to run the cell and print out messages. So now I should see I've got my user, the assistant and user. And inside the assistant, I have my tool use requests. And inside the user message, I have my tool result responses. So now the very last thing we have to do is just take this list of messages and send it all off to Claude.

**VI [01:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:01]:** So I'm going to add one more cell down here. And I'll get text and parts from calling chat with messages. And when we do this follow-up, we do have to include all the original tool schemas as well. If we don't include those tool schemas, Claude will end up being really confused and say, hey, wait a minute, I tried to call some tool named getCurrentDateTime, but where's the actual definition for that? So we need to make sure that we include that same list of schemas. So in other words, this right here. I'm going to copy that and just make sure that I added in. And then finally, I will print out text and run this and we'll see what we get.

**VI [02:01]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:44]:** And hey, it worked. So I was able to print out the current date and time. Now, as we said at the very start of the series of videos, well, Claude already knows the current date, but it doesn't know the time. And so this is evidence that our tool is working absolutely correctly. We are 100% getting our time in there.

**VI [02:44]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
