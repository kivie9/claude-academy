# 3.7 — Bài tập về system prompt

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289157
- **Bản tiếng Anh gốc:** [`07-system-prompts-exercise.en.md`](./07-system-prompts-exercise.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng làm một bài tập nhanh về system prompt. Tôi đã cập nhật notebook của mình và hiện đang yêu cầu Claude viết một hàm Python để kiểm tra ký tự trùng lặp trong một chuỗi. Nếu chạy đoạn này và in ra kết quả, tôi sẽ thấy một lượng code rất lớn được tạo ra ở đây. Thực tế thì chỉ có một ít code thôi, còn lại là rất nhiều phần giải thích và comment đi kèm. Vì vậy, trong bài tập này, chúng ta sẽ thử giảm bớt lượng nội dung được tạo ra đó. Tôi muốn thu gọn phần triển khai hàm này lại đến mức súc tích nhất có thể. Để làm được điều này, bạn hãy viết một system prompt và truyền nó vào lời gọi hàm chat. System prompt của bạn cần gán cho Claude một vai trò và khuyến khích Claude phản hồi súc tích nhất có thể. Một lần nữa, bạn hãy tạm dừng video tại đây để tự mình thử làm trước, rồi chúng ta sẽ cùng xem lời giải ngay sau đây.

**[00:47]** Để giải quyết bài này, tôi sẽ truyền một system prompt vào lời gọi hàm chat. Bên trong đó, tôi sẽ gán cho Claude một vai trò khuyến khích mô hình viết code thật ngắn gọn. Tôi sẽ viết: bạn là một kỹ sư Python viết code cực kỳ súc tích. Bây giờ hãy chạy cell này và xem phản hồi trả về như thế nào. Tuyệt vời, kết quả này đúng với những gì tôi mong đợi hơn hẳn. Bạn sẽ thấy phần code thực tế dùng để kiểm tra tính duy nhất này rất, rất ngắn, ngắn hơn nhiều so với đoạn code chúng ta vừa thấy lúc nãy. Hy vọng bạn đã làm tốt bài tập này. Còn nếu chưa được thì cũng hoàn toàn bình thường thôi, vì xuyên suốt khóa học sẽ còn nhiều bài tập khác để bạn thử sức.
