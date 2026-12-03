# 2.2 — Defining tools with MCP
**Tiêu đề (VI):** Định nghĩa tool với MCP
- **Khóa học:** Introduction to Model Context Protocol · **Chương 2:** Hands-on with MCP servers
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296697
- **Bản tiếng Anh nguyên gốc:** [`02-defining-tools-with-mcp.en.md`](./02-defining-tools-with-mcp.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Building an MCP server becomes much simpler when you use the official Python SDK. Instead of writing complex JSON schemas by hand, you can define tools with decorators and let the SDK handle the heavy lifting.

**VI:** Việc xây dựng một MCP server trở nên đơn giản hơn rất nhiều khi bạn sử dụng Python SDK chính thức. Thay vì phải tự tay viết các JSON schema phức tạp, bạn có thể định nghĩa các tool bằng decorator và để SDK lo phần việc nặng nhọc.

> **EN:**
> In this example, we're creating a document management server with two core tools: one to read documents and another to update them. All documents exist in memory as a simple dictionary where keys are document IDs and values are the content.

**VI:** Trong ví dụ này, chúng ta sẽ tạo một server quản lý tài liệu với hai tool cốt lõi: một tool để đọc tài liệu và một tool khác để cập nhật chúng. Tất cả tài liệu đều được lưu trong bộ nhớ dưới dạng một dictionary đơn giản, trong đó key là ID tài liệu và value là nội dung.

## Setting Up the MCP Server
## Thiết lập MCP Server

> **EN:**
> The Python MCP SDK makes server creation straightforward. You can initialize a server with just one line:

**VI:** Python MCP SDK giúp việc tạo server trở nên đơn giản. Bạn có thể khởi tạo một server chỉ với một dòng:

```
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("DocumentMCP", log_level="ERROR")
```

> **EN:**
> Your documents can be stored in a simple dictionary structure:

**VI:** Các tài liệu của bạn có thể được lưu trữ trong một cấu trúc dictionary đơn giản:

```
docs = {
    "deposition.md": "This deposition covers the testimony of Angela Smith, P.E.",
    "report.pdf": "The report details the state of a 20m condenser tower.",
    "financials.docx": "These financials outline the project's budget and expenditures",
    "outlook.pdf": "This document presents the projected future performance of the system",
    "plan.md": "The plan outlines the steps for the project's implementation.",
    "spec.txt": "These specifications define the technical requirements for the equipment"
}
```

## Tool Definition with Decorators
## Định nghĩa Tool bằng Decorator

> **EN:**
> The SDK uses decorators to define tools. Instead of writing JSON schemas manually, you can use Python type hints and field descriptions. The SDK automatically generates the proper schema that Claude can understand.

**VI:** SDK sử dụng các decorator để định nghĩa tool. Thay vì tự viết JSON schema thủ công, bạn có thể sử dụng type hint của Python và phần mô tả trường (field description). SDK sẽ tự động tạo ra schema chuẩn xác để Claude có thể hiểu được.

## Creating a Document Reader Tool
## Tạo Tool đọc tài liệu

> **EN:**
> The first tool reads document contents by ID. Here's the complete implementation:

**VI:** Tool đầu tiên đọc nội dung tài liệu theo ID. Dưới đây là phần triển khai hoàn chỉnh:

```
@mcp.tool(
    name="read_doc_contents",
    description="Read the contents of a document and return it as a string."
)
def read_document(
    doc_id: str = Field(description="Id of the document to read")
):
    if doc_id not in docs:
        raise ValueError(f"Doc with id {doc_id} not found")

    return docs[doc_id]
```

> **EN:**
> The decorator specifies the tool name and description, while the function parameters define the required arguments. The `Field` class from Pydantic provides argument descriptions that help Claude understand what each parameter expects.

**VI:** Decorator chỉ định tên và mô tả của tool, trong khi các tham số của hàm định nghĩa những đối số bắt buộc. Class `Field` từ Pydantic cung cấp mô tả cho từng đối số, giúp Claude hiểu rõ mỗi tham số cần nhận giá trị gì.

## Building a Document Editor Tool
## Xây dựng Tool chỉnh sửa tài liệu

> **EN:**
> The second tool performs simple find-and-replace operations on documents:

**VI:** Tool thứ hai thực hiện các thao tác tìm và thay thế đơn giản trên tài liệu:

```
@mcp.tool(
    name="edit_document",
    description="Edit a document by replacing a string in the documents content with a new string."
)
def edit_document(
    doc_id: str = Field(description="Id of the document that will be edited"),
    old_str: str = Field(description="The text to replace. Must match exactly, including whitespace."),
    new_str: str = Field(description="The new text to insert in place of the old text.")
):
    if doc_id not in docs:
        raise ValueError(f"Doc with id {doc_id} not found")

    docs[doc_id] = docs[doc_id].replace(old_str, new_str)
```

> **EN:**
> This tool takes three parameters: the document ID, the text to find, and the replacement text. The implementation includes error handling for missing documents and performs a straightforward string replacement.

**VI:** Tool này nhận ba tham số: ID tài liệu, đoạn văn bản cần tìm và đoạn văn bản thay thế. Phần triển khai có xử lý lỗi cho trường hợp không tìm thấy tài liệu và thực hiện thay thế chuỗi một cách trực tiếp.

## Key Benefits of the SDK Approach
## Những lợi ích chính của hướng tiếp cận bằng SDK

> **EN:**
> - No manual JSON schema writing required

**VI:** - Không cần tự viết JSON schema thủ công

> **EN:**
> - Type hints provide automatic validation

**VI:** - Type hint hỗ trợ kiểm tra hợp lệ (validation) tự động

> **EN:**
> - Clear parameter descriptions help Claude understand tool usage

**VI:** - Mô tả tham số rõ ràng giúp Claude hiểu cách sử dụng tool

> **EN:**
> - Error handling integrates naturally with Python exceptions

**VI:** - Việc xử lý lỗi tích hợp tự nhiên với các exception của Python

> **EN:**
> - Tool registration happens automatically through decorators

**VI:** - Việc đăng ký tool diễn ra tự động thông qua các decorator

> **EN:**
> The MCP Python SDK transforms tool creation from a complex schema-writing exercise into simple Python function definitions. This approach makes it much easier to build and maintain MCP servers while ensuring Claude receives properly formatted tool specifications.

**VI:** MCP Python SDK biến việc tạo tool từ một quy trình viết schema phức tạp thành việc định nghĩa các hàm Python đơn giản. Hướng tiếp cận này giúp bạn dễ dàng xây dựng và bảo trì các MCP server hơn rất nhiều, đồng thời đảm bảo Claude nhận được các đặc tả tool đúng định dạng.
