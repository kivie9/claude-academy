# 3.4 — Định nghĩa prompt

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 3:** Kết nối với MCP client
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296698
- **Bản tiếng Anh gốc:** [`04-defining-prompts.en.md`](./04-defining-prompts.en.md)

---

Prompt trong MCP server cho phép bạn định nghĩa sẵn các chỉ dẫn chất lượng cao để client sử dụng thay vì phải tự viết prompt từ đầu. Hãy hình dung chúng như những template (mẫu) được thiết kế tỉ mỉ, mang lại kết quả tốt hơn so với những gì người dùng tự nghĩ ra.

## Vì sao nên dùng Prompt?

Điểm mấu chốt là: người dùng vốn dĩ có thể yêu cầu Claude thực hiện trực tiếp hầu hết các tác vụ. Ví dụ, người dùng có thể gõ "định dạng lại report.pdf sang markdown" và nhận được kết quả khá ổn. Nhưng họ sẽ đạt được kết quả tốt hơn nhiều nếu bạn cung cấp một prompt chuyên biệt đã được kiểm thử kỹ lưỡng, xử lý được các trường hợp biên (edge case) và tuân thủ các nguyên tắc thực hành tốt nhất.

Với tư cách là tác giả của MCP server, bạn có thể dành thời gian tinh chỉnh, kiểm thử và đánh giá các prompt để chúng hoạt động nhất quán trong nhiều tình huống khác nhau. Người dùng sẽ được hưởng lợi từ chuyên môn này mà không cần phải tự trở thành chuyên gia prompt engineering.

## Xây dựng lệnh Format

Hãy cùng triển khai một ví dụ thực tế: lệnh format giúp chuyển đổi tài liệu sang markdown. Người dùng sẽ gõ `/format doc_id` và nhận lại phiên bản markdown được định dạng chuyên nghiệp của tài liệu đó.

Quy trình hoạt động như sau:

- Người dùng gõ `/` để xem các lệnh hiện có

- Họ chọn `format` và chỉ định ID tài liệu

- Claude sử dụng prompt dựng sẵn của bạn để đọc và định dạng lại tài liệu

- Kết quả là nội dung markdown sạch sẽ với các tiêu đề, danh sách và định dạng chuẩn chỉnh

## Định nghĩa Prompt

Prompt sử dụng mẫu decorator tương tự như tool và resource:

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

Hàm trả về một danh sách các tin nhắn được gửi trực tiếp đến Claude. Bạn có thể đưa vào nhiều tin nhắn của user và assistant để tạo ra các luồng hội thoại phức tạp hơn.

## Kiểm thử Prompt của bạn

Hãy sử dụng MCP Inspector để kiểm thử prompt trước khi triển khai:

Inspector sẽ hiển thị chính xác những tin nhắn nào sẽ được gửi đến Claude, bao gồm cách các biến được nội suy vào prompt template của bạn. Nhờ đó, bạn có thể xác minh rằng prompt hiển thị đúng như mong muốn trước khi người dùng bắt đầu sử dụng.

## Lợi ích chính

- **Tính nhất quán** - Người dùng luôn nhận được kết quả đáng tin cậy mỗi lần sử dụng

- **Chuyên môn sâu** - Bạn có thể đóng gói kiến thức chuyên ngành vào trong prompt

- **Tính tái sử dụng** - Nhiều ứng dụng client khác nhau có thể dùng chung các prompt này

- **Dễ bảo trì** - Chỉ cần cập nhật prompt tại một nơi để cải thiện cho tất cả các client

Prompt phát huy hiệu quả tốt nhất khi được thiết kế chuyên biệt cho lĩnh vực của MCP server. Một server quản lý tài liệu có thể có các prompt để định dạng, tóm tắt hoặc phân tích tài liệu. Một server phân tích dữ liệu có thể có các prompt để tạo báo cáo hoặc trực quan hóa dữ liệu.

Mục tiêu là cung cấp những prompt được trau chuốt và kiểm thử kỹ lưỡng đến mức người dùng ưu tiên chọn dùng chúng thay vì tự viết chỉ dẫn từ đầu.
