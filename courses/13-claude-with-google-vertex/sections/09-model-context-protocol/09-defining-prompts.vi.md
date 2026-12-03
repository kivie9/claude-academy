# 9.9 — Định nghĩa prompt

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289249
- **Bản tiếng Anh gốc:** [`09-defining-prompts.en.md`](./09-defining-prompts.en.md)

---

Prompt trong MCP server cho phép bạn định nghĩa sẵn các chỉ dẫn chất lượng cao để client sử dụng thay vì phải tự viết prompt từ đầu. Hãy hình dung chúng như những template (mẫu) được thiết kế tỉ mỉ, mang lại kết quả tốt hơn so với những gì người dùng tự nghĩ ra.

## Vì sao nên dùng Prompt?

Giả sử bạn muốn Claude định dạng lại một tài liệu sang Markdown. Người dùng có thể chỉ cần gõ "convert report.pdf to markdown" và nhận về kết quả tạm ổn. Nhưng họ có thể nhận được đầu ra tốt hơn nhiều nếu sử dụng một prompt chuyên biệt, được kiểm thử kỹ lưỡng mà bạn thiết kế riêng cho việc định dạng tài liệu.

Điểm mấu chốt là tuy người dùng có thể tự thực hiện các tác vụ này, nhưng họ sẽ đạt kết quả vượt trội hơn khi dùng các prompt được tác giả của MCP server thiết kế và kiểm thử cẩn thận.

## Cách thức hoạt động của prompt

Prompts định nghĩa một tập hợp các tin nhắn của user và assistant để client có thể sử dụng trực tiếp. Khi một client yêu cầu một prompt, server của bạn sẽ trả về một danh sách tin nhắn có thể gửi thẳng tới Claude.

Cấu trúc cơ bản trông như sau:

```
@mcp.prompt(
name="format",
description="Rewrites the contents of a document in Markdown format",
)
def format_document(
doc_id: str = Field(description="Id of the document to format"),
) -> list[base.Message]:
# Return a list of messages
```

## Xây dựng lệnh Format

Đây là một ví dụ thực tế. Chúng ta sẽ tạo một lệnh format cho phép người dùng gõ `/format doc_id` để định dạng lại bất kỳ tài liệu nào theo cú pháp Markdown.

Phần triển khai prompt bao gồm các hướng dẫn chi tiết cho Claude:

