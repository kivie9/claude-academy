# 5.3 — JSON Schema for tools
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276758
- **Bản tiếng Anh nguyên gốc:** [`03-json-schema-for-tools.en.md`](./03-json-schema-for-tools.en.md)
- **Video bài giảng:** Video Player - 08 - 003 - JSON Schema for Tools.mp4
- **File phụ đề (.srt):** [`05-03-json-schema-for-tools.en.srt`](../../transcripts/05-03-json-schema-for-tools.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> After creating your tool function, the next step is writing a JSON schema to describe it. This schema tells Claude what arguments your function expects and how to use it properly. While the configuration might look intimidating at first, it's actually straightforward once you understand the process.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding JSON Schema
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> JSON Schema isn't something invented just for AI tools - it's been around for years as a standard way to validate data. The schema has two main parts: the name and description at the top (which help Claude understand when to use the tool), and the actual schema that describes the function's arguments.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The top section contains the tool's name and description, which helps Claude understand when to use it. The bottom section is the actual schema that describes your function's arguments in detail.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Creating a JSON Schema: Step-by-Step
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's the simplest way to create a JSON schema for any function:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 1: Write a Dictionary with Sample Data
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Take your function and create a dictionary of all keyword arguments with sample data. For example, if you have a function like this:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def process_data(ids, profile, primary_id, value):
pass
```

> **EN:**
> Create a dictionary with sample values:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 2: Convert to JSON
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Convert your Python dictionary to proper JSON format. The main difference is changing Python's `True` to JSON's `true`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 3: Use an Online Converter
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Search for "JSON to JSON Schema converter" and use one of the many free online tools. Paste your JSON data and let it generate the schema automatically.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The tool will analyze your sample data and create a proper schema structure. Remove any `$schema` declarations from the output - you don't need them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 4: Add Descriptions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The most important step is adding detailed descriptions to each property. These descriptions help Claude understand exactly what each argument does and how to use it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Writing Good Descriptions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When writing descriptions for your tools and properties, follow these best practices:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Explain what the tool does, when to use it, and what it returns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Aim for 3-4 sentences in your tool description

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Provide super detailed descriptions for each property

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - If you're stuck, paste your function into Claude and ask it to write descriptions for you

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's an example of a well-described tool schema:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Notice how the description clearly explains what the weather tool does, when to use it, what data it returns, and provides specific examples of valid location formats.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Putting It All Together
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Your final JSON schema should look something like this structure, with the `toolSpec` containing the name, description, and `inputSchema` with the detailed argument specifications:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The schema acts as a contract between your code and Claude, ensuring that when Claude decides to use your tool, it knows exactly what information to provide and in what format. This clear communication is what makes tool use reliable and effective.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Once we have created our tool function, we're going to move on to the next step, which is to write a JSON schema. This JSON schema is going to be used to describe our tool function, or more specifically, the arguments that the function expects to receive. Now , the JSON schema is going to eventually be sent in our request off to Claude, and it's going to help Claude understand how to make use of the function we just wrote. Now, I know that when you look at all this configuration on the right hand side, it looks really intimidating. And this probably is one of the most challenging aspects in general of tool use, because this just looks like a huge blob of configuration that you have to write out. So let me give you a couple of notes here to help you understand what this is really doing for us. The first thing to understand is that JSON schema is not just specific to tool use or LLMs. In other words, this was not something that was just invented yesterday, just to facilitate tool use. JSON schema has been around for a very long time. It is a general purpose technique for data validation. There are two main areas to this big configuration object that I want to draw your attention to. At the top, there's the name and the description.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:04]:** We're going to come back to those in just a moment. For right now, I think the more confusing part is this JSON object right here. So I want to focus on this thing for just a little bit and make sure it's super clear how you put this thing together. The easiest way to understand this is to go through a example with a rather complex function. So let's imagine that we need to make one of these JSON schema specs for a function like this, process data. Now process data takes in four different arguments, ID is profile, primary ID and value. And based upon the example call, each one is going to take in a different type of data. So to turn this into a JSON schema that we can use back inside this larger structure, so basically whatever we want to put right here, here's exactly what we're going to do. I'm going to show you the simplest way of doing this.

**VI [01:04]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:48]:** Step one, we're going to take our function and specifically the arguments. And we're going to write out a dictionary of all the keyword arguments with sample data for each one. So in this case, process data is going to take an ID's profile, primary ID and value. So I want to make a dictionary with exactly those keys. And I will provide some expected sample data for each of those different arguments. So IDs would presumably be listed numbers. I have a dictionary here, a string and a number. In step two, we're going to take that dictionary and convert it to JSON. Now I know it already looks like JSON, but there's one very important distinction. This is a capital T true, which is used in Python and JSON, it would be a lowercase T. So that's really the only conversion step you have to do, but it is important for the next step. So in step three, go off to Google, I'm not kidding here, go off to Google and search for JSON to JSON schema converter. There's a ton of different tools out there like this.

**VI [01:48]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:48]:** These different tools allow you to paste in some JSON data. And based upon the values in that data, it will automatically generate a schema for you. So I'm going to paste in that dictionary that we just created and turned into JSON. Then I'm going to convert this thing. And now I've got exactly what I need to put into my tool schema. So this is the exact object I would want to use right here with one exception, we do not need that dollar sign schema statement. So I would delete that right there. Finally, step four, we're going to take that output, and we're going to add a description to each property. So inside of this properties object right here, I 've got a property of ID, primary ID, and the other two that I'm just not listing on this particular diagram.

**VI [02:48]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:30]:** For each of these, I'm going to add in a description to describe exactly what this property or this argument into the function is supposed to do. So for example, if we go back to the example of the get weather spec that I had over here, you'll notice that the JSON schema, which is that section right there, the function get weather is expected to receive a location argument. It has to be a string. And then we provide a very descriptive or very detailed description of exactly what this argument does, and exactly how it fits into the overall tool use. When you are writing out these individual property descriptions, and the overall description for the tool itself, there's a couple of best practices that you really should follow. First, in the overall tool description at the very top, be sure to explain exactly what the tool does, when Claude should use it, and what kind of data it returns. We want our tool descriptions to be three to four sentences long, ideally. If you can't think of enough text to write out, remember, you can always just take your function. So for example,

**VI [03:30]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:31]:** this right here, copy paste it directly into Claude, and ask it to write out a description for each the arguments to the function for you. Now, if you want to, go ahead and try to write out your own JSON schema for the get current date time function. If you don't want to put this together, that's totally fine. I've already written out a schema for you in the cell right above. So if you expand that one and scroll down a little bit, you will see that there is a get current date time schema. And if you want to take a look at it to get a better idea of how I structure this thing and the description of the overall tool, and some of the different arguments. All right, so that is our second step. We wrote out a JSON schema. So now the next thing we need to do is call Claude and include the schema with it. So Claude understands that this tool is available for use.

**VI [04:31]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
