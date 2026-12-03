# 2.5 — System prompts
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 2:** Working with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726
- **Bản tiếng Anh nguyên gốc:** [`05-system-prompts.en.md`](./05-system-prompts.en.md)
- **Video bài giảng:** Video Player - 05 - 005 - System Prompts.mp4
- **File phụ đề (.srt):** [`02-05-system-prompts.en.srt`](../../transcripts/02-05-system-prompts.en.srt)
- **Tệp đính kèm trên trang bài học:** [002_System_Messages.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726), [002_System_Messages_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI chatbots for specific use cases, you need a way to control how the AI responds. System prompts are the key to transforming a general-purpose AI into a specialized assistant that follows specific guidelines and stays on topic.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Problem with User-Level Instructions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You might think the solution is to include all your requirements in the user message itself. For example, telling the AI in each conversation to "mention AWS services" and "don't mention competitors." This approach has serious limitations:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You'd need to anticipate every possible question and edge case

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The instruction list becomes unwieldy and repetitive

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Users see all the internal instructions, making conversations cluttered

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Requirements change based on the specific question being asked

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## System Prompts: A Better Approach
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> System prompts solve this problem by giving Claude a role to play. Instead of listing specific do's and don'ts, you tell Claude to act like a particular type of professional. The AI then responds as that person would naturally respond.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> System prompts provide several key benefits:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude gets guidance on how to respond consistently

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The AI adopts the mindset and constraints of the specified role

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Responses stay focused and on-brand automatically

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You don't need to anticipate every possible scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementing System Prompts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To add a system prompt to your Claude conversation, you pass it as a parameter to the `converse` function:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
system_prompt = """
You are an AWS cloud support specialist. Your job is to answer user queries related
to cloud hosting services on AWS.
"""

response = client.converse(
    modelId=model_id,
    messages=messages,
    system=[{"text": system_prompt}]
)
```

> **EN:**
> The system prompt gets passed as a list containing a dictionary with a "text" key. This tells Claude what role to adopt before it sees any user messages.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Building a Flexible Chat Function
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's a reusable chat function that handles system prompts elegantly:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def chat(messages, system=None):
    params = {"modelId": model_id, "messages": messages}

    if system:
        params["system"] = [{"text": system}]

    response = client.converse(**params)

    return response["output"]["message"]["content"][0]["text"]
```

> **EN:**
> This approach lets you optionally include a system prompt. When no system prompt is provided, Claude responds as its default self. When you include one, Claude adopts that specific role.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## System Prompts in Action
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The difference is immediately apparent when you test the same question with and without a system prompt. Ask "How do I host a Postgres database?" without a system prompt, and you'll get a comprehensive answer covering multiple cloud providers and self-hosting options.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With an AWS support specialist system prompt, the response focuses exclusively on AWS solutions like RDS, Aurora, and EC2-based deployments. No competitors mentioned, and the answer includes AWS-specific setup steps.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Even more impressive is how system prompts handle off-topic questions. Ask for a bread recipe with the AWS specialist prompt active, and Claude politely declines while staying in character:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Important Technical Details
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When working with system prompts, keep these requirements in mind:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - System prompts cannot be empty strings - they must contain at least one character

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The system parameter expects a list of dictionaries with "text" keys

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - System prompts are processed before any user messages in the conversation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You can update the system prompt between conversations, but not mid-conversation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> System prompts give you powerful control over AI behavior without complex rule systems. By assigning Claude a specific professional role, you get consistent, appropriate responses that naturally follow the constraints and expertise of that role.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [002_System_Messages.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [002_System_Messages_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276726) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Earlier on inside this module, we discussed making a web-based chat interface. Now, I want to revisit that example with a little twist. I want to imagine how we could take that example and turn it into a kind of AWS support specialist chatbot. So maybe a user would ask a question like, "How do I host a Postgres database?" Then our answer that we get back should probably satisfy some requirements. So for example, our response we get back and show to the user should probably directly answer the user's question and list out some different ways of hosting Postgres on AWS. It might even want to guide the user through some of those different initial steps. And then finally, it might also want to mention some related AWS services that the user might be interested in.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:41]:** Now, just as much as we want our response to include some content, there's also some kinds of content that our response definitely should not include. So for example, we would not want to see any kind of answer that mentions how to host Postgres with a competitor solution. We would also not really want to see any kind of answers related to questions that are not about cloud services in some way. So if a user asks, "How do I fix my car?" We would probably want our chatbot to very politely refuse to answer that question. Now, we're going to take a look at two different possible ways of implementing a chatbot like this. So a user can ask a question and then get back some answers that follow some specific requirements.

**VI [00:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:20]:** Option number one, which is maybe not the best option, but we'll take a look at it anyways, we could write out a user message that lists all these different requirements. So inside of a user message, we could say, "Make sure that you mention how to host things on AWS." And we could also say, "Do not mention how to host services outside of AWS." And also don't answer questions that are not related to AWS in any way. Now, using option number one would just be really tedious, because we would have to think up of a very comprehensive list of do's and don'ts that would address every possible different question a user might ever ask us.

**VI [01:20]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:56]:** So maybe this isn't the best solution here. Maybe there's a better way we could handle this. With that in mind, let me show you option number two, which is going to be a better way of solving this problem. In option number two, we're going to provide a system prompt to that converse function call. A system prompt is going to provide Claude some guidance on exactly how to respond. And it does so by assigning a role to Claude. By role, I mean to say that we're going to essentially tell Claude to pretend as though it has an actual real life job. So in this case, our system prompt might say, "You are an AWS cloud support specialist." This is going to force Claude to pretend as though it is a real life cloud support specialist.

**VI [01:56]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:35]:** And it's going to attempt to respond in the same way that a real life support specialist would respond. So presumably, a real life specialist would never try to answer with competitor solutions and would probably refuse very politely to answer questions that are not related to cloud services. By just assigning this system prompt, Claude is going to try to do the same thing. It's going to try to respond in the same way that a real life support specialist would respond. Now, the best way to get a hold of system prompts is to write out some code. So let's go back over to our Jupiter notebooks and get a little bit of experience with system prompts. So back over here, I have made a new notebook, but it has pretty much the same code we had previously.

