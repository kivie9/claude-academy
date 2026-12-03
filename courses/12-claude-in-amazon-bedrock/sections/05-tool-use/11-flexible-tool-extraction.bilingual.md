# 5.11 — Flexible tool extraction
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276763
- **Bản tiếng Anh nguyên gốc:** [`11-flexible-tool-extraction.en.md`](./11-flexible-tool-extraction.en.md)
- **Video bài giảng:** Video Player - 08 - 011 - Flexible Tool Extraction.mp4
- **File phụ đề (.srt):** [`05-11-flexible-tool-extraction.en.srt`](../../transcripts/05-11-flexible-tool-extraction.en.srt)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> Analyze the article below and extract key data. Then call the to_json tool.
>
> <article_text>
> {result["text"]}
> </article_text>
>
> When you call to_json, pass in the following structure:
> {{
>     "title": str # title of the article,
>     "author": str # author of the article,
>     "topics": List[str] # List of topics mentioned in the article
> }}
>
> flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
> ```

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> This lesson works with Claude Haiku 4.5, the model this course uses. Some newer models, including Claude Opus 5.5 and Claude Sonnet 5.5, return an error when you force a tool. See Forcing tool use for what to use instead.

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

> Updated setup/model snippet on Claude Academy:
> ```python
> Analyze the article below and extract key data. Then call the to_json tool.
>
> <article_text>
> {result["text"]}
> </article_text>
>
> When you call to_json, pass in the following structure:
> {{
>     "title": str # title of the article,
>     "author": str # author of the article,
>     "topics": List[str] # List of topics mentioned in the article
> }}
>
> flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
> ```

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Writing detailed JSON schemas for structured data extraction can be a real pain point when working with AI tools. There's a clever workaround that lets you specify your desired data structure directly in your prompt instead of creating complex schemas.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Flexible Schema Approach
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Instead of writing a detailed schema for every data extraction task, you can create one generic tool called `to_json` that accepts any object structure. The key is setting the input schema to allow additional properties, then specifying your exact requirements in the prompt itself.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This approach removes a major pain point - constantly writing and managing large JSON schemas. The results won't be quite as good as a dedicated schema, but you'll still get high-quality JSON output with much less setup work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How It Works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The process is straightforward:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Create a single flexible schema that accepts any object structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - In your prompt, specify exactly what data structure you want

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Tell Claude to call the `to_json` tool with your specified structure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use `tool_choice` to force Claude to use your tool

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Setting Up the Prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When writing your prompt, be very explicit about the structure you want. Here's an example of how to structure your request:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
Analyze the article below and extract key data. Then call the to_json tool.

<article_text>
{result["text"]}
</article_text>

When you call to_json, pass in the following structure:
{{
"title": str # title of the article,
"author": str # author of the article,
"topics": List[str] # List of topics mentioned in the article
}}
```

## Making the API Call
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The API call uses the flexible schema and forces tool usage:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
```

## Easy Structure Changes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The real advantage becomes clear when you need to modify your data structure. Instead of rewriting an entire schema, you simply update your prompt. Want to add a field for the number of topics? Just add one line:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
"num_topics": int # Number of topics mentioned
```

> **EN:**
> That's it - no schema modifications needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When to Use Each Approach
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The flexible schema approach works great for:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Rapid prototyping and experimentation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Simple data extraction tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Situations where you frequently change data requirements

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Stick with dedicated schemas for:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Critical production data extraction tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Complex nested data structures

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - When you need the highest possible accuracy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The flexible approach gives you about 90% of the quality with 10% of the setup work, making it perfect for most use cases where you need structured data extraction without the schema management overhead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Without a doubt, the number one downside to making use of tools for structured data extraction is having to write and manage these really big JSON schemas. So in this video, I'm going to show you a little trick to alleviate that pain. So here's what we're going to do. We are going to make one single schema with a name of something like to JSON. And then we will tell Claude that the inputs to it is going to be an object that has as many properties as Claude wants to add. Then inside of our prompt, we will write out the actual structure that we want. So the actual listing of different properties that we expect and the different types. And then we will tell Claude to call this tool and pass in some argument that follows the structure that we listed out in our prompt. Now yet again, this is another scenario we're taking a look at an example is the easiest way to understand what's going on. So let's go through a quick example. All right, so back over here, I want to again scroll up a little bit and find that section with tool schemas.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:56]:** Inside of here is the article detail schema, which we already used. And if you scroll down, you will find to JSON schema, which has all the same properties and description as what you just saw in that diagram a moment to go. So we're going to make use of this schema as a flexible way of getting any kind of structure of data out of Claude. All right, so I will once again go down to the very bottom of the file and we're going to start in a brand new cell. I will then make my list of messages, add a user message. And to save time as usual, I'm going to do a little bit of copy past ing from the cell above. So I'll go just right here and take that F string, go back down and put it right there.

**VI [00:56]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:39]:** I'm then going to update the prompt to tell Claude to call the to JSON tool. And then underneath article text, I'm going to be very clear with Claude and tell it exactly how to call that tool. So I'll say something to the effect of when you call to JSON, pass in the following structure. And then I will list out all the different properties that we need. Now notice we are in an F string here, so we need to use escape curly braces, which means we just need to double them up. And then I will list out the title. And I'll put in a little comment here. So I'll say it should be a string. And this is going to be the title of the article. I'll copy that and replace with author. And then topics will be a list of strings and say a list of topics mentioned in the article. Okay, so there is our user message.

**VI [01:39]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:38]:** So now we are going to call Claude, we will get some flexible result. Just to distinguish from our earlier result variables, we declared early inside of this file. We'll call chat, pass in our messages. And then we do need to provide our list of tools. Don't forget about that. So we want to use our to JSON schema. And we want to force a tool use here. So we'll pass in a tool choice. And we want to use the tool that is named to JSON. All right, let's run this and see how we do. So I'll print out flexible results. And now once again, there's our results. So we've got our input with a title, author, and then our list of topics. And so you can see right away that life is a lot easier when we are making use of this style of tool based extraction, because now if we need to change the structure of data coming out, all we have to do is make a very simple edit inside of this prompt. So if I also want to get maybe the number topics about just numb topics,

**VI [02:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:44]:** let's make that an integer and say number of topics mentioned. And that's all we have to do. So I'd rerun that. Once it's done, we can print out flexible results again. And now we should see number of topics listed as well. All right, so again, this is a much, much more easy way of specifying the exact structure of the data that you want when you're making use of tool based extraction. The one downside here is that your results in general are not going to be quite as good as writing out a dedicated schema. But you're still going to get JSON. And it's still going to be high quality JSON. Just at some extreme levels, you might notice that you're not getting quite as nice a structure as you might expect. So if you are writing a very critical data extraction task, you might want to go with the more hard coded structure, which we saw back over here, where you specifically list out all the different properties you expect to see inside of a schema like this.

**VI [03:44]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
