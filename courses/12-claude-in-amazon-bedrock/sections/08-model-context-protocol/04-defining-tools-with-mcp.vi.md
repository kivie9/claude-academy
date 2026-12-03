# 8.4 — Định nghĩa tool với MCP

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276800
- **Bản tiếng Anh gốc:** [`04-defining-tools-with-mcp.en.md`](./04-defining-tools-with-mcp.en.md)

---

Việc xây dựng một MCP server trở nên đơn giản hơn rất nhiều khi bạn sử dụng Python SDK chính thức. Thay vì phải tự viết thủ công các JSON schema phức tạp cho tool, bạn có thể định nghĩa chúng bằng các decorator và để SDK xử lý phần việc nặng nhọc.

Trong ví dụ này, chúng ta sẽ tạo một MCP server quản lý các thao tác trên tài liệu. Server sẽ có hai tool chính: một để đọc nội dung tài liệu và một để cập nhật chúng. Tất cả tài liệu đều được lưu trong bộ nhớ dưới dạng một dictionary đơn giản, trong đó key là ID tài liệu và value là các chuỗi nội dung.

## Lợi ích của MCP Python SDK

Dự án MCP cung cấp các SDK chính thức để xây dựng server và client trên nhiều ngôn ngữ lập trình khác nhau. Việc sử dụng Python SDK mang lại một số lợi thế sau:

- Tạo MCP server với lượng mã khung (boilerplate code) tối thiểu

- Tự động sinh JSON schema từ signature của hàm Python

- Đơn giản hóa việc định nghĩa tool thông qua decorator

- Đảm nhận việc kiểm tra kiểu dữ liệu (type validation) và xử lý lỗi

Dưới đây là cách định nghĩa một tool dễ dàng với SDK. Decorator `@mcp.tool`, kết hợp với type hint và mô tả trường (field description), sẽ tự động tạo ra tool schema chuẩn chỉnh để Claude có thể hiểu và sử dụng.

## Thiết lập Server

Phần thiết lập server cơ bản chỉ cần vài dòng mã:

```
from mcp.server.fastmcp import FastMCP
from pydantic import Field

mcp = FastMCP("DocumentMCP", log_level="ERROR")

docs = {
    "deposition.md": "This deposition covers the testimony of Angela Smith, P.E.",
    "report.pdf": "The report details the state of a 20m condenser tower.",
    "financials.docx": "These financials outline the project's budget and expenditures",
    "outlook.pdf": "This document presents the projected future performance of the system",
    "plan.md": "The plan outlines the steps for the project's implementation.",
    "spec.txt": "These specifications define the technical requirements for the equipment"
}
```

## Triển khai Tool đọc tài liệu

Tool đầu tiên cho phép Claude đọc nội dung tài liệu bằng cách cung cấp một ID tài liệu:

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

Định nghĩa tool bao gồm:

- Tên gọi rõ ràng, mô tả đúng hành động

- Phần mô tả giải thích chức năng của tool

- Các tham số có định kiểu kèm mô tả trường

- Cơ chế xử lý lỗi cho các ID tài liệu không hợp lệ

## Triển khai Tool chỉnh sửa tài liệu

Tool thứ hai thực hiện các thao tác tìm và thay thế đơn giản trên nội dung tài liệu:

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

## Các điểm lưu ý chính khi triển khai

Khi định nghĩa tool với MCP SDK, bạn hãy ghi nhớ những điểm quan trọng sau:

- Import `Field` từ pydantic để thêm mô tả cho tham số

- Sử dụng type hint để chỉ định kiểu dữ liệu cho tham số

- Bổ sung xử lý lỗi cho các trường hợp ngoại lệ (edge case)

- Đặt tên và viết mô tả tool rõ ràng, mang tính mô tả cao

- SDK sẽ tự động chuyển đổi signature của hàm thành JSON schema phù hợp

