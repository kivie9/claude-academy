# 5.1 — Teaching
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production-Grade Prompting, Agents & Tool Use · **Chương 5:** Streaming Responses
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-grade-prompting-agents-tool-use/486743/scorm/3k33sihfb1tww
- **Bản tiếng Anh nguyên gốc:** [`01-teaching.en.md`](./01-teaching.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> TeachingStreaming Responses·16 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Streaming responses and handling partial output without corrupting state
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Every request so far has waited for the whole response to arrive before doing anything with it. That's fine, until the response is long, or a user is sitting there staring at a blank screen. Streaming sends the response in pieces, sending them along as the model generates them. That makes things feel faster, but it also gives your code a new job: now you are tasked with assembling the final content yourself based on the series of outputs, and you need to be prepared if the series stops early.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What streaming changes about the response
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> In a non-streamed request, the API hands you one complete message with every content block, fully formed. In a streamed request, the API instead sends a series of events that describe the message as it's being built. Your code listens to that series and reassembles the blocks. The message you end up with is identical to what a non-streamed call would have given you, but the difference is that you have to assemble the pieces, and you decide what to do if the events stop before the message is finished.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It helps to know what's not happening: the model isn't holding some live object open for you. Each event is its own small message describing a single change, a block started, some text or input got added to it, a block finished, the whole message finished. Your handler takes each event and applies it to the partial state it's been building up.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The event sequence, and what your handler does with each
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> | Event | What it signals | What your handler does |
> | --- | --- | --- |
> | message_start | A new message is beginning. Carries the message shell with empty content and initial usage. | Set up an empty content array to collect blocks in. |
> | content_block_start | A new content block is opening, with its type (text, tool_use, or thinking) and index. | Make a slot at that index for the named block type. A tool_use block opens with its name and id, but no input yet. |
> | content_block_delta | An incremental piece of one block: a text fragment, a fragment of JSON input for a tool call, or a thinking fragment. | Append the fragment to the block at that index. Tool-call inputs arrive as a partial JSON string spread across several deltas, you can't parse them until the block closes. |
> | content_block_stop | The block at this index is complete. | Finalize the block. For a tool_use block, this is the first moment the accumulated JSON input is complete enough to parse. |
> | message_delta | Top-level changes to the message: the stop_reason and final usage counts. | Record the stop_reason. It tells you whether the model finished or stopped for some other reason. |
> | message_stop | The stream is complete. | The assembled content array is now the finished message. From here, treat it exactly like a non-streamed response. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The rule that keeps your state from getting corrupted: don't act on a partial block
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The tool_use block is the one to watch. Its input shows up as a partial JSON string spread across many content_block_delta events, and that string isn't valid JSON until content_block_stop closes the block. If your code tries to parse the input or run the tool before the block closes, it either chokes on malformed JSON or runs with half the arguments missing. So, the rule is simple: collect the deltas, and act only after content_block_stop for that block.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The same discipline applies when you add a streamed assistant turn to your conversation history. Add it only after message_stop, with every block fully assembled. A turn built from a stream that got cut off partway is incomplete, and the tool_use pairing rules will reject your next request if a half-built tool_use block ends up in the history.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When the stream stops early
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Streams sometimes fail in the middle. A dropped network connection, a timeout, or a client disconnect can end the event series before message_stop arrives. The failure that really bites is treating whatever you've collected so far as if it were complete. A partial text block shown to a user is just a cosmetic glitch and a partial tool_use block written into history is a structural problem that corrupts the next turn.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Track completion on purpose. A turn is usable only once message_stop has arrived. Until then, treat what you've accumulated as provisional.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - On an interrupted stream, throw away the partial assistant turn instead of saving it to history, then retry the request. Committing a half-built turn is exactly what breaks the following request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Check the stop_reason from message_delta before you continue a loop. A stop_reason of tool_use means your assembled tool calls are ready to run; any other value means you're on a different path, not the tool path.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Handles well**Long responses and user-facing interfaces where showing output as it generates removes the blank-screen wait.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Adds cost or complexity**You assemble blocks yourself, you must not act on partial blocks, and you must handle mid-stream interruption explicitly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Use a different approach**For short responses or backend jobs where no one is waiting o

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> n the output, a non-streamed call is simpler and removes the partial-state risk entirely.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
