# 9.4 — Định nghĩa tool với MCP

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287797
- **Bản tiếng Anh gốc:** [`04-defining-tools-with-mcp.en.md`](./04-defining-tools-with-mcp.en.md)

---

Việc xây dựng một MCP server trở nên đơn giản hơn nhiều khi bạn sử dụng Python SDK chính thức. Thay vì phải viết thủ công các JSON schema phức tạp cho từng tool, SDK sẽ xử lý toàn bộ phần phức tạp đó giúp bạn thông qua decorator và type hint.

Trong ví dụ này, chúng ta sẽ tạo một MCP server quản lý các tài liệu được lưu trữ trong bộ nhớ. Server này sẽ cung cấp hai tool thiết yếu: một tool để đọc nội dung tài liệu và một tool khác để cập nhật nội dung thông qua thao tác tìm và thay thế.

## Thiết lập MCP Server

Python MCP SDK giúp việc khởi tạo server trở nên vô cùng trực quan. Bạn có thể khởi tạo một MCP server hoàn chỉnh chỉ với một dòng code:

```
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("DocumentMCP", log_level="ERROR")
```

Trong cách triển khai này, các tài liệu được lưu trong một dictionary Python đơn giản, trong đó key là ID tài liệu và value chứa nội dung của tài liệu đó:

```
docs = {
    "deposition.md": "This deposition covers the testimony of Angela Smith, P.E.",
    "report.pdf": "The report details the state of a 20m condenser tower.",
    "financials.docx": "These financials outline the project's budget and expenditure",
    "outlook.pdf": "This document presents the projected future performance of the",
    "plan.md": "The plan outlines the steps for the project's implementation.",
    "spec.txt": "These specifications define the technical requirements for the equipment"
}
```

## Định nghĩa Tool bằng Decorator

SDK biến quy trình tạo tool vốn dài dòng thành một đoạn code gọn gàng và dễ đọc. Thay vì viết các JSON schema dài lê thê, bạn chỉ cần sử dụng Python decorator và type hint.

## Tạo tool đọc tài liệu

Tool đầu tiên cho phép Claude đọc bất kỳ tài liệu nào dựa trên ID của nó. Dưới đây là phần triển khai hoàn chỉnh:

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

Decorator `@mcp.tool` tự động tạo ra JSON schema mà Claude cần. Class `Field` từ Pydantic cung cấp phần mô tả tham số để giúp Claude hiểu rõ từng đối số yêu cầu những gì.

## Xây dựng tool chỉnh sửa tài liệu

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

Tool này nhận ba tham số: ID tài liệu, đoạn văn bản cần tìm và đoạn văn bản thay thế. Để đơn giản, phần triển khai sử dụng phương thức `replace()` tích hợp sẵn cho chuỗi trong Python.

## Xử lý lỗi

Cả hai tool đều tích hợp cơ chế xử lý lỗi cơ bản để giải quyết trường hợp Claude yêu cầu một tài liệu không tồn tại. Khi nhận được ID tài liệu không hợp lệ, các tool sẽ ném ra `ValueError` kèm theo thông báo mô tả rõ ràng để Claude có thể hiểu và xử lý tiếp.

## Những lợi ích chính của hướng tiếp cận bằng SDK

- Tự động tạo JSON schema từ Python type hint

- Code gọn gàng, dễ đọc và dễ bảo trì

- Tích hợp sẵn cơ chế kiểm tra tính hợp lệ (validation) của tham số thông qua Pydantic

- Giảm thiểu code lặp lại (boilerplate) so với việc viết schema thủ công

- Đảm bảo an toàn kiểu dữ liệu (type safety) và hỗ trợ tốt từ IDE trong quá trình phát triển

