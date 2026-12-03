# 3.5 — Prompts in the client
**Tiêu đề (VI):** Prompt trong client
- **Khóa học:** Introduction to Model Context Protocol · **Chương 3:** Connecting with MCP clients
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296692
- **Bản tiếng Anh nguyên gốc:** [`05-prompts-in-the-client.en.md`](./05-prompts-in-the-client.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The final step in building our MCP client is implementing prompt functionality. This allows us to list all available prompts from the server and retrieve specific prompts with variables filled in.

**VI:** Bước cuối cùng trong việc xây dựng MCP client là triển khai chức năng prompt. Điều này cho phép chúng ta liệt kê tất cả các prompt hiện có từ server và lấy về từng prompt cụ thể với các biến đã được điền giá trị.

## Implementing List Prompts
## Triển khai liệt kê prompt

> **EN:**
> The `list_prompts` method is straightforward. It calls the session's list prompts function and returns the prompts:

**VI:** Phương thức `list_prompts` khá đơn giản. Nó gọi hàm liệt kê prompt của session và trả về danh sách các prompt:

```
async def list_prompts(self) -> list[types.Prompt]:
    result = await self.session().list_prompts()
    return result.prompts
```

## Getting Individual Prompts
## Lấy từng prompt cụ thể

> **EN:**
> The `get_prompt` method is more interesting because it handles variable interpolation. When you request a prompt, you provide arguments that get passed to the prompt function as keyword arguments:

**VI:** Phương thức `get_prompt` thú vị hơn vì nó xử lý việc nội suy biến (variable interpolation). Khi yêu cầu một prompt, bạn cung cấp các đối số và chúng sẽ được truyền vào hàm prompt dưới dạng keyword argument:

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
    result = await self.session().get_prompt(prompt_name, args)
    return result.messages
```

> **EN:**
> For example, if your server has a `format_document` prompt that expects a `doc_id` parameter, the arguments dictionary would contain `{"doc_id": "plan.md"}`. This value gets interpolated into the prompt template.

**VI:** Ví dụ, nếu server của bạn có một prompt `format_document` yêu cầu tham số `doc_id`, dictionary đối số sẽ chứa `{"doc_id": "plan.md"}`. Giá trị này sẽ được nội suy vào trong template của prompt.

## Testing Prompts in Action
## Kiểm thử prompt trong thực tế

> **EN:**
> Once implemented, you can test prompts through the CLI. When you type a slash (`/`), available prompts appear as commands. Selecting a prompt like "format" will prompt you to choose from available documents.

**VI:** Sau khi triển khai, bạn có thể kiểm thử prompt thông qua CLI. Khi gõ dấu gạch chéo (`/`), các prompt hiện có sẽ xuất hiện dưới dạng câu lệnh. Việc chọn một prompt như "format" sẽ nhắc bạn chọn từ danh sách các tài liệu hiện có.

> **EN:**
> After selecting a document, the system sends the complete prompt to Claude. The AI receives both the formatting instructions and the document ID, then uses available tools to fetch and process the content.

**VI:** Sau khi chọn tài liệu, hệ thống sẽ gửi prompt hoàn chỉnh tới Claude. AI sẽ nhận được cả chỉ dẫn định dạng lẫn ID tài liệu, sau đó sử dụng các tool hiện có để lấy và xử lý nội dung.

## How Prompts Work
## Cách thức hoạt động của prompt

> **EN:**
> Prompts define a set of user and assistant messages that clients can use. They should be high-quality, well-tested, and relevant to your MCP server's purpose. The workflow is:

**VI:** Prompt định nghĩa một tập hợp các tin nhắn giữa user và assistant mà client có thể sử dụng. Chúng cần có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích của MCP server. Quy trình hoạt động như sau:

> **EN:**
> - Write and evaluate a prompt relevant to your server's functionality

**VI:** - Viết và đánh giá một prompt phù hợp với chức năng của server

> **EN:**
> - Define the prompt in your MCP server using the `@mcp.prompt` decorator

**VI:** - Định nghĩa prompt trong MCP server bằng decorator `@mcp.prompt`

> **EN:**
> - Clients can request the prompt at any time

**VI:** - Client có thể yêu cầu prompt bất cứ lúc nào

> **EN:**
> - Arguments provided by the client become keyword arguments in your prompt function

**VI:** - Các đối số do client cung cấp sẽ trở thành keyword argument trong hàm prompt của bạn

> **EN:**
> - The function returns formatted messages ready for the AI model

**VI:** - Hàm sẽ trả về các tin nhắn đã được định dạng sẵn sàng cho mô hình AI

> **EN:**
> This system creates reusable, parameterized prompts that maintain consistency while allowing customization through variables. It's particularly useful for complex workflows where you want to ensure the AI receives properly structured instructions every time.

**VI:** Hệ thống này tạo ra các prompt có thể tái sử dụng và tham số hóa, vừa duy trì tính nhất quán vừa cho phép tùy biến thông qua biến. Điều này đặc biệt hữu ích cho các quy trình phức tạp, nơi bạn muốn đảm bảo AI luôn nhận được chỉ dẫn có cấu trúc chuẩn xác mỗi lần thực thi.
