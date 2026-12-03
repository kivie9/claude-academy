# 7.4 — Citations
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/308840
- **Bản tiếng Anh nguyên gốc:** [`04-citations.en.md`](./04-citations.en.md)
- **Video bài giảng:** Video Player - 10 - 002.2 - Citations.mp4
- **File phụ đề (.srt):** [`07-04-citations.en.srt`](../../transcripts/07-04-citations.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with PDFs in Claude, one of the biggest challenges is trust. Users often have to take it on faith that the AI is correctly interpreting the document contents. Claude's citations feature directly addresses this problem by showing exactly where information comes from in your source documents.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Enabling Citations
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To enable citations in your PDF processing, you need to add a single parameter to your document configuration:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
with open("./earth.pdf", "rb") as f:
    file_bytes = f.read()

messages = []

add_user_message(
    messages,
    [
        {
            "document": {
                "format": "pdf",
                "name": "earth",
                "source": {"bytes": file_bytes},
                "citations": {"enabled": True}
            }
        },
        {"text": "How were Earth's atmosphere and oceans formed?"},
    ]
)

response = chat(messages)
```

> **EN:**
> The key addition is `"citations": {"enabled": True}` in the document dictionary. This tells Claude to track where it finds information and include citation data in its response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding Citation Responses
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When citations are enabled, Claude's response structure changes significantly. Instead of just returning text, you get multiple parts:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Text parts - The regular response content you're familiar with

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Citations content parts - New structured data that maps statements back to source locations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The citations content includes detailed information about where Claude found supporting evidence for each statement, including the specific document, page numbers, and even the exact text that influenced its response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Citations Matter
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Citations provide several key benefits for PDF-based applications:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Verification - Users can check Claude's work by going back to the source

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Confidence - Knowing where information comes from builds trust in AI responses

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Transparency - The AI's reasoning process becomes visible and auditable

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Accuracy - Citations encourage more careful information extraction

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This feature is particularly valuable in professional, academic, or research contexts where accuracy and source attribution are critical. Instead of treating Claude as a black box, citations turn it into a transparent research assistant that shows its work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we've got a simple example of Claude's PDF reading ability, let me show you one additional feature that's going to give you a better understanding of why giving Claude PDF is really useful. You see a common problem around consuming information from a PDF is that users often have to take it on faith that the model is correctly interpreting the contents of the document. Now, Claude has a feature known as citations that directly addresses this issue. So let me show you how it works. We're going to first go through just a little bit of setup. So the first thing I want to do is open up our earth.pdf document again. I'm going to go down to the very bottom page. And the last page here, you'll notice is all about the formation of the earth. So the formation of the earth itself and its atmosphere.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:44]:** Next, I'm going to go back over to my editor. I'm going to update the text on sending off to Claude. I'm going to change my query to how earth's atmosphere and oceans formed. Then on the document dictionary, I'm going to add in an additional field of citations enabled true. And finally, down at the very bottom, rather than just printing out the response text, I'm going to print out the entire response. I'm going to run this, and let's see what we get back. The response we get back is going to have many different parts inside of it. The first part that we see is one that we've seen many times before. It is a text part that contains plain text. But after that, we get a part that we haven't seen previously called citations content. Let me help you understand what this new part is all about. The best way to understand this is to look at a quick demonstration.

**VI [00:44]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:29]:** So I took that response you saw inside of my editor just a moment ago, and I reformatted it using Claude into this nicely formatted document. All the plain text you see in here is all coming from the different text parts inside the response I just got back. But in addition, you'll also have little numbers scattered throughout. These are serving as citations, and they are represented inside the response by those citation parts we just saw. If I mouse over one, I'll get some information about why Claude decided to make this statement. So specifically, why it decided to say that statement right there. In short, Claude is citing a source and telling us exactly where from the source PDF, it is pulling the information that is supporting that statement. So in this case, Claude is saying that it looked into the earth.pdf file. and on page four in particular, it found some text to support this statement.

**VI [01:29]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:18]:** We have many different citations inside of this example, so in my case I got seven in total. The reason that this citations feature is so useful is that it gives your users confidence in the answers that Claude is generating. If a user wants to, they can go back to the source PDF and verify the information that led Claude to making particular statements.

**VI [02:18]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
