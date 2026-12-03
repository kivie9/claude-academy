# 3.7 — Bài tập về system prompt

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287724
- **Bản tiếng Anh gốc:** [`07-system-prompts-exercise.en.md`](./07-system-prompts-exercise.en.md)

---

id="lesson-main-content" style="top: 57px;">

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng làm một bài tập nhanh về system prompt. Tôi đã cập nhật notebook của mình và hiện đang yêu cầu Claude viết một hàm Python để kiểm tra xem một chuỗi có ký tự trùng lặp hay không. Nếu chạy đoạn này và in ra kết quả, tôi sẽ thấy lượng nội dung được tạo ra cực kỳ nhiều. Trong đó có một phần code, nhưng cũng đi kèm rất nhiều giải thích và comment. Vì vậy, tôi muốn thực hiện một bài tập ở đây để thử giảm bớt lượng nội dung được tạo ra. Tôi muốn rút gọn phần cài đặt của hàm này xuống mức súc tích nhất có thể. Để làm được điều đó, tôi muốn bạn viết một system prompt và truyền vào lời gọi hàm chat. System prompt của bạn cần gán một vai trò cho Claude và khuyến khích mô hình phản hồi ngắn gọn nhất có thể. Một lần nữa, bạn hãy tạm dừng video tại đây, thử tự làm trước, rồi chúng ta sẽ cùng xem lời giải ngay bây giờ.

**[00:47]** Để giải quyết bài này, tôi sẽ truyền một system prompt vào lời gọi hàm chat. Bên trong đó, tôi sẽ gán cho Claude một vai trò khuyến khích mô hình viết code thật ngắn gọn. Tôi sẽ viết: bạn là một kỹ sư Python viết code cực kỳ súc tích. Bây giờ hãy chạy cell này và xem phản hồi trả về như thế nào. Tuyệt vời, kết quả này đúng với những gì tôi mong đợi hơn hẳn. Bạn sẽ thấy phần code thực tế dùng để kiểm tra tính duy nhất này rất, rất ngắn, ngắn hơn nhiều so với đoạn code chúng ta vừa thấy lúc nãy. Hy vọng bạn đã làm tốt bài tập này. Còn nếu chưa được thì cũng hoàn toàn bình thường thôi, vì xuyên suốt khóa học sẽ còn nhiều bài tập khác để bạn thử sức.
