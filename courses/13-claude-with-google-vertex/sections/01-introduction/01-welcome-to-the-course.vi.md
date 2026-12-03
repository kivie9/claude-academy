# 1.1 — Chào mừng đến với khóa học

- **Khóa học:** Claude trên Google Cloud · **Chương 1:** Giới thiệu
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289145
- **Bản tiếng Anh gốc:** [`01-welcome-to-the-course.en.md`](./01-welcome-to-the-course.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Xin chào và chào mừng bạn đến với hướng dẫn bắt đầu làm việc với Claude. Tôi tên là Stephen Grider, thành viên đội ngũ kỹ thuật tại Anthropic. Trong video này, tôi sẽ giới thiệu nhanh về khóa học, giúp bạn nắm được các chủ đề sẽ học, những yêu cầu cần chuẩn bị để hoàn thành khóa học, cũng như chia sẻ một số mẹo để học hiệu quả. Xuyên suốt khóa học, chúng ta sẽ tìm hiểu rất nhiều chủ đề đa dạng. Trước hết, chúng ta sẽ điểm qua kiến thức nền tảng về các model do Anthropic cung cấp, rồi nhanh chóng chuyển sang cách truy cập chúng qua Vertex. Từ đó, chúng ta sẽ tập trung vào prompting: bắt đầu từ phần đánh giá (evaluation), sau đó là các kỹ thuật thiết kế prompt. Tiếp theo, chúng ta sẽ đi sâu vào việc mở rộng khả năng của Claude thông qua tool use. Chúng ta sẽ tìm hiểu cách đưa ngữ cảnh chuyên biệt theo tác vụ vào Claude bằng Retrieval Augmented Generation, rồi tập trung kết nối Claude với các dịch vụ mới thông qua Model Context Protocol. Chúng ta cũng sẽ cùng khám phá hai agent do Anthropic tạo ra có tên là Claude Code và Compute Use, và cách áp dụng chúng để giải quyết các bài toán thú vị. Cuối cùng, chúng ta sẽ dành thời gian học cách xử lý các tác vụ phức tạp hơn với workflow và agent. Khối lượng nội dung ở đây khá lớn, vì vậy có một vài yêu cầu từ

**[01:02]** phía bạn để đảm bảo chúng ta có thể đi hết toàn bộ khóa học. Đầu tiên, bạn cần có kiến thức cơ bản về Python, cùng với một môi trường Python có thể chạy notebook. Phần lớn code trong khóa học này sẽ được viết và thực thi ngay trong các notebook. Bạn cũng sẽ cần một tài khoản Google Cloud có quyền truy cập vào cả Vertex lẫn các model của Anthropic. Cuối cùng, với tốc độ đi qua các chủ đề khá nhanh, tôi có vài mẹo giúp bạn đạt kết quả tốt. Thứ nhất, tôi rất khuyến khích bạn vừa học vừa tự viết code cùng tôi. Chỉ ngồi xem người khác viết code thực sự chưa đủ để tiếp thu trọn vẹn. Thứ hai, bạn có thể cân nhắc tăng tốc độ phát trong trình phát video mình đang dùng. Điều này sẽ giúp bạn theo kịp nội dung với nhịp độ nhanh hơn và dễ dàng xem lại những video mà bạn cảm thấy khó.

**[01:46]** Thứ ba, bạn cần chủ động áp dụng các kỹ thuật đã học xuyên suốt khóa học, chẳng hạn như mở rộng hoặc chỉnh sửa lại những notebook mà chúng ta xây dựng. Thứ tư, nếu gặp vướng mắc ở bất kỳ thời điểm nào, hãy hỏi Claude để được hỗ trợ. Claude có thể giúp bạn gỡ rối hầu hết mọi tình huống hoặc làm rõ những điểm khiến bạn còn bối rối. Phần giới thiệu đến đây là đủ rồi — hãy cùng bắt đầu tìm hiểu về Claude trong video tiếp theo nhé.
