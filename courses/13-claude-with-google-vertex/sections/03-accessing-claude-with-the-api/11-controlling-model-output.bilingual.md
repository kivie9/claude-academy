# 3.11 — Controlling model output
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289160
- **Bản tiếng Anh nguyên gốc:** [`11-controlling-model-output.en.md`](./11-controlling-model-output.en.md)
- **Video bài giảng:** Video Player - 03 - 010 - Controlling Model Output.mp4
- **File phụ đề (.srt):** [`03-11-controlling-model-output.en.srt`](../../transcripts/03-11-controlling-model-output.en.srt)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> messages = []
> add_user_message(messages, "Is tea or coffee better at breakfast?")
> add_assistant_message(messages, "Coffee is better because")
> answer = chat(messages)
>
> def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
>     params = {
>         "model": model,
>         "max_tokens": 1000,
>         "messages": messages,
>         "temperature": temperature
>     }
>     if system:
>         params["system"] = system
>     if stop_sequences:
>         params["stop_sequences"] = stop_sequences
>
>     message = client.messages.create(**params)
>     return message.content[0].text
> ```

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.6 and later models return an error when a request ends with a prefilled assistant message. On those models, steer Claude with your prompt or a system prompt, and use structured outputs to get JSON.

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

> Updated setup/model snippet on Claude Academy:
> ```python
> messages = []
> add_user_message(messages, "Is tea or coffee better at breakfast?")
> add_assistant_message(messages, "Coffee is better because")
> answer = chat(messages)
>
> def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
>     params = {
>         "model": model,
>         "max_tokens": 1000,
>         "messages": messages,
>         "temperature": temperature
>     }
>     if system:
>         params["system"] = system
>     if stop_sequences:
>         params["stop_sequences"] = stop_sequences
>
>     message = client.messages.create(**params)
>     return message.content[0].text
> ```

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Beyond crafting better prompts, there are two powerful techniques for controlling Claude's output: prefilled assistant messages and stop sequences. These methods give you precise control over how Claude responds and when it stops generating text.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prefilled Assistant Messages
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Message prefilling lets you provide the beginning of Claude's response, which it will then continue from that starting point. This technique is incredibly useful for steering Claude in a specific direction.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how it works: instead of just sending a user message, you add an assistant message at the end of your message list. Claude sees this assistant message and thinks "I've already started responding to this question, so I should continue from where I left off."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, if you ask "Is tea or coffee better at breakfast?" without prefilling, Claude typically gives a balanced response mentioning both options. But if you add an assistant message saying "Coffee is better because", Claude will continue from there and build a case for coffee.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key thing to understand is that Claude continues from exactly where your prefilled text ends. If you write "Coffee is better because", Claude won't repeat that text - it will pick up right after "because" and complete the thought.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's the code structure:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
messages = []
add_user_message(messages, "Is tea or coffee better at breakfast?")
add_assistant_message(messages, "Coffee is better because")
answer = chat(messages)
```