**VI [02:35]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:15]:** So I'm still making a client, a model ID, and then defining those three helper functions. I've also put together another cell here where I'm just asking a very simple question, how do I host a Postgres database? Now, at this point in time, I do not have any system message hooked up whatsoever. So if I run this, I'll expect to see a response come back that's kind of like a general purpose Claude answer. It's going to respond as Claude normally would by giving a really well rounded answer. And it's not going to fulfill some of our big requirements for our chatbot. Namely, if I take a look at the response here, it's probably going to end up mentioning some competitors, which is not really what we want. So one way that we could fix this up is by adding in that system message.

**VI [03:15]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:56]:** For right now, I'm just going to hard code a system message in. And I'll show you how to make this chat function a little bit more reusable after that. So first, inside the chat function, I'm going to add a system prompt right here. And I'm going to copy, paste, and a system prompt just to save a little bit of time. It's just the same thing you saw on that diagram a moment ago. So it just says you are a cloud support specialist, and you just have to answer questions related to cloud hosting. Then to pass this into the converse call, we're going to add in a system keyword right here. It's going to be a list with a dictionary that has text of that system prompt, like so.

**VI [03:56]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:36]:** So now I'm going to rerun that cell to redefine the chat function. And then I'll try to rerun my conversation right here and we'll see how the response gets updated. Hopefully, it's going to respond with some AWS particular Postgres solutions and not mention any competitors. And so that ends up being exactly what we see here. We're going to see the different managed solutions, some self-managed options, and then some initial setup. And then, notably, it's not going to mention anything about any competitors or anything like that. Likewise, we can also try updating our query to something that is not at all about cloud hosting. Now, this doesn't always work, but it usually does.

**VI [04:36]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:13]:** So I'm going to try to ask something like give me a bread recipe. And we'll see what kind of response we get now. So naturally, without the system prompt, we'd expect to get back an actual recipe. But with a system prompt, we get that very polite refusal. Says, OK, I understand what you're going for, but I'm really all about AWS cloud support. So if you have any questions about that, I can help. But otherwise, maybe I can't really answer your question about bread. Let's go back up to that chat function. As I mentioned, I would like to refactor this thing and make it a little bit easier to pass in the system prompt rather than always having it be hard coded as it currently is.

**VI [05:13]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:54]:** Just so you know, if we pass in this system keyword right here, we are required to put in a system prompt that has at least one character inside of it. So if we try to put in an empty string, like so, and then I run this cell and the next one down, I'll end up getting a big error message. It's going to tell me that I provided a system prompt of length zero and must have at least one character inside of it. So to refactor this thing and just make it a little bit easier for us to specify that system prompt, I'm going to copy paste a little bit of code in here just to save us some time. I'm going to replace the chat function like so. So now I'm going to expect to receive a system prompt by default.

**VI [05:54]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:33]:** It will be none. I then make my params object ahead of time. And then if a system prompt is passed in, I'm going to add that in to the system keyword, and I'll pass all those params into the converse function. So now as a quick demonstration of how we can use this updated chat function, I'm going to rerun that cell. I'm going to go down here. And now when I called chat, I can pass in a system of you are a AWS support specialist. And of course, we could really flesh that out. But for right now, let's try it with that and make sure we still get some appropriate output here.

**VI [06:33]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:11]:** Namely, should not really give any good output for still the give me a bread recipe. And it looks like, yep, we definitely get back some good output.

**VI [07:11]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
