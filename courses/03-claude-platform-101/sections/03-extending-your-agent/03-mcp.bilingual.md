# 3.3 — MCP
**Tiêu đề (VI):** MCP
- **Khóa học:** Claude Platform 101 · **Chương 3:** Extending your Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486260
- **Bản tiếng Anh nguyên gốc:** [`03-mcp.en.md`](./03-mcp.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### MCP
### MCP

> **EN:**
> We have tools, skills, and connectors. So why does **MCP** exist? At first
> glance it looks like a second API stacked on top of the API. Fair
> question — and the answer comes down to who maintains the integration code.

**VI:** Chúng ta đã có tools, skills và connectors. Vậy tại sao **MCP** lại tồn tại? Thoạt nhìn, nó giống như một API thứ hai xếp chồng lên trên API. Đây là câu hỏi hoàn toàn hợp lý — và câu trả lời nằm ở việc ai là người bảo trì mã tích hợp.

## The maintenance problem
## Vấn đề bảo trì

> **EN:**
> Say your agent needs to pull tasks from Asana, check a Google Calendar, and search Slack — all in one go. With custom tools, you have to write three integrations. That part is doable. The painful part comes after: you also have to **maintain** those integrations every time one of those services changes its API, which happens often. Congratulations, you're now maintaining a pile of third-party API wrappers.

**VI:** Giả sử agent của bạn cần lấy task từ Asana, kiểm tra Google Calendar và tìm kiếm trên Slack — tất cả trong một lượt. Với custom tools (công cụ tùy chỉnh), bạn phải viết ba phần tích hợp. Việc đó vẫn làm được. Phần đau đầu đến sau đó: bạn còn phải **bảo trì** các phần tích hợp đó mỗi khi một trong những dịch vụ kia thay đổi API, vốn xảy ra rất thường xuyên. Chúc mừng, giờ đây bạn đang phải bảo trì cả một đống wrapper API của bên thứ ba.

> **EN:**
> MCP shifts that maintenance to the service provider. Asana publishes an MCP server. Slack publishes one. Google publishes one. Each server exposes its own tools — with descriptions, schemas, and authentication — through a standard protocol. When their API changes, they update their server. You change nothing.

**VI:** MCP chuyển gánh nặng bảo trì đó sang nhà cung cấp dịch vụ. Asana phát hành một MCP server. Slack phát hành một server. Google cũng phát hành một server. Mỗi server cung cấp các tool riêng — kèm theo mô tả, schema và cơ chế xác thực — thông qua một giao thức chuẩn. Khi API của họ thay đổi, họ tự cập nhật server của mình. Bạn không cần thay đổi gì cả.

## Tools vs. skills vs. MCP
## So sánh Tools, skills và MCP

> **EN:**
> These three features do different jobs:

**VI:** Ba tính năng này đảm nhiệm các công việc khác nhau:

> **EN:**
> - **Tools** connect Claude to your internal systems — your database, your project tracker, your proprietary APIs. You own the code, so you also own the maintenance.

**VI:** - **Tools** kết nối Claude với các hệ thống nội bộ của bạn — cơ sở dữ liệu, trình theo dõi dự án hay các API độc quyền của bạn. Bạn sở hữu mã nguồn nên bạn cũng tự chịu trách nhiệm bảo trì.

> **EN:**
> - **Skills** teach Claude a procedure — your report template, your review checklist. Skills are instructions, not necessarily integrations.

**VI:** - **Skills** dạy cho Claude một quy trình — mẫu báo cáo hay danh sách kiểm tra (checklist) đánh giá của bạn. Skills là các hướng dẫn, không nhất thiết phải là tích hợp hệ thống.

> **EN:**
> - **MCP** connects Claude to third-party services, where the service provider maintains the integration. You don't write the Asana wrapper — Asana did.

**VI:** - **MCP** kết nối Claude với các dịch vụ bên thứ ba, nơi nhà cung cấp dịch vụ tự bảo trì phần tích hợp. Bạn không phải tự viết wrapper cho Asana — Asana đã làm sẵn việc đó.

> **EN:**
> The short version: **tools are for your stuff, skills are for your processes, and MCP is for everyone else's stuff.**

**VI:** Nói ngắn gọn: **tools dành cho hệ thống của bạn, skills dành cho quy trình của bạn, và MCP dành cho dịch vụ của mọi người khác.**

![Comparison cards for Tools, Skills, and MCP, with the MCP card highlighted: connects Claude to third-party services, maintained by the service provider](https://academy.claude.com/assets/media/821da22122cacc23edfad5b7e7589d7f2b8975df8479f2ace1444eee7dd8ad18.png)

## Connecting to an MCP server
## Kết nối với một MCP server

> **EN:**
> The cleanest way to get a feel for MCP is to point Claude at any MCP server and let it discover what's there. For this example, we'll use the Linear MCP server, with the connection details and auth token stored in a `.env` file.

**VI:** Cách rõ ràng nhất để hình dung về MCP là trỏ Claude tới bất kỳ MCP server nào và để nó tự khám phá những gì có sẵn. Trong ví dụ này, chúng ta sẽ dùng Linear MCP server, với thông tin kết nối và auth token được lưu trong file `.env`.

> **EN:**
> Two pieces work together in the request. The `mcp_servers` key declares the connection — a type, a URL, a name to refer to it by, and optionally an auth token. Then a tool with the type `mcp_toolset` configures which tools Claude can use from that server. The default is all of them, but if you want to scope it down, this is where you do it.

**VI:** Có hai thành phần phối hợp với nhau trong request. Khóa `mcp_servers` khai báo kết nối — gồm type, URL, name để tham chiếu và tùy chọn auth token. Sau đó, một tool có type là `mcp_toolset` sẽ cấu hình những tool nào từ server đó mà Claude được phép dùng. Mặc định là toàn bộ, nhưng nếu muốn giới hạn phạm vi lại, đây chính là chỗ bạn thiết lập.

```
import os
import anthropic

client = anthropic.Anthropic()

response = client.beta.messages.create(
    model="claude-opus-5",
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "What tools do you have available?"}
    ],
    mcp_servers=[
        {
            "type": "url",
            "url": "https://mcp.linear.app/mcp",
            "name": "linear",
            "authorization_token": os.environ["LINEAR_MCP_TOKEN"],
        }
    ],
    tools=[
        {
            "type": "mcp_toolset",
            "mcp_server_name": "linear",
        }
    ],
    betas=["mcp-client-2025-11-20"],
)

print(response)
```

> **EN:**
> Notice that we never wrote a single tool schema. Claude **introspects** the server, gets the list of tools and their schemas back, and picks the right one for the prompt. As of this lesson, the MCP connector is in beta — note the beta header in the request.

**VI:** Lưu ý rằng chúng ta không hề viết một tool schema nào. Claude sẽ tự **kiểm tra cấu trúc (introspect)** của server, lấy về danh sách các tool cùng schema của chúng, rồi chọn ra tool phù hợp cho prompt. Tại thời điểm bài học này, MCP connector đang ở giai đoạn beta — hãy để ý beta header trong request.

> **EN:**
> Run it, and if your MCP URL points at Linear's MCP endpoint, Claude lists Linear's tools and then calls one. The same works for basically any compliant server. We didn't define a single tool. We didn't write a Linear client. Linear is maintaining that.

**VI:** Khi chạy đoạn mã, nếu MCP URL của bạn trỏ tới MCP endpoint của Linear, Claude sẽ liệt kê các tool của Linear rồi gọi một tool phù hợp. Điều tương tự áp dụng cho hầu như mọi server tuân thủ chuẩn. Chúng ta không định nghĩa một tool nào. Chúng ta không viết một Linear client nào. Linear đang tự bảo trì phần đó.

![Terminal output listing the Linear MCP server](https://academy.claude.com/assets/media/68fe5bf6c4014b9d7852c1798bd9cd6a29f3604662363025b5cdde44dcd12bc8.png)

## Filtering which tools Claude can use
## Lọc những tool mà Claude được phép dùng

> **EN:**
> MCP servers often expose many, many tools — and you don't always want Claude using all of them. Maybe you don't want it to have write permissions, or you just don't want all those tool definitions taking up context.

**VI:** Các MCP server thường cung cấp rất nhiều tool — và không phải lúc nào bạn cũng muốn Claude dùng tất cả chúng. Có thể bạn không muốn cấp cho nó quyền ghi, hoặc đơn giản là không muốn toàn bộ các định nghĩa tool đó chiếm dụng context.

> **EN:**
> The fix: disable everything by default, then enable only the specific tools you want. Here's that pattern with a Slack MCP server:

**VI:** Cách giải quyết: tắt toàn bộ theo mặc định, sau đó chỉ bật riêng những tool cụ thể bạn muốn. Dưới đây là mẫu cấu hình đó với Slack MCP server:

```
tools=[
    {
        "type": "mcp_toolset",
        "mcp_server_name": "slack",
        "default_config": {
            "enabled": False,
        },
        "configs": {
            "search_messages": {"enabled": True},
            "list_channels": {"enabled": True},
        },
    }
]
```

> **EN:**
> Now Claude can search Slack and list channels, but it can't post or delete. This is useful when you trust a service for reads but don't want Claude writing on your behalf by accident.

**VI:** Giờ đây Claude có thể tìm kiếm trên Slack và liệt kê các kênh, nhưng không thể đăng bài hay xóa dữ liệu. Cách này rất hữu ích khi bạn tin tưởng dùng một dịch vụ để đọc dữ liệu nhưng không muốn Claude vô tình ghi thay mặt bạn.

## Recap
## Tổng kết

> **EN:**
> - **MCP exists so you don't have to maintain integrations** someone else has already built. The service provider publishes an MCP server and keeps it up to date — you change nothing when their API changes.

**VI:** - **MCP tồn tại để bạn không phải bảo trì những phần tích hợp** mà người khác đã xây dựng sẵn. Nhà cung cấp dịch vụ phát hành MCP server và luôn cập nhật nó — bạn không phải sửa gì khi API của họ thay đổi.

> **EN:**
> - Pick the right feature for the job: **tools for your data, skills for your process, MCP for third-party services**.

**VI:** - Chọn đúng tính năng cho đúng việc: **tools cho dữ liệu của bạn, skills cho quy trình của bạn, MCP cho dịch vụ bên thứ ba**.

> **EN:**
> - Declare the connection in `mcp_servers` (type, URL, name, optional auth token) and grant access with an `mcp_toolset` entry in `tools`. Claude introspects the server and discovers the tools on its own — no schemas to write.

**VI:** - Khai báo kết nối trong `mcp_servers` (type, URL, name, auth token tùy chọn) và cấp quyền truy cập bằng một mục `mcp_toolset` trong `tools`. Claude tự introspect server và tự khám phá các tool — không cần viết schema.

> **EN:**
> - Scope down access by setting `default_config: {"enabled": False}` and enabling specific tools in `configs` — handy for keeping a server read-only.

**VI:** - Giới hạn quyền truy cập bằng cách đặt `default_config: {"enabled": False}` và chỉ bật các tool cụ thể trong `configs` — rất tiện để giữ server ở chế độ chỉ đọc.

> **EN:**
> - The MCP connector is currently in beta, so include the beta header on your requests.

**VI:** - MCP connector hiện đang ở giai đoạn beta, vì vậy hãy kèm theo beta header trong các request của bạn.

> **EN:**
> - Visit **modelcontextprotocol.io** for the list of available servers and to learn more about the protocol.

**VI:** - Truy cập **modelcontextprotocol.io** để xem danh sách các server hiện có và tìm hiểu thêm về giao thức này.
