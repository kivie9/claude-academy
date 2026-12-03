# 7.1 — Extended thinking
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788
- **Bản tiếng Anh nguyên gốc:** [`01-extended-thinking.en.md`](./01-extended-thinking.en.md)
- **Video bài giảng:** Video Player - 10 - 001 - Extended Thinking.mp4
- **File phụ đề (.srt):** [`07-01-extended-thinking.en.srt`](../../transcripts/07-01-extended-thinking.en.srt)
- **Tệp đính kèm trên trang bài học:** [001_thinking_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788), [001_thinking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Extended thinking is Claude's advanced feature that gives the model time to reason through complex problems before generating a final response. Think of it as Claude's internal monologue - you can see how it approaches your problem step by step.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How Extended Thinking Works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you enable extended thinking, Claude's response includes two parts instead of one:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Reasoning Content Part - Claude's internal thinking process

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Text Part - The final response you actually wanted

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The reasoning content shows you exactly how Claude breaks down your problem, what it considers, and how it arrives at its final answer. This transparency can be incredibly valuable for understanding and debugging complex tasks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Trade-offs to Consider
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Extended thinking comes with clear benefits and costs:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Better accuracy on complex tasks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Higher cost - you pay for all thinking tokens

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Increased latency - thinking takes time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key decision point is simple: use your evaluations. If you've already optimized your prompt but still aren't getting the accuracy you need, that's when extended thinking becomes worth considering.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Signature System
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> One important detail you'll notice immediately is the cryptographic signature attached to reasoning content:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This signature ensures you can't modify the thinking text. If you want to include Claude's previous reasoning in a follow-up conversation, the signature verifies the content hasn't been tampered with. This prevents potential safety issues from modified reasoning text.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Redacted Content
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Sometimes Claude's thinking gets flagged by safety systems. When this happens, you'll receive a `redactedContent` field instead of readable thinking text:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The redacted content is encrypted but still functional - you can pass it back to Claude in future conversations without losing context. It's just not readable to you as a developer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To enable extended thinking, you need to modify your API call with two parameters:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
additional_model_fields["thinking"] = {
    "type": "enabled",
    "budget_tokens": thinking_budget
}
```

> **EN:**
> The `thinking_budget` controls how many tokens Claude can spend on reasoning. The minimum is 1024 tokens, but you might need more for complex problems. Like everything else with Claude, use your evaluations to find the right budget for your use case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how the updated chat function looks:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def chat(
    messages,
    system=None,
    temperature=1.0,
    stop_sequences=[],
    tools=None,
    tool_choice="auto",
    text_editor=None,
    thinking=False,
    thinking_budget=1024
):
```

## Testing Your Implementation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When building applications that handle extended thinking, you'll want to test both normal reasoning content and redacted content scenarios. There's actually a special test string that forces Claude to return redacted content - useful for making sure your code handles both cases properly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The most important takeaway about extended thinking is that the decision to use it should always be data-driven. Run your evaluations first, optimize your prompts, and only then consider extended thinking if you need that extra boost in accuracy for complex tasks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [001_thinking_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [001_thinking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's examine one of Claude's more advanced features known as extended thinking. Extended thinking gives Claude time to reason about the user's query before generating a final response. In many chat UIs, this will be displayed as a separate thinking process, which the user can optionally look at to get a better idea of how Claude is approaching their problem. In general, enabling extended thinking will allow Claude to tackle more complex tasks with greater accuracy, but there are some big trade-offs here. You are charged for tokens generated by Claude during the thinking phase, and the phase itself takes some amount of time to complete. So with increased intelligence comes increased cost and there's increased latency as well.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:41]:** Now, a common issue around extended thinking is deciding when to enable it, and the answer to this is really simple. You're going to rely on your prompt evals. So you're going to write out a prompt, you're going to run an eval on it, and if the accuracy is not where you want it to be, and you've already spent some good amount of effort on improving your prompt in the first place, that is when you would want to consider enabling extended thinking. Now, the use of extended thinking is really straightforward. Remember, when we normally use Claude, we send over a user message that might contain a text part, and then we're going to get back an assistant message that contains a text part as well.

**VI [00:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:18]:** When we start to enable extended thinking, the response we get back is going to contain a new part type. And we have not seen before. It's called the reasoning content part. Inside of this part is going to be the text that was generated while Claude was thinking. There's something really interesting about this reasoning content part that I want to show you right away, because you're going to see it really quickly as soon as you start writing out some code and making requests with extended thinking. So this kind of interesting thing is the signature. So on the right hand side, I've got an example of an assistant message that includes a reasoning content part and a text part as well. Inside the reasoning content part, you'll notice that there is something called a signature.

**VI [01:18]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:00]:** The signature is a cryptographic token. Here's what the signature does. If you want to take this message and send it back to Claude as part of the conversation in the future, Claude wants to make sure that you did not modify the text in the reasoning content block in any way. The signature is used to make sure that you did not change that text. That doesn't want you changing that text at all, because it is used very heavily during response generation. And if developers were allowed to modify that text, they could possibly steer Claude in a unsafe direction. There's one other aspect of reasoning content parts kind of related to this idea.