```
def format_document(
doc_id: str = Field(description="Id of the document to format"),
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

## Kiểm thử Prompt của bạn

Bạn có thể kiểm thử các prompt bằng MCP Inspector. Hãy chuyển đến tab Prompts, chọn prompt của bạn và cung cấp các tham số cần thiết.

Inspector sẽ hiển thị chính xác những message nào sẽ được gửi tới Claude, bao gồm cách các tham số được chèn vào văn bản của prompt.

## Những lợi ích chính

- Kiểm soát chất lượng - Bạn có thể kiểm thử và tinh chỉnh prompt trước khi người dùng nhìn thấy chúng

- Tính nhất quán - Người dùng luôn nhận được kết quả đáng tin cậy mỗi lần sử dụng

- Tính chuyên biệt - Prompt có thể được tinh chỉnh cho lĩnh vực cụ thể của server

- Khả năng tái sử dụng - Nhiều client khác nhau có thể dùng chung các prompt được trau chuốt kỹ lưỡng

## Chi tiết triển khai

Đừng quên import module base cho các kiểu message:

```
from mcp.server.fastmcp import FastMCP
from mcp.server.fastmcp.prompts import base
```

Các prompt cần có chất lượng cao, được kiểm thử kỹ và phù hợp với mục đích tổng thể của MCP server. Trong ví dụ quản lý tài liệu của chúng ta, các prompt định dạng hoàn toàn hợp lý vì server này chuyên về các thao tác trên tài liệu.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trọng tâm lớn cuối cùng của chúng ta bên trong MCP server sẽ là về prompts. Một lần nữa, giống như những gì đã làm với resources, chúng ta sẽ triển khai một tính năng nhỏ trong dự án của mình. Và chúng ta sẽ dùng tính năng này để hiểu prompts thực chất là gì, hệt như cách chúng ta vừa làm với resources lúc nãy. Hãy để tôi nói cho bạn biết về tính năng mà chúng ta sắp thêm vào chương trình. Chúng ta sẽ thêm hỗ trợ cho các lệnh gạch chéo (slash commands). Chẳng hạn, tôi muốn có một lệnh format. Tôi có vài ảnh chụp màn hình ở đây minh họa cách nó sẽ hoạt động. Bất cứ khi nào người dùng gõ dấu gạch chéo, chúng ta sẽ liệt kê một số lệnh được ứng dụng hỗ trợ. Hiện tại, chúng ta sẽ chỉ có một lệnh gọi là format. Vì vậy, nếu tôi chỉ gõ dấu gạch chéo, tôi sẽ thấy một phần tự động hoàn thành nhỏ ngay đây, và tùy chọn duy nhất hiện lên sẽ là format.

**[00:42]** Nếu sau đó tôi chọn Format, tôi sẽ được nhắc nhập thêm một ID tài liệu nào đó ở phía sau. Tức là một trong các tên tài liệu khác nhau của chúng ta như report.pdf hay gì đó khác. Rồi bất cứ khi nào người dùng chạy lệnh này, mục tiêu là khiến Claude định dạng lại tài liệu đó bằng cú pháp Markdown. Nói cách khác, lấy chuỗi văn bản thuần túy vốn không có định dạng đặc biệt nào gắn kèm bên trong từng tài liệu của chúng ta hiện tại. Hãy nhớ rằng, bên trong MCP server của chúng ta, nội dung tài liệu hiện tại chỉ là văn bản thuần. Chúng ta muốn đưa nội dung này vào Claude và bằng cách nào đó khiến Claude viết lại nó bằng cú pháp Markdown. Vì thế tôi kỳ vọng sẽ thấy kết quả đầu ra kiểu như thế này, đại loại như: "Tôi sẽ giúp bạn định dạng lại tài liệu." Sau đó Claude sẽ dùng một tool để đọc nội dung tài liệu. Và cuối cùng, trong phản hồi cuối cùng, tôi muốn thấy nội dung của tài liệu đó được viết lại bên dưới theo cú pháp Markdown. Giờ có một điểm thú vị về tính năng này mà tôi muốn chỉ ra. Cốt lõi thực sự của tính năng này, hay mục tiêu thực sự ở đây, là cho phép người dùng định dạng lại một tài liệu sang cú pháp Markdown. Và đó lại là một thao tác

**[01:45]** mà thực tế không hề đòi hỏi bạn và tôi, những nhà phát triển, phải viết bất kỳ dòng code nào để triển khai. Ý tôi là sao? À, người dùng vốn dĩ đã có thể mở CLI của chúng ta và nói đại loại như định dạng lại file report.pdf theo cú pháp markdown. Người dùng đã có thể làm việc này rồi. Không có vấn đề gì cả. Và Claude sẽ thực hiện việc đó khá ổn. Nó sẽ lấy nội dung tài liệu của chúng ta và định dạng lại sang markdown. Và như bạn thấy ngay đây, nó hoạt động hoàn toàn trơn tru. Vậy chúng ta thực sự đang làm gì với tính năng này? Suy nghĩ ở đây là nếu chúng ta chỉ phó mặc việc này cho người dùng và để họ tự gõ thủ công những câu như chuyển cái này sang Markdown, họ có thể nhận được một kết quả tạm ổn, nhưng họ sẽ có kết quả tốt hơn nhiều nếu sở hữu một prompt thực sự mạnh, được thiết kế riêng cho kịch bản chuyển đổi tài liệu sang Markdown cụ thể này. Vì vậy, người dùng sẽ hài lòng hơn nhiều nếu bạn và tôi ngồi xuống với tư cách là tác giả của MCP server, viết ra, kiểm thử, đánh giá và đi qua toàn bộ quy trình đánh giá để tạo ra những prompt thực sự chỉn chu và tuyệt vời

**[02:48]** như cái bạn thấy ở phía bên phải đây. Nên một lần nữa xin nhắc lại, đúng là người dùng có thể tự thực hiện toàn bộ quy trình này, nhưng nếu họ dùng prompt xịn sò này thay thế, thì tôi nghĩ mọi thứ sẽ tốt hơn nhiều. Đây mới là mục tiêu thực sự của tính năng prompts bên trong MCP server. Ý tưởng ở đây là từ trước đó, chúng ta có thể định nghĩa sẵn một bộ các prompt bên trong server, được tùy chỉnh riêng cho những gì server của chúng ta thực sự chuyên trách. Trong trường hợp của chúng ta, server này xoay quanh việc quản lý tài liệu, đọc tài liệu, chỉnh sửa tài liệu, v.v. Vì thế, chúng ta có thể quyết định thêm vào một bộ prompt có chất lượng rất cao, đã được đánh giá và kiểm thử, và chúng ta biết chắc rằng chúng hoạt động tốt trong nhiều kịch bản khác nhau. Sau đó, chúng ta có thể cung cấp các prompt này để sử dụng bên trong bất kỳ ứng dụng client nào, như ứng dụng CLI mà chúng ta đang lắp ghép ngay lúc này. Giờ có một điều tôi muốn lưu ý ở đây là chúng ta hoàn toàn có thể phát triển prompt này rồi đặt trực tiếp nó vào trong codebase của CLI.

**[03:41]** Điều đó hoàn toàn khả thi. Rõ ràng chúng ta có thể làm vậy. Nhưng một lần nữa, ý tưởng ở đây là MCP server của bạn — vốn chuyên trách một tác vụ cụ thể nào đó — có thể cung cấp sẵn một số prompt để mọi người chỉ việc đến và dùng mà không cần bận tâm tự phát triển trước. Để định nghĩa một prompt bên trong MCP server của chúng ta, chúng ta sẽ viết một đoạn cú pháp rất giống với các tool và resource mà chúng ta đã tạo trước đó. Chúng ta sẽ dùng decorator prompt. Chúng ta sẽ thêm tên cho prompt và có thể thêm cả phần mô tả nữa. Rồi bất cứ khi nào client yêu cầu prompt này, chúng ta sẽ gửi lại một danh sách các tin nhắn. Đây thực sự là các tin nhắn của user và assistant. Nhờ vậy, chúng ta có thể lấy các tin nhắn đó và gửi thẳng tới Claude. Được rồi, giờ hãy quay sang server của chúng ta, và chúng ta sẽ thử tự tay tạo prompt của riêng mình.

**[04:23]** Và đúng như bạn thấy ngay đây, tất cả sẽ xoay quanh việc lấy nội dung của một tài liệu và viết lại nó theo định dạng Markdown. Okay, quay lại bên trong trình soạn thảo, tôi sẽ tìm đến file MCP server của mình. Tôi sẽ cuộn xuống một chút đến đoạn comment về việc viết lại tài liệu theo định dạng Markdown. Tôi sẽ xóa dòng TODO đó đi, rồi thêm vào một MCP prompt với tên là format, và mô tả là viết lại nội dung tài liệu theo định dạng Markdown. Sau đó tôi sẽ thêm phần triển khai thực tế. Vậy với hàm format document, tôi có thể nhận vào một tham số là doc ID, và tùy chọn thêm một mô tả trường (field description) ở đây nữa, giống như chúng ta đã làm với tool trước đó. Nên tôi có thể tùy chọn thêm một field với mô tả là ID của tài liệu cần định dạng. Và tôi cũng sẽ thêm chú thích kiểu (type annotation) là string để đảm bảo mọi thứ thật rõ ràng. Từ hàm này, chúng ta sẽ trả về

**[05:27]** một danh sách các message. Tôi sẽ thêm ngay câu lệnh import cho thành phần base này ở đầu tệp. Ngay bên dưới dòng import MCP server hiện có, tôi sẽ thêm from MCP server fast MCP prompts import base. Sau đó quay xuống phía dưới. Bên trong phần này, chúng ta sẽ định nghĩa prompt đã được kiểm thử và đánh giá rất kỹ của mình. Tôi đã viết sẵn một prompt từ trước. Tôi sẽ dán nó vào như thế này. Prompt này chỉ đơn giản yêu cầu Claude nhận vào một document ID. Ngầm hiểu ở đây là chúng ta đang yêu cầu Claude lấy nội dung của document ID đó bằng tool read document. Và sau khi lấy được tài liệu đó, hãy viết lại nó theo cú pháp Markdown.

**[06:11]** Và cuối cùng, sau khi viết lại xong, hãy chỉnh sửa luôn tài liệu đó để lưu các cập nhật vào bên trong server của chúng ta. Bây giờ, sau khi định nghĩa prompt này, chúng ta sẽ trả về một danh sách các message. Ở phía dưới đây, tôi sẽ trả về một danh sách chứa `base user message` và truyền vào đó prompt mà chúng ta vừa viết, như thế này. Giờ tôi sẽ lưu file này lại, rồi cùng khởi động trình kiểm tra phát triển MCP (MCP development inspector) và thử nghiệm prompt này ngay trên giao diện đó. Trong terminal, tôi sẽ chạy lại câu lệnh tương tự như trước, sau đó truy cập vào địa chỉ đó trên trình duyệt. Tôi sẽ đảm bảo kết nối tới server của mình, rồi tìm đến mục prompts. Tôi sẽ liệt kê toàn bộ các prompt hiện có. Tại thời điểm này, chúng ta có một prompt duy nhất là `format`. Vậy nên tôi nhấp vào `format`, và tiếp theo tôi cần nhập một document ID vào ngay đây.

**[07:01]** Lần này, thử nhập một document ID là `outlook.pdf` xem sao. Tôi sẽ nhập tên đó vào, rồi chọn get prompt. Và đây là danh sách các message của chúng ta. Chúng đã được ghép sẵn từ trước. Ở đây tôi có một phần message, cụ thể là một phần văn bản (text part) chứa đầy đủ prompt của chúng ta ngay tại đó. Chúng ta có thể thấy document ID đã được nội suy vào bên trong prompt. Giờ khi đã có các message này, chúng ta có thể gửi chúng tới Claude và hy vọng sẽ nhận lại được phản hồi phù hợp. Một lần nữa, ý tưởng cốt lõi đằng sau những prompt mà chúng ta triển khai bên trong MCP server là các prompt được định nghĩa này sẽ được kiểm thử kỹ, đánh giá kỹ và thực sự chuyên biệt cho một trường hợp sử dụng (use case) cụ thể.
