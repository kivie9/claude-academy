# 8.3 — PDF support
**Tiêu đề (VI):** Hỗ trợ PDF
- **Khóa học:** Claude on Google Cloud · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289198
- **Bản tiếng Anh nguyên gốc:** [`03-pdf-support.en.md`](./03-pdf-support.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

#### Downloads
#### Tải xuống

> **EN:**
> - [earth.pdf](https://anthropic.skilljar.com/claude-with-google-vertex/289198) *(tải từ trang bài học)*

**VI:** - [earth.pdf](https://anthropic.skilljar.com/claude-with-google-vertex/289198) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Besides images, Claude can also read content directly out of a PDF file. I'm going to show you how you do that in this video. Attached to this video, you will find a document called earth.pdf. If you open it up, you'll see that it's just a couple of pages out of the Wikipedia article on Earth. So make sure you download this PDF file and place it inside the same directory as your notebook. To read a PDF file, we use almost the exact same code that we use for reading an image and feeding the image into Claude. So I'm going to find where we are currently opening up an image right here, and I'm going to change it to earth.pdf. I'm going to rename this variable from image bytes to how about file bytes, because no longer are we reading an image. I'm going to make sure I update the variable down here as well. I'm going to change the type right here from image to document, and then the media type will go from image slash png to application slash pdf.

**VI [00:00]:** Ngoài hình ảnh, Claude còn có thể đọc trực tiếp nội dung từ một file PDF. Trong video này, mình sẽ hướng dẫn bạn cách thực hiện điều đó. Đính kèm cùng video này, bạn sẽ thấy một tài liệu tên là earth.pdf. Nếu mở ra, bạn sẽ thấy đây chỉ là vài trang trích từ bài viết Wikipedia về Trái Đất. Vì vậy, hãy đảm bảo bạn tải file PDF này về và đặt cùng thư mục với notebook của mình. Để đọc file PDF, chúng ta dùng đoạn code gần như giống hệt đoạn code dùng để đọc hình ảnh và đưa hình ảnh đó vào Claude. Vậy nên mình sẽ tìm chỗ đang mở file ảnh ngay đây và đổi thành earth.pdf. Mình sẽ đổi tên biến này từ image bytes sang file bytes chẳng hạn, vì chúng ta không còn đọc hình ảnh nữa. Mình cũng đảm bảo cập nhật biến này ở phía dưới. Ở đây, mình sẽ đổi type từ image sang document, rồi media type sẽ đổi từ image/png sang application/pdf.

> **EN [00:54]:** And then finally, the question that we're asking of Claude about this document, rather than feeding in our big prompt that we have in the previous cell, I'm going to ask Claude to summarize the document in one sentence. And let's see what we get out of Claude. So I'm going to run this. And there's the summary. It looks like it successfully read the contents of that PDF file. Now, Claude has the ability to not only read text out of a PDF, it can also read images or charts, tables, and so on. So you should really think of Claude as being like a one stop shop for extracting just about any kind of information out of a PDF document.

**VI [00:54]:** Và cuối cùng là câu hỏi mà chúng ta đặt cho Claude về tài liệu này: thay vì đưa vào prompt lớn như ở cell trước, mình sẽ yêu cầu Claude tóm tắt tài liệu trong một câu. Hãy cùng xem Claude trả về kết quả gì nhé. Mình sẽ chạy đoạn code này. Và đây là bản tóm tắt. Có vẻ như Claude đã đọc thành công nội dung của file PDF đó. Claude không chỉ có khả năng đọc văn bản từ PDF, mà còn có thể đọc hình ảnh hoặc biểu đồ, bảng biểu, v.v. Vì vậy, bạn thực sự nên xem Claude như một giải pháp trọn gói để trích xuất hầu hết mọi loại thông tin từ một tài liệu PDF.
