# 2.9 — Controlling model output
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 2:** Working with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723
- **Bản tiếng Anh nguyên gốc:** [`09-controlling-model-output.en.md`](./09-controlling-model-output.en.md)
- **Video bài giảng:** Video Player - 05 - 009 - Controlling Model Output.mp4
- **File phụ đề (.srt):** [`02-09-controlling-model-output.en.srt`](../../transcripts/02-09-controlling-model-output.en.srt)
- **Tệp đính kèm trên trang bài học:** [004_Controlling_Output_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723), [004_Controlling_Output.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> messages = []
> add_user_message(messages, "Is coffee or tea better for breakfast?")
> add_assistant_message(messages, "Coffee is better because")
>
> chat(messages)
>
> def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
>     params = {
>         "modelId": model_id,
>         "messages": messages,
>         "inferenceConfig": {
>             "temperature": temperature,
>             "stopSequences": stop_sequences
>         },
>     }
>
>     if system:
>         params["system"] = [{"text": system}]
>
>     response = client.converse(**params)
>     return response["output"]["message"]["content"][0]["text"]
> ```

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> This lesson works with Claude Haiku 4.5, the model this course uses. Claude 4.6 and later models return an error when a request ends with a prefilled assistant message. On those models, steer Claude with your prompt or a system prompt, and use structured outputs to get JSON.

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

> Updated setup/model snippet on Claude Academy:
> ```python
> messages = []
> add_user_message(messages, "Is coffee or tea better for breakfast?")
> add_assistant_message(messages, "Coffee is better because")
>
> chat(messages)
>
> def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
>     params = {
>         "modelId": model_id,
>         "messages": messages,
>         "inferenceConfig": {
>             "temperature": temperature,
>             "stopSequences": stop_sequences
>         },
>     }
>
>     if system:
>         params["system"] = [{"text": system}]
>
>     response = client.converse(**params)
>     return response["output"]["message"]["content"][0]["text"]
> ```

**Bản dịch ghi chú cập nhật (VI):** *(Nhập bản dịch tiếng Việt tại đây)*

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Beyond crafting better prompts, there are two powerful techniques for controlling Claude's output: prefilled assistant messages and stop sequences. These methods give you precise control over how Claude responds and when it stops generating text.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prefilled Assistant Messages
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Message prefilling lets you provide the beginning of Claude's response, which strongly influences the direction of its answer. Instead of letting Claude decide how to start its response, you give it a specific opening that steers the conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how it works: you build your normal list of messages with the user's question, but then add an assistant message at the end containing the start of the response you want. When Claude processes this, it sees the assistant message and thinks "I've already started responding to this question, so I should continue from where I left off."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, if you ask "Is tea or coffee better at breakfast?" and prefill with "Coffee is better because", Claude will continue from that point and build a response supporting coffee. The key insight is that Claude will pick up exactly where your prefilled text ends - it won't repeat what you've written.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Let's see this in practice:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
messages = []
add_user_message(messages, "Is coffee or tea better for breakfast?")
add_assistant_message(messages, "Coffee is better because")

chat(messages)
```

> **EN:**
> This returns something like "it has more caffeine." Notice that Claude continues directly from your prefilled text, so you'll need to combine both parts to get the complete response: "Coffee is better because it has more caffeine."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can steer Claude in any direction by changing your prefilled text:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `"Tea is better because"` - pushes toward tea

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `"They are the same because"` - creates a neutral response

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Stop Sequences
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Stop sequences force Claude to end its response immediately when it generates specific text. This is useful when you want to truncate output at a particular point or prevent Claude from continuing past a certain marker.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The concept is straightforward: you provide a list of strings, and as soon as Claude generates any of those strings, it stops and returns whatever it has generated so far. The stop sequence itself is not included in the response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To use stop sequences, you need to modify your chat function to accept them as a parameter:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[]):
    params = {
        "modelId": model_id,
        "messages": messages,
        "inferenceConfig": {
            "temperature": temperature,
            "stopSequences": stop_sequences
        },
    }
```

> **EN:**
> Here's a practical example:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
messages = []
add_user_message(messages, "Count from 1 to 10")

chat(messages, stop_sequences=["5"])
```

