# 2.2 — Định nghĩa tool với MCP

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 2:** Thực hành với MCP server
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296697
- **Bản tiếng Anh gốc:** [`02-defining-tools-with-mcp.en.md`](./02-defining-tools-with-mcp.en.md)

---

Việc xây dựng một MCP server trở nên đơn giản hơn rất nhiều khi bạn sử dụng Python SDK chính thức. Thay vì phải tự tay viết các JSON schema phức tạp, bạn có thể định nghĩa các tool bằng decorator và để SDK lo phần việc nặng nhọc.

Trong ví dụ này, chúng ta sẽ tạo một server quản lý tài liệu với hai tool cốt lõi: một tool để đọc tài liệu và một tool khác để cập nhật chúng. Tất cả tài liệu đều được lưu trong bộ nhớ dưới dạng một dictionary đơn giản, trong đó key là ID tài liệu và value là nội dung.

## Thiết lập MCP Server

Python MCP SDK giúp việc tạo server trở nên đơn giản. Bạn có thể khởi tạo một server chỉ với một dòng:

```
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("DocumentMCP", log_level="ERROR")
```

Các tài liệu của bạn có thể được lưu trữ trong một cấu trúc dictionary đơn giản:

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

## Định nghĩa Tool bằng Decorator

SDK sử dụng các decorator để định nghĩa tool. Thay vì tự viết JSON schema thủ công, bạn có thể sử dụng type hint của Python và phần mô tả trường (field description). SDK sẽ tự động tạo ra schema chuẩn xác để Claude có thể hiểu được.

## Tạo Tool đọc tài liệu

Tool đầu tiên đọc nội dung tài liệu theo ID. Dưới đây là phần triển khai hoàn chỉnh:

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

Decorator chỉ định tên và mô tả của tool, trong khi các tham số của hàm định nghĩa những đối số bắt buộc. Class `Field` từ Pydantic cung cấp mô tả cho từng đối số, giúp Claude hiểu rõ mỗi tham số cần nhận giá trị gì.

## Xây dựng Tool chỉnh sửa tài liệu

Tool thứ hai thực hiện các thao tác tìm và thay thế đơn giản trên tài liệu:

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

Tool này nhận ba tham số: ID tài liệu, đoạn văn bản cần tìm và đoạn văn bản thay thế. Phần triển khai có xử lý lỗi cho trường hợp không tìm thấy tài liệu và thực hiện thay thế chuỗi một cách trực tiếp.

## Những lợi ích chính của hướng tiếp cận bằng SDK

- Không cần tự viết JSON schema thủ công

- Type hint hỗ trợ kiểm tra hợp lệ (validation) tự động

- Mô tả tham số rõ ràng giúp Claude hiểu cách sử dụng tool

- Việc xử lý lỗi tích hợp tự nhiên với các exception của Python

- Việc đăng ký tool diễn ra tự động thông qua các decorator

MCP Python SDK biến việc tạo tool từ một quy trình viết schema phức tạp thành việc định nghĩa các hàm Python đơn giản. Hướng tiếp cận này giúp bạn dễ dàng xây dựng và bảo trì các MCP server hơn rất nhiều, đồng thời đảm bảo Claude nhận được các đặc tả tool đúng định dạng.
