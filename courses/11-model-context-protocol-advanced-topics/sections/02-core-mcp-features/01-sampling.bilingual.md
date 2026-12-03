# 2.1 — Sampling
**Tiêu đề (VI):** Sampling
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 2:** Core MCP features
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/sampling
- **Bản tiếng Anh nguyên gốc:** [`01-sampling.en.md`](./01-sampling.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> This course teaches MCP as it worked before the 2026-07-28 revision of the specification. That revision deprecates sampling, logging, and roots. It also drops the initialize handshake and session IDs that the transport lessons describe. Everything in this course still runs on version 1 of the MCP Python SDK, which the walkthrough projects install.

**Bản dịch ghi chú cập nhật (VI):** Khóa học này hướng dẫn về MCP theo cách hoạt động trước bản sửa đổi đặc tả ngày 2026-07-28. Bản sửa đổi đó đã ngừng hỗ trợ (deprecate) các tính năng sampling, logging và roots, đồng thời loại bỏ quy trình bắt tay khởi tạo (initialize handshake) và session ID được mô tả trong các bài học về transport. Mọi nội dung trong khóa học này vẫn chạy trên phiên bản 1 của MCP Python SDK, vốn được cài đặt sẵn trong các dự án thực hành.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Sampling allows a server to access a language model like Claude through a connected MCP client. Instead of the server directly calling Claude, it asks the client to make the call on its behalf. This shifts the responsibility and cost of text generation from the server to the client.

**VI:** Sampling cho phép một server truy cập vào mô hình ngôn ngữ như Claude thông qua MCP client đang kết nối. Thay vì tự gọi trực tiếp Claude, server sẽ yêu cầu client thực hiện lệnh gọi thay cho mình. Cách này giúp chuyển trách nhiệm và chi phí sinh văn bản từ server sang client.

## The Problem Sampling Solves
## Vấn đề mà Sampling giải quyết

> **EN:**
> Imagine you have an MCP server with a research tool that fetches information from Wikipedia. After gathering all that data, you need to summarize it into a coherent report. You have two options:

**VI:** Hãy tưởng tượng bạn có một MCP server tích hợp công cụ nghiên cứu dùng để lấy thông tin từ Wikipedia. Sau khi thu thập toàn bộ dữ liệu đó, bạn cần tóm tắt chúng thành một báo cáo mạch lạc. Bạn có hai lựa chọn:

> **EN:**
> **Option 1:** Give the MCP server direct access to Claude. The server would need its own API key, handle authentication, manage costs, and implement all the Claude integration code. This works but adds significant complexity.

**VI:** **Lựa chọn 1:** Cấp cho MCP server quyền truy cập trực tiếp vào Claude. Khi đó, server sẽ cần có API key riêng, tự xử lý xác thực, quản lý chi phí và triển khai toàn bộ mã nguồn tích hợp Claude. Cách này hoạt động được nhưng làm tăng đáng kể độ phức tạp.

> **EN:**
> **Option 2:** Use sampling. The server generates a prompt and asks the client "Could you call Claude for me?" The client, which already has a connection to Claude, makes the call and returns the results.

**VI:** **Lựa chọn 2:** Sử dụng sampling. Server tạo một prompt rồi hỏi client: "Bạn có thể gọi Claude giúp tôi không?" Client — vốn đã có sẵn kết nối tới Claude — sẽ thực hiện lệnh gọi và trả kết quả về.

## How Sampling Works
## Cách hoạt động của Sampling

> **EN:**
> The flow is straightforward:

**VI:** Luồng hoạt động rất đơn giản:

> **EN:**
> - Server completes its work (like fetching Wikipedia articles)

**VI:** - Server hoàn thành công việc của mình (chẳng hạn như lấy các bài viết từ Wikipedia)

> **EN:**
> - Server creates a prompt asking for text generation

**VI:** - Server tạo một prompt yêu cầu sinh văn bản

> **EN:**
> - Server sends a sampling request to the client

**VI:** - Server gửi yêu cầu sampling tới client

> **EN:**
> - Client calls Claude with the provided prompt

**VI:** - Client gọi Claude kèm theo prompt được cung cấp

> **EN:**
> - Client returns the generated text to the server

**VI:** - Client trả văn bản đã sinh về cho server

> **EN:**
> - Server uses the generated text in its response

**VI:** - Server sử dụng văn bản đã sinh trong phản hồi của mình

## Benefits of Sampling
## Lợi ích của Sampling

> **EN:**
> - **Reduces server complexity:** The server doesn't need to integrate with language models directly

**VI:** - **Giảm độ phức tạp cho server:** Server không cần tích hợp trực tiếp với các mô hình ngôn ngữ

> **EN:**
> - **Shifts cost burden:** The client pays for token usage, not the server

**VI:** - **Chuyển gánh nặng chi phí:** Client là bên chi trả cho lượng token sử dụng, không phải server

> **EN:**
> - **No API keys needed:** The server doesn't need credentials for Claude

**VI:** - **Không cần API key:** Server không cần thông tin xác thực cho Claude

> **EN:**
> - **Perfect for public servers:** You don't want a public server racking up AI costs for every user

**VI:** - **Lý tưởng cho các public server:** Bạn chắc chắn không muốn một server công khai phải gánh toàn bộ chi phí AI cho mọi người dùng

## Implementation
## Triển khai

> **EN:**
> Setting up sampling requires code on both sides:

**VI:** Việc thiết lập sampling đòi hỏi phải viết code ở cả hai phía:

### Server Side
### Phía Server

> **EN:**
> In your tool function, use the `create_message` function to request text generation:

**VI:** Trong hàm tool của bạn, hãy dùng hàm `create_message` để yêu cầu sinh văn bản:

```
@mcp.tool()
async def summarize(text_to_summarize: str, ctx: Context):
    prompt = f"""
    Please summarize the following text:
    {text_to_summarize}
    """

    result = await ctx.session.create_message(
        messages=[
            SamplingMessage(
                role="user",
                content=TextContent(
                    type="text",
                    text=prompt
                )
            )
        ],
        max_tokens=4000,
        system_prompt="You are a helpful research assistant",
    )

    if result.content.type == "text":
        return result.content.text
    else:
        raise ValueError("Sampling failed")
```

### Client Side
### Phía Client

> **EN:**
> Create a sampling callback that handles the server's requests:

**VI:** Tạo một sampling callback để xử lý các yêu cầu từ server:

```
async def sampling_callback(
    context: RequestContext, params: CreateMessageRequestParams
):
    # Call Claude using the Anthropic SDK
    text = await chat(params.messages)

    return CreateMessageResult(
        role="assistant",
        model=model,
        content=TextContent(type="text", text=text),
    )
```

> **EN:**
> Then pass this callback when initializing your client session:

**VI:** Sau đó, truyền callback này vào khi khởi tạo phiên làm việc của client (client session):

```
async with ClientSession(
    read,
    write,
    sampling_callback=sampling_callback
) as session:
    await session.initialize()
```

## When to Use Sampling
## Khi nào nên dùng Sampling

> **EN:**
> Sampling is most valuable when building publicly accessible MCP servers. You don't want random users generating unlimited text at your expense. By using sampling, each client pays for their own AI usage while still benefiting from your server's functionality.

**VI:** Sampling phát huy giá trị lớn nhất khi bạn xây dựng các MCP server công khai. Bạn không muốn người dùng ngẫu nhiên sinh văn bản không giới hạn bằng chi phí của mình. Nhờ sử dụng sampling, mỗi client sẽ tự chi trả cho mức độ sử dụng AI của riêng họ mà vẫn tận dụng được các chức năng từ server của bạn.

> **EN:**
> The technique essentially moves the AI integration complexity from your server to the client, which often already has the necessary connections and credentials in place.

**VI:** Về cơ bản, kỹ thuật này chuyển phần phức tạp của việc tích hợp AI từ server sang client — nơi thường đã có sẵn các kết nối và thông tin xác thực cần thiết.