> **EN:**
> You can steer Claude in any direction using this technique:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Favor coffee: "Coffee is better because"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Favor tea: "Tea is better because"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Take a contrarian stance: "Neither is very good because"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Stop Sequences
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Stop sequences force Claude to end its response as soon as it generates a specific string of characters. This is perfect for controlling the length or endpoint of responses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The concept is straightforward: you provide a list of strings, and when Claude generates any of those strings, it immediately stops and returns whatever it has generated up to that point.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, if you ask Claude to "Count from 1 to 10" with a stop sequence of "5", you'll get:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
add_user_message(messages, "Count from 1 to 10")
answer = chat(messages, stop_sequences=["5"])
```

> **EN:**
> This returns: "1, 2, 3, 4, " - stopping right before the "5" is included in the output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can be more precise with your stop sequences. If you want to avoid the trailing comma and space, use `stop_sequences=[", 5"]` instead. This will give you a cleaner result: "1, 2, 3, 4".

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Stop sequences are particularly useful for:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Limiting list lengths

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Stopping at specific markers or delimiters

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Creating consistent output formats

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Preventing overly long responses

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Both techniques give you fine-grained control over Claude's behavior, allowing you to create more predictable and targeted responses for your applications.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Besides just changing our prompts we send into Claude, there are two other ways we could strongly influence the output that we get out of it. So in this video, we're going to discuss two techniques. One is pre-filling assistant messages, and second is stop sequences. Let's first take a look at pre-filling assistant messages. Okay, let's imagine that we send Claude some kind of really tough to answer question. Something like is tea or coffee better at breakfast? I have absolutely no idea what kind of response Claude would give me. As a matter of fact, let's go over to our Jupyter notebook really quickly and see what kind of response we get in the first place. Back inside of my notebook, I'm creating an empty list of messages. I'm then going to add in a user message with text of is tea or coffee better at breakfast. I then feed in the list of messages to our chat function, and then I'm going to print out the answer that we get back. I'm going to run this. Then, if we take a look at the response, we'll see that Claude is not taking a strong stance one way or the other. Instead, Claude is kind of taking a middle road here and saying, some people like tea and some people like coffee. Overall, this response is absolutely

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:04]:** okay, but there might be some scenarios where we want to direct Claude's response in one direction or another. There might be a scenario where we want to always direct Claude to favoring tea, or another where we want to direct it towards favoring coffee. So one way we could do this is by pre-filling an assistant response. With message pre-filling, we're still going to assemble a list of messages. We're going to put our user prompt inside there, but there's going to be one extra little difference. You and I are going to manually put on an assistant message at the very end, and you and I are going to author the content inside of that assistant message. And then in Claude, we can kind of imagine this is what goes on behind the scenes. We can imagine that Claude is going to see that first message and say to itself, OK, the user wants to know what I think about coffee versus tea. It is then going to take a look at the second message, which is an assistant message. And because it is an assistant message, Claude is going to say to itself, oh, it looks like I already have some thoughts on the situation.

**VI [01:04]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:01]:** So I better continue my final response. I'm going to send back using this as a starter. So Claude is going to essentially use this as the start of its response. Because Claude sees the sentence, coffee is better because that's going to very strongly steer it in the direction of supporting coffee as being better at breakfast. So chances are, Claude is going to give us back a final assistant message that says something like, it has higher caffeine, which implies talking about coffee. Now the one very important thing here to distinguish is that whenever we put in this final assistant message right here, Claude is going to assume that that is kind of content that has already been authored, and it's going to continue its response from the very end of this sentence. So you would kind of expect Claude to give you back a full response like this, where it says coffee is better because it has a higher caffeine, that is not the case.

**VI [02:01]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:52]:** It's going to continue the response from the very end of whatever you pre-filled with. So in other words, this is not really a complete sentence. And if you want to use this, you're probably going to have to go back and kind of stitch together that text right there and that text right there. Okay, this is when you explain it, something that's kind of hard to understand. But in practice, it ends up being really easy once you see a demo or two. So let's just go right out some more code and see how this actually works. So back over here, if you want to steer a Claude in the direction of favoring coffee, right after adding in the user message, we can then add in an assistant message. Pass in our list of messages, and we will then put in our pre-fill here. So I might say something like, coffee is better because, and that's all we have to do. We are now adding in two distinct messages to our initial list of messages and setting those off to Claude. Again, Claude is going to see the assistant message and assume that it authored this content.

**VI [02:52]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:45]:** So the rest of the response we're going to get back is going to be steered towards favoring coffee. Now let's run this and see what kind of response we get back. And there we go. So now Claude has distinctly taken the position of favoring coffee over breakfast, and it justified the earlier text that we wrote in. It justified it by saying coffee gives you an energy boost to start the day. If we wanted to change the direction of Claude towards favoring tea, we could just change coffee to tea, like so, rerun it, and now we'll get some justification on why tea is better. Finally, we could also steer a Claude towards totally different directions. So we could change the assistant message to something like neither is very good because, and now Claude is going to try to justify neither tea nor coffee being very good at breakfast. Now that we have seen message pre-filling, let's take a look at the other topic for this video, which is stop sequences. Stop sequences are going to force Claude to stop generating a response as soon as it generates some particular string that you provide.

**VI [03:45]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:41]:** So let's imagine that we provide a prompt of count from 1 to 10, and naturally our expectation would be that we get back 1, 2, 3, 4, 5 all the way up to 10. We could stop the generation early by providing a stop sequence of the string 5. Then internally, whenever Claude generates the string 5, it's going to immediately stop the response and send whatever it has generated already back to us. Again, let's take a look at a quick example of this. Back inside of my notebook, I'm going to scroll up and find our chat function implementation. I'm going to add in an additional argument to this of stop sequences, and I'll default it to be an empty list. I'm then going to update my parameters dictionary to add in that stop sequences argument. Then I'll go down to the bottom of my notebook where I will add in a new code cell. I'm going to again make an empty list of messages. I'll add a user message to the list and I'll ask Claude to count from 1 to 10. I'll then feed that list into the chat function and print out the answer. So let's run this, and as expected,

**VI [04:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:46]:** we'll probably get back one through 10. Now let's try to cap the sequence at 5. In other words, if Claude ever generates the character 5, I want to immediately stop its response and generate no more text after that. To do so, I could add in a stop sequences list right here. Inside of it, I'll put a string containing 5. Then, if I run the cell, I should see 1, 2, 3, 4, the comma and the space, and then 5 was generated, but because I provided that as a stop sequence, the entire generation is going to end right there, and 5 is not going to be included. If I wanted to clip off that extra space and comma right there, I could add in to my stop sequence, comma space 5, like so. And now if I run this again, I'll get just 1, 2, 3, 4.

**VI [05:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
