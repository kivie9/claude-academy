# 8.9 — Định nghĩa prompt

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276801
- **Bản tiếng Anh gốc:** [`09-defining-prompts.en.md`](./09-defining-prompts.en.md)

---

MCP server có thể định nghĩa các prompt — những chỉ dẫn chất lượng cao được viết sẵn để client sử dụng thay vì phải tự viết prompt từ đầu. Hãy hình dung prompt như những khuôn mẫu được thiết kế kỹ lưỡng, mang lại kết quả tốt hơn so với những gì người dùng thường tự viết.

## Vì sao nên dùng Prompt?

Giả sử bạn muốn Claude định dạng lại một tài liệu sang markdown. Bạn có thể chỉ cần yêu cầu "Chuyển report.pdf sang markdown" và kết quả vẫn ổn. Nhưng bạn sẽ nhận được kết quả tốt hơn nhiều nếu dùng một prompt chi tiết, được kiểm thử kỹ lưỡng, bao quát các trường hợp biên và đưa ra hướng dẫn định dạng cụ thể.

Ý tưởng rất đơn giản: với tư cách là nhà phát triển MCP server, chúng ta có thể dành thời gian xây dựng và kiểm thử những prompt thực sự tốt, rồi cung cấp sẵn cho bất kỳ ai sử dụng server của mình. Người dùng sẽ có kết quả tốt hơn mà không cần tự trở thành chuyên gia prompt engineering.

## Định nghĩa Prompt

Prompt sử dụng mẫu decorator tương tự như tool và resource. Dưới đây là cấu trúc cơ bản:

```
@mcp.prompt(
    name="format",
    description="Rewrites the contents of the document in Markdown format."
)
def format_document(
    doc_id: str = Field(description="Id of the document to format")
) -> list[base.Message]:
    # Return a list of messages
```

Hàm này trả về một danh sách các message có thể gửi trực tiếp tới Claude. Nhờ đó, bạn có thể xây dựng các prompt phức tạp gồm nhiều user message và assistant message nếu cần.

## Xây dựng Format Prompt

Đối với document server của chúng ta, ta sẽ tạo một prompt để định dạng lại tài liệu sang markdown. Prompt này cần:

- Nhận một document ID làm đầu vào

- Sử dụng tool read_doc_contents để lấy nội dung tài liệu

- Định dạng lại tài liệu theo đúng cú pháp markdown

- Lưu các thay đổi trở lại tài liệu

Dưới đây là cách triển khai:

