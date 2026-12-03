# 9.5 — Trình kiểm tra server

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287781
- **Bản tiếng Anh gốc:** [`05-the-server-inspector.en.md`](./05-the-server-inspector.en.md)

---

Khi xây dựng các MCP server, bạn cần một cách để kiểm thử chức năng mà không phải kết nối với một ứng dụng hoàn chỉnh. Python MCP SDK tích hợp sẵn một trình kiểm tra chạy trên trình duyệt, cho phép bạn debug và kiểm thử server theo thời gian thực.

## Khởi động Inspector

Trước tiên, hãy đảm bảo môi trường Python của bạn đã được kích hoạt (kiểm tra file README của dự án để xem lệnh chính xác). Sau đó, chạy inspector bằng lệnh:

```
mcp dev mcp_server.py
```

Lệnh này khởi động một development server trên cổng 6277 và cung cấp cho bạn một URL cục bộ để mở trong trình duyệt. Giao diện inspector sẽ tải lên và hiển thị bảng điều khiển MCP Inspector.

## Lưu ý quan trọng về giao diện

MCP Inspector đang được phát triển tích cực, vì vậy giao diện bạn thấy có thể khác với các ảnh chụp màn hình hiện tại. Tuy nhiên, các chức năng cốt lõi để kiểm thử tool, resource và prompt vẫn sẽ tương tự.

## Kết nối và kiểm thử các tool

Nhấp vào nút "Connect" ở phía bên trái để khởi động MCP server của bạn. Sau khi kết nối, bạn sẽ thấy một thanh điều hướng với các mục Resources, Prompts, Tools và các tính năng khác.

Để kiểm thử các tool của bạn:

- Điều hướng đến mục Tools

- Nhấp vào "List Tools" để xem tất cả các tool hiện có

- Chọn một tool để mở giao diện kiểm thử của nó

- Điền các tham số bắt buộc

- Nhấp vào "Run Tool" để thực thi và xem kết quả

## Kiểm thử các thao tác với tài liệu

Ví dụ: để kiểm thử một tool đọc tài liệu, bạn sẽ nhập vào một document ID (như "deposition.md") rồi chạy tool. Inspector sẽ hiển thị kết quả, bao gồm nội dung trả về hoặc thông báo thành công.

Bạn có thể kết hợp liên tiếp các thao tác để xác minh chức năng. Chẳng hạn, sau khi chỉnh sửa một tài liệu bằng cách thay thế văn bản, bạn có thể chạy lại ngay tool đọc tài liệu để xác nhận các thay đổi đã được áp dụng chính xác.

## Quy trình phát triển

Inspector tạo ra một vòng lặp phát triển hiệu quả:

- Chỉnh sửa mã nguồn MCP server của bạn

- Kiểm thử từng tool riêng lẻ thông qua inspector

- Xác minh kết quả mà không cần thiết lập toàn bộ ứng dụng

- Gỡ lỗi (debug) các vấn đề một cách độc lập

Công cụ này trở nên thiết yếu khi bạn xây dựng các MCP server phức tạp hơn. Nó giúp bạn không cần phải kết nối server với Claude hoặc một ứng dụng khác chỉ để kiểm thử các chức năng cơ bản, giúp quá trình phát triển nhanh hơn và tập trung hơn nhiều.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã xây dựng một số chức năng bên trong MCP server, nhưng vẫn chưa biết liệu chúng có hoạt động không, vì vậy sẽ rất tuyệt nếu có cách nào đó để kiểm thử. Hóa ra khi sử dụng Python SDK này, chúng ta mặc định được cấp quyền truy cập vào một trình gỡ lỗi ngay trên trình duyệt, giúp đảm bảo server hoạt động đúng như mong đợi. Hãy để tôi hướng dẫn bạn cách sử dụng nó thật nhanh nhé. Quay lại trong terminal, tôi muốn đảm bảo rằng môi trường Python của mình đã được kích hoạt. Hãy nhớ rằng tài liệu ReadMe có hướng dẫn chi tiết câu lệnh chính xác cần chạy để đảm bảo bạn đã kích hoạt môi trường đó. Khi chắc chắn môi trường đã được kích hoạt, chúng ta sẽ chạy MCP Dev cùng tên file chứa server của mình. Trong trường hợp này, đó là MCPServer.py.

