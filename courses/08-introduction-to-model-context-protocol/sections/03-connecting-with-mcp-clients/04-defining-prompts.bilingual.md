# 3.4 — Defining prompts
**Tiêu đề (VI):** Định nghĩa prompt
- **Khóa học:** Introduction to Model Context Protocol · **Chương 3:** Connecting with MCP clients
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296698
- **Bản tiếng Anh nguyên gốc:** [`04-defining-prompts.en.md`](./04-defining-prompts.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompts in MCP servers let you define pre-built, high-quality instructions that clients can use instead of writing their own prompts from scratch. Think of them as carefully crafted templates that give better results than what users might come up with on their own.

**VI:** Prompt trong MCP server cho phép bạn định nghĩa sẵn các chỉ dẫn chất lượng cao để client sử dụng thay vì phải tự viết prompt từ đầu. Hãy hình dung chúng như những template (mẫu) được thiết kế tỉ mỉ, mang lại kết quả tốt hơn so với những gì người dùng tự nghĩ ra.

## Why Use Prompts?
## Vì sao nên dùng Prompt?

> **EN:**
> Here's the key insight: users can already ask Claude to do most tasks directly. For example, a user could type "reformat the report.pdf in markdown" and get decent results. But they'll get much better results if you provide a thoroughly tested, specialized prompt that handles edge cases and follows best practices.

**VI:** Điểm mấu chốt là: người dùng vốn dĩ có thể yêu cầu Claude thực hiện trực tiếp hầu hết các tác vụ. Ví dụ, người dùng có thể gõ "định dạng lại report.pdf sang markdown" và nhận được kết quả khá ổn. Nhưng họ sẽ đạt được kết quả tốt hơn nhiều nếu bạn cung cấp một prompt chuyên biệt đã được kiểm thử kỹ lưỡng, xử lý được các trường hợp biên (edge case) và tuân thủ các nguyên tắc thực hành tốt nhất.

> **EN:**
> As the MCP server author, you can spend time crafting, testing, and evaluating prompts that work consistently across different scenarios. Users benefit from this expertise without having to become prompt engineering experts themselves.

**VI:** Với tư cách là tác giả của MCP server, bạn có thể dành thời gian tinh chỉnh, kiểm thử và đánh giá các prompt để chúng hoạt động nhất quán trong nhiều tình huống khác nhau. Người dùng sẽ được hưởng lợi từ chuyên môn này mà không cần phải tự trở thành chuyên gia prompt engineering.

## Building a Format Command
## Xây dựng lệnh Format

> **EN:**
> Let's implement a practical example: a format command that converts documents to markdown. Users will type `/format doc_id` and get back a professionally formatted markdown version of their document.

**VI:** Hãy cùng triển khai một ví dụ thực tế: lệnh format giúp chuyển đổi tài liệu sang markdown. Người dùng sẽ gõ `/format doc_id` và nhận lại phiên bản markdown được định dạng chuyên nghiệp của tài liệu đó.

> **EN:**
> The workflow looks like this:

**VI:** Quy trình hoạt động như sau:

> **EN:**
> - User types `/` to see available commands

**VI:** - Người dùng gõ `/` để xem các lệnh hiện có

> **EN:**
> - They select `format` and specify a document ID

**VI:** - Họ chọn `format` và chỉ định ID tài liệu

> **EN:**
> - Claude uses your pre-built prompt to read and reformat the document

**VI:** - Claude sử dụng prompt dựng sẵn của bạn để đọc và định dạng lại tài liệu

> **EN:**
> - The result is clean markdown with proper headers, lists, and formatting

**VI:** - Kết quả là nội dung markdown sạch sẽ với các tiêu đề, danh sách và định dạng chuẩn chỉnh

## Defining Prompts
## Định nghĩa Prompt

> **EN:**
> Prompts use a similar decorator pattern to tools and resources:

**VI:** Prompt sử dụng mẫu decorator tương tự như tool và resource:

```
@mcp.prompt(
    name="format",
    description="Rewrites the contents of the document in Markdown format."
)
def format_document(
    doc_id: str = Field(description="Id of the document to format")
) -> list[base.Message]:
    prompt = f"""
Your goal is to reformat a document to be written with markdown syntax.

The id of the document you need to reformat is:

{doc_id}

Add in headers, bullet points, tables, etc as necessary. Feel free to add in structure.
Use the 'edit_document' tool to edit the document. After the document has been reformatted...
"""

    return [
        base.UserMessage(prompt)
    ]
```

> **EN:**
> The function returns a list of messages that get sent directly to Claude. You can include multiple user and assistant messages to create more complex conversation flows.

**VI:** Hàm trả về một danh sách các tin nhắn được gửi trực tiếp đến Claude. Bạn có thể đưa vào nhiều tin nhắn của user và assistant để tạo ra các luồng hội thoại phức tạp hơn.

## Testing Your Prompts
## Kiểm thử Prompt của bạn

> **EN:**
> Use the MCP Inspector to test your prompts before deploying them:

**VI:** Hãy sử dụng MCP Inspector để kiểm thử prompt trước khi triển khai:

> **EN:**
> The inspector shows you exactly what messages will be sent to Claude, including how variables get interpolated into your prompt template. This lets you verify the prompt looks correct before users start relying on it.

**VI:** Inspector sẽ hiển thị chính xác những tin nhắn nào sẽ được gửi đến Claude, bao gồm cách các biến được nội suy vào prompt template của bạn. Nhờ đó, bạn có thể xác minh rằng prompt hiển thị đúng như mong muốn trước khi người dùng bắt đầu sử dụng.

## Key Benefits
## Lợi ích chính

> **EN:**
> - **Consistency** - Users get reliable results every time

**VI:** - **Tính nhất quán** - Người dùng luôn nhận được kết quả đáng tin cậy mỗi lần sử dụng

> **EN:**
> - **Expertise** - You can encode domain knowledge into prompts

**VI:** - **Chuyên môn sâu** - Bạn có thể đóng gói kiến thức chuyên ngành vào trong prompt

> **EN:**
> - **Reusability** - Multiple client applications can use the same prompts

**VI:** - **Tính tái sử dụng** - Nhiều ứng dụng client khác nhau có thể dùng chung các prompt này

> **EN:**
> - **Maintenance** - Update prompts in one place to improve all clients

**VI:** - **Dễ bảo trì** - Chỉ cần cập nhật prompt tại một nơi để cải thiện cho tất cả các client

> **EN:**
> Prompts work best when they're specialized for your MCP server's domain. A document management server might have prompts for formatting, summarizing, or analyzing documents. A data analysis server might have prompts for generating reports or visualizations.

**VI:** Prompt phát huy hiệu quả tốt nhất khi được thiết kế chuyên biệt cho lĩnh vực của MCP server. Một server quản lý tài liệu có thể có các prompt để định dạng, tóm tắt hoặc phân tích tài liệu. Một server phân tích dữ liệu có thể có các prompt để tạo báo cáo hoặc trực quan hóa dữ liệu.

> **EN:**
> The goal is to provide prompts that are so well-crafted and tested that users prefer them over writing their own instructions from scratch.

**VI:** Mục tiêu là cung cấp những prompt được trau chuốt và kiểm thử kỹ lưỡng đến mức người dùng ưu tiên chọn dùng chúng thay vì tự viết chỉ dẫn từ đầu.
