# 1.1 — Chào mừng đến với khóa học

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 1:** Giới thiệu
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287818
- **Bản tiếng Anh gốc:** [`01-welcome-to-the-course.en.md`](./01-welcome-to-the-course.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Xin chào và chào mừng bạn đến với hướng dẫn bắt đầu làm việc cùng Claude. Tôi là Stephen Grider, thành viên đội ngũ kỹ thuật (Member of Technical Staff) tại Anthropic. Trong video này, tôi sẽ giới thiệu nhanh về khóa học, giúp bạn nắm được các chủ đề chúng ta sẽ học, những yêu cầu cần chuẩn bị, cũng như chia sẻ một vài mẹo để học hiệu quả. Chúng ta sẽ đi qua rất nhiều chủ đề đa dạng xuyên suốt khóa học. Trước tiên, bạn sẽ tìm hiểu tổng quan về các model do Anthropic cung cấp, rồi nhanh chóng chuyển sang cách truy cập chúng thông qua Anthropic API chính thức. Từ đó, chúng ta sẽ tập trung vào prompting, bắt đầu với các bài đánh giá (evaluations) rồi đến kỹ thuật tối ưu prompt. Tiếp theo là phần tìm hiểu sâu về cách mở rộng khả năng của Claude thông qua tool use. Bạn sẽ nắm được cách đưa ngữ cảnh đặc thù theo tác vụ vào Claude bằng retrieval augmented generation (RAG), rồi tập trung vào việc kết nối Claude với các dịch vụ mới thông qua Model Context Protocol (MCP). Chúng ta sẽ cùng khám phá hai agent do Anthropic phát triển là Claude Code và Computer Use, đồng thời tìm hiểu cách ứng dụng chúng để giải quyết những bài toán thú vị. Cuối cùng, chúng ta sẽ dành thời gian học cách xử lý các tác vụ phức tạp hơn bằng workflow và agent. Nội dung cần học khá nhiều, nên phía bạn cũng cần đáp ứng một vài yêu cầu

**[01:04]** để đảm bảo chúng ta có thể theo kịp toàn bộ nội dung. Đầu tiên, bạn cần có kiến thức cơ bản về Python, cùng với một môi trường Python có thể chạy được notebook. Phần lớn code trong khóa học này sẽ được viết và thực thi trực tiếp trong các notebook. Bạn cũng sẽ cần quyền truy cập Anthropic API, điều này đòi hỏi một tài khoản Anthropic hoặc một API key. Tôi sẽ hướng dẫn bạn cách lấy API key ở phần sau. Cuối cùng, với tốc độ đi qua nhiều chủ đề khác nhau như vậy, tôi có vài mẹo nhỏ giúp bạn học hiệu quả. Thứ nhất, tôi rất khuyến khích bạn tự viết code song song cùng tôi — chỉ xem người khác viết code thì chưa đủ để tiếp thu thực sự. Thứ hai, bạn có thể cân nhắc tăng tốc độ phát video trên trình phát đang dùng. Việc này giúp bạn tiếp cận nội dung nhanh hơn và cũng dễ xem lại những video mà bạn thấy khó.

**[01:51]** Thứ ba, bạn cần chủ động áp dụng các kỹ thuật đã học xuyên suốt khóa học, chẳng hạn như mở rộng hoặc chỉnh sửa lại những notebook mà chúng ta xây dựng. Thứ tư, nếu gặp vướng mắc ở bất kỳ thời điểm nào, hãy hỏi Claude để được hỗ trợ. Claude có thể giúp bạn gỡ rối hầu hết mọi tình huống hoặc làm rõ những điểm khiến bạn còn bối rối. Phần giới thiệu đến đây là đủ rồi — hãy cùng bắt đầu tìm hiểu về Claude trong video tiếp theo nhé.
