# 9.3 — Thiết lập dự án

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785
- **Bản tiếng Anh gốc:** [`03-project-setup.en.md`](./03-project-setup.en.md)

---

Chúng ta sẽ xây dựng một chatbot chạy trên CLI để hiểu rõ hơn cách MCP client và MCP server phối hợp với nhau. Dự án thực hành này sẽ giúp bạn có trải nghiệm thực tế với cả hai phía của kiến trúc MCP.

## Những gì chúng ta sẽ xây dựng

Chatbot của chúng ta sẽ cho phép người dùng tương tác với một tập hợp tài liệu thông qua giao diện dòng lệnh (CLI). Hệ thống gồm hai thành phần chính:

- Một MCP client xử lý các tương tác của người dùng

- Một MCP server tùy chỉnh quản lý các thao tác trên tài liệu

Server sẽ cung cấp hai tool thiết yếu: một tool để đọc nội dung tài liệu và một tool khác để cập nhật nội dung đó. Để đơn giản, toàn bộ tài liệu sẽ được lưu trong bộ nhớ — không cần cơ sở dữ liệu.

## Lưu ý quan trọng về kiến trúc

Trong các dự án thực tế, bạn thường chỉ triển khai MCP client hoặc MCP server, chứ không làm cả hai. Bạn có thể tạo:

- Một MCP server để cung cấp dịch vụ của bạn cho các lập trình viên khác

- Một MCP client để kết nối tới các MCP server có sẵn

Trong dự án này, chúng ta xây dựng cả hai thành phần thuần túy cho mục đích học tập — nhằm hiểu cách chúng giao tiếp và hoạt động cùng nhau.

## Thiết lập dự án

Tải xuống file `cli_project.zip` được đính kèm trong bài học này và giải nén vào thư mục phát triển bạn muốn. Mở trình soạn thảo code tại thư mục dự án đó.

Dự án đi kèm một file README chi tiết với đầy đủ hướng dẫn cài đặt. Hãy làm theo các bước sau:

- Thêm Anthropic API key của bạn vào file `.env`

- Cài đặt các dependency bằng UV (khuyến nghị) hoặc pip

- Chạy ứng dụng mẫu ban đầu để kiểm tra mọi thứ hoạt động bình thường

## Chạy ứng dụng

Di chuyển đến thư mục dự án trong terminal. Bạn sẽ thấy các file chính của dự án bao gồm `main.py`, `mcp_client.py` và `mcp_server.py`.

Để khởi động ứng dụng, hãy dùng một trong các câu lệnh sau:

```
# If using UV (recommended)
uv run main.py

# If using standard Python
python main.py
```

Khi ứng dụng khởi động thành công, bạn sẽ thấy một chat prompt (dấu nhắc trò chuyện). Hãy thử nghiệm bằng cách hỏi một câu đơn giản như "what's 1+1?" — bạn sẽ nhận được phản hồi nhanh chóng từ Claude.

Khi phần thiết lập cơ bản đã hoàn tất, chúng ta đã sẵn sàng bắt đầu triển khai các tính năng MCP và khám phá cách client và server giao tiếp thông qua Model Control Protocol.

#### Tải xuống

- [cli_project.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785) *(tải từ trang bài học)*

- [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Để hiểu rõ hơn một số khía cạnh của MCP, chúng ta sẽ bắt đầu tự triển khai một chatbot chạy trên CLI. Điều này sẽ giúp chúng ta hình dung rõ hơn cách Claude và các server thực sự phối hợp với nhau. Trong video này, mình muốn thực hiện một chút phần thiết lập dự án và giúp bạn nắm được chính xác chúng ta sẽ làm gì. Ở đây mình có phần mô tả chi tiết về những gì chúng ta sẽ xây dựng. Chúng ta sẽ lần lượt đi qua toàn bộ nội dung này theo tiến trình khóa học. Ngay lúc này, mình chỉ muốn bạn có cái nhìn tổng quan ở mức cao. Như mình đã đề cập, đây sẽ là một chatbot chạy trên CLI. Chúng ta sẽ cho phép người dùng làm việc với một tập hợp tài liệu. Đây sẽ là các tài liệu giả lập, chỉ được lưu trữ trong bộ nhớ. Chúng ta sẽ xây dựng một MCP client nhỏ để kết nối tới MCP server tùy chỉnh của riêng mình. Hiện tại, server sẽ được cài đặt sẵn hai tool bên trong: một tool để đọc nội dung tài liệu, và một tool để cập nhật nội dung tài liệu. Nhắc lại là các tài liệu nằm ở phía bên phải này đều là dữ liệu giả lập, nên chúng chỉ được lưu tạm trong bộ nhớ thôi. Vậy thôi.

**[00:56]** Trước khi đi tiếp, có một lưu ý rất quan trọng mà mình thực sự muốn bạn nắm rõ xuyên suốt quá trình này. Đó là trong một dự án thông thường, chúng ta thường chỉ triển khai hoặc là client, hoặc là MCP server. Chẳng hạn trong một dự án thực tế, có thể chúng ta chỉ viết một MCP server để phân phối ra bên ngoài và cho phép các lập trình viên truy cập vào một dịch vụ nào đó mà chúng ta đã xây dựng. Ngược lại, cũng có thể chúng ta làm một dự án mà chỉ tạo một MCP client, với mục đích là kết nối tới các MCP server bên ngoài đã được những kỹ sư khác triển khai sẵn. Vì vậy, trong dự án này, chúng ta làm cả client lẫn server trong cùng một dự án chỉ để bạn hiểu rõ hơn cách mọi thứ thực sự kết hợp với nhau. Được rồi, sau khi đã làm rõ lưu ý đó, hãy cùng đi qua phần thiết lập một chút.

**[01:46]** Đính kèm với video này, bạn sẽ thấy một file tên là CLIproject.zip, bên trong chứa phần code khởi đầu cho dự án của chúng ta. Hãy chắc chắn là bạn tải file zip đó về, giải nén ra rồi mở code editor của bạn ngay trong thư mục dự án đó. Để tiết kiệm chút thời gian, mình đã làm sẵn bước này rồi, nên mình đã mở sẵn code editor trong thư mục dự án nhỏ này. Trong dự án, mình khuyến khích bạn xem qua file readme.md. Bên trong đó mình đã đặt sẵn một số hướng dẫn thiết lập. File này sẽ hướng dẫn bạn cách đưa API key vào file .env trong dự án, đồng thời hướng dẫn cách cài đặt các dependency bằng uv hoặc không dùng uv. Sau khi hoàn tất phần thiết lập này, bạn có thể chạy ngay dự án khởi đầu. Để làm vậy, trong terminal, hãy đảm bảo bạn đang đứng đúng trong thư mục dự án của mình.

**[02:34]** Mình đặt tên dự án của mình là MCP, và bên trong đó mình có toàn bộ các file và thư mục của dự án. Để chạy dự án, chúng ta sẽ chạy uv run main.py nếu bạn dùng uv. Nếu bạn không dùng uv thì chỉ cần chạy python main.py. Hiện tại mình đang dùng uv, nên mình sẽ chạy lệnh uv run main.py. Khi chạy lệnh đó, bạn sẽ thấy một chat prompt hiện ra. Và nếu mình hỏi "what's one plus one", mình sẽ nhận được phản hồi khá nhanh. Phần thiết lập của chúng ta đến đây là xong. Giờ chúng ta có thể bắt đầu tập trung vào việc bổ sung thêm các tính năng mới cho ứng dụng này.