MCP Python SDK biến quy trình định nghĩa tool vốn phức tạp trước đây thành trải nghiệm tự nhiên đối với lập trình viên Python. Bạn chỉ cần tập trung vào logic nghiệp vụ, còn SDK sẽ lo toàn bộ các chi tiết về giao thức.

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy bắt đầu tạo một MCP server cho CLI chatbot của chúng ta. Như bạn đã thấy, bản thân CLI hiện đã hoạt động và chúng ta đã có thể trò chuyện với Claude, nhưng vẫn chưa có thêm chức năng nào xoay quanh MCP server được gắn vào đó cả. Vì vậy, chúng ta sẽ bổ sung MCP server này với hai tool ngay bây giờ. Server sẽ có một tool để đọc tài liệu và một tool để cập nhật nội dung tài liệu. Phần triển khai của server sẽ được đặt trong file MCP server.py nằm ở thư mục gốc của dự án. Bên trong file này, tôi đã chuẩn bị sẵn một chút để thiết lập một MCP server cơ bản. Sau đó tôi đã định nghĩa một tập hợp các tài liệu sẽ chỉ tồn tại trong bộ nhớ. Và cuối cùng, tôi đã ghi chú lại một số mục cần làm (to-do). Đây là các tác vụ mà bạn và tôi sẽ cùng hoàn thiện bên trong file này. Ngay lúc này, như tôi vừa đề cập, chúng ta sẽ chỉ làm việc với hai mục đầu tiên, tức là viết ra hai tool. Trước đây chúng ta từng tự viết các tool và thấy rằng ôi, có quá nhiều cú pháp rườm rà, cùng những JSON schema khổng lồ. Nhưng tôi có một tin vui cho bạn đây. Trong dự án này, chúng ta sẽ sử dụng MCP chính thức.

**[01:03]** Python SDK. Đó chính là gói MCP mà chúng ta đang sử dụng ở đây. Gói MCP này sẽ tạo ra MCP server cho chúng ta chỉ với một dòng code, giống như những gì bạn thấy ngay trên màn hình. SDK này cũng giúp việc định nghĩa tool trở nên cực kỳ dễ dàng. Để định nghĩa một tool, tất cả những gì chúng ta cần làm là viết ra đoạn code như ở phía bên phải đây. Đoạn code này sẽ tạo ra một tool tên là add integers với phần mô tả này và hai đối số bắt buộc phải truyền vào. Một khi chúng ta viết định nghĩa tool như vậy, ở phía hậu trường, MCP sẽ tự động tạo ra một tool JSON schema giúp chúng ta để có thể lấy và truyền cho Claude. Vậy nên ngay lập tức, như bạn thấy đấy, mọi thao tác cơ bản như định nghĩa tool đã bắt đầu dễ dàng hơn rất nhiều. Bây giờ, như tôi đã nói, nhiệm vụ đầu tiên của chúng ta là triển khai hai tool khác nhau này. Hãy quay lại ngay file MCP server.py của chúng ta, và chúng ta sẽ bắt đầu triển khai tool đầu tiên dùng để đọc tài liệu. Mục tiêu duy nhất ở đây là nhận vào tên của một tài liệu nào đó và trả về nội dung của nó. Toàn bộ các

**[02:05]** tài liệu của chúng ta đều đã được đặt sẵn trong dictionary docs này. Các key là ID hoặc về cơ bản là tên của tài liệu, còn value là nội dung của tài liệu đó. Vì vậy tool của chúng ta rất đơn giản. Chúng ta sẽ nhận vào một trong những chuỗi này, tra cứu giá trị tương ứng trong dictionary docs này, rồi trả về giá trị đó. Chỉ cần như vậy thôi. Để triển khai phần này, tôi sẽ tìm đến mục to-do đầu tiên và ngay bên dưới nó, tôi sẽ định nghĩa một tool mới bằng cách viết `@mcp.tool`. Tôi sẽ đặt tên cho tool này là `read_contents` và phần mô tả là đọc nội dung của một tài liệu và trả về dưới dạng chuỗi. Và hãy nhớ rằng, trong một kịch bản lý tưởng, chúng ta sẽ viết phần mô tả thật chi tiết tại đây để đảm bảo Claude hiểu cực kỳ rõ khi nào nên dùng tool này. Nhưng lúc này, như thường lệ, để tiết kiệm một chút thời gian và giúp bạn không phải gõ quá nhiều chữ ở đây, tôi sẽ chỉ để một mô tả rất ngắn gọn thôi. Tiếp theo tôi sẽ định nghĩa hàm thực tế của tool. Đây là hàm sẽ chạy mỗi khi chúng ta quyết định gọi tool này. Tôi sẽ đặt tên nó là `read_document`. Hàm này sẽ

