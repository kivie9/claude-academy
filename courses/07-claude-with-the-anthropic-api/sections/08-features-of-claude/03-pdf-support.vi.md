# 8.3 — Hỗ trợ PDF

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287768
- **Bản tiếng Anh gốc:** [`03-pdf-support.en.md`](./03-pdf-support.en.md)

---

Claude có thể đọc và phân tích trực tiếp các file PDF, giúp nó trở thành một công cụ mạnh mẽ cho việc xử lý tài liệu. Khả năng này hoạt động tương tự như xử lý hình ảnh, nhưng có một vài khác biệt quan trọng trong cách bạn cấu trúc mã nguồn.

## Thiết lập xử lý PDF

Để xử lý một file PDF với Claude, bạn sẽ sử dụng đoạn code gần như giống hệt với cách dùng cho hình ảnh. Sự khác biệt chính nằm ở phần khai báo loại file và tên biến để code rõ ràng hơn.

Dưới đây là cách chỉnh sửa đoạn code xử lý hình ảnh hiện có của bạn để áp dụng cho PDF:

```
with open("earth.pdf", "rb") as f:
file_bytes = base64.standard_b64encode(f.read()).decode("utf-8")

messages = []

add_user_message(
messages,
[
{
"type": "document",
"source": {
"type": "base64",
"media_type": "application/pdf",
"data": file_bytes,
},
},
{"type": "text", "text": "Summarize the document in one sentence"},
],
)

chat(messages)
```

## Những thay đổi chính so với xử lý hình ảnh

Khi điều chỉnh đoạn code xử lý hình ảnh sang PDF, bạn cần cập nhật một số thành phần sau:

- Đổi phần mở rộng của file từ `.png` sang `.pdf`

- Cập nhật tên biến từ `image_bytes` sang `file_bytes` để rõ nghĩa hơn

- Đặt type thành `"document"` thay vì `"image"`

- Đổi media type thành `"application/pdf"` thay vì `"image/png"`

## Những gì Claude có thể trích xuất từ PDF

Khả năng xử lý PDF của Claude không chỉ dừng lại ở việc trích xuất văn bản đơn thuần. Nó có thể phân tích và hiểu:

- Nội dung văn bản xuyên suốt tài liệu

- Hình ảnh và biểu đồ được nhúng trong PDF

- Bảng biểu và mối quan hệ dữ liệu bên trong bảng

- Cấu trúc và định dạng tài liệu

Nhờ đó, Claude về cơ bản trở thành giải pháp trọn gói để trích xuất bất kỳ loại thông tin nào từ tài liệu PDF, dù bạn cần tóm tắt, phân tích dữ liệu hay trích xuất nội dung cụ thể.

Ví dụ trên cho thấy Claude xử lý thành công một bài viết Wikipedia về Trái Đất được lưu dưới dạng PDF, minh họa cách nó có thể hiểu và tóm tắt nội dung tài liệu phức tạp chỉ trong một câu duy nhất.

#### Tải xuống

- [earth.pdf](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287768) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Ngoài hình ảnh, Claude còn có thể đọc trực tiếp nội dung từ một file PDF. Trong video này, mình sẽ hướng dẫn bạn cách thực hiện điều đó. Đính kèm cùng video này, bạn sẽ thấy một tài liệu tên là earth.pdf. Nếu mở ra, bạn sẽ thấy đây chỉ là vài trang trích từ bài viết Wikipedia về Trái Đất. Vì vậy, hãy đảm bảo bạn tải file PDF này về và đặt cùng thư mục với notebook của mình. Để đọc file PDF, chúng ta dùng đoạn code gần như giống hệt đoạn code dùng để đọc hình ảnh và đưa hình ảnh đó vào Claude. Vậy nên mình sẽ tìm chỗ đang mở file ảnh ngay đây và đổi thành earth.pdf. Mình sẽ đổi tên biến này từ image bytes sang file bytes chẳng hạn, vì chúng ta không còn đọc hình ảnh nữa. Mình cũng đảm bảo cập nhật biến này ở phía dưới. Ở đây, mình sẽ đổi type từ image sang document, rồi media type sẽ đổi từ image/png sang application/pdf.

**[00:54]** Và cuối cùng là câu hỏi mà chúng ta đặt cho Claude về tài liệu này: thay vì đưa vào prompt lớn như ở cell trước, mình sẽ yêu cầu Claude tóm tắt tài liệu trong một câu. Hãy cùng xem Claude trả về kết quả gì nhé. Mình sẽ chạy đoạn code này. Và đây là bản tóm tắt. Có vẻ như Claude đã đọc thành công nội dung của file PDF đó. Claude không chỉ có khả năng đọc văn bản từ PDF, mà còn có thể đọc hình ảnh hoặc biểu đồ, bảng biểu, v.v. Vì vậy, bạn thực sự nên xem Claude như một giải pháp trọn gói để trích xuất hầu hết mọi loại thông tin từ một tài liệu PDF.