MCP Python SDK giúp giảm đáng kể độ phức tạp khi tạo tool so với việc tự viết JSON schema thủ công. Những gì trước đây đòi hỏi hàng chục dòng định nghĩa schema giờ đây chỉ cần vài dòng hàm Python gắn decorator.

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy bắt đầu tạo một MCP server cho chatbot CLI của chúng ta. Như bạn đã thấy, bản thân CLI đã hoạt động và chúng ta đã có thể trò chuyện với Claude, nhưng hiện vẫn chưa có thêm tính năng nào gắn với MCP server đi kèm cả. Vì vậy, chúng ta sẽ thêm vào MCP server này với hai tool trước mắt: một tool để đọc tài liệu và một tool để cập nhật nội dung tài liệu. Phần triển khai server sẽ được đặt trong file MCP server.py nằm ở thư mục gốc của dự án. Bên trong file này, tôi đã làm sẵn một vài bước để thiết lập một MCP server cơ bản, rồi định nghĩa một tập hợp các tài liệu chỉ tồn tại trong bộ nhớ.

**[00:38]** Và cuối cùng, tôi cũng đã liệt kê sẵn một số mục TODO. Đây là những nhiệm vụ mà bạn và tôi sẽ cùng hoàn thành trong file này. Ngay lúc này, như tôi vừa đề cập, chúng ta sẽ chỉ tập trung vào hai mục đầu tiên là viết ra hai tool. Trước đây chúng ta từng tự viết tool và thấy rằng cú pháp khá rườm rà với những JSON schema lớn, nhưng tôi có tin vui cho bạn đây. Trong dự án này, chúng ta sử dụng MCP Python SDK chính thức — đó chính là gói MCP mà chúng ta đang dùng ở đây. Gói MCP này sẽ tạo MCP server cho chúng ta chỉ với một dòng mã, đúng như những gì bạn đang thấy trên màn hình.

**[01:17]** SDK này cũng giúp việc định nghĩa tool trở nên cực kỳ dễ dàng. Để định nghĩa một tool, tất cả những gì chúng ta cần làm là viết đoạn mã như bạn thấy ở phía bên phải đây. Đoạn mã này sẽ tạo ra một tool tên là Add integers với phần mô tả này cùng hai đối số bắt buộc phải truyền vào. Một khi viết xong định nghĩa tool như vậy, ở phía sau, MCP sẽ tự động sinh ra một JSON schema cho tool, sau đó chúng ta có thể lấy schema đó và truyền cho Bedrock. Như bạn thấy đấy, ngay lập tức việc làm những thứ cơ bản như định nghĩa tool đã trở nên dễ hơn rất nhiều. Giờ thì như tôi đã nói, nhiệm vụ đầu tiên của chúng ta là triển khai hai tool này. Hãy quay lại ngay file MCP server.py và bắt đầu triển khai tool đầu tiên để đọc tài liệu.

**[01:59]** Mục tiêu duy nhất ở đây là nhận vào tên của một tài liệu nào đó và trả về nội dung của nó. Toàn bộ tài liệu của chúng ta đều đã được đặt trong dictionary docs này. Các key chính là ID — hay về cơ bản là tên tài liệu — còn value là nội dung của tài liệu đó. Vì vậy tool của chúng ta rất đơn giản: nhận vào một chuỗi như vậy, tra cứu value tương ứng trong dictionary docs rồi trả về. Chỉ có thế thôi. Để triển khai, tôi sẽ tìm đến mục TODO đầu tiên và ngay bên dưới nó, tôi sẽ định nghĩa một tool mới bằng cách viết @mcp.tool. Tôi sẽ đặt tên cho tool này là read doc contents và mô tả là đọc nội dung của một tài liệu rồi trả về dưới dạng chuỗi.

**[02:45]** Và hãy nhớ rằng, trong kịch bản lý tưởng, chúng ta nên viết một phần mô tả thật đầy đủ và chi tiết ở đây để đảm bảo Claude hiểu cực kỳ rõ khi nào cần dùng tool này. Nhưng hiện tại, như thường lệ để tiết kiệm chút thời gian và đỡ cho bạn phải gõ quá nhiều chữ, tôi sẽ chỉ để một mô tả thật đơn giản. Tiếp theo, tôi sẽ định nghĩa hàm thực thi cho tool — tức là hàm sẽ chạy mỗi khi chúng ta quyết định gọi tool này. Tôi sẽ đặt tên nó là read document. Hàm sẽ nhận vào một đối số là doc ID có kiểu chuỗi. Tôi sẽ gán nó bằng một Field với mô tả là ID của tài liệu cần đọc. Và chúng ta cần đảm bảo đã import lớp Field này ở đầu file.

