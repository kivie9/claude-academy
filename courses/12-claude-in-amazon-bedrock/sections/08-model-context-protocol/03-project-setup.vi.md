# 8.3 — Thiết lập dự án

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792
- **Bản tiếng Anh gốc:** [`03-project-setup.en.md`](./03-project-setup.en.md)

---

Chúng ta sẽ tự xây dựng một chatbot chạy trên CLI để hiểu rõ hơn cách MCP client và MCP server phối hợp hoạt động với nhau. Dự án thực hành này sẽ giúp bạn có trải nghiệm thực tế ở cả hai phía của kiến trúc MCP.

## Những gì chúng ta sẽ xây dựng

Chatbot của chúng ta sẽ có giao diện dòng lệnh (CLI) cho phép người dùng trò chuyện với một tập hợp tài liệu. Hệ thống sẽ bao gồm:

- Giao diện chatbot chạy trên CLI

- Khả năng đọc và chỉnh sửa tài liệu cho Claude

- Tính năng "đề cập" tài liệu bằng cú pháp `@doc_name`

- Thực thi lệnh với cú pháp `/command_name`

- Một tập hợp tài liệu giả lập được lưu trữ trong bộ nhớ (in-memory)

## Kiến trúc hệ thống

Dự án gồm ba thành phần chính phối hợp với nhau:

- MCP Client - Xử lý tương tác người dùng và giao diện trò chuyện

- MCP Server - Cung cấp các tool để thao tác với tài liệu

- Lưu trữ tài liệu (Document Storage) - Tập hợp nhiều loại file khác nhau được lưu trong bộ nhớ

MCP server sẽ triển khai hai tool cốt lõi:

- Tool đọc nội dung tài liệu

- Tool cập nhật nội dung tài liệu

Tất cả tài liệu (PDF, bảng tính, file văn bản, file markdown) sẽ được lưu trong bộ nhớ thay vì trên ổ đĩa, giúp dự án đơn giản và tập trung vào các khái niệm MCP.

## Lưu ý quan trọng về kiến trúc

Trong các dự án thực tế, bạn thường chỉ triển khai một MCP client hoặc một MCP server — chứ không làm cả hai. Chẳng hạn, bạn có thể:

- Xây dựng một MCP server để cung cấp dịch vụ cho các lập trình viên khác

- Xây dựng một MCP client kết nối tới các MCP server bên thứ ba có sẵn

Dự án này triển khai cả hai thành phần trong cùng một codebase chỉ nhằm mục đích học tập, giúp bạn quan sát trực tiếp cách client và server tương tác với nhau.

#### Tải xuống

- [cli_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792) *(tải từ trang bài học)*

- [cli_project_complete.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Để hiểu rõ hơn một số khía cạnh của MCP, chúng ta sẽ bắt đầu tự triển khai một chatbot chạy trên CLI. Việc này sẽ giúp bạn hình dung rõ hơn cách MCP client và server thực sự phối hợp với nhau. Trong video này, mình sẽ hướng dẫn thiết lập dự án cơ bản và giúp bạn nắm được chính xác những gì chúng ta sắp xây dựng. Ở đây có phần mô tả chi tiết về sản phẩm mà chúng ta sẽ làm, và chúng ta sẽ lần lượt đi qua tất cả các phần này theo tiến độ bài học. Hiện tại, mình chỉ muốn bạn có cái nhìn tổng quan trước. Như đã đề cập, đây sẽ là một chatbot chạy trên CLI, cho phép người dùng làm việc với một tập hợp tài liệu. Đây đều là các tài liệu giả lập, chỉ được lưu trong bộ nhớ. Chúng ta sẽ xây dựng một MCP client nhỏ kết nối tới MCP server tùy chỉnh của riêng mình. Trước mắt, server sẽ được cài đặt sẵn hai tool: một tool để đọc nội dung tài liệu và một tool để cập nhật nội dung tài liệu. Một lần nữa, các tài liệu này nằm ở phía bên phải.

**[00:52]** Tất cả đều là dữ liệu giả lập, nên chúng sẽ chỉ tồn tại trong bộ nhớ mà thôi. Trước khi đi tiếp, có một lưu ý rất quan trọng mà mình thực sự muốn bạn nắm rõ trong toàn bộ quá trình này: trong một dự án thực tế bình thường, thông thường bạn sẽ chỉ triển khai MCP client hoặc MCP server. Chẳng hạn, ở dự án thực tế, bạn có thể chỉ viết một MCP server để phát hành ra bên ngoài và cho phép các lập trình viên khác truy cập vào dịch vụ mà bạn đã xây dựng. Hoặc ngược lại, bạn có thể làm một dự án chỉ xây dựng MCP client với mục đích kết nối tới các MCP server bên ngoài đã được những kỹ sư khác triển khai sẵn.

**[01:31]** Còn trong dự án này, chúng ta làm cả client lẫn server trong cùng một dự án để bạn hiểu rõ hơn cách mọi thứ thực sự vận hành cùng nhau. Rồi, sau khi đã làm rõ lưu ý này, hãy cùng đi qua bước thiết lập ban đầu. Đính kèm theo video này, bạn sẽ thấy một file tên là `CLI project.zip` chứa mã nguồn khởi tạo (starter code) cho dự án. Hãy tải file zip đó về, giải nén và mở trình soạn thảo mã nguồn (code editor) tại thư mục dự án đó. Để tiết kiệm thời gian, mình đã chuẩn bị sẵn và mở sẵn code editor trong thư mục dự án này rồi. Bên trong dự án, bạn nên xem qua file README vì mình đã ghi một số hướng dẫn thiết lập ở đó. Việc thực hiện đầy đủ các bước thiết lập này rất quan trọng: bạn sẽ cần cấu hình một vài biến môi trường bằng cách chỉ định Bedrock region và model ID.

**[02:22]** Bạn có thể dùng chính region và model ID đã sử dụng trước đó trong các Jupyter notebook của chúng ta. Sau đó, bạn sẽ tiến hành cài đặt các gói phụ thuộc: chỉ cần thiết lập môi trường Python, cài một vài package là xong. Khi đã hoàn tất các bước thiết lập này, bạn có thể chạy ngay dự án khởi tạo. Để chạy trong terminal, hãy đảm bảo bạn đang đứng trong thư mục dự án — mình đặt tên thư mục dự án là `mcp`, bên trong có đầy đủ các file và thư mục của dự án. Để khởi chạy, chúng ta sẽ chạy lệnh `uv run main.py` nếu bạn dùng `uv`, còn nếu không dùng `uv` thì chỉ cần chạy `python main.py`. Ở đây mình dùng `uv` nên sẽ gõ `uv run main.py`. Khi chạy lệnh đó, dấu nhắc trò chuyện (chat prompt) sẽ hiện ra, và nếu mình hỏi "1 cộng 1 bằng mấy", câu trả lời sẽ xuất hiện khá nhanh. Phần thiết lập đến đây là xong, giờ chúng ta có thể bắt đầu tập trung thêm các tính năng mới cho ứng dụng này.
