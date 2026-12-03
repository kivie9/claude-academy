# 8.3 — Hỗ trợ PDF

- **Khóa học:** Claude trên Google Cloud · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289198
- **Bản tiếng Anh gốc:** [`03-pdf-support.en.md`](./03-pdf-support.en.md)

---

#### Tải xuống

- [earth.pdf](https://anthropic.skilljar.com/claude-with-google-vertex/289198) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Ngoài hình ảnh, Claude còn có thể đọc trực tiếp nội dung từ một file PDF. Trong video này, mình sẽ hướng dẫn bạn cách thực hiện điều đó. Đính kèm cùng video này, bạn sẽ thấy một tài liệu tên là earth.pdf. Nếu mở ra, bạn sẽ thấy đây chỉ là vài trang trích từ bài viết Wikipedia về Trái Đất. Vì vậy, hãy đảm bảo bạn tải file PDF này về và đặt cùng thư mục với notebook của mình. Để đọc file PDF, chúng ta dùng đoạn code gần như giống hệt đoạn code dùng để đọc hình ảnh và đưa hình ảnh đó vào Claude. Vậy nên mình sẽ tìm chỗ đang mở file ảnh ngay đây và đổi thành earth.pdf. Mình sẽ đổi tên biến này từ image bytes sang file bytes chẳng hạn, vì chúng ta không còn đọc hình ảnh nữa. Mình cũng đảm bảo cập nhật biến này ở phía dưới. Ở đây, mình sẽ đổi type từ image sang document, rồi media type sẽ đổi từ image/png sang application/pdf.

**[00:54]** Và cuối cùng là câu hỏi mà chúng ta đặt cho Claude về tài liệu này: thay vì đưa vào prompt lớn như ở cell trước, mình sẽ yêu cầu Claude tóm tắt tài liệu trong một câu. Hãy cùng xem Claude trả về kết quả gì nhé. Mình sẽ chạy đoạn code này. Và đây là bản tóm tắt. Có vẻ như Claude đã đọc thành công nội dung của file PDF đó. Claude không chỉ có khả năng đọc văn bản từ PDF, mà còn có thể đọc hình ảnh hoặc biểu đồ, bảng biểu, v.v. Vì vậy, bạn thực sự nên xem Claude như một giải pháp trọn gói để trích xuất hầu hết mọi loại thông tin từ một tài liệu PDF.
