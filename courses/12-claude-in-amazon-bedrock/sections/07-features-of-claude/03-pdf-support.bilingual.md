# 7.3 — PDF support
**Tiêu đề (VI):** Hỗ trợ PDF
- **Khóa học:** Claude with Amazon Bedrock · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839
- **Bản tiếng Anh nguyên gốc:** [`03-pdf-support.en.md`](./03-pdf-support.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude can read and analyze PDF documents just as easily as it handles images. This capability opens up powerful possibilities for document analysis, summarization, and question-answering workflows.

**VI:** Claude có thể đọc và phân tích tài liệu PDF dễ dàng tương tự như cách xử lý hình ảnh. Khả năng này mở ra nhiều ứng dụng mạnh mẽ cho các quy trình phân tích, tóm tắt tài liệu và hỏi đáp.

## Setting Up PDF Processing
## Thiết lập xử lý PDF

> **EN:**
> To work with PDFs, you'll need to make a few key changes to the standard message structure. The process is similar to image handling, but with some important differences in the document specification.

**VI:** Để làm việc với tệp PDF, bạn cần thực hiện một vài thay đổi quan trọng đối với cấu trúc tin nhắn tiêu chuẩn. Quy trình này tương tự như xử lý hình ảnh, nhưng có một số khác biệt quan trọng trong phần đặc tả tài liệu.

> **EN:**
> First, read your PDF file as binary data:

**VI:** Trước tiên, hãy đọc tệp PDF của bạn dưới dạng dữ liệu nhị phân:

```
with open("./earth.pdf", "rb") as f:
    file_bytes = f.read()
```

## Document Message Structure
## Cấu trúc tin nhắn tài liệu

> **EN:**
> The message structure for PDFs differs from images in several ways. Instead of an "image" object, you'll use a "document" object with these required fields:

**VI:** Cấu trúc tin nhắn cho PDF khác với hình ảnh ở một số điểm. Thay vì đối tượng "image", bạn sẽ sử dụng đối tượng "document" với các trường bắt buộc sau:

```
add_user_message(
    messages,
    [
        {"document": {"format": "pdf", "name": "earth", "source": {"bytes": file_bytes}}},
        {"text": "Summarize this document in one sentence"},
    ],
)
```

> **EN:**
> Key points about the document structure:

**VI:** Các điểm chính về cấu trúc tài liệu:

> **EN:**
> - Use `"document"` instead of `"image"`

**VI:** - Dùng `"document"` thay cho `"image"`

> **EN:**
> - Set `"format": "pdf"`

**VI:** - Thiết lập `"format": "pdf"`

> **EN:**
> - Include a `"name"` field with the filename without extension

**VI:** - Thêm trường `"name"` chứa tên tệp không bao gồm phần mở rộng

> **EN:**
> - The `"source"` contains the file bytes

**VI:** - Trường `"source"` chứa dữ liệu byte của tệp

> **EN:**
> When you run this code, Claude analyzes the entire PDF content and provides a comprehensive response. In this case, it successfully summarized the Earth Wikipedia article, demonstrating its ability to process multi-page documents with complex layouts, images, and structured information.

**VI:** Khi bạn chạy đoạn mã này, Claude sẽ phân tích toàn bộ nội dung PDF và đưa ra phản hồi toàn diện. Trong trường hợp này, mô hình đã tóm tắt thành công bài viết Wikipedia về Trái Đất, cho thấy khả năng xử lý tài liệu nhiều trang có bố cục phức tạp, hình ảnh và thông tin có cấu trúc.

## What Claude Can Do with PDFs
## Những gì Claude có thể làm với PDF

> **EN:**
> Claude can handle various PDF processing tasks:

**VI:** Claude có thể xử lý nhiều tác vụ với tệp PDF:

> **EN:**
> - Extract and summarize key information

**VI:** - Trích xuất và tóm tắt thông tin chính

> **EN:**
> - Answer specific questions about document content

**VI:** - Trả lời các câu hỏi cụ thể về nội dung tài liệu

> **EN:**
> - Analyze document structure and formatting

**VI:** - Phân tích cấu trúc và định dạng tài liệu

> **EN:**
> - Process multi-page documents efficiently

**VI:** - Xử lý hiệu quả tài liệu nhiều trang

> **EN:**
> - Work with PDFs containing both text and images

**VI:** - Làm việc với các tệp PDF chứa cả văn bản lẫn hình ảnh

> **EN:**
> The PDF processing capability becomes even more powerful when combined with other features like citations, which allow Claude to reference specific parts of the document in its responses. This makes it particularly useful for research, document analysis, and content extraction workflows.

**VI:** Khả năng xử lý PDF càng trở nên mạnh mẽ hơn khi kết hợp với các tính năng khác như citations (trích dẫn), cho phép Claude tham chiếu đến các phần cụ thể của tài liệu trong câu trả lời. Điều này đặc biệt hữu ích cho các quy trình nghiên cứu, phân tích tài liệu và trích xuất nội dung.

#### Downloads
#### Tải xuống

> **EN:**
> - [003_pdf.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839) *(tải từ trang bài học)*

**VI:** - [003_pdf.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839) *(tải từ trang bài học)*

> **EN:**
> - [earth.pdf](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839) *(tải từ trang bài học)*

**VI:** - [earth.pdf](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Besides reading images, Claude can also very easily read the contents of a PDF document as well. Let me show you a quick example of this. First, attach this lecture. You'll find a PDF file named earth.pdf. This is a printout of the first three pages of the Wikipedia article on earth. So it just has a couple of different facts around earth and our entire planet and whatnot. Make sure you download this attachment and put it in the same directory as your notebook. So if my notebook is inside this directory right here, I should see earth.pdf right next to it. Then to read the contents of that PDF and chat with it, all we do is change a couple of different properties in this exact same code that we have right here. So first, rather than opening up that image, I'm going to instead open up .slash.earth.pdf.

**VI [00:00]:** Bên cạnh việc đọc hình ảnh, Claude cũng có thể đọc nội dung của tài liệu PDF rất dễ dàng. Hãy cùng xem một ví dụ nhanh về tính năng này. Trước tiên, ở phần đính kèm của bài học này, bạn sẽ thấy một tệp PDF tên là earth.pdf. Đây là bản in ba trang đầu của bài viết Wikipedia về Trái Đất, chứa một số thông tin về Trái Đất và hành tinh của chúng ta. Hãy đảm bảo bạn tải tệp đính kèm này về và đặt vào cùng thư mục với notebook của bạn. Vì vậy, nếu notebook của tôi nằm trong thư mục này, bạn sẽ thấy earth.pdf nằm ngay bên cạnh nó. Sau đó, để đọc nội dung của tệp PDF đó và trò chuyện dựa trên nó, chúng ta chỉ cần thay đổi một vài thuộc tính ngay trong chính đoạn mã hiện có này. Đầu tiên, thay vì mở hình ảnh kia, tôi sẽ mở tệp ./earth.pdf.

> **EN [00:46]:** Then just to kind of do things right here, we shouldn't really call this image bytes anymore, I'm going to rename it to be file bytes. And I'll make sure that I update the name down here as well. Now here's the only tricky part. We need to make a couple of updates to the structure right here, specifically the image part. So I'm going to first change image to document. I'm going to change the format to PDF. And then right after the format PDF, I'm going to add in another key value pair with a name of Earth. So the idea here is that this is supposed to be the name of the file that you are attaching, but without any extension.

**VI [00:46]:** Tiếp theo, để đặt tên cho hợp lý, chúng ta không nên gọi biến này là image bytes nữa, tôi sẽ đổi tên thành file bytes và nhớ cập nhật tên này ở bên dưới luôn. Đây là phần duy nhất hơi lắt léo: chúng ta cần cập nhật vài chỗ trong cấu trúc này, cụ thể là phần image. Đầu tiên, tôi sẽ đổi image thành document, đổi format sang PDF. Ngay sau trường format PDF đó, tôi sẽ thêm một cặp key-value nữa với name là Earth. Ý nghĩa ở đây là trường này dùng để chứa tên tệp bạn đang đính kèm nhưng không có phần mở rộng.

> **EN [01:25]:** So there should not be a earth.pdf. It's just earth by itself. Then we can update our prompt. I'm going to put in a hard code string right here. I'll ask Claude to summarize this document in one sentence. Then I'm going to run this and we'll see what we get. All right, so clearly, Claude was able to read that PDF, take a look at all the content inside of it, and give us some reasonable response. Reading the contents of a PDF can be incredibly useful, especially when you combine it with another feature that we'll take a look at in just a moment called citations.

**VI [01:25]:** Nghĩa là không ghi earth.pdf, mà chỉ ghi mỗi earth thôi. Sau đó, chúng ta có thể cập nhật prompt. Tôi sẽ nhập trực tiếp một chuỗi cố định vào đây để yêu cầu Claude tóm tắt tài liệu này trong một câu. Rồi tôi sẽ chạy đoạn mã này để xem kết quả thế nào. Rất rõ ràng, Claude đã đọc được tệp PDF đó, xem xét toàn bộ nội dung bên trong và đưa ra một phản hồi hợp lý. Việc đọc nội dung PDF cực kỳ hữu ích, đặc biệt là khi bạn kết hợp nó với một tính năng khác mà chúng ta sẽ tìm hiểu ngay sau đây, gọi là citations (trích dẫn).
