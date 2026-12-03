# 6.1 — Introducing Retrieval Augmented Generation
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276780
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-retrieval-augmented-generation.en.md`](./01-introducing-retrieval-augmented-generation.en.md)
- **Video bài giảng:** Video Player - 09 - 001 - Introducing Retrieval Agumented Generation.mp4

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Retrieval Augmented Generation (RAG) is a technique that helps you work with large documents by breaking them into smaller pieces and only feeding Claude the most relevant chunks for each question. Instead of overwhelming the model with an entire 800-page financial report, RAG lets you extract just the sections that matter for answering specific queries.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Problem with Large Documents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you have a massive document and want to ask Claude specific questions about it, you face a fundamental challenge: how do you get the right information to Claude without hitting limits or degrading performance?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Consider asking "What risk factors does this company have?" about a lengthy financial document. The document contains the answer, but Claude needs access to the relevant content to help you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Option 1: Include Everything in the Prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The straightforward approach is extracting all text from the document and stuffing it into a single prompt:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This method has serious limitations:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Hard token limits mean very long documents simply won't fit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude becomes less effective with extremely long prompts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Larger prompts cost more money and take longer to process

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Performance degrades when there's too much information to sift through

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Option 2: Break Documents into Chunks
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> RAG takes a smarter approach by preprocessing documents into manageable pieces, then retrieving only the relevant chunks for each question.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how it works:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Split the document into smaller chunks (Strategy Outlook, Risk Factors, Balance Sheet, etc.)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - When a user asks a question, analyze what they're looking for

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Find the chunks most relevant to their question

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Include only those relevant chunks in the prompt to Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For a question about company risks, the system would identify and retrieve the "Risk Factors" chunk, giving Claude focused, relevant context instead of the entire document.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Benefits of RAG
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Claude can focus on only the most relevant content

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Scales to very large documents and multiple documents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Works across document collections, not just single files

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Smaller prompts mean faster processing and lower costs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Challenges with RAG
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> RAG introduces complexity that you need to manage:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Requires a preprocessing step to chunk documents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Need a search mechanism to find relevant chunks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Retrieved chunks might not contain all necessary context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Many different ways to chunk text - which approach works best?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You can chunk documents by equal portions, by headers and sections, by semantic meaning, or other strategies. Each approach has tradeoffs you'll need to evaluate for your specific use case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When to Use RAG
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> RAG shines when you're working with large documents or document collections where users ask specific questions that only require portions of the content. The preprocessing complexity pays off when you need to scale beyond what fits in a single prompt, when you want faster responses, or when you're managing costs across many queries.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key is analyzing whether the technical overhead of implementing chunking, search, and retrieval makes sense for your particular application. Sometimes the simple "dump everything in a prompt" approach works fine - other times, RAG becomes essential for making your system practical and performant.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
