# 8.3 — Project setup
**Tiêu đề (VI):** Thiết lập dự án
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792
- **Bản tiếng Anh nguyên gốc:** [`03-project-setup.en.md`](./03-project-setup.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> We're going to build our own CLI-based chatbot to better understand how MCP clients and servers work together. This hands-on project will give you practical experience with both sides of the MCP architecture.

**VI:** Chúng ta sẽ tự xây dựng một chatbot chạy trên CLI để hiểu rõ hơn cách MCP client và MCP server phối hợp hoạt động với nhau. Dự án thực hành này sẽ giúp bạn có trải nghiệm thực tế ở cả hai phía của kiến trúc MCP.

## What We're Building
## Những gì chúng ta sẽ xây dựng

> **EN:**
> Our chatbot will be a command-line interface that allows users to chat with a set of documents. Here's what the system will include:

**VI:** Chatbot của chúng ta sẽ có giao diện dòng lệnh (CLI) cho phép người dùng trò chuyện với một tập hợp tài liệu. Hệ thống sẽ bao gồm:

> **EN:**
> - A CLI-based chatbot interface

**VI:** - Giao diện chatbot chạy trên CLI

> **EN:**
> - Document reading and editing capabilities for Claude

**VI:** - Khả năng đọc và chỉnh sửa tài liệu cho Claude

> **EN:**
> - Document "mention" functionality using `@doc_name` syntax

**VI:** - Tính năng "đề cập" tài liệu bằng cú pháp `@doc_name`

> **EN:**
> - Command execution with `/command_name` syntax

**VI:** - Thực thi lệnh với cú pháp `/command_name`

> **EN:**
> - A collection of fake documents stored in memory

**VI:** - Một tập hợp tài liệu giả lập được lưu trữ trong bộ nhớ (in-memory)

## System Architecture
## Kiến trúc hệ thống

> **EN:**
> The project consists of three main components working together:

**VI:** Dự án gồm ba thành phần chính phối hợp với nhau:

> **EN:**
> - Our MCP Client - Handles user interaction and chat interface

**VI:** - MCP Client - Xử lý tương tác người dùng và giao diện trò chuyện

> **EN:**
> - Our MCP Server - Provides tools for document operations

**VI:** - MCP Server - Cung cấp các tool để thao tác với tài liệu

> **EN:**
> - Document Storage - In-memory collection of various file types

**VI:** - Lưu trữ tài liệu (Document Storage) - Tập hợp nhiều loại file khác nhau được lưu trong bộ nhớ

> **EN:**
> The MCP server will implement two core tools:

**VI:** MCP server sẽ triển khai hai tool cốt lõi:

> **EN:**
> - Tool to read document contents

**VI:** - Tool đọc nội dung tài liệu

> **EN:**
> - Tool to update document contents

**VI:** - Tool cập nhật nội dung tài liệu

> **EN:**
> All documents (PDFs, spreadsheets, text files, markdown files) will be stored in memory rather than on disk, keeping the project simple and focused on MCP concepts.

**VI:** Tất cả tài liệu (PDF, bảng tính, file văn bản, file markdown) sẽ được lưu trong bộ nhớ thay vì trên ổ đĩa, giúp dự án đơn giản và tập trung vào các khái niệm MCP.

## Important Architecture Note
## Lưu ý quan trọng về kiến trúc

> **EN:**
> In real-world projects, you typically implement either an MCP client or an MCP server - not both. You might:

**VI:** Trong các dự án thực tế, bạn thường chỉ triển khai một MCP client hoặc một MCP server — chứ không làm cả hai. Chẳng hạn, bạn có thể:

> **EN:**
> - Build an MCP server to distribute a service to other developers

**VI:** - Xây dựng một MCP server để cung cấp dịch vụ cho các lập trình viên khác

> **EN:**
> - Build an MCP client that connects to existing third-party MCP servers

**VI:** - Xây dựng một MCP client kết nối tới các MCP server bên thứ ba có sẵn

> **EN:**
> Our project implements both components in a single codebase purely for educational purposes, so you can see how clients and servers interact with each other.

**VI:** Dự án này triển khai cả hai thành phần trong cùng một codebase chỉ nhằm mục đích học tập, giúp bạn quan sát trực tiếp cách client và server tương tác với nhau.

#### Downloads
#### Tải xuống

> **EN:**
> - [cli_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792) *(tải từ trang bài học)*

**VI:** - [cli_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792) *(tải từ trang bài học)*

> **EN:**
> - [cli_project_complete.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792) *(tải từ trang bài học)*

**VI:** - [cli_project_complete.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To better understand some aspects of MCP, we are going to start to implement our own CLI-based chatbot. This is going to give us a better idea of how clients and servers actually work together. In this video, I want to do a little bit of project setup and just help you understand exactly what we're going to make. I've got a lot of product description over here of what we're going to build. We're going to go through all this over time. Right now, I just want you to get a high level understanding. So as I mentioned, it's going to be a CLI -based chatbot. We're going to allow users to work with a collection of documents. These are going to be fake documents. They're just going to be stored in memory. We're going to build out a small M CP client that is going to connect to our own custom MCP server. For right now, the server is going to have two tools implemented inside of it. One tool to read the contents of a document and one tool to update the contents of a document. Again, these documents are here on the right hand side.

**VI [00:00]:** Để hiểu rõ hơn một số khía cạnh của MCP, chúng ta sẽ bắt đầu tự triển khai một chatbot chạy trên CLI. Việc này sẽ giúp bạn hình dung rõ hơn cách MCP client và server thực sự phối hợp với nhau. Trong video này, mình sẽ hướng dẫn thiết lập dự án cơ bản và giúp bạn nắm được chính xác những gì chúng ta sắp xây dựng. Ở đây có phần mô tả chi tiết về sản phẩm mà chúng ta sẽ làm, và chúng ta sẽ lần lượt đi qua tất cả các phần này theo tiến độ bài học. Hiện tại, mình chỉ muốn bạn có cái nhìn tổng quan trước. Như đã đề cập, đây sẽ là một chatbot chạy trên CLI, cho phép người dùng làm việc với một tập hợp tài liệu. Đây đều là các tài liệu giả lập, chỉ được lưu trong bộ nhớ. Chúng ta sẽ xây dựng một MCP client nhỏ kết nối tới MCP server tùy chỉnh của riêng mình. Trước mắt, server sẽ được cài đặt sẵn hai tool: một tool để đọc nội dung tài liệu và một tool để cập nhật nội dung tài liệu. Một lần nữa, các tài liệu này nằm ở phía bên phải.

> **EN [00:52]:** They're all fake, so they are going to be persisted only in memory. That's it. Now, before we go any further, there is a very important note, something I really want you to understand around this entire process. And that is that on a normal project, typically, we would be implementing either a client or an MCP server. So on a real project, we might be authoring just an MCP server to distribute to the world and allow developers to access some service that we have built up. Alternatively, we might be building a project where we make only a MCP client. And the intent here would be that we would be connecting to some outside MCP servers that have already been implemented by some other engineers.

**VI [00:52]:** Tất cả đều là dữ liệu giả lập, nên chúng sẽ chỉ tồn tại trong bộ nhớ mà thôi. Trước khi đi tiếp, có một lưu ý rất quan trọng mà mình thực sự muốn bạn nắm rõ trong toàn bộ quá trình này: trong một dự án thực tế bình thường, thông thường bạn sẽ chỉ triển khai MCP client hoặc MCP server. Chẳng hạn, ở dự án thực tế, bạn có thể chỉ viết một MCP server để phát hành ra bên ngoài và cho phép các lập trình viên khác truy cập vào dịch vụ mà bạn đã xây dựng. Hoặc ngược lại, bạn có thể làm một dự án chỉ xây dựng MCP client với mục đích kết nối tới các MCP server bên ngoài đã được những kỹ sư khác triển khai sẵn.

> **EN [01:31]:** So in this project, we are making both a client and a server. And we 're just doing that in one project. So you get a better understanding of how this stuff actually works together. All right, now that we have this disclaimer out of the way, let's go through just a little bit of setup. Attached to this video, you should find a file named CLI project.zip. Inside there is some starter code for our project. Make sure you download that zip file, extract it, and then open up your code editor inside of that project directory. Just to save a little bit of time, I have already done so. So I've already got my code editor open inside of that smaller project. Inside this project, I would encourage you to take a look at the read me document. I put in some setup directions inside of here. And it's really critical that you go through these setup. You're going to do a little bit of environment variable configuration by specifying the bedrock region and a model ID.

**VI [01:31]:** Còn trong dự án này, chúng ta làm cả client lẫn server trong cùng một dự án để bạn hiểu rõ hơn cách mọi thứ thực sự vận hành cùng nhau. Rồi, sau khi đã làm rõ lưu ý này, hãy cùng đi qua bước thiết lập ban đầu. Đính kèm theo video này, bạn sẽ thấy một file tên là `CLI project.zip` chứa mã nguồn khởi tạo (starter code) cho dự án. Hãy tải file zip đó về, giải nén và mở trình soạn thảo mã nguồn (code editor) tại thư mục dự án đó. Để tiết kiệm thời gian, mình đã chuẩn bị sẵn và mở sẵn code editor trong thư mục dự án này rồi. Bên trong dự án, bạn nên xem qua file README vì mình đã ghi một số hướng dẫn thiết lập ở đó. Việc thực hiện đầy đủ các bước thiết lập này rất quan trọng: bạn sẽ cần cấu hình một vài biến môi trường bằng cách chỉ định Bedrock region và model ID.

> **EN [02:22]:** The region and the model ID can be the exact same one that used previously inside of all of our different Jupyter notebooks. And then after that, you're going to go through a little bit of dependency installation. So all you have to do is set up a Python environment, install a couple of packages, and that's it. Once you have gone through all this setup, you can then run the starter project right away. To do so inside of your terminal, make sure sure that you are inside of your project directory. So I called my project mcp. And inside there, I've got all my different project files and folders. To run the project, we will run uv run main.py if you're making use of uv. If you are not making use of uv, then it'll be just python main.py. Now I'm making use of uv. So I'm going to do a uv run main.py. And then when I run that, I should see a chat prompt appear. And if I ask what's one plus one, I should see a response rather quickly. That is it for our setup. So now we can start to focus on adding in some new features to this application.

**VI [02:22]:** Bạn có thể dùng chính region và model ID đã sử dụng trước đó trong các Jupyter notebook của chúng ta. Sau đó, bạn sẽ tiến hành cài đặt các gói phụ thuộc: chỉ cần thiết lập môi trường Python, cài một vài package là xong. Khi đã hoàn tất các bước thiết lập này, bạn có thể chạy ngay dự án khởi tạo. Để chạy trong terminal, hãy đảm bảo bạn đang đứng trong thư mục dự án — mình đặt tên thư mục dự án là `mcp`, bên trong có đầy đủ các file và thư mục của dự án. Để khởi chạy, chúng ta sẽ chạy lệnh `uv run main.py` nếu bạn dùng `uv`, còn nếu không dùng `uv` thì chỉ cần chạy `python main.py`. Ở đây mình dùng `uv` nên sẽ gõ `uv run main.py`. Khi chạy lệnh đó, dấu nhắc trò chuyện (chat prompt) sẽ hiện ra, và nếu mình hỏi "1 cộng 1 bằng mấy", câu trả lời sẽ xuất hiện khá nhanh. Phần thiết lập đến đây là xong, giờ chúng ta có thể bắt đầu tập trung thêm các tính năng mới cho ứng dụng này.
