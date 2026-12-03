# 6.4 — Tool schemas
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289174
- **Bản tiếng Anh nguyên gốc:** [`04-tool-schemas.en.md`](./04-tool-schemas.en.md)
- **Video bài giảng:** Video Player - 06 - 004 - Tool Schemas.mp4
- **File phụ đề (.srt):** [`06-04-tool-schemas.en.srt`](../../transcripts/06-04-tool-schemas.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> After writing your tool function, the next step is creating a JSON schema that tells Claude what arguments your function expects and how to use it. This schema acts as documentation that Claude reads to understand when and how to call your tools.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding JSON Schema
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> JSON Schema isn't specific to AI or tool calling - it's a widely-used data validation specification that's been around for years. The AI community adopted it because it's a convenient way to describe function parameters and validate data.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The complete tool specification has three main parts:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - name - The function name (like "get_weather")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - description - What the tool does and when to use it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - input_schema - The actual JSON schema describing the arguments

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Writing Effective Descriptions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The description field is crucial for helping Claude understand your tool. Follow these best practices:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Explain what the tool does, when to use it, and what it returns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Aim for 3-4 sentences

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Provide detailed descriptions for each argument as well

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The input_schema section describes your function's parameters using standard JSON Schema format, including type information and detailed descriptions for each argument.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Easy Way: Let Claude Write Your Schema
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Instead of writing JSON schemas from scratch, you can use Claude itself to generate them. Here's the process:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Copy your tool function

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Go to Claude and ask it to write a JSON schema for tool calling

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Include the Anthropic documentation on tool use as context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Let Claude generate a properly formatted schema following best practices

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The prompt should be something like: "Write a valid JSON schema spec for the purposes of tool calling for this function. Follow the best practices listed in the attached documentation."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementing the Schema in Code
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once Claude generates your schema, copy it into your code file. Use a consistent naming pattern like `function_name_schema` to keep things organized:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
get_current_datetime_schema = {
    "name": "get_current_datetime",
    "description": "Returns the current date and time formatted according to the specified format",
    "input_schema": {
        "type": "object",
        "properties": {
            "date_format": {
                "type": "string",
                "description": "A string specifying the format of the returned datetime. Uses Python's strftime format codes.",
                "default": "%Y-%m-%d %H:%M:%S"
            }
        },
        "required": []
    }
}
```

## Adding Type Safety
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> For better type checking, import and use the `ToolParam` type from the Anthropic library:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
from anthropic.types import ToolParam

get_current_datetime_schema = ToolParam({
    # your schema dictionary here
})
```

> **EN:**
> This isn't strictly necessary for functionality, but it prevents type errors when you use the schema later in your code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The combination of a well-written tool function and a detailed JSON schema gives Claude everything it needs to understand and properly use your tools in conversations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we've got our tool function put together, we are going to move on to step two, which is where we are going to write out a JSON schema. We are going to eventually send all this configuration off to Claude. Claude is going to use it to understand the different tool functions that are available and the different arguments that must be provided to these tool functions as well. The first thing I want you to understand here is exactly what JSON schema is all about. So this entire object you see on the right-hand side, this is not technically a JSON schema per se. Instead, at the very top, there is a name and a description. I'll tell you what those are about in just a little bit. Underneath that, there is a key of input schema. And then assigned to that is that dictionary right there. What I've now highlighted, that is technically what a JSON schema is. So again, let me give you a little bit more background. The idea of JSON schema is not specifically tied to language models or tool calling or anything like that. JSON schema is a data validation specification. So it is a set of rules that can be used to validate any kind of JSON data. So again, it is not specifically tied to language models or tools or anything like that.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:03]:** The language model community decided at some point in time that JSON schema is just a really convenient way of wiring up and handling tool calls. This is a widely understood technology that has been around for many, many years. Now, at this point, I still haven't really explained what the JSON schema spec is all about. So, in total, this thing is used to inform its Claude about the different tools that are available to it. We are going to provide a name for the tool, so in this case it might be GetWeather, and then a description for the tool. This description is meant to tell Claude what the tool does, when to use it, and what kind of data it is going to return. Best practice is to make sure you have a description around three to four sentences long. So even though right here I'm showing only retrieved current weather, in reality, I would definitely want to have a much longer description than this. Then, under this input schema key is going to be the actual JSON schema spec. This is going to describe the different arguments that should be passed into our function. So in this example back over here, if I had a git weather function that received just a location, I would put in input schema with location right here, it needs to be a string, and here's a description of the purpose

**VI [01:03]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:08]:** of that argument. Again, we would want this description of the argument to also be about three to four sentences long, and help Claude understand exactly what this argument controls and how it affects the overall function call. Now, like I mentioned, it might be a little bit intimidating to think that you have to write out all this configuration on your own. Luckily, I've got a trick that is going to help you write out a almost perfect JSON schema spec for every tool you ever put together. So let me show you the trick. First, I'm going to go back over to my editor and I'm going to find our tool function. So for us, it is the get current date time function. I'm then going to take this over to a Claude window. So I'm at Claude.ai here. I'm going to write out a very simple prompt. I'm going to ask Claude to write a valid JSON schema spec for the purposes of tool calling for this function.

**VI [02:08]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:58]:** And then I will also ask Claude to Follow the best practices listed in the attached documentation. Then I'm going to go into put in my tool function, like so. And then here's the real trick. I'm going to go over to the Anthropic API documentation. In the User Guide section, there is a entire page on tool use with Claude. This entire page has a lot of different best practices, and examples of good tool descriptions and bad tool descriptions. So I'm going to just copy all the text here, go back over to my Claude window, paste it in as an attachment and run this. Claude is then going to respond with probably a very strong JSON schema spec. So I'm now going to copy this, take it back over to my editor, and I'm going to paste it in right underneath my existing get current date time function. So I'll say get current date time schema, like so. Now, as a little naming pattern that I like to use here, I'll give my tool function, whatever name I want, and then the schema to match up with it

**VI [02:58]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:02]:** will be underscore schema. So the same name underscore schema. And it makes it a lot easier to keep track of my different schemas. There's one last thing I'm going to do. At the top of the cell, I'm going to add in an import from anthropic.types. I will import tool program. I'm going to take this tool param and wrap it around this entire dictionary. So I'll put in right here, tool param, opening parentheses, and then a closing parentheses down here at the bottom. Adding in this tool param thing is not strictly necessary. In other words, our code is still going to work without it, but it's going to prevent a type error later on when we eventually take this schema and make use of it.

**VI [04:02]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
