# 9.5 — Trình kiểm tra server

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289207
- **Bản tiếng Anh gốc:** [`05-the-server-inspector.en.md`](./05-the-server-inspector.en.md)

---

Khi xây dựng các MCP server, bạn cần một cách để kiểm thử chức năng mà không phải kết nối với một ứng dụng hoàn chỉnh. Python MCP SDK tích hợp sẵn một trình kiểm tra chạy trên trình duyệt, cho phép bạn debug và kiểm thử server theo thời gian thực.

## Khởi động Inspector

Trước tiên, hãy đảm bảo môi trường Python của bạn đã được kích hoạt (kiểm tra file README của dự án để xem lệnh chính xác). Sau đó, chạy inspector bằng lệnh:

```
mcp dev mcp_server.py
```

Lệnh này khởi chạy một development server và cung cấp cho bạn một URL cục bộ (thường ở cổng 6277) để truy cập inspector trong trình duyệt.

## Sử dụng giao diện Inspector

MCP inspector đang được tích cực phát triển, nên giao diện có thể trông khác đi khi bạn sử dụng. Tuy nhiên, các chức năng cốt lõi vẫn nhất quán.

Sau khi nhấn "Connect" để khởi chạy MCP server của bạn, bạn sẽ thấy một thanh điều hướng với các mục:

- Resources

- Prompts

- Tools

- Các tính năng khác của server

## Kiểm thử các tool của bạn

Mục Tools là nơi bạn sẽ dành phần lớn thời gian để debug. Nhấn "List Tools" để xem tất cả các tool mà server của bạn cung cấp.

Khi bạn chọn một tool, bảng bên phải sẽ hiển thị chi tiết của tool đó và cung cấp các trường nhập liệu để kiểm thử. Ví dụ, để kiểm thử tool `read_doc_contents`:

- Chọn tool từ danh sách

- Nhập ID tài liệu (chẳng hạn như "deposition.md")

- Nhấp vào "Run Tool"

- Kiểm tra kết quả xem có thành công và trả về đúng đầu ra mong đợi hay không

## Kiểm thử sự tương tác giữa các tool

Bạn có thể kiểm thử nhiều tool liên tiếp để xác minh chúng phối hợp hoạt động đúng với nhau. Chẳng hạn, sau khi dùng tool `edit_document` để chỉnh sửa nội dung:

Chạy lại tool `read_doc_contents` với cùng document ID đó để xác nhận các thay đổi của bạn đã được áp dụng:

## Quy trình phát triển

Inspector tạo ra một vòng lặp phát triển hiệu quả:

- Chỉnh sửa mã nguồn MCP server của bạn

- Kiểm thử từng tool riêng lẻ với nhiều đầu vào khác nhau

- Xác minh sự tương tác giữa các tool hoạt động đúng như mong đợi

- Debug sự cố mà không cần thiết lập một ứng dụng hoàn chỉnh

Môi trường kiểm thử trên trình duyệt này rất cần thiết cho quá trình phát triển MCP server. Nó giúp bạn tiết kiệm thời gian nhờ khả năng phát hiện sớm vấn đề và xác minh chức năng trước khi tích hợp với Claude hoặc các ứng dụng khác.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã xây dựng một số chức năng bên trong MCP server, nhưng vẫn chưa biết liệu chúng có hoạt động không, vì vậy sẽ rất tuyệt nếu có cách nào đó để kiểm thử. Hóa ra khi sử dụng Python SDK này, chúng ta mặc định được cấp quyền truy cập vào một trình gỡ lỗi ngay trên trình duyệt, giúp đảm bảo server hoạt động đúng như mong đợi. Hãy để tôi hướng dẫn bạn cách sử dụng nó thật nhanh nhé. Quay lại trong terminal, tôi muốn đảm bảo rằng môi trường Python của mình đã được kích hoạt. Hãy nhớ rằng tài liệu ReadMe có hướng dẫn chi tiết câu lệnh chính xác cần chạy để đảm bảo bạn đã kích hoạt môi trường đó. Khi chắc chắn môi trường đã được kích hoạt, chúng ta sẽ chạy MCP Dev cùng tên file chứa server của mình. Trong trường hợp này, đó là MCPServer.py.

