# 4.2 — Ôn tập MCP

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 4:** Đánh giá và tổng kết
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296691
- **Bản tiếng Anh gốc:** [`02-mcp-review.en.md`](./02-mcp-review.en.md)

---

Sau khi đã xây dựng xong MCP server, hãy cùng ôn lại ba thành phần cốt lõi (primitive) của server và hiểu rõ khi nào nên dùng từng thành phần. Điểm mấu chốt là mỗi thành phần này được kiểm soát bởi một lớp khác nhau trong kiến trúc ứng dụng của bạn.

## Tools: Do model kiểm soát

Tools được kiểm soát hoàn toàn bởi Claude. Model AI sẽ tự quyết định khi nào cần gọi các hàm này, và kết quả trả về được Claude sử dụng trực tiếp để hoàn thành tác vụ.

Tools rất phù hợp để trang bị cho Claude những khả năng bổ sung mà nó có thể tự chủ sử dụng. Khi bạn yêu cầu Claude "tính căn bậc hai của 3 bằng JavaScript", chính Claude sẽ quyết định gọi tool thực thi JavaScript để chạy phép tính đó.

## Resources: Do ứng dụng kiểm soát

Resources được kiểm soát bởi mã nguồn ứng dụng của bạn. Ứng dụng sẽ quyết định khi nào cần lấy dữ liệu từ resource và sử dụng chúng ra sao — thường là để hiển thị trên UI hoặc bổ sung ngữ cảnh cho cuộc hội thoại.

Trong dự án vừa rồi, chúng ta đã sử dụng resources theo hai cách:

- Lấy dữ liệu để điền vào các tùy chọn tự động hoàn thành (autocomplete) trên UI

- Truy xuất nội dung để bổ sung thêm ngữ cảnh cho prompt

Hãy hình dung tính năng "Add from Google Drive" trên giao diện của Claude — mã nguồn ứng dụng sẽ xác định những tài liệu nào được hiển thị và xử lý việc đưa nội dung của chúng vào ngữ cảnh trò chuyện.

## Prompts: Do người dùng kiểm soát

Prompts được kích hoạt bởi thao tác của người dùng. Người dùng quyết định khi nào chạy các quy trình (workflow) định sẵn này thông qua tương tác UI như nhấn nút, chọn từ menu, hoặc gõ slash command.

Prompts là lựa chọn lý tưởng để triển khai các workflow mà người dùng có thể kích hoạt theo nhu cầu. Trên giao diện của Claude, các nút workflow nằm bên dưới khung nhập liệu chính là ví dụ về prompts — những quy trình được tối ưu và thiết lập sẵn để người dùng khởi chạy chỉ với một cú nhấp chuột.

## Lựa chọn thành phần phù hợp

Dưới đây là hướng dẫn chọn nhanh:

- **Cần cung cấp thêm khả năng mới cho Claude?** Hãy dùng tools

- **Cần đưa dữ liệu vào ứng dụng cho UI hoặc làm ngữ cảnh?** Hãy dùng resources

- **Muốn tạo các workflow định sẵn cho người dùng?** Hãy dùng prompts

Bạn có thể thấy cả ba thành phần này hoạt động ngay trên giao diện chính thức của Claude. Các nút workflow thể hiện prompts, tính năng tích hợp Google Drive minh họa cho resources, và khi Claude thực thi mã hay tính toán, đó chính là lúc nó sử dụng tools ở phía sau.

Đây là những nguyên tắc tổng quan giúp bạn chọn đúng thành phần cho từng trường hợp sử dụng cụ thể. Mỗi thành phần phục vụ một phần khác nhau trong kiến trúc ứng dụng của bạn — tools phục vụ model, resources phục vụ ứng dụng, và prompts phục vụ người dùng.
