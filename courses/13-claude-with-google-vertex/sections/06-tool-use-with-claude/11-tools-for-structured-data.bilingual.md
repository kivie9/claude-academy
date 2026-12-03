# 6.11 — Tools for structured data
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289181
- **Bản tiếng Anh nguyên gốc:** [`11-tools-for-structured-data.en.md`](./11-tools-for-structured-data.en.md)
- **Video bài giảng:** Video Player - 06 - 011 - Tools for Structured Data.mp4
- **File phụ đề (.srt):** [`06-11-tools-for-structured-data.en.srt`](../../transcripts/06-11-tools-for-structured-data.en.srt)
- **Tệp đính kèm trên trang bài học:** [002_structured_data_completed.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181), [002_structured_data.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> article_summary_schema = {
>     "name": "article_summary",
>     "description": "Extracts structured data from articles",
>     "input_schema": {
>         "type": "object",
>         "properties": {
>             "title": {"type": "string"},
>             "author": {"type": "string"},
>             "key_insights": {
>                 "type": "array",
>                 "items": {"type": "string"}
>             }
>         }
>     }
> }
>
> response = chat(
>     messages,
>     tools=[article_summary_schema],
>     tool_choice={"type": "tool", "name": "article_summary"}
> )
> ```

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> This lesson works with Claude Haiku 4.5, the model this course uses. Some newer models, including Claude Opus 5.5 and Claude Sonnet 5.5, return an error when you force a tool. See Forcing tool use for what to use instead.

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

> Updated setup/model snippet on Claude Academy:
> ```python
> article_summary_schema = {
>     "name": "article_summary",
>     "description": "Extracts structured data from articles",
>     "input_schema": {
>         "type": "object",
>         "properties": {
>             "title": {"type": "string"},
>             "author": {"type": "string"},
>             "key_insights": {
>                 "type": "array",
>                 "items": {"type": "string"}
>             }
>         }
>     }
> }
>
> response = chat(
>     messages,
>     tools=[article_summary_schema],
>     tool_choice={"type": "tool", "name": "article_summary"}
> )
> ```

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you need structured data from Claude, you have two main approaches: prompt-based techniques using message prefills and stop sequences, or a more robust method using tools. While the prompt-based approach is simpler to set up, tools provide more reliable output at the cost of additional complexity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Tools for Structured Data
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The tool-based approach works by creating a JSON schema that defines the exact structure of data you want to extract. Instead of hoping Claude formats its response correctly, you're essentially giving Claude a function to call with specific parameters that match your desired output structure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how the process works:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Write a schema that describes the structure of data you're looking for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Force Claude to use a tool with the `tool_choice` parameter

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Extract the structured data from the tool use response

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - No need to provide a follow-up response - you're done once you get the data

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, if you want to extract a financial balance and key insights from a statement, your schema would define those as an integer and array of strings respectively.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Controlling Tool Use
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A critical part of this technique is ensuring Claude actually calls your tool. You can control this behavior using the `tool_choice` parameter:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `{"type": "auto"}` - Model decides if it needs to use a tool (default)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `{"type": "any"}` - Model must use a tool, but can choose which one

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `{"type": "tool", "name": "TOOL_NAME"}` - Model must use the specified tool

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For structured data extraction, you'll typically want the third option to guarantee Claude calls your specific schema tool.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementation Example
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Let's say you want to extract a title, author, and key insights from an article. First, you'd create a tool schema:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
article_summary_schema = {
    "name": "article_summary",
    "description": "Extracts structured data from articles",
    "input_schema": {
        "type": "object",
        "properties": {
            "title": {"type": "string"},
            "author": {"type": "string"},
            "key_insights": {
                "type": "array",
                "items": {"type": "string"}
            }
        }
    }
}
```

> **EN:**
> Then you'd call Claude with the tool and force its use:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
response = chat(
    messages,
    tools=[article_summary_schema],
    tool_choice={"type": "tool", "name": "article_summary"}
)
```

> **EN:**
> The response will contain a tool use block with your structured data in the `input` field. You can access it directly:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
structured_data = response.content[0].input
```

## When to Use Each Approach
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Choose prompt-based structured output when you need something quick and simple. Use tools when you need guaranteed reliability and can handle the extra setup complexity. Both techniques are valuable depending on your specific use case and requirements.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [002_structured_data_completed.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [002_structured_data.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Earlier on inside this course, we spoke about how to get structured output from Claude by using some clever techniques. In particular, we discussed using a message pre-fill and stop sequences, along with a carefully structured prompt in order to get some JSON out of Claude. Now, this definitely worked well, and it was very easy to set up, but we can get some more reliable output by a very clever use of tools. So we're going to take a look at how we can implement structured output using tools alone without having to worry about any message prefilling or stop sequences. Now, I anticipate one of your very first questions is going to be, why did we learn about this style of structured output when we could have just used tools all along?

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:39]:** Well, the answer is very simple. Using tools for structured output is a lot more set up. There's a lot more complexity. So having both these abilities of getting structured data at your disposal is really valuable because in some scenarios, you might want to just make use of this prompt based structured output. In other scenarios, you might want to make use of tools. All right, so let's take a look at how we can make use of tools to generate structured data. Now, as I just mentioned, this is an alternate method of extracting structured data, primarily JSON, out of some data source. This is more reliable than past techniques we took a look at, but again, much more complex to set up. The general idea here is that we are going to write out a JSON schema spec for a tool whose inputs are going to be the structure of data that we are looking for. So back over here a moment ago, when we looked at this prompt, we can imagine that we were asking Claude to take a look at a financial statement and extract a balance that was an integer and a list of key insights that was going to be a list of strings.

**VI [00:39]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:36]:** So if we wanted to approach this using tool-based structured outputs, we would write out a JSON schema spec where the inputs would be a balance that's going to be an integer and key insights that's going to be a list of strings. Then we're going to feed this JSON schema spec into Claude along with the financial data that we might want to get some information out of. Now, at this point, let me show you a diagram of the flow because it's a lot easier to understand in diagram format. Okay, so just as before, we are going to write out a reasonable prompt for Claude. So we might say, analyze a filing financial statement and then call some provided tool. Along with this prompt, with all the statement data inside of it, we'll also provide that schema. So that's going to go off to Claude. Claude is going to take a look at the prompt.

**VI [01:36]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:21]:** It's going to see the tool that is available to it and it's going to say, ah, fantastic. I will call this financial analysis tool and I'll make sure that I provide arguments that match this structure right here. So Claude is then going to respond back to us with a tool use block. Inside that block, it's going to ask to call the financial analysis tool. And the input to it is going to be the exact input that we specified inside of this financial analysis schema. So we will get back a balance that's an integer and key insights that's a list of strengths. Once we've got that data, we are all done. So unlike usual tool calls where we would usually respond with a tool-result block, we don't have to do that here because our only goal was to get the extracted JSON right here. That's it. So once we get the assisted message in response, we kind of just say to Claude, thanks to the JSON, we're done and we're not going to make any more follow-up requests. The last thing I want to mention is that a critical part of this technique is to make sure that Claude calls the tool that we have provided to it. To force Claude to call a specific tool, we can provide a tool choice parameter when we call the clientmessages.create function. Specifically,

