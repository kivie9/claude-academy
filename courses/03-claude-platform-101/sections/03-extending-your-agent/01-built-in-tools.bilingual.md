# 3.1 — Built-in tools
**Tiêu đề (VI):** Công cụ tích hợp sẵn
- **Khóa học:** Claude Platform 101 · **Chương 3:** Extending your Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486258
- **Bản tiếng Anh nguyên gốc:** [`01-built-in-tools.en.md`](./01-built-in-tools.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Built-in tools
### Công cụ tích hợp sẵn (Built-in tools)

> **EN:**
> You can build your own custom tools, but some capabilities are common enough
> that Anthropic ships them pre-built. You don't write the code. You don't
> host the sandbox. You just declare the tool, and Anthropic runs it.

**VI:** Bạn có thể tự xây dựng các custom tool riêng, nhưng một số khả năng phổ biến đến mức Anthropic cung cấp sẵn cho bạn. Bạn không cần viết code. Bạn không cần tự vận hành sandbox. Bạn chỉ cần khai báo tool, và Anthropic sẽ chạy nó.

## Server tools: declared by you, run by Anthropic
## Server tools: bạn khai báo, Anthropic chạy

> **EN:**
> Anthropic provides **server tools** that run on their infrastructure. You don't execute these — Anthropic does. That means you don't need an agent loop for these calls. Claude calls the tools on its own, and the result comes back inside the same response.

**VI:** Anthropic cung cấp các **server tools** (công cụ chạy phía server) vận hành trên hạ tầng của họ. Bạn không thực thi những công cụ này — Anthropic sẽ làm việc đó. Điều này có nghĩa là bạn không cần xây dựng agent loop cho các lệnh gọi này. Claude tự gọi tool và kết quả được trả về ngay trong cùng một response.

> **EN:**
> The main ones are:

**VI:** Các công cụ chính gồm:

> **EN:**
> - **Web search** — searches the internet and returns results with citations

**VI:** - **Web search** — tìm kiếm trên internet và trả về kết quả kèm trích dẫn

> **EN:**
> - **Code execution** — writes and runs Python in a sandbox

**VI:** - **Code execution** — viết và chạy mã Python trong một sandbox

> **EN:**
> - **Web fetch** — retrieves full content from URLs

**VI:** - **Web fetch** — truy xuất toàn bộ nội dung từ các URL

## Two server tools in one file
## Hai server tool trong cùng một file

> **EN:**
> Let's check out some of the big ones in one file: two `messages.create` calls, one with web search and one with code execution.

**VI:** Hãy cùng xem qua một vài công cụ tiêu biểu trong cùng một file: hai lệnh gọi `messages.create`, một lệnh dùng web search và một lệnh dùng code execution.

```
import anthropic

client = anthropic.Anthropic()

# Call 1: web search — Anthropic runs the search server-side
search_response = client.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    tools=[{"type": "web_search_20260209", "name": "web_search"}],
    messages=[
        {"role": "user", "content": "What is Anthropic's latest model release? Answer in one sentence."}
    ],
)

for block in search_response.content:
    if block.type == "server_tool_use":
        print(f"Tool call: {block.name} — {block.input}")
    elif block.type == "text":
        print(block.text)

# Call 2: code execution — Claude writes and runs Python in a sandbox
code_response = client.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    tools=[{"type": "code_execution_20260120", "name": "code_execution"}],
    messages=[
        {"role": "user", "content": "Calculate the mean and standard deviation of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]"}
    ],
)

for block in code_response.content:
    if block.type == "server_tool_use":
        print(f"Tool call: {block.name} — {block.input}")
    elif block.type == "bash_code_execution_tool_result":
        print(f"stdout: {block.content.stdout}")
    elif block.type == "text":
        print(block.text)
```

> **EN:**
> Two things to notice:

**VI:** Hai điểm cần lưu ý:

> **EN:**
> - **There's no agent loop here.** We don't switch on `stop_reason`. We don't push tool results back. Anthropic runs the tool server-side, and the response already contains the result.

**VI:** - **Không có agent loop ở đây.** Chúng ta không rẽ nhánh dựa trên `stop_reason`. Chúng ta không gửi ngược tool result trở lại. Anthropic chạy tool ở phía server, và response đã chứa sẵn kết quả.

> **EN:**
> - **The response has new block types.** A `server_tool_use` block for the tool call, a code execution tool result block for the output, plus the regular `text` blocks.

**VI:** - **Response có các loại block mới.** Một block `server_tool_use` cho tool call, một block kết quả của code execution tool cho phần output, cùng với các block `text` thông thường.

## Running it
## Chạy thử

> **EN:**
> For web search, you'll see Claude's tool call printed, then a one-sentence answer about the latest model release with the search citations folded in.

**VI:** Với web search, bạn sẽ thấy tool call của Claude được in ra, tiếp theo là một câu trả lời ngắn gọn về phiên bản model mới nhất kèm theo các trích dẫn tìm kiếm được lồng vào.

> **EN:**
> For code execution, you'll see the actual Python Claude wrote, the stdout from the sandbox running it, and a final text answer.

**VI:** Với code execution, bạn sẽ thấy đoạn mã Python thực tế mà Claude đã viết, kết quả stdout từ sandbox khi chạy đoạn mã đó, và câu trả lời dạng văn bản cuối cùng.

> **EN:**
> We didn't have to spin up a search crawler. We didn't run a Python sandbox. We declared two tools and got both for free.

**VI:** Chúng ta không cần dựng search crawler. Chúng ta không cần tự chạy Python sandbox. Chỉ cần khai báo hai tool là có sẵn cả hai.

## The other category: client tools
## Nhóm còn lại: client tools

> **EN:**
> Worth knowing the other category exists. **Client tools** run where your code runs. Anthropic publishes their schemas and trains Claude on them, so you don't have to define the schema yourself. Two examples:

**VI:** Bạn cũng nên biết nhóm còn lại là gì. **Client tools** (công cụ chạy phía client) thực thi ngay tại nơi code của bạn chạy. Anthropic công bố sẵn schema của chúng và huấn luyện Claude sử dụng các schema này, nên bạn không phải tự định nghĩa tool schema. Hai ví dụ:

> **EN:**
> - **Memory** — Claude reads and writes memory across sessions

**VI:** - **Memory** — Claude đọc và ghi bộ nhớ xuyên suốt các phiên làm việc

> **EN:**
> - **Bash** — a persistent bash shell so Claude can execute commands

**VI:** - **Bash** — một bash shell duy trì trạng thái (persistent) để Claude có thể thực thi các câu lệnh

![The Anthropic docs table of built-in tools, with memory and bash listed as client tools alongside server tools like web fetch and code execution](https://academy.claude.com/assets/media/e1774053aa114f686c3fd446febc366ccd93ba98b80c25625a8164ac18ddd5fd.png)

> **EN:**
> They have the same shape as a custom tool, but the schema is built into Claude. Your code still runs them: for memory, four of the SDKs ship a helper that handles Claude's memory calls against storage you provide, and for bash, your application runs the shell itself.

**VI:** Chúng có cấu trúc giống như một custom tool, nhưng schema đã được tích hợp sẵn vào Claude. Code của bạn vẫn là bên thực thi chúng: với memory, bốn SDK có đi kèm một helper để xử lý các lệnh gọi memory của Claude dựa trên hệ thống lưu trữ bạn cung cấp; còn với bash, ứng dụng của bạn tự vận hành shell đó.

## Why this matters in production
## Vì sao điều này quan trọng trong môi trường production

> **EN:**
> In a production app, this is the shortest path to features that would otherwise take weeks. Web search can power a fact-check endpoint that verifies every numeric and regulatory claim in a draft against the live web.

**VI:** Trong một ứng dụng production, đây là con đường ngắn nhất để có được những tính năng mà bình thường sẽ mất nhiều tuần phát triển. Web search có thể cung cấp sức mạnh cho một endpoint kiểm chứng thông tin (fact-check), giúp đối chiếu mọi số liệu và quy định trong bản nháp với dữ liệu thực tế trên web.

![A proposal review app using web search to fact-check the regulatory and numeric claims in a draft proposal](https://academy.claude.com/assets/media/b99c7263b4d1f12e776017eca4f4d3557669c2b0e7a89ad56a84f5a560e845c1.png)

> **EN:**
> One reminder, though: just because something is validated on the internet doesn't mean it's true. Always double-check Claude's work.

**VI:** Tuy nhiên, có một lưu ý: việc một thông tin được xác thực trên internet không đồng nghĩa với việc nó hoàn toàn đúng. Hãy luôn kiểm tra lại kết quả làm việc của Claude.

## Recap
## Tóm tắt

> **EN:**
> - **Server tools** — web search, code execution, web fetch — are declared in your `tools` array. Anthropic runs them.

**VI:** - **Server tools** — web search, code execution, web fetch — được khai báo trong mảng `tools` của bạn. Anthropic sẽ chạy chúng.

> **EN:**
> - You get the result in the same response, with **no agent loop required**. Look for `server_tool_use` and tool result blocks alongside the regular text blocks.

**VI:** - Bạn nhận được kết quả ngay trong cùng một response mà **không cần agent loop**. Hãy tìm các block `server_tool_use` và tool result nằm cùng với các block text thông thường.

> **EN:**
> - **Client tools** like memory and bash run where your code runs. The schema is built into Claude, four of the SDKs ship a helper for memory, and for bash, your code runs the shell.

**VI:** - **Client tools** như memory và bash chạy tại nơi code của bạn vận hành. Schema được tích hợp sẵn vào Claude, bốn SDK có sẵn helper cho memory, và với bash, code của bạn trực tiếp chạy shell.

> **EN:**
> - The "hosted by Anthropic" idea scales all the way up: **managed agents** apply it to the entire agent, not just one tool.

**VI:** - Ý tưởng "được host bởi Anthropic" còn mở rộng lên quy mô lớn hơn nữa: **managed agents** áp dụng mô hình này cho toàn bộ agent, chứ không chỉ riêng một tool.
