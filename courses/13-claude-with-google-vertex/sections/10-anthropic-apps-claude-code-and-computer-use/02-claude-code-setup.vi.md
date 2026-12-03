# 10.2 — Cài đặt Claude Code

- **Khóa học:** Claude trên Google Cloud · **Chương 10:** Ứng dụng Anthropic - Claude Code và computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289232
- **Bản tiếng Anh gốc:** [`02-claude-code-setup.en.md`](./02-claude-code-setup.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng tìm hiểu về Claude Code. Chúng ta sẽ thực hiện một số bước cài đặt, tìm hiểu cách nó hoạt động và xem qua một số trường hợp sử dụng nâng cao. Claude Code là một trợ lý lập trình chạy trên terminal. Đây là một chương trình chạy trong terminal của bạn và có thể hỗ trợ rất nhiều tác vụ liên quan đến lập trình. Để giúp bạn thực hiện các dự án lập trình, Claude Code có quyền truy cập vào nhiều công cụ khác nhau. Nó có nhiều công cụ cơ bản như khả năng tìm kiếm, đọc và chỉnh sửa file. Nhưng nó cũng có nhiều công cụ nâng cao như truy xuất nội dung web và truy cập terminal. Cuối cùng, Claude Code có thể đóng vai trò là một MCP client. Và bạn biết điều đó có nghĩa là gì rồi đấy. Điều đó có nghĩa là nó có thể sử dụng các công cụ được cung cấp bởi các MCP server. Nhờ vậy, chúng ta có thể dễ dàng mở rộng khả năng của Claude Code bằng cách kết nối thêm các MCP server khác. Bây giờ, hãy cùng thực hiện một chút thiết lập và cài đặt Claude Code trên máy của bạn. Việc cài đặt rất đơn giản. Trước tiên, chúng ta sẽ cài đặt Node.js. Có thể bạn đã cài sẵn Node trên máy rồi, và để kiểm tra xem có hay chưa, hãy mở terminal lên và chạy lệnh NPM help. Nếu thấy kết quả trả về, điều đó có nghĩa là bạn có thể đã cài sẵn Node rồi. Sau khi đã cài đặt Node,

**[01:04]** bạn sẽ chạy lệnh NPM install để cài đặt chính Claude Code. Cuối cùng, bạn cần thiết lập ba biến môi trường khác nhau, mình đã liệt kê đầy đủ ở phía dưới sơ đồ này. Bạn có thể xem hướng dẫn thiết lập đầy đủ trong tài liệu chính thức của Anthropic tại docs.anthropic.com. Bây giờ bạn hãy tự thực hiện quy trình thiết lập này nhé, nhắc lại là chỉ với ba bước ngay tại đây thôi. Ngay sau khi bạn hoàn tất, chúng ta sẽ cùng thực hiện một dự án nhỏ để xem Claude Code thực sự có thể giúp chúng ta làm được những gì.