**[00:42]** Sau khi chạy lệnh đó, hệ thống sẽ thông báo rằng tôi có một server đang lắng nghe trên cổng 6277 và cung cấp một địa chỉ trực tiếp để truy cập vào đó. Tôi sẽ mở địa chỉ đó trong trình duyệt của mình. Khi truy cập vào, bạn sẽ thấy giao diện trông như thế này. Đây chính là MCP Inspector. Ngay bây giờ, có một điều quan trọng tôi muốn bạn lưu ý. Trình inspector này đang được phát triển tích cực. Vì vậy, vào thời điểm bạn xem video này, những gì bạn thấy trên màn hình có thể sẽ rất khác so với những gì tôi đang trình bày. Dù vậy, nó vẫn sẽ có các chức năng rất tương đồng. Ở phía bên trái, bạn sẽ thấy nút Connect. Nút này sẽ khởi chạy MCP server của bạn, chính là file chúng ta vừa chỉnh sửa. Tôi sẽ nhấp vào Connect, và ngay lập tức sẽ thấy một vài thành phần khác nhau xuất hiện trên màn hình. Trước tiên, tôi muốn bạn để ý thanh menu phía trên này. Nó liệt kê các mục resources, prompts, tools và một số thứ khác. Một lần nữa, giao diện người dùng (UI) có thể thay đổi khi bạn xem video này, nên nếu bạn không thấy thanh menu phía trên này, thứ chúng ta thực sự cần tìm ở đây chỉ là một mục Tools.

**[01:43]** Sau khi nhấp vào Tools, tôi sẽ nhấp tiếp vào List Tools và sẽ thấy tên của các tool mà chúng ta vừa tạo. Nếu tôi nhấp vào một tool, bảng điều khiển bên phải sẽ thay đổi. Và tôi có thể dùng bảng bên này để gọi thủ công một trong các tool của mình nhằm đảm bảo nó hoạt động đúng như mong đợi. Đây chính là cách chúng ta có thể phát triển trực tiếp trên MCP server mà không cần phải kết nối nó với một ứng dụng thực tế. Để sử dụng tool Read.Contents, tất cả những gì chúng ta cần làm là nhập vào một document ID. Nếu quay lại trình soạn thảo mã và di chuyển lên dictionary docs ngay tại đây, tôi có thể sao chép một trong các document ID này, nên tôi sẽ lấy deposition.md. Tôi sẽ điền nó vào trường doc ID rồi nhấp vào run tool. Sau đó tôi sẽ thấy thông báo chạy tool thành công kèm theo nội dung của tài liệu.

**[02:34]** Và kết quả nằm ngay đó. Tôi có thể kiểm chứng ngay. Chuỗi ký tự chính xác y hệt như những gì tôi thấy ở đây. Chúng ta có thể áp dụng đúng kỹ thuật này để kiểm thử tool còn lại. Vậy tôi sẽ chuyển sang tool edit document. Bây giờ tôi sẽ nhập document ID của mình. Chuỗi cũ mà tôi muốn thay thế, hay là thay thế từ deposition nhỉ? Thực ra tôi có một từ dễ gõ hơn. Dùng từ này thì sao? Như vậy sẽ dễ hơn một chút. Vậy chuỗi cũ của tôi là từ này. Nhớ rằng thao tác này có phân biệt chữ hoa chữ thường, và tôi sẽ thay thế nó bằng "a report". Khi chạy tool, tôi sẽ nhận được thông báo thành công. Hãy nhớ rằng tool đó thực tế không trả về nội dung của tài liệu. Nó chỉ chỉnh sửa tài liệu thôi. Bây giờ, để xác minh việc chỉnh sửa đã được thực hiện chính xác, tôi có thể quay lại tool Read.Contents, chạy lại tool đó với cùng một document ID, và tôi sẽ thấy "a report deposition", rồi phần nội dung tiếp theo. Được rồi, như bạn có thể thấy, MCP Inspector này cho phép chúng ta gỡ lỗi rất dễ dàng một MCP server mà chúng ta đang triển khai mà không thực sự cần phải kết nối

**[03:38]** server với một ứng dụng thực tế. Khi bắt đầu tự xây dựng các MCP server của riêng mình, tôi đoán bạn sẽ sử dụng công cụ inspector này khá thường xuyên đấy. Và có lẽ chúng ta cũng sẽ dùng nó thêm một chút nữa trong học phần này, chỉ để đảm bảo quá trình phát triển server của chúng ta diễn ra suôn sẻ.
