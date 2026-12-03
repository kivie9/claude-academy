# 7.6 — Rules of prompt caching
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276785
- **Bản tiếng Anh nguyên gốc:** [`06-rules-of-prompt-caching.en.md`](./06-rules-of-prompt-caching.en.md)
- **Video bài giảng:** Video Player - 10 - 004 - Rules of Prompt Caching.mp4
- **File phụ đề (.srt):** [`07-06-rules-of-prompt-caching.en.srt`](../../transcripts/07-06-rules-of-prompt-caching.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt caching in Claude works by storing the computational work done on messages so it can be reused in follow-up requests. This makes subsequent requests both cheaper and faster to execute, but only when you're repeatedly sending the same content.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The process follows a two-phase pattern: the initial request writes to the cache, and follow-up requests can read from it. The cache only lives for 5 minutes, so this feature is most useful when you're sending the same content repeatedly within a short timeframe.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cache Points
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Prompt caching isn't enabled automatically - you need to manually add cache point message parts to control what gets cached. Cache points tell Claude to cache all the work done for everything before that point in your message.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how you add a cache point to a user message:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
user_message = {
  "role": "user",
  "content": [
    {"text": ""},
    {"cachePoint": {"type": "default"}}
  ]
}
```

> **EN:**
> The key rule is that work done for everything before the cache point will be cached, but anything after the cache point won't be stored in the cache.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How Cache Points Work
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you make an initial request with a cache point, Claude processes all the content and stores the work done up to that cache point. On follow-up requests, if the content before the cache point is identical, Claude reads the previously processed work from cache instead of reprocessing it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The cache will only be used if the content before the cache point is completely identical. Even small changes like adding "Please" to the beginning of your prompt will prevent cache usage, forcing Claude to process everything from scratch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Caching Across Messages
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Cache points can span multiple messages and even include assistant messages. This means you can cache entire conversation histories up to a certain point.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, you might have a conversation with a user message, assistant response, and another user message, with a cache point at the end. All the processing work for that entire conversation thread gets cached and can be reused.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Minimum Content Length
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Content must be at least 1024 tokens long to be cached. This is the sum of all messages and parts you're trying to cache before the cache point.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A simple "Hi there!" message won't meet the 1024 token minimum, so nothing gets cached. But if you repeat "Hi there!" 500 times, that would exceed 1024 tokens and qualify for caching.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cache Point Locations
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Cache points aren't restricted to user messages. You can add them to system prompts and tool definitions, which are actually the most common caching opportunities.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For tool definitions:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
tools = [
  {"toolSpec": add_duration_to_datetime_schema},
  {"toolSpec": get_current_datetime_schema},
  {"cachePoint": {"type": "default"}}
]
```

> **EN:**
> For system prompts:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
system = [
  {"text": "You are a senior software..."},
  {"cachePoint": {"type": "default"}}
]
```

> **EN:**
> These are the most valuable caching opportunities because system prompts and tool lists rarely change between requests, making them perfect candidates for caching.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand the theory, we are going to explore how prompt caching with Claude actually works. The core idea of prompt caching is identical to what we discussed in the last video. We will make an initial request off to Claude. Claude is going to do some processing on that initial message, and then Claude is going to save all that work into a temporary cache. Then if we make a follow-up request at some future point in time, and include the identical exact same message, rather than processing that message all over again, Claude is going to instead look into the cache, find the work that it had already saved, and load it up. Just to be clear, the work that we saved the cache does not persist forever.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:38]:** It is only stored there for five minutes. You're going to find prompt caching is most useful anytime that you are repeatedly sending the same content over to Claude again and again and again, because it really is this kind of two-phase process. We have to make that initial request to write some data into the cache, and then only the follow-up requests are going to be able to take advantage of that work that was done ahead of time. To enable and control prompt caching, we are going to make use of a new type of message part called a cache point. So by default, there is no prompt caching enabled with Claude. We have to add in these additional new types of parts into our different messages. You might recall that we have other types of parts we've already discussed, like a text part and an image part and so on. So this is just yet another type of message part that we're going to need to understand.

**VI [00:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:23]:** When we include a cache point inside of a message, we are telling Claude that we want to cache all the work that is done for all the text up to that point inside of our message. Now that's really confusing to hear in just plain words. So let me as usual show you a quick diagram here. All right, so let's imagine we have an initial request we send off to Claude. We have a text part, then a cache point, and then another text part. As usual, because this is an initial request, Claude is going to go through some amount of work that is done to process the first text part and the second text part. And we're going to visualize that with this box right here and this box right here. Because we put the cache point in between these two parts, everything before this cache point is going to be cached. So in other words, this work right here, it's going to be cached. But everything after the cache point, in other words, this right here is not going to be stored in cache. If we then make a follow up request where that initial text part is identical to the one we had sent previously.

**VI [01:23]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:21]:** So here's that same exact text part right here that is above the cache point, rather than trying to process that chunk of text again, Claude is going to see if it already has something stored inside the cache. In this case, it does. So it's going to reuse this bit right here. Claude is not going to look into the cache to see if it has already processed these other text parts previously, because they are all listed after this cache point. Now a key point to understand here is that the caching system is only going to work if everything before the cache point is identical. So in this case, before the cache point, I have one text part that says exactly summarize this long text and then whatever text we want to summarize.

**VI [02:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:59]:** If we instead made a follow up request, where the text part was slightly different, if it said something like, please summarize this long text. Well, this text part is now different. So Claude would not attempt to use this cached work that it had previously generated. Instead, Claude is going to ignore the cache and generate a new analysis or go through all the work once again on this brand new text part that it has not seen previously. The next thing to understand is that cache points are not limited to just one single message or one single text part. They can use to store work that is done on multiple different messages, multiple different parts, even assistant messages. For example, if we make an initial request like the one you see right here, where we have our cache point all the way down here at the bottom, Claude is going to process all the different text parts across all the messages before it. We're going to get some intermediate work like what you see. And then Claude is going to cache all that over here.

**VI [02:59]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:52]:** Then if we make another follow up message with the exact same text parts across all the different user message, assistant message, user message, we're going to reuse this cache. So here's our follow request. Again, we have everything identical before the cache point. We're going to reuse all that work we had done ahead of time. Before we move on, there are two other very quick ideas I want to share with you around prompt caching. First, there is a minimum amount of content required for Claude to cache its work. There must be at least 1024 tokens worth of content before a cache point in order for Claude to actually cache its work. So in the first example up here, the only content we have before the cache point is a single text message of Haiku. That is definitely not 1024 tokens long.

**VI [03:52]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:37]:** So in this case, that we are not going to write anything to cache. But down here, if I've got Haiku, Haiku, Haiku repeated 500 times or so, that is probably going to be greater than 1024 tokens worth of content. So all the different text parts right here, the result of processing all them is going to be cached, and we can make use of that cache on follow-up requests. The other big item that I want you to be aware of around prompt caching is that we are not limited to just caching message parts. We can also put in cache points on tool definition lists, so the actual list of schemas we pass in, and we can also provide cache points on system prompts as well. So for example, when we pass in a list of tools, the actual tool specs where we write out all that JSON can end up being rather long, and they count towards our token budget for any given request. So when we pass in our list of tools, we might put in all of our different JSON schema specs, and then a cache point right after it.

**VI [04:37]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:31]:** The same thing can be done for a system message as well. We can pass in a text part that includes the actual system prompt that we want to cache, and then right after that a cache point. Now even though I'm tossing this idea of caching the tool schemas and system prompts towards the end of this video, this actually ends up being one of the more common locations where you are going to implement prompt caching. Because in reality, it's rather rare that we are going to change our list of tools or even the system prompt between requests. So because we are going to very often make the same request with the same exact list of tools and system prompt, you're very often going to want to put in cache points.

**VI [05:31]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:08]:** All right, so now that we understand all this theory around prompt caching, it's time to actually get our hands dirty by writing out some code. Let's come back in the next video and test out prompt caching inside of a Jupyter notebook.

**VI [06:08]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
