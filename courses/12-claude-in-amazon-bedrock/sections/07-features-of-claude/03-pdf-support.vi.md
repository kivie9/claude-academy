# 7.3 — Hỗ trợ PDF

- **Khóa học:** Claude với Amazon Bedrock · **Chương 7:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839
- **Bản tiếng Anh gốc:** [`03-pdf-support.en.md`](./03-pdf-support.en.md)

---

Claude có thể đọc và phân tích tài liệu PDF dễ dàng tương tự như cách xử lý hình ảnh. Khả năng này mở ra nhiều ứng dụng mạnh mẽ cho các quy trình phân tích, tóm tắt tài liệu và hỏi đáp.

## Thiết lập xử lý PDF

Để làm việc với tệp PDF, bạn cần thực hiện một vài thay đổi quan trọng đối với cấu trúc tin nhắn tiêu chuẩn. Quy trình này tương tự như xử lý hình ảnh, nhưng có một số khác biệt quan trọng trong phần đặc tả tài liệu.

Trước tiên, hãy đọc tệp PDF của bạn dưới dạng dữ liệu nhị phân:

```
with open("./earth.pdf", "rb") as f:
    file_bytes = f.read()
```

## Cấu trúc tin nhắn tài liệu

Cấu trúc tin nhắn cho PDF khác với hình ảnh ở một số điểm. Thay vì đối tượng "image", bạn sẽ sử dụng đối tượng "document" với các trường bắt buộc sau:

```
add_user_message(
    messages,
    [
        {"document": {"format": "pdf", "name": "earth", "source": {"bytes": file_bytes}}},
        {"text": "Summarize this document in one sentence"},
    ],
)
```

Các điểm chính về cấu trúc tài liệu:

- Dùng `"document"` thay cho `"image"`

- Thiết lập `"format": "pdf"`

- Thêm trường `"name"` chứa tên tệp không bao gồm phần mở rộng

- Trường `"source"` chứa dữ liệu byte của tệp

Khi bạn chạy đoạn mã này, Claude sẽ phân tích toàn bộ nội dung PDF và đưa ra phản hồi toàn diện. Trong trường hợp này, mô hình đã tóm tắt thành công bài viết Wikipedia về Trái Đất, cho thấy khả năng xử lý tài liệu nhiều trang có bố cục phức tạp, hình ảnh và thông tin có cấu trúc.

## Những gì Claude có thể làm với PDF

Claude có thể xử lý nhiều tác vụ với tệp PDF:

- Trích xuất và tóm tắt thông tin chính

- Trả lời các câu hỏi cụ thể về nội dung tài liệu

- Phân tích cấu trúc và định dạng tài liệu

- Xử lý hiệu quả tài liệu nhiều trang

- Làm việc với các tệp PDF chứa cả văn bản lẫn hình ảnh

Khả năng xử lý PDF càng trở nên mạnh mẽ hơn khi kết hợp với các tính năng khác như citations (trích dẫn), cho phép Claude tham chiếu đến các phần cụ thể của tài liệu trong câu trả lời. Điều này đặc biệt hữu ích cho các quy trình nghiên cứu, phân tích tài liệu và trích xuất nội dung.

#### Tải xuống

- [003_pdf.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839) *(tải từ trang bài học)*

- [earth.pdf](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Bên cạnh việc đọc hình ảnh, Claude cũng có thể đọc nội dung của tài liệu PDF rất dễ dàng. Hãy cùng xem một ví dụ nhanh về tính năng này. Trước tiên, ở phần đính kèm của bài học này, bạn sẽ thấy một tệp PDF tên là earth.pdf. Đây là bản in ba trang đầu của bài viết Wikipedia về Trái Đất, chứa một số thông tin về Trái Đất và hành tinh của chúng ta. Hãy đảm bảo bạn tải tệp đính kèm này về và đặt vào cùng thư mục với notebook của bạn. Vì vậy, nếu notebook của tôi nằm trong thư mục này, bạn sẽ thấy earth.pdf nằm ngay bên cạnh nó. Sau đó, để đọc nội dung của tệp PDF đó và trò chuyện dựa trên nó, chúng ta chỉ cần thay đổi một vài thuộc tính ngay trong chính đoạn mã hiện có này. Đầu tiên, thay vì mở hình ảnh kia, tôi sẽ mở tệp ./earth.pdf.

**[00:46]** Tiếp theo, để đặt tên cho hợp lý, chúng ta không nên gọi biến này là image bytes nữa, tôi sẽ đổi tên thành file bytes và nhớ cập nhật tên này ở bên dưới luôn. Đây là phần duy nhất hơi lắt léo: chúng ta cần cập nhật vài chỗ trong cấu trúc này, cụ thể là phần image. Đầu tiên, tôi sẽ đổi image thành document, đổi format sang PDF. Ngay sau trường format PDF đó, tôi sẽ thêm một cặp key-value nữa với name là Earth. Ý nghĩa ở đây là trường này dùng để chứa tên tệp bạn đang đính kèm nhưng không có phần mở rộng.

**[01:25]** Nghĩa là không ghi earth.pdf, mà chỉ ghi mỗi earth thôi. Sau đó, chúng ta có thể cập nhật prompt. Tôi sẽ nhập trực tiếp một chuỗi cố định vào đây để yêu cầu Claude tóm tắt tài liệu này trong một câu. Rồi tôi sẽ chạy đoạn mã này để xem kết quả thế nào. Rất rõ ràng, Claude đã đọc được tệp PDF đó, xem xét toàn bộ nội dung bên trong và đưa ra một phản hồi hợp lý. Việc đọc nội dung PDF cực kỳ hữu ích, đặc biệt là khi bạn kết hợp nó với một tính năng khác mà chúng ta sẽ tìm hiểu ngay sau đây, gọi là citations (trích dẫn).
