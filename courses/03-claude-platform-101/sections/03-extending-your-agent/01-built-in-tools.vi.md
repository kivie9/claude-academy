# 3.1 — Công cụ tích hợp sẵn

- **Khóa học:** Claude Platform 101 · **Chương 3:** Mở rộng Agent của bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486258
- **Bản tiếng Anh gốc:** [`01-built-in-tools.en.md`](./01-built-in-tools.en.md)

---

### Công cụ tích hợp sẵn (Built-in tools)

Bạn có thể tự xây dựng các custom tool riêng, nhưng một số khả năng phổ biến đến mức Anthropic cung cấp sẵn cho bạn. Bạn không cần viết code. Bạn không cần tự vận hành sandbox. Bạn chỉ cần khai báo tool, và Anthropic sẽ chạy nó.

## Server tools: bạn khai báo, Anthropic chạy

Anthropic cung cấp các **server tools** (công cụ chạy phía server) vận hành trên hạ tầng của họ. Bạn không thực thi những công cụ này — Anthropic sẽ làm việc đó. Điều này có nghĩa là bạn không cần xây dựng agent loop cho các lệnh gọi này. Claude tự gọi tool và kết quả được trả về ngay trong cùng một response.

Các công cụ chính gồm:

- **Web search** — tìm kiếm trên internet và trả về kết quả kèm trích dẫn

- **Code execution** — viết và chạy mã Python trong một sandbox

- **Web fetch** — truy xuất toàn bộ nội dung từ các URL

## Hai server tool trong cùng một file

Hãy cùng xem qua một vài công cụ tiêu biểu trong cùng một file: hai lệnh gọi `messages.create`, một lệnh dùng web search và một lệnh dùng code execution.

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

Hai điểm cần lưu ý:

- **Không có agent loop ở đây.** Chúng ta không rẽ nhánh dựa trên `stop_reason`. Chúng ta không gửi ngược tool result trở lại. Anthropic chạy tool ở phía server, và response đã chứa sẵn kết quả.

- **Response có các loại block mới.** Một block `server_tool_use` cho tool call, một block kết quả của code execution tool cho phần output, cùng với các block `text` thông thường.

## Chạy thử

Với web search, bạn sẽ thấy tool call của Claude được in ra, tiếp theo là một câu trả lời ngắn gọn về phiên bản model mới nhất kèm theo các trích dẫn tìm kiếm được lồng vào.

Với code execution, bạn sẽ thấy đoạn mã Python thực tế mà Claude đã viết, kết quả stdout từ sandbox khi chạy đoạn mã đó, và câu trả lời dạng văn bản cuối cùng.

Chúng ta không cần dựng search crawler. Chúng ta không cần tự chạy Python sandbox. Chỉ cần khai báo hai tool là có sẵn cả hai.

## Nhóm còn lại: client tools

Bạn cũng nên biết nhóm còn lại là gì. **Client tools** (công cụ chạy phía client) thực thi ngay tại nơi code của bạn chạy. Anthropic công bố sẵn schema của chúng và huấn luyện Claude sử dụng các schema này, nên bạn không phải tự định nghĩa tool schema. Hai ví dụ:

- **Memory** — Claude đọc và ghi bộ nhớ xuyên suốt các phiên làm việc

- **Bash** — một bash shell duy trì trạng thái (persistent) để Claude có thể thực thi các câu lệnh

![The Anthropic docs table of built-in tools, with memory and bash listed as client tools alongside server tools like web fetch and code execution](https://academy.claude.com/assets/media/e1774053aa114f686c3fd446febc366ccd93ba98b80c25625a8164ac18ddd5fd.png)

Chúng có cấu trúc giống như một custom tool, nhưng schema đã được tích hợp sẵn vào Claude. Code của bạn vẫn là bên thực thi chúng: với memory, bốn SDK có đi kèm một helper để xử lý các lệnh gọi memory của Claude dựa trên hệ thống lưu trữ bạn cung cấp; còn với bash, ứng dụng của bạn tự vận hành shell đó.

## Vì sao điều này quan trọng trong môi trường production

Trong một ứng dụng production, đây là con đường ngắn nhất để có được những tính năng mà bình thường sẽ mất nhiều tuần phát triển. Web search có thể cung cấp sức mạnh cho một endpoint kiểm chứng thông tin (fact-check), giúp đối chiếu mọi số liệu và quy định trong bản nháp với dữ liệu thực tế trên web.

![A proposal review app using web search to fact-check the regulatory and numeric claims in a draft proposal](https://academy.claude.com/assets/media/b99c7263b4d1f12e776017eca4f4d3557669c2b0e7a89ad56a84f5a560e845c1.png)

Tuy nhiên, có một lưu ý: việc một thông tin được xác thực trên internet không đồng nghĩa với việc nó hoàn toàn đúng. Hãy luôn kiểm tra lại kết quả làm việc của Claude.

## Tóm tắt

- **Server tools** — web search, code execution, web fetch — được khai báo trong mảng `tools` của bạn. Anthropic sẽ chạy chúng.

- Bạn nhận được kết quả ngay trong cùng một response mà **không cần agent loop**. Hãy tìm các block `server_tool_use` và tool result nằm cùng với các block text thông thường.

- **Client tools** như memory và bash chạy tại nơi code của bạn vận hành. Schema được tích hợp sẵn vào Claude, bốn SDK có sẵn helper cho memory, và với bash, code của bạn trực tiếp chạy shell.

- Ý tưởng "được host bởi Anthropic" còn mở rộng lên quy mô lớn hơn nữa: **managed agents** áp dụng mô hình này cho toàn bộ agent, chứ không chỉ riêng một tool.
