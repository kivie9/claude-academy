# 8.4 — Citations
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289202
- **Bản tiếng Anh nguyên gốc:** [`04-citations.en.md`](./04-citations.en.md)
- **Video bài giảng:** Video Player - 08 - 004 - Citations.mp4
- **File phụ đề (.srt):** [`08-04-citations.en.srt`](../../transcripts/08-04-citations.en.srt)
- **Tệp đính kèm trên trang bài học:** [earth.pdf](https://anthropic.skilljar.com/claude-with-google-vertex/289202), [002_citations_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289202)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When Claude answers questions based on documents you provide, users might assume it's just pulling information from its training data. But what if Claude is actually citing specific sources? The citations feature lets you show users exactly where Claude found its information, building trust and transparency into your AI applications.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Citations Matter
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Without citations, users see Claude's responses as coming from memory. They have no way to verify the information or understand that it's based on specific documents you provided. Citations solve this by showing users the exact source material Claude used to generate each part of its response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Enabling Citations
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To enable citations, add two fields to your document message:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
{
  "type": "document",
  "source": {
    "type": "base64",
    "media_type": "application/pdf",
    "data": file_bytes,
  },
  "title": "earth.pdf",
  "citations": { "enabled": True }
}
```

> **EN:**
> The `title` field gives your document a name that appears in citations. The `citations` field with `enabled: True` tells Claude to track where it finds information.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Citation Structure
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When citations are enabled, Claude's response becomes more complex. Instead of simple text, you get structured content with citation information:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each citation contains:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - cited_text - The exact text Claude is referencing from your document

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - document_index - Which document (if you provided multiple)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - document_title - The title you assigned to the document

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - start_page_number - Where the cited text begins

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - end_page_number - Where the cited text ends

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Building Citation Interfaces
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The real power of citations comes from building user interfaces that display them. You can create numbered references in the text that link to detailed citation information:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When users hover over or click citation numbers, they see exactly which document and pages Claude referenced. This transparency helps users verify information and builds confidence in Claude's responses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Citations with Plain Text
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Citations aren't limited to PDFs. You can also use them with plain text documents:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
{
  "type": "document",
  "source": {
    "type": "text",
    "media_type": "text/plain",
    "data": article_text,
  },
  "title": "earth article",
  "citations": { "enabled": True }
}
```

> **EN:**
> With plain text, you get `CitationCharLocation` objects instead of page locations. These provide character positions within the text, allowing you to highlight the exact sentences or paragraphs Claude referenced.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When to Use Citations
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Citations are essential when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Users need to verify information accuracy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You're working with sensitive or important documents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Transparency about sources builds trust in your application

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Users might want to read the original source material

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> By implementing citations, you transform Claude from a "black box" that gives answers into a transparent system that shows its work, making your AI applications more trustworthy and verifiable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [earth.pdf](https://anthropic.skilljar.com/claude-with-google-vertex/289202) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [002_citations_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289202) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In the PDF file that we were just working with, I'm going to scroll down to the very bottom page. And done here at the bottom, you'll notice that it mentions that Earth's atmosphere in oceans were formed by volcanic activity and outgassing. Now, as a little exercise, I want to try to ask Claude a very simple question. I want to ask it how Earth's atmospheres and oceans were formed. And I would probably expect to see some kind of answer that says something like volcanic activity and outgassing. So I'm going to copy this right here and put it into my prompt, and ask Claude. Power, Earth's atmosphere and oceans formed. Now, I'm going to run this really quick. And for me at least, I'll notice that in the very first sentence here, I'm given a very appropriate answer. I'm told that these were formed by volcanic activity and outgassing. So that's really exactly what I would expect. But I want you to imagine getting this answer from the perspective of a user. When a user sees this generated text, they might think that it's just Claude speaking directly from memory here. And the user might not really understand that we are actually citing some kind of source here. In this case, the source is not perfect. It is Wikipedia, but at least it is something.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:02]:** So what would be really fantastic is if there was some kind of way to somehow inform the user or tell them how we are getting this information. Luckily, Claude has access to a feature called Citations. Citations allow Claude to refer to some outside source of information directly and say that it got its answer by looking at some other document or some other source of text. Now, let me show you how citations work because once you see it in action, I think you'll have a really good idea of what's going on. I'm going to scroll up to our prompt right here, and I'm going to make a little modification to the first block that we're putting into this message. Right after the source field, I'm going to add in a title of earth.pdf because that is the name of the PDF file that we are opening and a citations field that will be a dictionary with enabled true, like so.

**VI [01:02]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:50]:** Now I'm going to send off this request again. And let's see what we get back now. Now we're going to see that our response is much more complicated than it was previously. Our content field right here is a list that has some text blocks and some of these text block things have a citations list with something called a citation page location. So let's focus on exactly what a citation page location is for just a moment. Let's show you a diagram. A citation page location is Claude's way of telling us exactly where it got some fact or some piece of information from. So in our case, we got back a structure that has a cited text, document index, document title, start page, and end page. The cited text is the text out of the source document, in our case, earth.pdf, that is somehow supporting Claude's statement. The document index and the document title tell us exactly where this statement was made, and the start and end page tell us exactly where inside of that document that statement was made. Now, the real intent behind giving you these citations is to allow you to build up a user interface that looks something like this out of Claude's answer.

**VI [01:50]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:52]:** So I took the response that we just got out of Claude. I fed it back into Claude and asked it to render that entire response in a nicely formatted document and give me some popups to represent all the different citations. But now if I mouse over the one or the two or the three, I'll see a nicely formatted popup appear. This popup contains all the information out of that citation page location object. It is meant to inform the user that Claude's response here, specifically this sentence, really, is being informed by some outside document. So in this case, this sentence is coming from earth.pdf, specifically some text on pages four to five, and the actual text that we're citing is earth's atmosphere was, et cetera, et cetera. So this entire citations feature allows you to build up interfaces like this where a user can be assured that the information being presented by Claude is coming from some actual outside source. The user can then go and refer to that source and make sure that Claude is correctly interpreting the information inside that outside document. This citations feature is not restricted to only being used with PDF documents.

**VI [02:52]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:52]:** You can also use it with plain text as well. So as a very quick example, in the cell right above, I manually copy pasted in some text out of the PDF document, and I signed it to a variable of article text. Now I can go back down to where I'm making my request down here, and I'm going to make a big update to this block. I'm going to leave the type of document. I'm going to leave this source, but I'm going to change the type to be text. I'm going to change the media type to be text/plain, and then the data. to be article. So that is the text. That was, oh, sorry, it's article text. There we go. So that's the text that I signed to that variable up there. I'm then going to change the title to how about something like earth article, since it's not really directly a PDF file anymore. And then I can leave the enabled true with citations in there. So now if I run this again, and take a look at the response, we will see that instead of a citation page location, now we get a citation chart location. So this is going to give us a position inside of that big block of text that Claude is citing from. We can

**VI [03:52]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:56]:** now use this to build up a very similar interface to the one I just showed you inside the browser. So again, you can cite from plain text or PDF documents. Either way, I really recommend you make use of the citations feature anytime that it's critical to make sure that users can somehow investigate how Claude is building up its response and ensure that Claude is drawing information from some source documents, either a PDF or plain text.

**VI [04:56]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