**[03:27]** Vì vậy tôi sẽ cuộn lên đầu file và thêm dòng import: from pydantic import Field. Sau đó quay lại bên dưới, trong phần thân hàm, tôi sẽ viết phần xử lý thực tế. Việc đầu tiên tôi làm là đảm bảo xử lý trường hợp Claude yêu cầu một tài liệu thực sự không tồn tại. Vì vậy tôi sẽ viết if doc ID not in docs — nói cách khác, nếu ID tài liệu được cung cấp không có trong các key của dictionary này — thì tôi sẽ raise một ValueError với f-string báo rằng tài liệu có ID doc ID không được tìm thấy. Và nếu vượt qua được bước kiểm tra đó, tôi sẽ trả về tài liệu thực tế.

**[04:10]** Nên tôi sẽ trả về phần tử tại doc ID trong docs. Và thế là xong, chỉ cần bấy nhiêu là đủ để định nghĩa một tool. Chúng ta đã chỉ định tên của tool, phần mô tả, đối số kỳ vọng, kiểu dữ liệu cũng như mô tả cho đối số đó. Tất cả các decorator, kiểu trường (field type) và những thành phần này sẽ được Python MCP SDK tổng hợp lại để tự động sinh ra một JSON schema cho chúng ta. Giờ thì khi đã triển khai xong tool đầu tiên này, tôi sẽ xóa dòng TODO ở đó đi rồi chúng ta sẽ triển khai tool còn lại — tool dùng để chỉnh sửa tài liệu. Chúng ta sẽ lặp lại quy trình y hệt như vậy.

**[04:47]** Tôi sẽ viết mcp.tool, đặt tên là edit document với mô tả là chỉnh sửa tài liệu bằng cách thay thế một chuỗi trong nội dung tài liệu bằng một chuỗi mới. Tiếp theo về phần triển khai, tôi sẽ đặt tên hàm là edit doc — à thôi, để thống nhất thì gọi là edit document. Sau đó chúng ta sẽ nhận vào một vài đối số ở đây: đầu tiên là ID tài liệu, tiếp theo là chuỗi cũ cần tìm, và cuối cùng là chuỗi mới để thay thế cho chuỗi cũ. Hãy viết tất cả ra nhé: chúng ta sẽ có doc ID kiểu chuỗi với mô tả là ID của tài liệu sẽ được chỉnh sửa.

**[05:36]** Old string sẽ có kiểu chuỗi với mô tả là đoạn văn bản cần thay thế, phải khớp chính xác bao gồm cả khoảng trắng. Và tiếp theo là new string, đoạn văn bản mới sẽ được chèn vào thay cho văn bản cũ. Vậy thao tác chỉnh sửa tài liệu ở đây chỉ đơn thuần là tìm và thay thế rất đơn giản, thế thôi. Một lần nữa bên trong hàm này, tôi sẽ đảm bảo Claude đang yêu cầu một tài liệu thực sự tồn tại. Vì vậy nếu doc ID không có trong docs, hãy raise ValueError với f-string báo không tìm thấy tài liệu có ID đó.

**[06:24]** Và sau đó, nếu tìm thấy đúng tài liệu, đây là cách chúng ta sẽ thực hiện chỉnh sửa: ta viết docs tại doc ID bằng docs tại doc ID, thay thế chuỗi cũ bằng chuỗi mới. Chỉ vậy thôi. Được rồi, chỉ đơn giản như vậy là chúng ta đã hoàn thành việc triển khai hai tool một cách cực kỳ nhanh chóng. Tôi nhấn mạnh mãi cũng không thừa: việc định nghĩa tool bằng MCP Python SDK này dễ hơn rất nhiều so với việc viết thủ công phần định nghĩa schema. Giờ khi đã hoàn thiện cả hai tool, tôi sẽ xóa dòng to-do ngay tại đây. Rồi, đây là một khởi đầu tốt. Chúng ta đã dựng xong MCP server và triển khai hai tool bên trong nó.
