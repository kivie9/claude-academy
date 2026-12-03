# 2.3 — Trình kiểm tra server

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 2:** Thực hành với MCP server
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296693
- **Bản tiếng Anh gốc:** [`03-the-server-inspector.en.md`](./03-the-server-inspector.en.md)

---

Khi xây dựng các MCP server, bạn cần một cách để kiểm thử chức năng mà không phải kết nối với một ứng dụng hoàn chỉnh. Python MCP SDK tích hợp sẵn một trình kiểm tra chạy trên trình duyệt, cho phép bạn debug và kiểm thử server theo thời gian thực.

## Khởi động Inspector

Trước tiên, hãy đảm bảo môi trường Python của bạn đã được kích hoạt (kiểm tra file README của dự án để xem lệnh chính xác). Sau đó, chạy inspector bằng lệnh:

```
mcp dev mcp_server.py
```

Lệnh này sẽ khởi động một development server và cung cấp cho bạn một URL cục bộ, thường có dạng như `http://127.0.0.1:6274`. Mở URL này trong trình duyệt để truy cập MCP Inspector.

## Sử dụng giao diện Inspector

Giao diện của inspector đang được tích cực phát triển nên có thể trông hơi khác khi bạn sử dụng. Tuy nhiên, các chức năng cốt lõi vẫn giữ nguyên. Hãy tìm các thành phần chính sau:

- Nút **Connect** để khởi động MCP server của bạn

- Các tab điều hướng cho **Resources**, **Tools**, **Prompts** và các tính năng khác

- Bảng liệt kê và kiểm thử các tool

Trước tiên, hãy nhấp vào nút Connect để khởi tạo server. Bạn sẽ thấy trạng thái kết nối chuyển từ "Disconnected" sang "Connected".

## Kiểm thử các tool của bạn

Chuyển đến mục Tools và nhấp vào "List Tools" để xem tất cả các tool khả dụng từ server của bạn. Khi bạn chọn một tool, bảng bên phải sẽ hiển thị thông tin chi tiết và các trường đầu vào của tool đó.

Ví dụ, để kiểm thử một tool đọc tài liệu:

- Chọn tool `read_doc_contents`

- Nhập ID tài liệu (chẳng hạn như "deposition.md")

- Nhấp vào "Run Tool"

- Kiểm tra kết quả xem có thành công và trả về đúng đầu ra mong đợi hay không

Inspector hiển thị cả trạng thái thành công lẫn dữ liệu thực tế được trả về, giúp bạn dễ dàng xác minh tool của mình hoạt động chính xác.

## Kiểm thử sự tương tác giữa các tool

Bạn có thể kiểm thử tuần tự nhiều tool để xác minh các quy trình phức tạp. Chẳng hạn, sau khi dùng tool chỉnh sửa để thay đổi nội dung một tài liệu, hãy kiểm thử ngay tool đọc để xác nhận các thay đổi đã được áp dụng chính xác.

Inspector duy trì trạng thái server của bạn giữa các tool call, vì vậy các chỉnh sửa vẫn được lưu lại và bạn có thể kiểm chứng toàn bộ chức năng của MCP server.

## Quy trình phát triển

MCP Inspector trở thành một phần thiết yếu trong quy trình phát triển của bạn. Thay vì phải viết các script kiểm thử riêng biệt hoặc kết nối với các ứng dụng hoàn chỉnh, bạn có thể:

- Nhanh chóng lặp lại và cải tiến phần cài đặt các tool

- Kiểm thử các trường hợp biên (edge case) và điều kiện lỗi

- Xác minh sự tương tác giữa các tool và việc quản lý trạng thái

- Debug các sự cố theo thời gian thực

Vòng phản hồi tức thì này giúp việc phát triển MCP server hiệu quả hơn rất nhiều và hỗ trợ phát hiện sớm các lỗi trong quá trình phát triển.