**[03:10]** nhận vào một đối số là `doc_id` có kiểu chuỗi. Tôi sẽ gán nó bằng một `Field` kèm phần mô tả là ID của tài liệu cần đọc. Và sau đó chúng ta cần đảm bảo đã import class `Field` này ở đầu file. Vậy nên tôi sẽ cuộn lên đầu file và thêm câu lệnh import `from pydantic import Field`. Sau đó quay xuống đây bên trong thân hàm, tôi sẽ viết phần triển khai thực tế của mình. Việc đầu tiên tôi làm là đảm bảo xử lý được trường hợp Claude yêu cầu một tài liệu thực sự không tồn tại. Vì vậy tôi sẽ viết `if doc_id not in docs`. Nói cách khác, nếu ID tài liệu được cung cấp không được tìm thấy dưới dạng key trong dictionary này, thì tôi sẽ ném ra một `ValueError` với một f-string là `"doc with id {doc_id} not found"`.

**[04:04]** ID không tìm thấy. Và nếu vượt qua được bước kiểm tra đó, tôi sẽ tiến hành trả về tài liệu thực tế. Tôi sẽ viết `return docs[doc_id]`. Và thế là xong, chỉ cần bấy nhiêu để định nghĩa một tool. Như vậy chúng ta đã chỉ định tên của tool, mô tả của nó, đối số dự kiến nhận vào, kiểu dữ liệu của đối số đó, và cả phần mô tả cho đối số nữa. Toàn bộ các decorator và kiểu field này sẽ được Python MCP SDK tổng hợp lại, và nó sẽ tự động tạo ra một JSON schema cho chúng ta. Bây giờ khi đã triển khai xong tool đầu tiên này, tôi sẽ xóa dòng to-do ở ngay đó đi. Tiếp theo chúng ta sẽ triển khai tool còn lại, tool dùng để chỉnh sửa tài liệu. Chúng ta sẽ lặp lại chính xác quy trình tương tự. Tôi sẽ viết `@mcp.tool`. Tôi sẽ đặt tên cho nó là `edit_document` với phần mô tả là chỉnh sửa một tài liệu bằng cách thay thế một chuỗi trong nội dung tài liệu bằng một chuỗi mới.

**[05:06]** Sau đó đến phần triển khai, tôi sẽ đặt tên hàm này là `edit_doc`. À thôi, để đồng bộ thì mình gọi là `edit_document` nhé. Và tiếp theo chúng ta sẽ nhận vào một vài đối số khác nhau ở đây. Đầu tiên là một ID tài liệu, tiếp theo là chuỗi cũ cần tìm, và cuối cùng là chuỗi mới để thay thế cho chuỗi cũ. Hãy cùng viết hết phần này ra nhé. Chúng ta sẽ có `doc_id`. Nó sẽ là một chuỗi với mô tả là ID của tài liệu sẽ được chỉnh sửa. `old_string` sẽ là một chuỗi với mô tả là đoạn văn bản cần thay thế, phải khớp chính xác bao gồm cả khoảng trắng. Và tiếp theo là `new_string`: đoạn văn bản mới sẽ được chèn vào vị trí của văn bản cũ. Như vậy việc chỉnh sửa tài liệu ở đây chỉ đơn giản là thao tác tìm và thay thế cơ bản. Thế thôi. Một lần nữa, bên trong hàm này, tôi sẽ đảm bảo rằng Claude đang yêu cầu một tài liệu thực sự tồn tại. Vậy nên nếu `doc_id`

**[06:11]** không có trong `docs`, hãy ném ra `ValueError` với f-string là `"doc with id {doc_id} not found"`. Và nếu chúng ta tìm thấy đúng tài liệu đó, đây là cách chúng ta sẽ thực hiện chỉnh sửa. Chúng ta sẽ viết `docs[doc_id] = docs[doc_id].replace(old_string, new_string)`. Và thế là xong. Được rồi. Vậy là chỉ trong chớp mắt, chúng ta đã hoàn thành phần triển khai cho hai tool cực kỳ nhanh chóng. Tôi không thể nhấn mạnh điều này đủ: việc định nghĩa tool với MCP Python SDK này dễ hơn rất nhiều so với việc viết định nghĩa schema một cách thủ công.

**[06:53]** Giờ khi đã hoàn thiện cả hai tool, mình sẽ xóa phần TODO ngay tại đó. Được rồi, đây là một khởi đầu tốt. Chúng ta đã dựng xong MCP server và triển khai hai tool bên trong nó.
