# 2.3 — Log and progress notifications
**Tiêu đề (VI):** Thông báo log và tiến độ
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 2:** Core MCP features
- **Link bài học gốc:** https://academy.claude.com/courses/model-context-protocol-advanced-topics/log-and-progress-notifications
- **Bản tiếng Anh nguyên gốc:** [`03-log-and-progress-notifications.en.md`](./03-log-and-progress-notifications.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> The 2026-07-28 revision of the MCP specification deprecates logging. It still works on version 1 of the MCP Python SDK, which this course uses.

**Bản dịch ghi chú cập nhật (VI):** Bản sửa đổi ngày 2026-07-28 của đặc tả MCP đã ngừng hỗ trợ (deprecate) tính năng logging. Tính năng này vẫn hoạt động trên phiên bản 1 của MCP Python SDK được sử dụng trong khóa học này.

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Logging and progress notifications are simple to implement but make a huge difference in user experience when working with MCP servers. They help users understand what's happening during long-running operations instead of wondering if something has broken.

**VI:** Thông báo log và tiến độ rất dễ triển khai nhưng lại tạo ra khác biệt lớn về trải nghiệm người dùng khi làm việc với các MCP server. Chúng giúp người dùng hiểu rõ điều gì đang diễn ra trong các tác vụ chạy lâu, thay vì phải băn khoăn liệu có sự cố gì xảy ra hay không.

> **EN:**
> When Claude calls a tool that takes time to complete - like researching a topic or processing data - users typically see nothing until the operation finishes. This can be frustrating because they don't know if the tool is working or has stalled.

**VI:** Khi Claude gọi một tool cần nhiều thời gian để hoàn tất — chẳng hạn như nghiên cứu một chủ đề hoặc xử lý dữ liệu — người dùng thường không thấy gì cho đến khi tác vụ kết thúc. Điều này có thể gây khó chịu vì họ không biết tool đang hoạt động hay đã bị treo.

> **EN:**
> With logging and progress notifications enabled, users get real-time feedback showing exactly what's happening behind the scenes. They can see progress bars, status messages, and detailed logs as the operation runs.

**VI:** Khi bật thông báo log và tiến độ, người dùng sẽ nhận được phản hồi theo thời gian thực cho thấy chính xác những gì đang diễn ra bên dưới. Họ có thể theo dõi thanh tiến độ, thông báo trạng thái và log chi tiết trong suốt quá trình tác vụ chạy.

## How It Works
## Cách hoạt động

> **EN:**
> In the Python MCP SDK, logging and progress notifications work through the Context argument that's automatically provided to your tool functions. This context object gives you methods to communicate back to the client during execution.

**VI:** Trong Python MCP SDK, thông báo log và tiến độ hoạt động thông qua tham số Context được truyền tự động vào các hàm tool của bạn. Đối tượng context này cung cấp cho bạn các phương thức để giao tiếp ngược lại với client trong quá trình thực thi.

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

> **EN:**
> The key methods you'll use are:

**VI:** Các phương thức chính mà bạn sẽ sử dụng là:

> **EN:**
> - `context.info()` - Send log messages to the client

**VI:** - `context.info()` - Gửi thông báo log tới client

> **EN:**
> - `context.report_progress()` - Update progress with current and total values

**VI:** - `context.report_progress()` - Cập nhật tiến độ với giá trị hiện tại và tổng giá trị

## Client-Side Implementation
## Triển khai phía Client

> **EN:**
> On the client side, you need to set up callback functions to handle these notifications. The server emits these messages, but it's up to your client application to decide how to present them to users.

**VI:** Ở phía client, bạn cần thiết lập các hàm callback để xử lý những thông báo này. Server sẽ phát ra các thông báo đó, nhưng việc quyết định cách hiển thị chúng cho người dùng hoàn toàn phụ thuộc vào ứng dụng client của bạn.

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

> **EN:**
> You provide the logging callback when creating the client session, and the progress callback when making individual tool calls. This gives you flexibility to handle different types of notifications appropriately.

**VI:** Bạn cung cấp callback xử lý log khi tạo client session, và callback xử lý tiến độ khi thực hiện từng tool call riêng lẻ. Cách làm này mang lại sự linh hoạt để bạn xử lý từng loại thông báo một cách phù hợp.

## Presentation Options
## Các tùy chọn hiển thị

> **EN:**
> How you present these notifications depends on your application type:

**VI:** Cách bạn hiển thị các thông báo này phụ thuộc vào loại ứng dụng của bạn:

> **EN:**
> - **CLI applications** - Simply print messages and progress to the terminal

**VI:** - **Ứng dụng CLI** - Chỉ cần in thông báo và tiến độ ra terminal

> **EN:**
> - **Web applications** - Use WebSockets, server-sent events, or polling to push updates to the browser

**VI:** - **Ứng dụng Web** - Sử dụng WebSockets, server-sent events hoặc polling để đẩy các cập nhật lên trình duyệt

> **EN:**
> - **Desktop applications** - Update progress bars and status displays in your UI

**VI:** - **Ứng dụng Desktop** - Cập nhật thanh tiến độ và phần hiển thị trạng thái trên UI của bạn

> **EN:**
> Remember that implementing these notifications is entirely optional. You can choose to ignore them completely, show only certain types, or present them however makes sense for your application. They're purely user experience enhancements to help users understand what's happening during long-running operations.

**VI:** Hãy nhớ rằng việc triển khai các thông báo này hoàn toàn là tùy chọn. Bạn có thể chọn bỏ qua hoàn toàn, chỉ hiển thị một số loại nhất định, hoặc trình bày theo bất kỳ cách nào phù hợp với ứng dụng của mình. Chúng đơn thuần là những cải tiến về trải nghiệm người dùng nhằm giúp người dùng hiểu điều gì đang diễn ra trong các tác vụ chạy lâu.