**VI [02:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:36]:** So in some cases, you might get back a reasoning content part that only has a field of redacted content. This occurs whenever Claude generates some thinking text that gets flagged by some internal safety system. The redacted content is the actual thinking text, but in a fully encrypted form. It is provided to you so you can give this full message back to Claude in the future as part of a conversation without Claude losing any context on its previous thinking. To really understand extended thinking, we need to write out a little bit of code. So let's go back over to a Jupyter notebook. I've made a new notebook called 001 thinking. Inside of here, the first thing we need to do is update our chat helper function that we have put together previously.

**VI [02:36]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:15]:** So I'm going to find the chat function right here. And I'm going to begin by updating it to add in some additional keyword arguments. I'm going to pass in a thinking argument and by default, it will be false and a thinking underscore budget of 1024. This thinking budget is the number of tokens that we want to allow Claude to spend on generating its thinking portion of the response. So 1024 means Claude can spend at most 1024 tokens on generating some thinking thoughts ahead of time before it will be forced to finally respond to us in some way.

**VI [03:15]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:51]:** 1024 is the minimum. So this will serve as our default. And if we ever want to give Claude a little bit more allowance and allow it to think longer, we might bump this value up a little bit. The optimal value right here, again, it comes down to your emails. There's really no rule of thumb where I can just say to you, oh, yeah , 1024 is perfect. You have to rely upon your emails to decide upon a budget that is right for your particular application. So now we have added in these keyword arguments. We're going to do a little bit more refactoring, a little bit lower. I'm going to find the if statement of if text editor, so you might recall previously, we added in the ability for Claude to use that text editor tool. And to enable it, we had to create this additional parameter of additional model request fields.

**VI [03:51]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:34]:** To enable thinking, we have to place an additional parameter on this dictionary. So we're going to do a little bit of a refactor here, just so it's easier to use the text editor and thinking separately. Here's what we're going to do. Right above the if statement, I'll make a new dictionary called additional model fields, and we'll start off as empty. Then inside the if statement, I'm going to delete everything from the colon right there of tools to the start of the line. And I'll say additional model request or just no request fields. There we go. And then I will index into this with tools. And I'll set that to the list, like so, so we should have additional model fields.

**VI [04:34]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:16]:** We're looking up tools inside there, and we're going to set that to be this whole list. Then underneath that, I'm going to place a new if statement, and I'll say, if we are enabling thinking, then I want to add into the additional model fields. A thinking property, that's going to be a dictionary with a type of enabled and budget tokens of our thinking budget. And then finally, I'm going to add into this params that we're going to send off to a converse function. I'll say params, additional model request fields. And that's going to be the additional model fields dictionary that we just created a moment ago, and that should do it.

**VI [05:16]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:01]:** So now I'm going to make sure I run that cell. And then if we scroll down a little bit, I already put together a cell for us a little template here, where you can very easily test out thinking, I'm going to add in a query to Claude, and I'll ask it to maybe write a one paragraph guide to rec ursion. And I want to enable thinking. So I'll put in a thinking of true, I'll then run this, print out all the parts, and we'll see what we end up getting. Well, before long, I get my response. And we can very easily see that it does in fact have two separate parts. So here's part one right here. That is our reasoning content part inside of it is going to be the thinking text.

**VI [06:01]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:40]:** So that is giving us a clue as to what Claude is thinking about here. And then we've got our signature, which is going to make sure that we never try to tamper with or change this text right here, in case we ever decide to send this part of the message back to Claude to follow up our conversation. And then we've got the final text or the real guide that was generated down here a little bit lower. Now in some cases, you might want to test out your application and make sure that the code you wrote to handle these responses can handle a reasoning content that has the actual text. And you also want to make sure that it can handle getting a response that has the redacted content as well.

**VI [06:40]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:18]:** So there actually is a way that we can force Claude to give us back a redacted content field just if we want to test out our application and make sure that we can handle this redacted content stuff. To force Claude to give us back some redacted content, we can update our prompt that we're sending in right here to include a very special string, one that I have already written out ahead of time inside of this notebook. So if you scroll up to the very top inside of client setup, you'll notice I put in their thinking test string right here. So that is the magic string. It's even labeled as magic string. If you include this exact string right here inside of your user message, Claude is guaranteed

**VI [07:18]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
