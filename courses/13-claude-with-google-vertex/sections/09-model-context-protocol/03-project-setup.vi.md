# 9.3 — Thiết lập dự án

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289199
- **Bản tiếng Anh gốc:** [`03-project-setup.en.md`](./03-project-setup.en.md)

---

Chúng ta sẽ xây dựng một chatbot chạy trên CLI để minh họa cách MCP client và MCP server phối hợp với nhau. Dự án thực hành này sẽ giúp bạn có trải nghiệm thực tế với cả hai phía của kiến trúc MCP.

## Những gì chúng ta sẽ xây dựng

Chatbot của chúng ta sẽ cho phép người dùng tương tác với một tập hợp tài liệu bằng ngôn ngữ tự nhiên. Hệ thống gồm hai thành phần chính:

- Một MCP client xử lý tương tác của người dùng và giao tiếp với Claude

- Một MCP server cung cấp các tool để đọc và cập nhật tài liệu

Server sẽ cung cấp hai tool cho Claude:

- Tool để đọc nội dung tài liệu

- Tool để cập nhật nội dung tài liệu

Tất cả tài liệu đều được lưu trong bộ nhớ (in-memory) để đơn giản hóa — bao gồm các file như document.pdf, spreadsheet.xlsx, report.txt và spec.md.

## Lưu ý quan trọng về kiến trúc

Trong các dự án thực tế, thông thường bạn chỉ triển khai MCP client hoặc MCP server chứ không làm cả hai. Bạn có thể xây dựng:

- Chỉ một MCP server để cung cấp các tính năng từ dịch vụ của bạn cho các mô hình AI

- Chỉ một MCP client để kết nối tới các MCP server có sẵn do các lập trình viên khác xây dựng

Trong dự án này, chúng ta xây dựng cả hai thành phần thuần túy cho mục đích học tập — nhằm hiểu cách chúng giao tiếp và hoạt động cùng nhau.

## Thiết lập dự án

Hãy tải xuống file CLI_project.zip đính kèm trong video này và giải nén vào thư mục lập trình bạn muốn. Sau đó, mở trình soạn thảo mã nguồn tại thư mục dự án.

## Cấu hình

Dự án đi kèm một file README.md chứa hướng dẫn cài đặt chi tiết. Bạn sẽ cần:

- Thêm Anthropic API key của bạn vào file .env

- Cài đặt các dependency bằng UV (khuyến nghị) hoặc pip

File .env cần chứa nội dung sau:

```
ANTHROPIC_API_KEY="your-api-key-here"
```

## Chạy dự án

Sau khi cài đặt hoàn tất, hãy di chuyển vào thư mục dự án trong terminal và chạy:

```
# If using UV (recommended)
uv run main.py

# If using standard Python
python main.py
```

Bạn sẽ thấy dấu nhắc chat xuất hiện. Hãy thử kiểm tra bằng một câu hỏi đơn giản như "1+1 bằng mấy?" để chắc chắn mọi thứ đang hoạt động đúng.

Dự án khởi tạo đã bao gồm sẵn chức năng chat cơ bản với Claude. Trong các video tiếp theo, chúng ta sẽ bổ sung khả năng MCP server và tính năng quản lý tài liệu để tạo nên một chatbot hoàn chỉnh có thể làm việc với tài liệu.

#### Tải xuống

- [cli_project.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

- [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Để hiểu rõ hơn một số khía cạnh của MCP, chúng ta sẽ bắt đầu tự triển khai một chatbot chạy trên CLI. Điều này sẽ giúp bạn hình dung rõ hơn cách client và server thực sự phối hợp với nhau. Trong video này, tôi muốn thực hiện một chút thiết lập dự án và giúp bạn nắm được chính xác những gì chúng ta sắp tạo ra. Tôi có khá nhiều mô tả dự án ở đây về thứ chúng ta sẽ xây dựng. Chúng ta sẽ đi qua toàn bộ phần này theo từng bước. Hiện tại, tôi chỉ muốn bạn có một cái nhìn tổng quan. Như tôi đã đề cập, đây sẽ là một chatbot chạy trên CLI. Chúng ta sẽ cho phép người dùng làm việc với một tập hợp các tài liệu. Đây là các tài liệu giả lập và chỉ được lưu trong bộ nhớ. Chúng ta sẽ xây dựng một MCP client nhỏ kết nối tới MCP server tùy chỉnh do chính mình tạo. Trước mắt, server sẽ triển khai sẵn hai tool bên trong: một tool để đọc nội dung tài liệu và một tool để cập nhật nội dung tài liệu. Một lần nữa, các tài liệu này nằm ở phía bên phải đây; tất cả đều là dữ liệu giả lập nên sẽ chỉ được lưu tạm trong bộ nhớ. Chỉ vậy thôi.

**[00:56]** Trước khi đi tiếp, có một lưu ý rất quan trọng mà tôi thực sự muốn bạn nắm rõ xuyên suốt quá trình này. Đó là trong một dự án thông thường, bạn sẽ chỉ triển khai MCP client hoặc MCP server. Chẳng hạn, ở dự án thực tế, chúng ta có thể chỉ viết một MCP server để phát hành rộng rãi và cho phép các lập trình viên truy cập vào một dịch vụ nào đó mà chúng ta xây dựng. Hoặc ngược lại, chúng ta có thể xây dựng một dự án chỉ làm MCP client, với mục đích kết nối tới các MCP server bên ngoài đã được những kỹ sư khác triển khai sẵn. Vì vậy, trong dự án học tập này, việc chúng ta làm cả client lẫn server trong cùng một dự án chỉ nhằm giúp bạn hiểu rõ hơn cách các thành phần này vận hành cùng nhau. Được rồi, sau khi đã làm rõ lưu ý đó, hãy cùng đi qua phần thiết lập ban đầu.

**[01:46]** Đính kèm trong video này, bạn sẽ thấy một file tên là CLIproject.zip chứa mã nguồn khởi tạo cho dự án của chúng ta. Hãy tải file zip đó về, giải nén, rồi mở trình soạn thảo mã nguồn ngay trong thư mục dự án đó. Để tiết kiệm một chút thời gian, tôi đã làm sẵn bước này và mở sẵn trình soạn thảo trong dự án nhỏ đó rồi. Bên trong dự án, bạn nên xem qua file readme.md. Tôi đã đặt các hướng dẫn cài đặt ở trong đó. File này sẽ hướng dẫn bạn cách đưa API key vào file .env trong dự án, cũng như cách cài đặt các dependency bằng uv hoặc không dùng uv. Sau khi hoàn tất toàn bộ phần thiết lập này, bạn có thể chạy dự án khởi tạo ngay lập tức. Để làm điều đó, hãy mở terminal và đảm bảo rằng bạn đang đứng bên trong thư mục dự án của mình.

**[02:34]** Mình đặt tên dự án của mình là MCP, và bên trong đó mình có toàn bộ các file và thư mục của dự án. Để chạy dự án, chúng ta sẽ chạy uv run main.py nếu bạn dùng uv. Nếu bạn không dùng uv thì chỉ cần chạy python main.py. Hiện tại mình đang dùng uv, nên mình sẽ chạy lệnh uv run main.py. Khi chạy lệnh đó, bạn sẽ thấy một chat prompt hiện ra. Và nếu mình hỏi "what's one plus one", mình sẽ nhận được phản hồi khá nhanh. Phần thiết lập của chúng ta đến đây là xong. Giờ chúng ta có thể bắt đầu tập trung vào việc bổ sung thêm các tính năng mới cho ứng dụng này.
