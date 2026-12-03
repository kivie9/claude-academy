# 9.2 — Cài đặt Claude Code

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276809
- **Bản tiếng Anh gốc:** [`02-claude-code-setup.en.md`](./02-claude-code-setup.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng tìm hiểu về Claude Code. Chúng ta sẽ thực hiện một số bước thiết lập, tìm hiểu cách công cụ này hoạt động và xem qua một vài trường hợp sử dụng nâng cao. Claude Code là một trợ lý lập trình chạy trên terminal. Đây là một chương trình chạy trong terminal của bạn, có thể hỗ trợ rất nhiều tác vụ liên quan đến mã nguồn. Để giúp bạn thực hiện các dự án lập trình, Claude Code có quyền truy cập vào nhiều công cụ khác nhau, bao gồm các công cụ cơ bản như tìm kiếm, đọc và chỉnh sửa file, cũng như nhiều công cụ nâng cao như lấy dữ liệu từ web (web fetching) và truy cập terminal. Cuối cùng, Claude Code có thể đóng vai trò là một MCP client. Và bạn biết điều đó có nghĩa là gì không? Nghĩa là nó có thể sử dụng các công cụ do các MCP server cung cấp, nhờ vậy chúng ta có thể dễ dàng mở rộng khả năng của Claude Code bằng cách tích hợp thêm một số MCP server.

**[00:42]** Bây giờ, hãy cùng thực hiện một vài bước thiết lập và cài đặt Claude Code trên máy của bạn. Việc thiết lập rất đơn giản. Trước tiên, chúng ta sẽ cài đặt một bản Node.js. Có thể bạn đã cài đặt sẵn Node trên máy; để kiểm tra xem đã có hay chưa, hãy mở terminal lên và chạy lệnh npm help. Nếu thấy có kết quả trả về, nhiều khả năng bạn đã cài sẵn Node. Sau khi đã cài Node, bạn sẽ chạy lệnh npm install để cài đặt chính Claude Code. Cuối cùng, theo mặc định, Claude Code sẽ tìm cách truy cập vào API của Anthropic. Vì vậy, chúng ta cần cập nhật một chút cấu hình để Claude Code sử dụng Bedrock. Việc này được thực hiện bằng cách thiết lập ba biến môi trường khác nhau như tôi đã liệt kê ở phía dưới màn hình.

**[01:23]** Một điều cuối cùng cần lưu ý là bạn cũng cần thiết lập AWS credentials, hoặc thay vào đó là thiết lập AWS access key và secret key. Bạn có thể xem hướng dẫn thiết lập đầy đủ trong tài liệu chính thức của Anthropic tại docs.anthropic.com. Bây giờ, tôi sẽ để bạn tự thực hiện quá trình thiết lập này với đúng ba bước như trên. Ngay khi bạn hoàn tất, chúng ta sẽ cùng thực hành qua một dự án nhỏ để xem Claude Code thực sự có thể làm được những gì.