```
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

## Kiểm thử Prompt

Sau khi định nghĩa prompt, bạn có thể kiểm thử nó bằng MCP Inspector. Chuyển đến tab Prompts, chọn prompt của bạn và cung cấp các tham số cần thiết.

Inspector sẽ hiển thị các message được tạo ra để gửi tới Claude. Bạn có thể xác minh rằng việc nội suy tham số hoạt động chính xác và prompt của bạn chứa đầy đủ các chỉ dẫn cần thiết.

## Những lợi ích chính

- Kiểm soát chất lượng - Tác giả server có thể kiểm thử và tinh chỉnh prompt trước khi người dùng nhìn thấy chúng

- Tính nhất quán - Mọi người đều dùng chung một prompt chất lượng cao thay vì phải tự ứng biến

- Tính chuyên biệt - Prompt có thể được tinh chỉnh riêng cho lĩnh vực và năng lực cụ thể của server

- Khả năng tái sử dụng - Nhiều ứng dụng client khác nhau có thể dùng chung những prompt được thiết kế kỹ lưỡng này

Hãy nhớ import module base để sử dụng các kiểu message:

```
from mcp.server.fastmcp.prompts import base
```

Prompt đặc biệt hữu ích khi MCP server của bạn tập trung vào một lĩnh vực cụ thể — như quản lý tài liệu, phân tích dữ liệu hay sinh mã nguồn. Bạn có thể cung cấp cho người dùng những prompt đã được kiểm chứng thực tế để tận dụng hiệu quả các tool của server.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trọng tâm lớn cuối cùng của chúng ta bên trong MCP server sẽ là phần prompt. Một lần nữa, giống như những gì đã làm với resource, chúng ta sẽ triển khai một tính năng nhỏ trong dự án và dùng tính năng này để hiểu rõ bản chất của prompt, tương tự cách chúng ta vừa tìm hiểu resource lúc nãy. Để tôi nói cho bạn biết về tính năng mà ta sắp thêm vào chương trình. Chúng ta sẽ bổ sung hỗ trợ cho các lệnh slash command. Chẳng hạn, tôi muốn có một lệnh format. Ở đây tôi có vài ảnh chụp màn hình minh họa cách nó hoạt động. Bất cứ khi nào người dùng gõ dấu gạch chéo (/), chúng ta sẽ liệt kê một số lệnh mà ứng dụng hỗ trợ. Hiện tại, ta sẽ chỉ có một lệnh duy nhất gọi là format. Vì vậy, nếu tôi chỉ gõ dấu gạch chéo, tôi sẽ thấy một danh sách tự động hoàn thành nhỏ ở đây và tùy chọn duy nhất sẽ là format.

**[00:42]** Sau đó, nếu tôi chọn format, hệ thống sẽ nhắc tôi nhập thêm một document ID phía sau. Tức là một trong các tên tài liệu của chúng ta như report.pdf hay tài liệu nào khác. Rồi mỗi khi người dùng chạy lệnh này, mục tiêu là để Claude định dạng lại tài liệu đó theo cú pháp markdown. Nói cách khác, lấy chuỗi văn bản thuần hiện có bên trong mỗi tài liệu của chúng ta vốn chưa gắn bất kỳ định dạng đặc biệt nào. Hãy nhớ rằng bên trong MCP server, nội dung tài liệu hiện tại chỉ là plain text. Chúng ta muốn đưa nội dung này cho Claude và bằng cách nào đó yêu cầu Claude viết lại bằng cú pháp markdown. Khi đó, tôi kỳ vọng sẽ thấy kết quả kiểu như thông báo: tôi sẽ giúp bạn định dạng lại tài liệu.

**[01:23]** Tiếp theo, Claude sẽ dùng một tool để đọc nội dung tài liệu và cuối cùng trong phản hồi hoàn chỉnh, tôi muốn thấy nội dung của tài liệu đó được viết lại ở bên dưới theo cú pháp markdown. Giờ có một điểm thú vị về tính năng này mà tôi muốn chỉ ra. Cốt lõi thực sự của tính năng này, hay mục tiêu chính ở đây, là cho phép người dùng định dạng lại tài liệu sang cú pháp markdown. Và đó thực ra là một thao tác mà bạn và tôi, với tư cách lập trình viên, không cần phải viết thêm code để triển khai. Ý tôi là sao? À, người dùng vốn đã có thể khởi chạy CLI của chúng ta và nói đại loại như hãy định dạng lại file report.media theo cú pháp markdown. Người dùng đã có thể làm điều này rồi, hoàn toàn không có vấn đề gì.

**[02:06]** Và Claude sẽ xử lý việc đó khá tốt. Nó sẽ lấy nội dung tài liệu của chúng ta và định dạng lại sang markdown. Như bạn thấy ngay tại đây, mọi thứ hoạt động hoàn hảo. Vậy thực chất chúng ta đang làm gì với tính năng này? Suy nghĩ đằng sau là thế này: nếu chỉ phó mặc cho người dùng tự gõ tay một câu đại loại như chuyển cái này sang markdown, họ có thể nhận được kết quả tạm ổn, nhưng họ sẽ có kết quả tốt hơn nhiều nếu sở hữu một prompt thực sự mạnh mẽ được thiết kế riêng cho kịch bản chuyển đổi tài liệu sang markdown. Vì thế, người dùng sẽ hài lòng hơn nhiều nếu bạn và tôi — với vai trò tác giả MCP server — ngồi lại viết, kiểm thử, đánh giá và trải qua toàn bộ quy trình phát triển một prompt thật kỹ lưỡng, xuất sắc như cái bạn thấy ở phía bên phải.

**[02:50]** Vậy một lần nữa, xin nhắc lại. Đúng là người dùng có thể tự thực hiện toàn bộ quy trình này, nhưng nếu họ dùng prompt xịn sò này thay vào đó thì kết quả sẽ tốt hơn rất nhiều. Đây chính là mục tiêu thực sự của tính năng prompt bên trong các MCP server. Ý tưởng ở đây là chúng ta có thể định nghĩa trước một bộ prompt trong server, được tinh chỉnh riêng cho đúng chuyên môn mà server thực sự đảm nhiệm. Trong trường hợp của chúng ta, server xoay quanh việc quản lý tài liệu, đọc tài liệu, chỉnh sửa tài liệu, v.v. Vì vậy, ta có thể quyết định bổ sung một bộ prompt chất lượng rất cao, đã được eval và kiểm thử kỹ, đảm bảo hoạt động tốt trong nhiều kịch bản khác nhau.

**[03:27]** Sau đó, ta có thể cung cấp các prompt này để sử dụng bên trong bất kỳ ứng dụng client nào, chẳng hạn như ứng dụng CLI mà ta đang xây dựng lúc này. Một điểm tôi muốn lưu ý ở đây là ta hoàn toàn có thể phát triển prompt này rồi đặt thẳng vào codebase của CLI. Điều đó hoàn toàn khả thi, dĩ nhiên là làm được. Nhưng một lần nữa, ý tưởng ở đây là MCP server của bạn — vốn chuyên về một tác vụ cụ thể — có thể cung cấp sẵn một số lượng prompt nhất định để mọi người chỉ việc lấy dùng luôn mà không phải lo tự xây dựng từ trước. Để định nghĩa một prompt bên trong MCP server, ta sẽ viết một đoạn cú pháp rất giống với các tool và resource mà ta đã tạo trước đó. Ta sẽ sử dụng decorator prompt.

**[04:04]** Chúng ta sẽ thêm tên cho prompt, và tùy chọn thêm cả phần mô tả nữa. Sau đó, mỗi khi client yêu cầu prompt này, ta sẽ trả về một danh sách các message. Đây là các user message và assistant message thực thụ, nên ta có thể lấy danh sách message này và gửi thẳng tới Claude. Được rồi, giờ hãy quay sang server của chúng ta và thử tự tạo một prompt riêng. Và giống như bạn thấy ở đây, prompt này sẽ xoay quanh việc lấy nội dung của một tài liệu rồi viết lại theo định dạng Markdown. Okay, quay lại trong trình soạn thảo, tôi sẽ tìm đến file MCP server của mình. Tôi sẽ cuộn xuống một chút tới dòng comment nói về việc viết lại tài liệu theo định dạng Markdown.

**[04:41]** Tôi sẽ xóa dòng TODO đó đi, rồi thêm vào một MCP prompt với tên là format, và mô tả là viết lại nội dung của tài liệu theo định dạng Markdown. Sau đó tôi sẽ thêm phần triển khai thực tế, tức là hàm format document. Tôi sẽ nhận vào một tham số là doc ID, và tùy chọn ta cũng có thể thêm mô tả trường ở đây, giống như cách đã làm với tool trước đó. Vậy nên tôi có thể tùy chọn thêm một field với mô tả là ID của tài liệu cần định dạng. Và tôi cũng sẽ thêm type annotation là string để đảm bảo mọi thứ thật rõ ràng.

**[05:26]** Từ hàm này, chúng ta sẽ trả về một danh sách các message. Tôi sẽ thêm ngay phần import cho thành phần base này ở đầu file. Ngay bên dưới dòng import MCP server hiện có, tôi sẽ thêm "from MCP server fast MCP prompts import base". Sau đó quay lại phía dưới. Bên trong hàm này, chúng ta sẽ định nghĩa một prompt đã được kiểm thử rất kỹ và đánh giá bài bản qua eval. Tôi đã viết sẵn một prompt từ trước và sẽ dán vào như thế này. Prompt này chỉ đơn giản yêu cầu Claude nhận vào một document ID. Ngầm hiểu ở đây là chúng ta đang yêu cầu Claude lấy nội dung của document ID đó bằng tool read document.

**[06:07]** Tiếp theo, sau khi lấy được tài liệu đó, hãy viết lại nó bằng cú pháp Markdown. Cuối cùng, sau khi viết lại xong, hãy chỉnh sửa luôn tài liệu để lưu các cập nhật đó vào bên trong server của chúng ta. Bây giờ, sau khi đã định nghĩa prompt này, chúng ta sẽ trả về một danh sách các message. Ở đây, tôi sẽ trả về một danh sách chứa một base user message và truyền prompt chúng ta vừa viết vào đó như thế này. Giờ tôi sẽ lưu file này lại. Sau đó, hãy khởi động MCP development inspector và kiểm tra thử prompt này từ giao diện đó. Vậy nên tại terminal, tôi sẽ chạy lại chính câu lệnh lúc trước rồi truy cập vào địa chỉ đó trong trình duyệt.

**[06:46]** Tôi sẽ đảm bảo đã kết nối tới server của mình. Tiếp theo, tôi tìm đến mục prompts và liệt kê tất cả các prompt hiện có. Tại thời điểm này, chúng ta chỉ có một prompt duy nhất là format. Tôi sẽ nhấp vào format, sau đó tôi cần nhập một document ID vào đây. Lần này, thử nhập document ID là Outlook.pdf xem sao. Tôi nhập vào rồi chọn get prompt. Và đây là danh sách các message của chúng ta. Chúng đã được ghép lại sẵn từ trước. Ở đây tôi có một phần tử message — một phần văn bản chứa toàn bộ prompt của chúng ta ngay tại đó. Có thể thấy document ID đã được nội suy vào bên trong prompt.

**[07:26]** Giờ đây khi đã có các message này, chúng ta có thể lấy chúng và gửi tới Bedrock, và hy vọng sẽ nhận lại được phản hồi phù hợp. Một lần nữa, ý tưởng cốt lõi đằng sau những prompt mà chúng ta triển khai bên trong MCP server là các prompt được định nghĩa ra sẽ được kiểm thử kỹ lưỡng, đánh giá bài bản qua eval và thực sự chuyên biệt cho một trường hợp sử dụng cụ thể.
