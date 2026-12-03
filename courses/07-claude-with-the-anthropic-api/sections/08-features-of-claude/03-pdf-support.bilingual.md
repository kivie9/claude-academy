# 8.3 — PDF support
**Tiêu đề (VI):** Hỗ trợ PDF
- **Khóa học:** Building with the Claude API · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287768
- **Bản tiếng Anh nguyên gốc:** [`03-pdf-support.en.md`](./03-pdf-support.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude can read and analyze PDF files directly, making it a powerful tool for document processing. This capability works similarly to image processing, but with a few key differences in how you structure your code.

**VI:** Claude có thể đọc và phân tích trực tiếp các file PDF, giúp nó trở thành một công cụ mạnh mẽ cho việc xử lý tài liệu. Khả năng này hoạt động tương tự như xử lý hình ảnh, nhưng có một vài khác biệt quan trọng trong cách bạn cấu trúc mã nguồn.

## Setting Up PDF Processing
## Thiết lập xử lý PDF

> **EN:**
> To process a PDF file with Claude, you'll use nearly identical code to what you'd use for images. The main differences are in the file type specifications and variable names for clarity.

**VI:** Để xử lý một file PDF với Claude, bạn sẽ sử dụng đoạn code gần như giống hệt với cách dùng cho hình ảnh. Sự khác biệt chính nằm ở phần khai báo loại file và tên biến để code rõ ràng hơn.

> **EN:**
> Here's how to modify your existing image processing code for PDFs:

**VI:** Dưới đây là cách chỉnh sửa đoạn code xử lý hình ảnh hiện có của bạn để áp dụng cho PDF:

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

## Key Changes from Image Processing
## Những thay đổi chính so với xử lý hình ảnh

> **EN:**
> When adapting your image processing code for PDFs, you need to update several elements:

**VI:** Khi điều chỉnh đoạn code xử lý hình ảnh sang PDF, bạn cần cập nhật một số thành phần sau:

> **EN:**
> - Change the file extension from `.png` to `.pdf`

**VI:** - Đổi phần mở rộng của file từ `.png` sang `.pdf`

> **EN:**
> - Update the variable name from `image_bytes` to `file_bytes` for clarity

**VI:** - Cập nhật tên biến từ `image_bytes` sang `file_bytes` để rõ nghĩa hơn

> **EN:**
> - Set the type to `"document"` instead of `"image"`

**VI:** - Đặt type thành `"document"` thay vì `"image"`

> **EN:**
> - Change the media type to `"application/pdf"` instead of `"image/png"`

**VI:** - Đổi media type thành `"application/pdf"` thay vì `"image/png"`

## What Claude Can Extract from PDFs
## Những gì Claude có thể trích xuất từ PDF

> **EN:**
> Claude's PDF processing capabilities go beyond simple text extraction. It can analyze and understand:

**VI:** Khả năng xử lý PDF của Claude không chỉ dừng lại ở việc trích xuất văn bản đơn thuần. Nó có thể phân tích và hiểu:

> **EN:**
> - Text content throughout the document

**VI:** - Nội dung văn bản xuyên suốt tài liệu

> **EN:**
> - Images and charts embedded in the PDF

**VI:** - Hình ảnh và biểu đồ được nhúng trong PDF

> **EN:**
> - Tables and their data relationships

**VI:** - Bảng biểu và mối quan hệ dữ liệu bên trong bảng

> **EN:**
> - Document structure and formatting

**VI:** - Cấu trúc và định dạng tài liệu

> **EN:**
> This makes Claude essentially a one-stop solution for extracting any type of information from PDF documents, whether you need summaries, data analysis, or specific content extraction.

**VI:** Nhờ đó, Claude về cơ bản trở thành giải pháp trọn gói để trích xuất bất kỳ loại thông tin nào từ tài liệu PDF, dù bạn cần tóm tắt, phân tích dữ liệu hay trích xuất nội dung cụ thể.

> **EN:**
> The example above shows Claude successfully processing a Wikipedia article about Earth that was saved as a PDF, demonstrating how it can understand and summarize complex document content in a single sentence.

**VI:** Ví dụ trên cho thấy Claude xử lý thành công một bài viết Wikipedia về Trái Đất được lưu dưới dạng PDF, minh họa cách nó có thể hiểu và tóm tắt nội dung tài liệu phức tạp chỉ trong một câu duy nhất.

#### Downloads
#### Tải xuống

> **EN:**
> - [earth.pdf](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287768) *(tải từ trang bài học)*

**VI:** - [earth.pdf](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287768) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Besides images, Claude can also read content directly out of a PDF file. I'm going to show you how you do that in this video. Attached to this video, you will find a document called earth.pdf. If you open it up, you'll see that it's just a couple of pages out of the Wikipedia article on Earth. So make sure you download this PDF file and place it inside the same directory as your notebook. To read a PDF file, we use almost the exact same code that we use for reading an image and feeding the image into Claude. So I'm going to find where we are currently opening up an image right here, and I'm going to change it to earth.pdf. I'm going to rename this variable from image bytes to how about file bytes, because no longer are we reading an image. I'm going to make sure I update the variable down here as well. I'm going to change the type right here from image to document, and then the media type will go from image slash png to application slash pdf.

**VI [00:00]:** Ngoài hình ảnh, Claude còn có thể đọc trực tiếp nội dung từ một file PDF. Trong video này, mình sẽ hướng dẫn bạn cách thực hiện điều đó. Đính kèm cùng video này, bạn sẽ thấy một tài liệu tên là earth.pdf. Nếu mở ra, bạn sẽ thấy đây chỉ là vài trang trích từ bài viết Wikipedia về Trái Đất. Vì vậy, hãy đảm bảo bạn tải file PDF này về và đặt cùng thư mục với notebook của mình. Để đọc file PDF, chúng ta dùng đoạn code gần như giống hệt đoạn code dùng để đọc hình ảnh và đưa hình ảnh đó vào Claude. Vậy nên mình sẽ tìm chỗ đang mở file ảnh ngay đây và đổi thành earth.pdf. Mình sẽ đổi tên biến này từ image bytes sang file bytes chẳng hạn, vì chúng ta không còn đọc hình ảnh nữa. Mình cũng đảm bảo cập nhật biến này ở phía dưới. Ở đây, mình sẽ đổi type từ image sang document, rồi media type sẽ đổi từ image/png sang application/pdf.

> **EN [00:54]:** And then finally, the question that we're asking of Claude about this document, rather than feeding in our big prompt that we have in the previous cell, I'm going to ask Claude to summarize the document in one sentence. And let's see what we get out of Claude. So I'm going to run this. And there's the summary. It looks like it successfully read the contents of that PDF file. Now, Claude has the ability to not only read text out of a PDF, it can also read images or charts, tables, and so on. So you should really think of Claude as being like a one stop shop for extracting just about any kind of information out of a PDF document.

**VI [00:54]:** Và cuối cùng là câu hỏi mà chúng ta đặt cho Claude về tài liệu này: thay vì đưa vào prompt lớn như ở cell trước, mình sẽ yêu cầu Claude tóm tắt tài liệu trong một câu. Hãy cùng xem Claude trả về kết quả gì nhé. Mình sẽ chạy đoạn code này. Và đây là bản tóm tắt. Có vẻ như Claude đã đọc thành công nội dung của file PDF đó. Claude không chỉ có khả năng đọc văn bản từ PDF, mà còn có thể đọc hình ảnh hoặc biểu đồ, bảng biểu, v.v. Vì vậy, bạn thực sự nên xem Claude như một giải pháp trọn gói để trích xuất hầu hết mọi loại thông tin từ một tài liệu PDF.
