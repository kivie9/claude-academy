# 3.5 — Prompt trong client

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 3:** Kết nối với MCP client
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296692
- **Bản tiếng Anh gốc:** [`05-prompts-in-the-client.en.md`](./05-prompts-in-the-client.en.md)

---

Bước cuối cùng trong việc xây dựng MCP client là triển khai chức năng prompt. Điều này cho phép chúng ta liệt kê tất cả các prompt hiện có từ server và lấy về từng prompt cụ thể với các biến đã được điền giá trị.

## Triển khai liệt kê prompt

Phương thức `list_prompts` khá đơn giản. Nó gọi hàm liệt kê prompt của session và trả về danh sách các prompt:

```
async def list_prompts(self) -> list[types.Prompt]:
    result = await self.session().list_prompts()
    return result.prompts
```

## Lấy từng prompt cụ thể

Phương thức `get_prompt` thú vị hơn vì nó xử lý việc nội suy biến (variable interpolation). Khi yêu cầu một prompt, bạn cung cấp các đối số và chúng sẽ được truyền vào hàm prompt dưới dạng keyword argument:

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
    result = await self.session().get_prompt(prompt_name, args)
    return result.messages
```

Ví dụ, nếu server của bạn có một prompt `format_document` yêu cầu tham số `doc_id`, dictionary đối số sẽ chứa `{"doc_id": "plan.md"}`. Giá trị này sẽ được nội suy vào trong template của prompt.

## Kiểm thử prompt trong thực tế

Sau khi triển khai, bạn có thể kiểm thử prompt thông qua CLI. Khi gõ dấu gạch chéo (`/`), các prompt hiện có sẽ xuất hiện dưới dạng câu lệnh. Việc chọn một prompt như "format" sẽ nhắc bạn chọn từ danh sách các tài liệu hiện có.

Sau khi chọn tài liệu, hệ thống sẽ gửi prompt hoàn chỉnh tới Claude. AI sẽ nhận được cả chỉ dẫn định dạng lẫn ID tài liệu, sau đó sử dụng các tool hiện có để lấy và xử lý nội dung.

## Cách thức hoạt động của prompt

Prompt định nghĩa một tập hợp các tin nhắn giữa user và assistant mà client có thể sử dụng. Chúng cần có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích của MCP server. Quy trình hoạt động như sau:

- Viết và đánh giá một prompt phù hợp với chức năng của server

- Định nghĩa prompt trong MCP server bằng decorator `@mcp.prompt`

- Client có thể yêu cầu prompt bất cứ lúc nào

- Các đối số do client cung cấp sẽ trở thành keyword argument trong hàm prompt của bạn

- Hàm sẽ trả về các tin nhắn đã được định dạng sẵn sàng cho mô hình AI

Hệ thống này tạo ra các prompt có thể tái sử dụng và tham số hóa, vừa duy trì tính nhất quán vừa cho phép tùy biến thông qua biến. Điều này đặc biệt hữu ích cho các quy trình phức tạp, nơi bạn muốn đảm bảo AI luôn nhận được chỉ dẫn có cấu trúc chuẩn xác mỗi lần thực thi.
