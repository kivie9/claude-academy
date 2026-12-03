# 9.3 — Project setup
**Tiêu đề (VI):** Thiết lập dự án
- **Khóa học:** Building with the Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785
- **Bản tiếng Anh nguyên gốc:** [`03-project-setup.en.md`](./03-project-setup.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> We're going to build a CLI-based chatbot to better understand how MCP clients and servers work together. This hands-on project will give you practical experience with both sides of the MCP architecture.

**VI:** Chúng ta sẽ xây dựng một chatbot chạy trên CLI để hiểu rõ hơn cách MCP client và MCP server phối hợp với nhau. Dự án thực hành này sẽ giúp bạn có trải nghiệm thực tế với cả hai phía của kiến trúc MCP.

## What We're Building
## Những gì chúng ta sẽ xây dựng

> **EN:**
> Our chatbot will allow users to interact with a collection of documents through a command-line interface. The system consists of two main components:

**VI:** Chatbot của chúng ta sẽ cho phép người dùng tương tác với một tập hợp tài liệu thông qua giao diện dòng lệnh (CLI). Hệ thống gồm hai thành phần chính:

> **EN:**
> - An MCP client that handles user interactions

**VI:** - Một MCP client xử lý các tương tác của người dùng

> **EN:**
> - A custom MCP server that manages document operations

**VI:** - Một MCP server tùy chỉnh quản lý các thao tác trên tài liệu

> **EN:**
> The server will provide two essential tools: one for reading document contents and another for updating them. All documents will be stored in memory for simplicity - no database required.

**VI:** Server sẽ cung cấp hai tool thiết yếu: một tool để đọc nội dung tài liệu và một tool khác để cập nhật nội dung đó. Để đơn giản, toàn bộ tài liệu sẽ được lưu trong bộ nhớ — không cần cơ sở dữ liệu.

## Important Architecture Note
## Lưu ý quan trọng về kiến trúc

> **EN:**
> In real-world projects, you typically implement either an MCP client or an MCP server, not both. You might create:

**VI:** Trong các dự án thực tế, bạn thường chỉ triển khai MCP client hoặc MCP server, chứ không làm cả hai. Bạn có thể tạo:

> **EN:**
> - An MCP server to expose your service to other developers

**VI:** - Một MCP server để cung cấp dịch vụ của bạn cho các lập trình viên khác

> **EN:**
> - An MCP client to connect to existing MCP servers

**VI:** - Một MCP client để kết nối tới các MCP server có sẵn

> **EN:**
> We're building both components in this project purely for educational purposes - to understand how they communicate and work together.

**VI:** Trong dự án này, chúng ta xây dựng cả hai thành phần thuần túy cho mục đích học tập — nhằm hiểu cách chúng giao tiếp và hoạt động cùng nhau.

## Project Setup
## Thiết lập dự án

> **EN:**
> Download the `cli_project.zip` file attached to this lesson and extract it to your preferred development directory. Open your code editor in the project folder.

**VI:** Tải xuống file `cli_project.zip` được đính kèm trong bài học này và giải nén vào thư mục phát triển bạn muốn. Mở trình soạn thảo code tại thư mục dự án đó.

> **EN:**
> The project includes a comprehensive README file with setup instructions. Follow these steps:

**VI:** Dự án đi kèm một file README chi tiết với đầy đủ hướng dẫn cài đặt. Hãy làm theo các bước sau:

> **EN:**
> - Add your Anthropic API key to the `.env` file

**VI:** - Thêm Anthropic API key của bạn vào file `.env`

> **EN:**
> - Install dependencies using either UV (recommended) or pip

**VI:** - Cài đặt các dependency bằng UV (khuyến nghị) hoặc pip

> **EN:**
> - Run the starter application to verify everything works

**VI:** - Chạy ứng dụng mẫu ban đầu để kiểm tra mọi thứ hoạt động bình thường

## Running the Application
## Chạy ứng dụng

> **EN:**
> Navigate to your project directory in the terminal. You'll see the main project files including `main.py`, `mcp_client.py`, and `mcp_server.py`.

**VI:** Di chuyển đến thư mục dự án trong terminal. Bạn sẽ thấy các file chính của dự án bao gồm `main.py`, `mcp_client.py` và `mcp_server.py`.

> **EN:**
> To start the application, use one of these commands:

**VI:** Để khởi động ứng dụng, hãy dùng một trong các câu lệnh sau:

```
# If using UV (recommended)
uv run main.py

# If using standard Python
python main.py
```

> **EN:**
> When the application starts successfully, you'll see a chat prompt. Test it by asking a simple question like "what's 1+1?" - you should get a quick response from Claude.

**VI:** Khi ứng dụng khởi động thành công, bạn sẽ thấy một chat prompt (dấu nhắc trò chuyện). Hãy thử nghiệm bằng cách hỏi một câu đơn giản như "what's 1+1?" — bạn sẽ nhận được phản hồi nhanh chóng từ Claude.

> **EN:**
> With the basic setup complete, we're ready to start implementing MCP features and exploring how clients and servers communicate through the Model Control Protocol.

**VI:** Khi phần thiết lập cơ bản đã hoàn tất, chúng ta đã sẵn sàng bắt đầu triển khai các tính năng MCP và khám phá cách client và server giao tiếp thông qua Model Control Protocol.

#### Downloads
#### Tải xuống

> **EN:**
> - [cli_project.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785) *(tải từ trang bài học)*

**VI:** - [cli_project.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785) *(tải từ trang bài học)*

> **EN:**
> - [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785) *(tải từ trang bài học)*

**VI:** - [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287785) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To better understand some aspects of MCP, we are going to start to implement our own CLI-based chatbot. This is going to give us a better idea of how Claude and servers actually work together. In this video, I want to do a little bit of project setup and just help you understand exactly what we're going to make. I've got a lot of project description over here of what we're going to build. We're going to go through all this over time. Right now, I just want you to get a high-level understanding. So as I mentioned, it's going to be a CLI-based chatbot. We're going to allow users to work with a collection of documents. These are going to be fake documents. They're just going to be stored in memory. We're going to build out a small MCP client that is going to connect to our own custom MCP server. For right now, the server is going to have two tools implemented inside of it. One tool to read the contents of a document, and one tool to update the contents of a document. Again, these documents are here on the right-hand side. They're all fake, so they are going to be persisted only in memory. That's it.

**VI [00:00]:** Để hiểu rõ hơn một số khía cạnh của MCP, chúng ta sẽ bắt đầu tự triển khai một chatbot chạy trên CLI. Điều này sẽ giúp chúng ta hình dung rõ hơn cách Claude và các server thực sự phối hợp với nhau. Trong video này, mình muốn thực hiện một chút phần thiết lập dự án và giúp bạn nắm được chính xác chúng ta sẽ làm gì. Ở đây mình có phần mô tả chi tiết về những gì chúng ta sẽ xây dựng. Chúng ta sẽ lần lượt đi qua toàn bộ nội dung này theo tiến trình khóa học. Ngay lúc này, mình chỉ muốn bạn có cái nhìn tổng quan ở mức cao. Như mình đã đề cập, đây sẽ là một chatbot chạy trên CLI. Chúng ta sẽ cho phép người dùng làm việc với một tập hợp tài liệu. Đây sẽ là các tài liệu giả lập, chỉ được lưu trữ trong bộ nhớ. Chúng ta sẽ xây dựng một MCP client nhỏ để kết nối tới MCP server tùy chỉnh của riêng mình. Hiện tại, server sẽ được cài đặt sẵn hai tool bên trong: một tool để đọc nội dung tài liệu, và một tool để cập nhật nội dung tài liệu. Nhắc lại là các tài liệu nằm ở phía bên phải này đều là dữ liệu giả lập, nên chúng chỉ được lưu tạm trong bộ nhớ thôi. Vậy thôi.

> **EN [00:56]:** Now, before we go any further, there is a very important note, something I really want you to understand around this entire process. And that is that on a normal project, typically we would be implementing either a client or an MCP server. So on a real project, we might be authoring just an MCP server to distribute to the world and allow developers to access some service that we have built up. Alternatively, we might be building a project where we make only a MCP client. And the intent here would be that we would be connecting to some outside MCP servers that have already been implemented by some other engineers. So in this project, we are making both a client and a server. And we're just doing that in one project so you get a better understanding of how this stuff actually works together. All right, now that we have this disclaimer out of the way, let's go through just a little bit of setup.

**VI [00:56]:** Trước khi đi tiếp, có một lưu ý rất quan trọng mà mình thực sự muốn bạn nắm rõ xuyên suốt quá trình này. Đó là trong một dự án thông thường, chúng ta thường chỉ triển khai hoặc là client, hoặc là MCP server. Chẳng hạn trong một dự án thực tế, có thể chúng ta chỉ viết một MCP server để phân phối ra bên ngoài và cho phép các lập trình viên truy cập vào một dịch vụ nào đó mà chúng ta đã xây dựng. Ngược lại, cũng có thể chúng ta làm một dự án mà chỉ tạo một MCP client, với mục đích là kết nối tới các MCP server bên ngoài đã được những kỹ sư khác triển khai sẵn. Vì vậy, trong dự án này, chúng ta làm cả client lẫn server trong cùng một dự án chỉ để bạn hiểu rõ hơn cách mọi thứ thực sự kết hợp với nhau. Được rồi, sau khi đã làm rõ lưu ý đó, hãy cùng đi qua phần thiết lập một chút.

> **EN [01:46]:** Attached to this video, you should find a file named CLIproject.zip inside there is some starter code for our project. Make sure you download that zip file, extract it, and then open up your code editor inside of that project directory. Just to save a little bit of time, I have already done so. So I've already got my code editor open inside of that small project. Inside this project, I would encourage you to take a look at the readme.md file. Inside here, I've placed some setup directions. So it's going to walk you through the process of making sure you put your API key into the .env file inside this project. And it's also going to walk you through the process of installing dependencies, either with uv or without uv. Once you have gone through all this setup, you can then run the starter project right away. To do so inside of your terminal, make sure that you are inside of your project directory.

**VI [01:46]:** Đính kèm với video này, bạn sẽ thấy một file tên là CLIproject.zip, bên trong chứa phần code khởi đầu cho dự án của chúng ta. Hãy chắc chắn là bạn tải file zip đó về, giải nén ra rồi mở code editor của bạn ngay trong thư mục dự án đó. Để tiết kiệm chút thời gian, mình đã làm sẵn bước này rồi, nên mình đã mở sẵn code editor trong thư mục dự án nhỏ này. Trong dự án, mình khuyến khích bạn xem qua file readme.md. Bên trong đó mình đã đặt sẵn một số hướng dẫn thiết lập. File này sẽ hướng dẫn bạn cách đưa API key vào file .env trong dự án, đồng thời hướng dẫn cách cài đặt các dependency bằng uv hoặc không dùng uv. Sau khi hoàn tất phần thiết lập này, bạn có thể chạy ngay dự án khởi đầu. Để làm vậy, trong terminal, hãy đảm bảo bạn đang đứng đúng trong thư mục dự án của mình.

> **EN [02:34]:** So I called my project MCP. And inside there, I've got all my different project files and folders. To run the project, we will run uv run main.py if you're making use of uv. If you are not making use of uv, then it'll be just python main.py. Now I'm making use of uv. So I'm going to do a uv run main.py. And then when I run that, I should see a chat prompt appear. And if I ask what's one plus one, I should see a response rather quickly. That is it for our setup. So now we can start to focus on adding in some new features to this application.

**VI [02:34]:** Mình đặt tên dự án của mình là MCP, và bên trong đó mình có toàn bộ các file và thư mục của dự án. Để chạy dự án, chúng ta sẽ chạy uv run main.py nếu bạn dùng uv. Nếu bạn không dùng uv thì chỉ cần chạy python main.py. Hiện tại mình đang dùng uv, nên mình sẽ chạy lệnh uv run main.py. Khi chạy lệnh đó, bạn sẽ thấy một chat prompt hiện ra. Và nếu mình hỏi "what's one plus one", mình sẽ nhận được phản hồi khá nhanh. Phần thiết lập của chúng ta đến đây là xong. Giờ chúng ta có thể bắt đầu tập trung vào việc bổ sung thêm các tính năng mới cho ứng dụng này.
