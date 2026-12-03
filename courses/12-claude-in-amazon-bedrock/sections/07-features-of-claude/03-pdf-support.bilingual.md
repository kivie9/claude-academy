# 7.3 — PDF support
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839
- **Bản tiếng Anh nguyên gốc:** [`03-pdf-support.en.md`](./03-pdf-support.en.md)
- **Video bài giảng:** Video Player - 10 - 002.1 - PDF Support.mp4
- **File phụ đề (.srt):** [`07-03-pdf-support.en.srt`](../../transcripts/07-03-pdf-support.en.srt)
- **Tệp đính kèm trên trang bài học:** [003_pdf.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839), [earth.pdf](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude can read and analyze PDF documents just as easily as it handles images. This capability opens up powerful possibilities for document analysis, summarization, and question-answering workflows.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Setting Up PDF Processing
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To work with PDFs, you'll need to make a few key changes to the standard message structure. The process is similar to image handling, but with some important differences in the document specification.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> First, read your PDF file as binary data:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
with open("./earth.pdf", "rb") as f:
    file_bytes = f.read()
```

## Document Message Structure
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The message structure for PDFs differs from images in several ways. Instead of an "image" object, you'll use a "document" object with these required fields:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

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

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use `"document"` instead of `"image"`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Set `"format": "pdf"`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Include a `"name"` field with the filename without extension

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The `"source"` contains the file bytes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you run this code, Claude analyzes the entire PDF content and provides a comprehensive response. In this case, it successfully summarized the Earth Wikipedia article, demonstrating its ability to process multi-page documents with complex layouts, images, and structured information.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What Claude Can Do with PDFs
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude can handle various PDF processing tasks:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Extract and summarize key information

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Answer specific questions about document content

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Analyze document structure and formatting

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Process multi-page documents efficiently

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Work with PDFs containing both text and images

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The PDF processing capability becomes even more powerful when combined with other features like citations, which allow Claude to reference specific parts of the document in its responses. This makes it particularly useful for research, document analysis, and content extraction workflows.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [003_pdf.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [earth.pdf](https://anthropic.skilljar.com/claude-in-amazon-bedrock/308839) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Besides reading images, Claude can also very easily read the contents of a PDF document as well. Let me show you a quick example of this. First, attach this lecture. You'll find a PDF file named earth.pdf. This is a printout of the first three pages of the Wikipedia article on earth. So it just has a couple of different facts around earth and our entire planet and whatnot. Make sure you download this attachment and put it in the same directory as your notebook. So if my notebook is inside this directory right here, I should see earth.pdf right next to it. Then to read the contents of that PDF and chat with it, all we do is change a couple of different properties in this exact same code that we have right here. So first, rather than opening up that image, I'm going to instead open up .slash.earth.pdf.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:46]:** Then just to kind of do things right here, we shouldn't really call this image bytes anymore, I'm going to rename it to be file bytes. And I'll make sure that I update the name down here as well. Now here's the only tricky part. We need to make a couple of updates to the structure right here, specifically the image part. So I'm going to first change image to document. I'm going to change the format to PDF. And then right after the format PDF, I'm going to add in another key value pair with a name of Earth. So the idea here is that this is supposed to be the name of the file that you are attaching, but without any extension.

**VI [00:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:25]:** So there should not be a earth.pdf. It's just earth by itself. Then we can update our prompt. I'm going to put in a hard code string right here. I'll ask Claude to summarize this document in one sentence. Then I'm going to run this and we'll see what we get. All right, so clearly, Claude was able to read that PDF, take a look at all the content inside of it, and give us some reasonable response. Reading the contents of a PDF can be incredibly useful, especially when you combine it with another feature that we'll take a look at in just a moment called citations.

**VI [01:25]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
