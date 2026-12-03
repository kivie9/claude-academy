# 3.3 — MCP

- **Khóa học:** Claude Platform 101 · **Chương 3:** Mở rộng Agent của bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486260
- **Bản tiếng Anh gốc:** [`03-mcp.en.md`](./03-mcp.en.md)

---

### MCP

Chúng ta đã có tools, skills và connectors. Vậy tại sao **MCP** lại tồn tại? Thoạt nhìn, nó giống như một API thứ hai xếp chồng lên trên API. Đây là câu hỏi hoàn toàn hợp lý — và câu trả lời nằm ở việc ai là người bảo trì mã tích hợp.

## Vấn đề bảo trì

Giả sử agent của bạn cần lấy task từ Asana, kiểm tra Google Calendar và tìm kiếm trên Slack — tất cả trong một lượt. Với custom tools (công cụ tùy chỉnh), bạn phải viết ba phần tích hợp. Việc đó vẫn làm được. Phần đau đầu đến sau đó: bạn còn phải **bảo trì** các phần tích hợp đó mỗi khi một trong những dịch vụ kia thay đổi API, vốn xảy ra rất thường xuyên. Chúc mừng, giờ đây bạn đang phải bảo trì cả một đống wrapper API của bên thứ ba.

MCP chuyển gánh nặng bảo trì đó sang nhà cung cấp dịch vụ. Asana phát hành một MCP server. Slack phát hành một server. Google cũng phát hành một server. Mỗi server cung cấp các tool riêng — kèm theo mô tả, schema và cơ chế xác thực — thông qua một giao thức chuẩn. Khi API của họ thay đổi, họ tự cập nhật server của mình. Bạn không cần thay đổi gì cả.

## So sánh Tools, skills và MCP

Ba tính năng này đảm nhiệm các công việc khác nhau:

- **Tools** kết nối Claude với các hệ thống nội bộ của bạn — cơ sở dữ liệu, trình theo dõi dự án hay các API độc quyền của bạn. Bạn sở hữu mã nguồn nên bạn cũng tự chịu trách nhiệm bảo trì.

- **Skills** dạy cho Claude một quy trình — mẫu báo cáo hay danh sách kiểm tra (checklist) đánh giá của bạn. Skills là các hướng dẫn, không nhất thiết phải là tích hợp hệ thống.

- **MCP** kết nối Claude với các dịch vụ bên thứ ba, nơi nhà cung cấp dịch vụ tự bảo trì phần tích hợp. Bạn không phải tự viết wrapper cho Asana — Asana đã làm sẵn việc đó.

Nói ngắn gọn: **tools dành cho hệ thống của bạn, skills dành cho quy trình của bạn, và MCP dành cho dịch vụ của mọi người khác.**

![Comparison cards for Tools, Skills, and MCP, with the MCP card highlighted: connects Claude to third-party services, maintained by the service provider](https://academy.claude.com/assets/media/821da22122cacc23edfad5b7e7589d7f2b8975df8479f2ace1444eee7dd8ad18.png)

## Kết nối với một MCP server

Cách rõ ràng nhất để hình dung về MCP là trỏ Claude tới bất kỳ MCP server nào và để nó tự khám phá những gì có sẵn. Trong ví dụ này, chúng ta sẽ dùng Linear MCP server, với thông tin kết nối và auth token được lưu trong file `.env`.

Có hai thành phần phối hợp với nhau trong request. Khóa `mcp_servers` khai báo kết nối — gồm type, URL, name để tham chiếu và tùy chọn auth token. Sau đó, một tool có type là `mcp_toolset` sẽ cấu hình những tool nào từ server đó mà Claude được phép dùng. Mặc định là toàn bộ, nhưng nếu muốn giới hạn phạm vi lại, đây chính là chỗ bạn thiết lập.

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

Lưu ý rằng chúng ta không hề viết một tool schema nào. Claude sẽ tự **kiểm tra cấu trúc (introspect)** của server, lấy về danh sách các tool cùng schema của chúng, rồi chọn ra tool phù hợp cho prompt. Tại thời điểm bài học này, MCP connector đang ở giai đoạn beta — hãy để ý beta header trong request.

Khi chạy đoạn mã, nếu MCP URL của bạn trỏ tới MCP endpoint của Linear, Claude sẽ liệt kê các tool của Linear rồi gọi một tool phù hợp. Điều tương tự áp dụng cho hầu như mọi server tuân thủ chuẩn. Chúng ta không định nghĩa một tool nào. Chúng ta không viết một Linear client nào. Linear đang tự bảo trì phần đó.

![Terminal output listing the Linear MCP server](https://academy.claude.com/assets/media/68fe5bf6c4014b9d7852c1798bd9cd6a29f3604662363025b5cdde44dcd12bc8.png)

## Lọc những tool mà Claude được phép dùng

Các MCP server thường cung cấp rất nhiều tool — và không phải lúc nào bạn cũng muốn Claude dùng tất cả chúng. Có thể bạn không muốn cấp cho nó quyền ghi, hoặc đơn giản là không muốn toàn bộ các định nghĩa tool đó chiếm dụng context.

Cách giải quyết: tắt toàn bộ theo mặc định, sau đó chỉ bật riêng những tool cụ thể bạn muốn. Dưới đây là mẫu cấu hình đó với Slack MCP server:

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

Giờ đây Claude có thể tìm kiếm trên Slack và liệt kê các kênh, nhưng không thể đăng bài hay xóa dữ liệu. Cách này rất hữu ích khi bạn tin tưởng dùng một dịch vụ để đọc dữ liệu nhưng không muốn Claude vô tình ghi thay mặt bạn.

## Tổng kết

- **MCP tồn tại để bạn không phải bảo trì những phần tích hợp** mà người khác đã xây dựng sẵn. Nhà cung cấp dịch vụ phát hành MCP server và luôn cập nhật nó — bạn không phải sửa gì khi API của họ thay đổi.

- Chọn đúng tính năng cho đúng việc: **tools cho dữ liệu của bạn, skills cho quy trình của bạn, MCP cho dịch vụ bên thứ ba**.

- Khai báo kết nối trong `mcp_servers` (type, URL, name, auth token tùy chọn) và cấp quyền truy cập bằng một mục `mcp_toolset` trong `tools`. Claude tự introspect server và tự khám phá các tool — không cần viết schema.

- Giới hạn quyền truy cập bằng cách đặt `default_config: {"enabled": False}` và chỉ bật các tool cụ thể trong `configs` — rất tiện để giữ server ở chế độ chỉ đọc.

- MCP connector hiện đang ở giai đoạn beta, vì vậy hãy kèm theo beta header trong các request của bạn.

- Truy cập **modelcontextprotocol.io** để xem danh sách các server hiện có và tìm hiểu thêm về giao thức này.
