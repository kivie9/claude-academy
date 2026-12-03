# 2.3 — Thông báo log và tiến độ

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 2:** Các tính năng cốt lõi của MCP
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/log-and-progress-notifications
- **Bản tiếng Anh gốc:** [`03-log-and-progress-notifications.en.md`](./03-log-and-progress-notifications.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Bản sửa đổi ngày 2026-07-28 của đặc tả MCP đã ngừng hỗ trợ (deprecate) tính năng logging. Tính năng này vẫn hoạt động trên phiên bản 1 của MCP Python SDK được sử dụng trong khóa học này.

Thông báo log và tiến độ rất dễ triển khai nhưng lại tạo ra khác biệt lớn về trải nghiệm người dùng khi làm việc với các MCP server. Chúng giúp người dùng hiểu rõ điều gì đang diễn ra trong các tác vụ chạy lâu, thay vì phải băn khoăn liệu có sự cố gì xảy ra hay không.

Khi Claude gọi một tool cần nhiều thời gian để hoàn tất — chẳng hạn như nghiên cứu một chủ đề hoặc xử lý dữ liệu — người dùng thường không thấy gì cho đến khi tác vụ kết thúc. Điều này có thể gây khó chịu vì họ không biết tool đang hoạt động hay đã bị treo.

Khi bật thông báo log và tiến độ, người dùng sẽ nhận được phản hồi theo thời gian thực cho thấy chính xác những gì đang diễn ra bên dưới. Họ có thể theo dõi thanh tiến độ, thông báo trạng thái và log chi tiết trong suốt quá trình tác vụ chạy.

## Cách hoạt động

Trong Python MCP SDK, thông báo log và tiến độ hoạt động thông qua tham số Context được truyền tự động vào các hàm tool của bạn. Đối tượng context này cung cấp cho bạn các phương thức để giao tiếp ngược lại với client trong quá trình thực thi.

```
@mcp.tool(
    name="research",
    description="Research a given topic"
)
async def research(
    topic: str = Field(description="Topic to research"),
    *,
    context: Context
):
    await context.info("About to do research...")
    await context.report_progress(20, 100)
    sources = await do_research(topic)

    await context.info("Writing report...")
    await context.report_progress(70, 100)
    results = await generate_report(sources)

    return results
```

Các phương thức chính mà bạn sẽ sử dụng là:

- `context.info()` - Gửi thông báo log tới client

- `context.report_progress()` - Cập nhật tiến độ với giá trị hiện tại và tổng giá trị

## Triển khai phía Client

Ở phía client, bạn cần thiết lập các hàm callback để xử lý những thông báo này. Server sẽ phát ra các thông báo đó, nhưng việc quyết định cách hiển thị chúng cho người dùng hoàn toàn phụ thuộc vào ứng dụng client của bạn.

```
async def logging_callback(params: LoggingMessageNotificationParams):
    print(params.data)

async def print_progress_callback(
    progress: float, total: float | None, message: str | None
):
    if total is not None:
        percentage = (progress / total) * 100
        print(f"Progress: {progress}/{total} ({percentage:.1f}%)")
    else:
        print(f"Progress: {progress}")

async def run():
    async with stdio_client(server_params) as (read, write):
        async with ClientSession(
            read,
            write,
            logging_callback=logging_callback
        ) as session:
            await session.initialize()

            await session.call_tool(
                name="add",
                arguments={"a": 1, "b": 3},
                progress_callback=print_progress_callback,
            )
```

Bạn cung cấp callback xử lý log khi tạo client session, và callback xử lý tiến độ khi thực hiện từng tool call riêng lẻ. Cách làm này mang lại sự linh hoạt để bạn xử lý từng loại thông báo một cách phù hợp.

## Các tùy chọn hiển thị

Cách bạn hiển thị các thông báo này phụ thuộc vào loại ứng dụng của bạn:

- **Ứng dụng CLI** - Chỉ cần in thông báo và tiến độ ra terminal

- **Ứng dụng Web** - Sử dụng WebSockets, server-sent events hoặc polling để đẩy các cập nhật lên trình duyệt

- **Ứng dụng Desktop** - Cập nhật thanh tiến độ và phần hiển thị trạng thái trên UI của bạn

Hãy nhớ rằng việc triển khai các thông báo này hoàn toàn là tùy chọn. Bạn có thể chọn bỏ qua hoàn toàn, chỉ hiển thị một số loại nhất định, hoặc trình bày theo bất kỳ cách nào phù hợp với ứng dụng của mình. Chúng đơn thuần là những cải tiến về trải nghiệm người dùng nhằm giúp người dùng hiểu điều gì đang diễn ra trong các tác vụ chạy lâu.
