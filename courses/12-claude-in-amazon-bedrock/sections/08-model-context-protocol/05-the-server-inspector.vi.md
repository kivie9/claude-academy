# 8.5 — Trình kiểm tra server

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796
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

MCP inspector đang được tích cực phát triển, nên giao diện có thể trông khác khi bạn sử dụng. Tuy nhiên, các chức năng cốt lõi vẫn giữ nguyên.

Khi mới mở inspector, bạn sẽ thấy nút "Connect" ở phía bên trái. Nhấn vào nút này để khởi động MCP server và tải các tool của bạn.

## Kiểm thử các tool của bạn

Sau khi kết nối, hãy tìm thanh điều hướng gồm các mục như Resources, Prompts và Tools. Nhấn vào mục Tools để xem các tool hiện có.

Nhấn "List Tools" để xem toàn bộ các tool mà server của bạn cung cấp. Khi bạn chọn một tool cụ thể, bảng điều khiển bên phải sẽ cập nhật để hiển thị biểu mẫu cho phép bạn kiểm thử tool đó.

## Chạy kiểm thử Tool

Ví dụ, để kiểm thử một tool đọc tài liệu:

- Chọn tool `read_doc_contents`

- Nhập ID tài liệu (chẳng hạn như "deposition.md")

- Nhấp vào "Run Tool"

Inspector sẽ thực thi tool của bạn và hiển thị kết quả, bao gồm trạng thái thành công và mọi dữ liệu trả về.

## Kiểm thử chỉnh sửa tài liệu

Bạn cũng có thể kiểm thử các tool phức tạp hơn như chỉnh sửa tài liệu:

- Chuyển sang tool `edit_document`

- Điền document ID, đoạn văn bản cũ cần thay thế và đoạn văn bản mới

- Chạy tool để xem có thành công hay không

- Sử dụng lại tool đọc tài liệu để xác minh các thay đổi đã được áp dụng

## Quy trình phát triển

Inspector hiển thị lịch sử các tool call của bạn ở phía bên trái, giúp dễ dàng theo dõi những gì bạn đã kiểm thử và lặp lại các thao tác trước đó. Điều này tạo ra một vòng lặp phát triển hiệu quả, nơi bạn có thể:

- Chỉnh sửa mã nguồn server của bạn

- Khởi động lại inspector

- Kiểm thử ngay các tool của bạn

- Xác minh kết quả

Công cụ inspector này trở nên thiết yếu khi bạn xây dựng các MCP server phức tạp hơn. Nó loại bỏ nhu cầu phải kết nối server vào một ứng dụng hoàn chỉnh chỉ để kiểm thử các chức năng cơ bản, giúp quá trình phát triển nhanh hơn và đáng tin cậy hơn nhiều.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã xây dựng một số chức năng bên trong MCP server của mình, nhưng vẫn chưa biết liệu chúng có hoạt động hay không. Vì vậy, sẽ rất tuyệt nếu có cách nào đó để kiểm thử chúng. Hóa ra khi sử dụng Python SDK này, chúng ta tự động được cấp quyền truy cập vào một trình gỡ lỗi ngay trên trình duyệt để đảm bảo server hoạt động đúng như mong đợi. Để tôi hướng dẫn nhanh cho bạn cách sử dụng nhé. Quay lại trong terminal, tôi muốn đảm bảo rằng môi trường Python của mình đã được kích hoạt. Hãy nhớ rằng tài liệu readme có ghi chi tiết câu lệnh chính xác cần chạy để đảm bảo bạn đã kích hoạt môi trường đó. Khi bạn chắc chắn đã kích hoạt xong, chúng ta sẽ chạy MCP dev, rồi đến tên file chứa server của mình. Trong trường hợp này, đó là MCP server.py.