**[00:42]** Sau khi chạy lệnh đó, hệ thống sẽ thông báo rằng tôi có một server đang lắng nghe trên cổng 6277 và cung cấp một địa chỉ trực tiếp để truy cập vào đó. Tôi sẽ mở địa chỉ đó trong trình duyệt của mình. Khi truy cập vào, bạn sẽ thấy giao diện trông như thế này. Đây chính là MCP Inspector. Ngay bây giờ, có một điều quan trọng tôi muốn bạn lưu ý. Trình inspector này đang được phát triển tích cực. Vì vậy, vào thời điểm bạn xem video này, những gì bạn thấy trên màn hình có thể sẽ rất khác so với những gì tôi đang trình bày. Dù vậy, nó vẫn sẽ có các chức năng rất tương đồng. Ở phía bên trái, bạn sẽ thấy nút Connect. Nút này sẽ khởi chạy MCP server của bạn, chính là file chúng ta vừa chỉnh sửa. Tôi sẽ nhấp vào Connect, và ngay lập tức sẽ thấy một vài thành phần khác nhau xuất hiện trên màn hình. Trước tiên, tôi muốn bạn để ý thanh menu phía trên này. Nó liệt kê các mục resources, prompts, tools và một số thứ khác. Một lần nữa, giao diện người dùng (UI) có thể thay đổi khi bạn xem video này, nên nếu bạn không thấy thanh menu phía trên này, thứ chúng ta thực sự cần tìm ở đây chỉ là một mục Tools.

**[01:43]** Sau khi nhấp vào Tools, tôi sẽ nhấp tiếp vào List Tools và sẽ thấy tên của các tool mà chúng ta vừa tạo. Nếu tôi nhấp vào một tool, bảng điều khiển bên phải sẽ thay đổi. Và tôi có thể dùng bảng bên này để gọi thủ công một trong các tool của mình nhằm đảm bảo nó hoạt động đúng như mong đợi. Đây chính là cách chúng ta có thể phát triển trực tiếp trên MCP server mà không cần phải kết nối nó với một ứng dụng thực tế. Để sử dụng tool Read.Contents, tất cả những gì chúng ta cần làm là nhập vào một document ID. Nếu quay lại trình soạn thảo mã và di chuyển lên dictionary docs ngay tại đây, tôi có thể sao chép một trong các document ID này, nên tôi sẽ lấy deposition.md. Tôi sẽ điền nó vào trường doc ID rồi nhấp vào run tool. Sau đó tôi sẽ thấy thông báo chạy tool thành công kèm theo nội dung của tài liệu.

**[02:34]** Và nó hiện ngay ở đây rồi. Tôi có thể kiểm tra lại. Chính xác là chuỗi giống hệt như vậy hiện ra ngay đây. Chúng ta cũng có thể áp dụng đúng kỹ thuật này để kiểm thử tool còn lại. Vậy tôi sẽ chuyển sang tool edit document. Bây giờ tôi sẽ nhập document ID của mình vào. Chuỗi cũ mà tôi muốn thay thế, hay là thay từ "deposition" nhỉ? Thực ra tôi có một từ dễ gõ hơn. Thử chỉ dùng từ "this" xem sao? Như vậy sẽ dễ hơn một chút. Vậy chuỗi cũ của tôi là "this". Nhớ rằng phần này có phân biệt chữ hoa chữ thường, và tôi sẽ thay thế nó bằng "a report". Khi chạy tool này, tôi sẽ nhận được kết quả thành công. Nhớ là tool này không thực sự trả về nội dung tài liệu đâu. Nó chỉ chỉnh sửa tài liệu thôi. Vậy nên bây giờ để xác minh việc chỉnh sửa đã được thực hiện đúng chưa, tôi có thể quay lại tool read doc contents, chạy lại tool đó với cùng document ID, và tôi sẽ thấy "a report deposition", rồi vân vân phía sau. Được rồi, như bạn có thể thấy, MCP inspector này cho phép chúng ta debug một MCP server đang triển khai cực kỳ dễ dàng mà không cần phải thực sự kết nối

**[03:38]** server với một ứng dụng thực tế. Khi bắt đầu tự xây dựng các MCP server của riêng mình, tôi đoán bạn sẽ sử dụng công cụ inspector này khá thường xuyên đấy. Và có lẽ chúng ta cũng sẽ dùng nó thêm một chút nữa trong học phần này, chỉ để đảm bảo quá trình phát triển server của chúng ta diễn ra suôn sẻ.