> **EN:**
> This returns "1, 2, 3, 4," and stops before including the "5". You can specify multiple stop sequences, and Claude will stop at whichever one it encounters first:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
chat(messages, stop_sequences=["5", "3, 4"])
```

> **EN:**
> Stop sequences are particularly useful for:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Controlling the length of responses

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Stopping at natural breakpoints in structured output

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Preventing Claude from continuing past specific markers or delimiters

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Both techniques give you fine-grained control over Claude's behavior, allowing you to shape responses in ways that simple prompting alone cannot achieve.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [004_Controlling_Output_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [004_Controlling_Output.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276723) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Besides just changing our prompts that we send into Claude, there are two other ways we could strongly influence the output that we get out of it. So in this video, we're going to discuss two techniques. One is pre-filling assistant messages, and second is stop sequences. Let's first take a look at pre-filling assistant messages. Okay, let's imagine that we send Claude some kind of really tough to answer question, something like is tea or coffee better at breakfast. I have absolutely no idea what kind of response Claude would give me. As a matter of fact, let's go over to our Jupyter notebook really quickly and see what kind of response we get in the first place. So back over here, I have created a new notebook, still has all the same code we had previously though, so I'm still making a client, assigning my model ID, and then I define those three helper functions.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:44]:** In the next cell down, I'm going to make a list of messages. I'm going to add in a user message of is coffee or tea better for breakfast. And then let's see what we get with that. So after a brief pause, we're going to get back probably a rather long message because I think Claude has a lot of input on this topic, but you can see right away that it's just not really taking a position per se. So there might be some scenarios where we want to strongly influence Claude one way or another, where we want to kind of direct its output or direct its response in some particular fashion.

**VI [00:44]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:20]:** So one way we could do this is by pre-filling and assistant response. With message pre-filling, we're still going to assemble a list of messages. We're going to put our user prompt inside there, but there's going to be one extra little difference. You and I are going to manually put on an assistant message at the very end, and you and I are going to author the content inside of that assistant message. We're then going to take this list and send it into bedrock. And then in Claude, we can kind of imagine this is what goes on behind the scenes. We can imagine that Claude is going to see that first message and say to itself, "Okay, the user wants to know what I think about coffee versus tea." It's then going to take a look at the second message, which is an assistant message.

**VI [01:20]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:00]:** And because it is an assistant message, Claude is going to say to itself, "Oh, it looks like I already have some thoughts on the situation." So I better continue my final response. I'm going to send back using this as a starter. So Claude is going to essentially use this as the start of its response. Because Claude sees the sentence, "Coffee is better because," that's going to very strongly steer it in the direction of supporting coffee as being better at breakfast. So chances are, Claude is going to give us back a final assistant message that says something like, "It has higher caffeine," which implies talking about coffee. Now, the one very important thing here to distinguish is that whenever we put in this final assistant message right here, Claude is going to assume that that is kind of content that has already been authored, and it's going to continue its response from the very end of the sentence.

**VI [02:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:50]:** So you would kind of expect Claude to give you back a full response like this, where it says, "Coffee is better because it has a higher caffeine," that is not the case. It's going to continue the response from the very end of whatever you pre-filled with. So in other words, this is not really a complete sentence. And if you want to use this, you're probably going to have to go back and kind of stitch together that text right there and that text right there. Okay. This is when you explain it, something is kind of hard to understand, but in practice, it ends up being really easy once you see a demo or two. So let's just go right out some more code and see how this actually works. So back over here, message pre-filling, super simple.

**VI [02:50]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:28]:** All we have to do is say, "Add assistant message," and we'll say, "Coffee is better because," and now when we send this off, Claude is hopefully going to give us something that supports coffee much more strongly than it did previously. So before, it was kind of even on the fence. It said, "Oh yeah, either tea or coffee is fine," but now with message pre-filling, we have very strongly steered it towards preferring coffee. And of course, we could say, "Tea is better because," okay, that works. And then, of course, we could just give it a neutral position. And we could say, "They are the same because," and then we get back the more neutral response that doesn't favor either of them.

**VI [03:28]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:11]:** Now once again, I want you to notice that when we use this message pre-filling, we get back kind of a partial response right here. So it just says, "Both drinks don't have any nutrients." So like I mentioned, when we were looking at the diagram, it's kind of up to you to take whatever your pre-filled response right here was and join it onto the end of the actual response when you're using this technique. So now that we have seen message pre-filling, let's take a look at our other topic for this video, which is stop sequences. Stop sequences are going to force Claude to stop generating a response as soon as it generates some particular string that you provide. So let's imagine that we provide a prompt of count from 1 to 10. And naturally, our expectation would be that we get back 1, 2, 3, 4, 5, all the way up to 10.

**VI [04:11]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:53]:** We could stop the generation early by providing a stop sequence of the string 5. Then internally, whenever Claude generates the string 5, it's going to immediately stop the response and send whatever it has generated already back to us. Again, let's take a look at a quick example of this. Stop sequences are provided as an additional parameter to our con verse function. So I'm going to scroll up a little bit, find where we define chat right here, because that's where we actually call it converse. I'm going to add in an additional optional keyword argument to the chat function itself. I'll call it stop, sequences, and I'll default it to be an empty list . Then inside the inference config dictionary, I will pass in stop sequences like so.

**VI [04:53]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:39]:** I'm then going to make sure that I rerun that cell. Now let's test this out. I'm going to go down to the very bottom of my notebook and make a new cell. I'm going to copy everything out of the previous one just to save a little bit of typing. I'll remove the pre-filled message and then update the user message to say count from 1 to 10. And if I run this as is, I'll expect to get back the full list of, well, 1 to 10. So if we wanted to truncate the response or stop it at a certain point, we could now add in to our chat function a stop sequences keyword argument. That's going to be a list.

**VI [05:39]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:15]:** And inside there, we're going to put in all the different characters that we might want to stop at. They don't have to be individual characters. They could be full words. So I might say stop whenever you print out the character five. And if I now run this, we'll see only one, two, three, four. And you'll notice that it does not include the character five. So five is removed entirely. We can put in as many stop sequences as we want. So I could also put in say three, four, like so. And the response will just be stopped as soon as it sees any of these different sequences.

**VI [06:15]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