**[00:41]** Sau khi chạy lệnh đó, tôi sẽ nhận được thông báo rằng có một server đang lắng nghe ở cổng 6277 và được cung cấp một địa chỉ trực tiếp để truy cập. Tôi sẽ mở địa chỉ đó trong trình duyệt. Khi truy cập vào đó, bạn sẽ thấy giao diện trông như thế này. Đây chính là MCP inspector. Ngay lập tức, có một điều quan trọng tôi muốn bạn lưu ý. Inspector này đang trong quá trình phát triển tích cực. Vì vậy, vào thời điểm bạn xem video này, những gì hiển thị trên màn hình có thể rất khác so với những gì tôi đang trình bày. Dù vậy, nó vẫn sẽ có các chức năng rất tương đồng. Ở phía bên trái, bạn sẽ thấy nút Connect dùng để khởi động MCP server của bạn — tức là file chúng ta vừa chỉnh sửa. Tôi sẽ nhấn vào Connect, và ngay lập tức chúng ta sẽ thấy một vài thành phần khác nhau trên màn hình ở đây. Trước tiên, tôi muốn bạn để ý thanh menu phía trên này. Nó liệt kê các mục Resources, Prompts, Tools và một số mục khác. Một lần nữa, giao diện có thể thay đổi khi bạn xem video này. Vì vậy, nếu bạn không thấy thanh menu ở phía trên, thứ chúng ta thực sự cần tìm chỉ là mục Tools. Sau khi nhấn vào Tools, tôi sẽ nhấn vào

**[01:45]** List Tools, và chúng ta sẽ thấy tên các tool mình vừa tạo. Nếu tôi nhấn vào một tool, bảng điều khiển bên phải sẽ thay đổi. Và tôi có thể dùng bảng này để gọi thủ công một trong các tool của mình nhằm đảm bảo nó hoạt động đúng như mong đợi. Đây chính là cách chúng ta có thể phát triển trực tiếp trên MCP server mà chưa cần phải kết nối nó với một ứng dụng thực tế. Để sử dụng tool read dot contents, tất cả những gì chúng ta cần làm là nhập một document ID. Nếu quay lại trình soạn thảo và lên phần dictionary docs ngay đây, tôi có thể sao chép một trong các document ID này. Vì vậy tôi sẽ lấy `deposition.md`, nhập vào ô doc ID rồi nhấn Run Tool. Sau đó, tôi sẽ thấy thông báo chạy tool thành công kèm theo nội dung của tài liệu. Chính là nó ngay đây. Tôi có thể xác nhận lại, đó chính xác là cùng một chuỗi ký tự như những gì tôi thấy ở bên kia. Chúng ta cũng có thể dùng chính kỹ thuật này để kiểm thử tool còn lại. Vậy nên tôi sẽ chuyển sang tool edit document.

**[02:46]** Bây giờ tôi sẽ nhập document ID và chuỗi cũ muốn thay thế. Hay là chúng ta thay thế từ "deposition" — à khoan, chọn một từ dễ gõ hơn nhé, ví dụ từ "this" chẳng hạn. Như vậy sẽ dễ hơn một chút. Vậy chuỗi cũ của tôi là "this" — lưu ý là chuỗi này có phân biệt chữ hoa chữ thường nhé. Và tôi sẽ thay thế nó bằng "a report". Khi chạy tool, tôi sẽ nhận được kết quả thành công. Hãy nhớ rằng tool này không thực sự trả về nội dung tài liệu, mà chỉ chỉnh sửa tài liệu thôi. Vì vậy, để xác minh việc chỉnh sửa đã được thực hiện đúng chưa, tôi có thể quay lại tool read doc contents, chạy lại với cùng document ID đó. Và tôi sẽ thấy "a report deposition" rồi phần nội dung phía sau.

**[03:28]** Được rồi, như bạn có thể thấy, MCP inspector này cho phép chúng ta gỡ lỗi một MCP server đang triển khai một cách rất dễ dàng mà không cần phải kết nối server đó với một ứng dụng thực tế. Khi bạn bắt đầu tự xây dựng các MCP server của riêng mình, tôi tin rằng bạn sẽ sử dụng công cụ inspector này khá thường xuyên. Và có lẽ chúng ta cũng sẽ dùng nó thêm một chút nữa trong học phần này để đảm bảo quá trình phát triển server diễn ra suôn sẻ.