**VI [02:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:26]:** we can provide a tool choice that is a dictionary with a type of tool and the name of the tool that we want to force Claude to call. So in this case, if we provide a schema that has a name of analyze financial statement, we would put in analyze financial statement right there like so. Now that we've got an idea of how all this works, let's go back over to our notebook and get some hands-on experience. Back over here, I'm inside of a new notebook called 002 Structured Data, and it should be attached to this lecture. It has all the same code as the previous notebook we were working on. The only difference is I added in this additional cell down here at the bottom. This cell is going to ask Claude to write a one paragraph scholarly article about computer science and to include a title and author name.

**VI [03:26]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:08]:** I'm going to run this really quick and just take a look at the generated article. This article has a title and author name, and then some text to go along with it. So I want to try to extract some JSON data out of this text. In particular, I want to extract the title as a string, the author as a string, and then I want to extract a list of strings that contain some key insights out of the article. To do so, we are going to write out a schema definition for a new tool. Our schema is going to make it clear to Claude that in order to call that tool, it must provide arguments of a title that's a string, an author that's a string, and then a list of key insights. There are going to be a list of strings as well. And remember, the easiest way to put together a new tool definition is to make use of Claude itself. So I once again have opened up my browser. I've got the documentation open on tool use right here. I'm going to again just copy the page.

**VI [04:08]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:00]:** I'm going to ask Claude to write out a tool schema for a function named Article Summary. And this function should be called with a title, this is string, an author that is a string, and a list of key insights. I'm going to paste in the documentation and run this. In response, I'll get back my article summary tool definition. So I'm now going to copy this, take it back over to my notebook. I'm going to go up to the cell that has all of our other tools and schemas. I'm going to paste it in here and I'm going to call it article summary schema. There we go. I'll make sure I run that cell as well. The next thing I would like to do is update our chat function implementation.

**VI [05:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:38]:** So in the cell right above, helper functions, I'll find the chat function. Remember that a key aspect of this JSON extraction operation is ensuring that Claude always calls your specific tool that you have made. So we want to make sure that our chat function can take in a tool choice argument, and that the tool choice will be passed on through to our actual client messages create function call. So back over here, I'm going to add in yet another argument of tool choice. And again, I'll default it to be none. We're then going to set it up in the same way that we set up tools right here. So if a tool choice is provided, then params.tool_choice is going to be tool_choice. I'll make sure I run this cell as well. And I think we have everything we need to do a little test here. At the very bottom of my notebook, I'm going to add in a new cell. So down here, I'll add in messages. I'll add a user message.

**VI [05:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:33]:** And I want to add in the text that we just got back from the previous cell's response right here. So I'm going to add in some text from message, response. So that's going to take all the text out of this response and add in as a plain user message. I'm going to call chat with a list of messages. Then we need to provide our list of tools, which is going to be just the article summary. schema. And then finally, we want to force Claude to call that particular tool. So we'll put in a tool choice, which will be a dictionary with a type of tool and a name of article _summary. And then I'm going to save this file just to reformat the code. There we go. That looks a little bit better. All right, let's now run this and see what we get back. Inside of the response message, we have a tool use block that has a inputs as usual. And the inputs here is going to be a dictionary with all the data that we asked for.

**VI [06:33]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:32]:** So there is a title, there is an author, and then key insights, which is going to be a list of different strings. So if we wanted to just access that data alone, we could assign the results of calling chat to response and then print out response. content[0].input like so. So let me run this again and now we've got our structured data.

**VI [07:32]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
