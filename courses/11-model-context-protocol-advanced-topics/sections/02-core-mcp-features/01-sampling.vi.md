# 2.1 — Sampling

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 2:** Các tính năng cốt lõi của MCP
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/sampling
- **Bản tiếng Anh gốc:** [`01-sampling.en.md`](./01-sampling.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Khóa học này hướng dẫn về MCP theo cách hoạt động trước bản sửa đổi đặc tả ngày 2026-07-28. Bản sửa đổi đó đã ngừng hỗ trợ (deprecate) các tính năng sampling, logging và roots, đồng thời loại bỏ quy trình bắt tay khởi tạo (initialize handshake) và session ID được mô tả trong các bài học về transport. Mọi nội dung trong khóa học này vẫn chạy trên phiên bản 1 của MCP Python SDK, vốn được cài đặt sẵn trong các dự án thực hành.

Sampling cho phép một server truy cập vào mô hình ngôn ngữ như Claude thông qua MCP client đang kết nối. Thay vì tự gọi trực tiếp Claude, server sẽ yêu cầu client thực hiện lệnh gọi thay cho mình. Cách này giúp chuyển trách nhiệm và chi phí sinh văn bản từ server sang client.

## Vấn đề mà Sampling giải quyết

Hãy tưởng tượng bạn có một MCP server tích hợp công cụ nghiên cứu dùng để lấy thông tin từ Wikipedia. Sau khi thu thập toàn bộ dữ liệu đó, bạn cần tóm tắt chúng thành một báo cáo mạch lạc. Bạn có hai lựa chọn:

**Lựa chọn 1:** Cấp cho MCP server quyền truy cập trực tiếp vào Claude. Khi đó, server sẽ cần có API key riêng, tự xử lý xác thực, quản lý chi phí và triển khai toàn bộ mã nguồn tích hợp Claude. Cách này hoạt động được nhưng làm tăng đáng kể độ phức tạp.

**Lựa chọn 2:** Sử dụng sampling. Server tạo một prompt rồi hỏi client: "Bạn có thể gọi Claude giúp tôi không?" Client — vốn đã có sẵn kết nối tới Claude — sẽ thực hiện lệnh gọi và trả kết quả về.

## Cách hoạt động của Sampling

Luồng hoạt động rất đơn giản:

- Server hoàn thành công việc của mình (chẳng hạn như lấy các bài viết từ Wikipedia)

- Server tạo một prompt yêu cầu sinh văn bản

- Server gửi yêu cầu sampling tới client

- Client gọi Claude kèm theo prompt được cung cấp

- Client trả văn bản đã sinh về cho server

- Server sử dụng văn bản đã sinh trong phản hồi của mình

## Lợi ích của Sampling

- **Giảm độ phức tạp cho server:** Server không cần tích hợp trực tiếp với các mô hình ngôn ngữ

- **Chuyển gánh nặng chi phí:** Client là bên chi trả cho lượng token sử dụng, không phải server

- **Không cần API key:** Server không cần thông tin xác thực cho Claude

- **Lý tưởng cho các public server:** Bạn chắc chắn không muốn một server công khai phải gánh toàn bộ chi phí AI cho mọi người dùng

## Triển khai

Việc thiết lập sampling đòi hỏi phải viết code ở cả hai phía:

### Phía Server

Trong hàm tool của bạn, hãy dùng hàm `create_message` để yêu cầu sinh văn bản:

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

### Phía Client

Tạo một sampling callback để xử lý các yêu cầu từ server:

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

Sau đó, truyền callback này vào khi khởi tạo phiên làm việc của client (client session):

```
async with ClientSession(
    read,
    write,
    sampling_callback=sampling_callback
) as session:
    await session.initialize()
```

## Khi nào nên dùng Sampling

Sampling phát huy giá trị lớn nhất khi bạn xây dựng các MCP server công khai. Bạn không muốn người dùng ngẫu nhiên sinh văn bản không giới hạn bằng chi phí của mình. Nhờ sử dụng sampling, mỗi client sẽ tự chi trả cho mức độ sử dụng AI của riêng họ mà vẫn tận dụng được các chức năng từ server của bạn.

Về cơ bản, kỹ thuật này chuyển phần phức tạp của việc tích hợp AI từ server sang client — nơi thường đã có sẵn các kết nối và thông tin xác thực cần thiết.
