# 6.1 — Introducing Retrieval Augmented Generation
**Tiêu đề (VI):** Giới thiệu về Retrieval Augmented Generation
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276780
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-retrieval-augmented-generation.en.md`](./01-introducing-retrieval-augmented-generation.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Retrieval Augmented Generation (RAG) is a technique that helps you work with large documents by breaking them into smaller pieces and only feeding Claude the most relevant chunks for each question. Instead of overwhelming the model with an entire 800-page financial report, RAG lets you extract just the sections that matter for answering specific queries.

**VI:** Retrieval Augmented Generation (RAG — tạo sinh tăng cường truy xuất) là một kỹ thuật giúp bạn làm việc với các tài liệu lớn bằng cách chia nhỏ chúng thành nhiều phần và chỉ đưa cho Claude những đoạn (chunk) liên quan nhất cho từng câu hỏi. Thay vì làm mô hình bị quá tải với toàn bộ báo cáo tài chính dài 800 trang, RAG cho phép bạn trích xuất đúng những phần cần thiết để trả lời các truy vấn cụ thể.

## The Problem with Large Documents
## Vấn đề với các tài liệu lớn

> **EN:**
> When you have a massive document and want to ask Claude specific questions about it, you face a fundamental challenge: how do you get the right information to Claude without hitting limits or degrading performance?

**VI:** Khi bạn có một tài liệu khổng lồ và muốn hỏi Claude những câu hỏi cụ thể về nó, bạn sẽ đối mặt với một thách thức cơ bản: làm sao để cung cấp đúng thông tin cho Claude mà không chạm ngưỡng giới hạn hay làm giảm hiệu năng?

> **EN:**
> Consider asking "What risk factors does this company have?" about a lengthy financial document. The document contains the answer, but Claude needs access to the relevant content to help you.

**VI:** Hãy thử đặt câu hỏi "Công ty này có những yếu tố rủi ro nào?" đối với một tài liệu tài chính dài. Tài liệu đó có chứa câu trả lời, nhưng Claude cần tiếp cận được phần nội dung liên quan mới có thể hỗ trợ bạn.

## Option 1: Include Everything in the Prompt
## Phương án 1: Đưa toàn bộ nội dung vào prompt

> **EN:**
> The straightforward approach is extracting all text from the document and stuffing it into a single prompt:

**VI:** Cách tiếp cận đơn giản nhất là trích xuất toàn bộ văn bản từ tài liệu và nhồi hết vào một prompt duy nhất:

> **EN:**
> This method has serious limitations:

**VI:** Phương pháp này có những hạn chế nghiêm trọng:

> **EN:**
> - Hard token limits mean very long documents simply won't fit

**VI:** - Giới hạn token cứng đồng nghĩa với việc các tài liệu quá dài đơn giản là sẽ không thể chứa hết

> **EN:**
> - Claude becomes less effective with extremely long prompts

**VI:** - Claude hoạt động kém hiệu quả hơn khi xử lý các prompt cực kỳ dài

> **EN:**
> - Larger prompts cost more money and take longer to process

**VI:** - Prompt càng lớn thì chi phí càng cao và thời gian xử lý càng lâu

> **EN:**
> - Performance degrades when there's too much information to sift through

**VI:** - Hiệu năng giảm sút khi có quá nhiều thông tin cần phải sàng lọc

## Option 2: Break Documents into Chunks
## Phương án 2: Chia nhỏ tài liệu thành các chunk

> **EN:**
> RAG takes a smarter approach by preprocessing documents into manageable pieces, then retrieving only the relevant chunks for each question.

**VI:** RAG áp dụng một hướng tiếp cận thông minh hơn bằng cách tiền xử lý tài liệu thành các phần dễ quản lý, sau đó chỉ truy xuất những chunk liên quan cho từng câu hỏi.

> **EN:**
> Here's how it works:

**VI:** Cách hoạt động như sau:

> **EN:**
> - Split the document into smaller chunks (Strategy Outlook, Risk Factors, Balance Sheet, etc.)

**VI:** - Chia tài liệu thành các chunk nhỏ hơn (Triển vọng chiến lược, Yếu tố rủi ro, Bảng cân đối kế toán, v.v.)

> **EN:**
> - When a user asks a question, analyze what they're looking for

**VI:** - Khi người dùng đặt câu hỏi, phân tích xem họ đang tìm kiếm điều gì

> **EN:**
> - Find the chunks most relevant to their question

**VI:** - Tìm các chunk liên quan nhất đến câu hỏi đó

> **EN:**
> - Include only those relevant chunks in the prompt to Claude

**VI:** - Chỉ đưa các chunk liên quan đó vào prompt gửi cho Claude

> **EN:**
> For a question about company risks, the system would identify and retrieve the "Risk Factors" chunk, giving Claude focused, relevant context instead of the entire document.

**VI:** Với câu hỏi về rủi ro của công ty, hệ thống sẽ xác định và truy xuất chunk "Yếu tố rủi ro" (Risk Factors), cung cấp cho Claude ngữ cảnh tập trung và phù hợp thay vì toàn bộ tài liệu.

## Benefits of RAG
## Lợi ích của RAG

> **EN:**
> - Claude can focus on only the most relevant content

**VI:** - Claude có thể tập trung vào đúng phần nội dung liên quan nhất

> **EN:**
> - Scales to very large documents and multiple documents

**VI:** - Mở rộng quy mô tốt cho các tài liệu rất lớn và nhiều tài liệu cùng lúc

> **EN:**
> - Works across document collections, not just single files

**VI:** - Hoạt động trên cả bộ sưu tập tài liệu chứ không chỉ từng tệp đơn lẻ

> **EN:**
> - Smaller prompts mean faster processing and lower costs

**VI:** - Prompt nhỏ hơn đồng nghĩa với việc xử lý nhanh hơn và chi phí thấp hơn

## Challenges with RAG
## Thách thức khi dùng RAG

> **EN:**
> RAG introduces complexity that you need to manage:

**VI:** RAG kéo theo những độ phức tạp mới mà bạn cần quản lý:

> **EN:**
> - Requires a preprocessing step to chunk documents

**VI:** - Đòi hỏi bước tiền xử lý để chia nhỏ tài liệu thành các chunk

> **EN:**
> - Need a search mechanism to find relevant chunks

**VI:** - Cần một cơ chế tìm kiếm để xác định các chunk liên quan

> **EN:**
> - Retrieved chunks might not contain all necessary context

**VI:** - Các chunk được truy xuất có thể không chứa đầy đủ ngữ cảnh cần thiết

> **EN:**
> - Many different ways to chunk text - which approach works best?

**VI:** - Có nhiều cách khác nhau để chia nhỏ văn bản (chunk) — cách tiếp cận nào hiệu quả nhất?

> **EN:**
> You can chunk documents by equal portions, by headers and sections, by semantic meaning, or other strategies. Each approach has tradeoffs you'll need to evaluate for your specific use case.

**VI:** Bạn có thể chia chunk tài liệu theo các phần bằng nhau, theo tiêu đề và đề mục, theo ngữ nghĩa, hoặc theo các chiến lược khác. Mỗi cách tiếp cận đều có những đánh đổi riêng mà bạn cần cân nhắc cho trường hợp sử dụng cụ thể của mình.

## When to Use RAG
## Khi nào nên sử dụng RAG

> **EN:**
> RAG shines when you're working with large documents or document collections where users ask specific questions that only require portions of the content. The preprocessing complexity pays off when you need to scale beyond what fits in a single prompt, when you want faster responses, or when you're managing costs across many queries.

**VI:** RAG phát huy thế mạnh khi bạn làm việc với các tài liệu lớn hoặc bộ sưu tập tài liệu, nơi người dùng đặt những câu hỏi cụ thể chỉ cần đến một phần nội dung. Độ phức tạp ở khâu tiền xử lý sẽ hoàn toàn xứng đáng khi bạn cần mở rộng vượt quá giới hạn của một prompt đơn lẻ, khi muốn phản hồi nhanh hơn, hoặc khi cần kiểm soát chi phí trên nhiều lượt truy vấn.

> **EN:**
> The key is analyzing whether the technical overhead of implementing chunking, search, and retrieval makes sense for your particular application. Sometimes the simple "dump everything in a prompt" approach works fine - other times, RAG becomes essential for making your system practical and performant.

**VI:** Điểm mấu chốt là phân tích xem chi phí kỹ thuật phát sinh khi triển khai chia chunk, tìm kiếm và truy xuất có hợp lý cho ứng dụng cụ thể của bạn hay không. Đôi khi cách tiếp cận đơn giản "đổ mọi thứ vào một prompt" đã hoạt động ổn thỏa — nhưng trong những trường hợp khác, RAG lại trở nên thiết yếu để hệ thống của bạn khả thi và đạt hiệu năng cao.
