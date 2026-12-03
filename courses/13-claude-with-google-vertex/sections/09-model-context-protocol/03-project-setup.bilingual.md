# 9.3 — Project setup
**Tiêu đề (VI):** Thiết lập dự án
- **Khóa học:** Claude on Google Cloud · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289199
- **Bản tiếng Anh nguyên gốc:** [`03-project-setup.en.md`](./03-project-setup.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> We're going to build a CLI-based chatbot that demonstrates how MCP clients and servers work together. This hands-on project will give you practical experience with both sides of the MCP architecture.

**VI:** Chúng ta sẽ xây dựng một chatbot chạy trên CLI để minh họa cách MCP client và MCP server phối hợp với nhau. Dự án thực hành này sẽ giúp bạn có trải nghiệm thực tế với cả hai phía của kiến trúc MCP.

## What We're Building
## Những gì chúng ta sẽ xây dựng

> **EN:**
> Our chatbot will allow users to interact with a collection of documents through natural language. The system consists of two main components:

**VI:** Chatbot của chúng ta sẽ cho phép người dùng tương tác với một tập hợp tài liệu bằng ngôn ngữ tự nhiên. Hệ thống gồm hai thành phần chính:

> **EN:**
> - An MCP client that handles user interactions and communicates with Claude

**VI:** - Một MCP client xử lý tương tác của người dùng và giao tiếp với Claude

> **EN:**
> - An MCP server that provides tools for reading and updating documents

**VI:** - Một MCP server cung cấp các tool để đọc và cập nhật tài liệu

> **EN:**
> The server will expose two tools to Claude:

**VI:** Server sẽ cung cấp hai tool cho Claude:

> **EN:**
> - Tool to read a document's contents

**VI:** - Tool để đọc nội dung tài liệu

> **EN:**
> - Tool to update a document's contents

**VI:** - Tool để cập nhật nội dung tài liệu

> **EN:**
> All documents are stored in memory for simplicity - they include files like document.pdf, spreadsheet.xlsx, report.txt, and spec.md.

**VI:** Tất cả tài liệu đều được lưu trong bộ nhớ (in-memory) để đơn giản hóa — bao gồm các file như document.pdf, spreadsheet.xlsx, report.txt và spec.md.

## Important Architecture Note
## Lưu ý quan trọng về kiến trúc

> **EN:**
> In real-world projects, you typically implement either an MCP client or an MCP server, not both. You might build:

**VI:** Trong các dự án thực tế, thông thường bạn chỉ triển khai MCP client hoặc MCP server chứ không làm cả hai. Bạn có thể xây dựng:

> **EN:**
> - Just an MCP server to expose your service's capabilities to AI models

**VI:** - Chỉ một MCP server để cung cấp các tính năng từ dịch vụ của bạn cho các mô hình AI

> **EN:**
> - Just an MCP client to connect to existing MCP servers built by other developers

**VI:** - Chỉ một MCP client để kết nối tới các MCP server có sẵn do các lập trình viên khác xây dựng

> **EN:**
> We're building both components in this project purely for educational purposes - to understand how they communicate and work together.

**VI:** Trong dự án này, chúng ta xây dựng cả hai thành phần thuần túy cho mục đích học tập — nhằm hiểu cách chúng giao tiếp và hoạt động cùng nhau.

## Project Setup
## Thiết lập dự án

> **EN:**
> Download the CLI_project.zip file attached to this video and extract it to your preferred development directory. Open your code editor in the project folder.

**VI:** Hãy tải xuống file CLI_project.zip đính kèm trong video này và giải nén vào thư mục lập trình bạn muốn. Sau đó, mở trình soạn thảo mã nguồn tại thư mục dự án.

## Configuration
## Cấu hình

> **EN:**
> The project includes a README.md file with detailed setup instructions. You'll need to:

**VI:** Dự án đi kèm một file README.md chứa hướng dẫn cài đặt chi tiết. Bạn sẽ cần:

> **EN:**
> - Add your Anthropic API key to the .env file

**VI:** - Thêm Anthropic API key của bạn vào file .env

> **EN:**
> - Install dependencies using either UV (recommended) or pip

**VI:** - Cài đặt các dependency bằng UV (khuyến nghị) hoặc pip

> **EN:**
> The .env file should contain:

**VI:** File .env cần chứa nội dung sau:

```
ANTHROPIC_API_KEY="your-api-key-here"
```

## Running the Project
## Chạy dự án

> **EN:**
> Once setup is complete, navigate to your project directory in the terminal and run:

**VI:** Sau khi cài đặt hoàn tất, hãy di chuyển vào thư mục dự án trong terminal và chạy:

```
# If using UV (recommended)
uv run main.py

# If using standard Python
python main.py
```

> **EN:**
> You should see a chat prompt appear. Test it by asking a simple question like "what's 1+1?" to verify everything is working correctly.

**VI:** Bạn sẽ thấy dấu nhắc chat xuất hiện. Hãy thử kiểm tra bằng một câu hỏi đơn giản như "1+1 bằng mấy?" để chắc chắn mọi thứ đang hoạt động đúng.

> **EN:**
> The starter project already includes basic chat functionality with Claude. In the following videos, we'll add MCP server capabilities and document management features to create a fully functional document-aware chatbot.

**VI:** Dự án khởi tạo đã bao gồm sẵn chức năng chat cơ bản với Claude. Trong các video tiếp theo, chúng ta sẽ bổ sung khả năng MCP server và tính năng quản lý tài liệu để tạo nên một chatbot hoàn chỉnh có thể làm việc với tài liệu.

#### Downloads
#### Tải xuống

> **EN:**
> - [cli_project.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

**VI:** - [cli_project.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

> **EN:**
> - [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

**VI:** - [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To better understand some aspects of MCP, we are going to start to implement our own CLI-based chatbot. This is going to give us a better idea of how clients and servers actually work together. In this video, I want to do a little bit of project setup and just help you understand exactly what we're going to make. I've got a lot of project description over here of what we're going to build. We're going to go through all this over time. Right now, I just want you to get a high-level understanding. So as I mentioned, it's going to be a CLI-based chatbot. We're going to allow users to work with a collection of documents. These are going to be fake documents. They're just going to be stored in memory. We're going to build out a small MCP client that is going to connect to our own custom MCP server. For right now, the server is going to have two tools implemented inside of it. One tool to read the contents of a document, and one tool to update the contents of a document. Again, these documents are here on the right-hand side. They're all fake, so they are going to be persisted only in memory. That's it.

**VI [00:00]:** Để hiểu rõ hơn một số khía cạnh của MCP, chúng ta sẽ bắt đầu tự triển khai một chatbot chạy trên CLI. Điều này sẽ giúp bạn hình dung rõ hơn cách client và server thực sự phối hợp với nhau. Trong video này, tôi muốn thực hiện một chút thiết lập dự án và giúp bạn nắm được chính xác những gì chúng ta sắp tạo ra. Tôi có khá nhiều mô tả dự án ở đây về thứ chúng ta sẽ xây dựng. Chúng ta sẽ đi qua toàn bộ phần này theo từng bước. Hiện tại, tôi chỉ muốn bạn có một cái nhìn tổng quan. Như tôi đã đề cập, đây sẽ là một chatbot chạy trên CLI. Chúng ta sẽ cho phép người dùng làm việc với một tập hợp các tài liệu. Đây là các tài liệu giả lập và chỉ được lưu trong bộ nhớ. Chúng ta sẽ xây dựng một MCP client nhỏ kết nối tới MCP server tùy chỉnh do chính mình tạo. Trước mắt, server sẽ triển khai sẵn hai tool bên trong: một tool để đọc nội dung tài liệu và một tool để cập nhật nội dung tài liệu. Một lần nữa, các tài liệu này nằm ở phía bên phải đây; tất cả đều là dữ liệu giả lập nên sẽ chỉ được lưu tạm trong bộ nhớ. Chỉ vậy thôi.

> **EN [00:56]:** Now, before we go any further, there is a very important note, something I really want you to understand around this entire process. And that is that on a normal project, typically we would be implementing either a client or an MCP server. So on a real project, we might be authoring just an MCP server to distribute to the world and allow developers to access some service that we have built up. Alternatively, we might be building a project where we make only an MCP client. And the intent here would be that we would be connecting to some outside MCP servers that have already been implemented by some other engineers. So in this project, we are making both a client and a server. And we're just doing that in one project so you get a better understanding of how this stuff actually works together. All right, now that we have this disclaimer out of the way, let's go through just a little bit of setup.

**VI [00:56]:** Trước khi đi tiếp, có một lưu ý rất quan trọng mà tôi thực sự muốn bạn nắm rõ xuyên suốt quá trình này. Đó là trong một dự án thông thường, bạn sẽ chỉ triển khai MCP client hoặc MCP server. Chẳng hạn, ở dự án thực tế, chúng ta có thể chỉ viết một MCP server để phát hành rộng rãi và cho phép các lập trình viên truy cập vào một dịch vụ nào đó mà chúng ta xây dựng. Hoặc ngược lại, chúng ta có thể xây dựng một dự án chỉ làm MCP client, với mục đích kết nối tới các MCP server bên ngoài đã được những kỹ sư khác triển khai sẵn. Vì vậy, trong dự án học tập này, việc chúng ta làm cả client lẫn server trong cùng một dự án chỉ nhằm giúp bạn hiểu rõ hơn cách các thành phần này vận hành cùng nhau. Được rồi, sau khi đã làm rõ lưu ý đó, hãy cùng đi qua phần thiết lập ban đầu.

> **EN [01:46]:** Attached to this video, you should find a file named CLIproject.zip inside there is some starter code for our project. Make sure you download that zip file, extract it, and then open up your code editor inside of that project directory. Just to save a little bit of time, I have already done so. So I've already got my code editor open inside of that small project. Inside this project, I would encourage you to take a look at the readme.md file. Inside here, I've placed some setup directions. So it's going to walk you through the process of making sure you put your API key into the .emv file inside this project. And it's also going to walk you through the process of installing dependencies, either with uv or without uv. Once you have gone through all this setup, you can then run the starter project right away. To do so inside of your terminal, make sure that you are inside of your project directory.

**VI [01:46]:** Đính kèm trong video này, bạn sẽ thấy một file tên là CLIproject.zip chứa mã nguồn khởi tạo cho dự án của chúng ta. Hãy tải file zip đó về, giải nén, rồi mở trình soạn thảo mã nguồn ngay trong thư mục dự án đó. Để tiết kiệm một chút thời gian, tôi đã làm sẵn bước này và mở sẵn trình soạn thảo trong dự án nhỏ đó rồi. Bên trong dự án, bạn nên xem qua file readme.md. Tôi đã đặt các hướng dẫn cài đặt ở trong đó. File này sẽ hướng dẫn bạn cách đưa API key vào file .env trong dự án, cũng như cách cài đặt các dependency bằng uv hoặc không dùng uv. Sau khi hoàn tất toàn bộ phần thiết lập này, bạn có thể chạy dự án khởi tạo ngay lập tức. Để làm điều đó, hãy mở terminal và đảm bảo rằng bạn đang đứng bên trong thư mục dự án của mình.

> **EN [02:34]:** So I called my project MCP. And inside there, I've got all my different project files and folders. To run the project, we will run uv run main.py if you're making use of uv. If you are not making use of uv, then it'll be just python main.py. Now I'm making use of uv. So I'm going to do a uv run main.py. And then when I run that, I should see a chat prompt appear. And if I ask what's one plus one, I should see a response rather quickly. That is it for our setup. So now we can start to focus on adding in some new features to this application.

**VI [02:34]:** Mình đặt tên dự án của mình là MCP, và bên trong đó mình có toàn bộ các file và thư mục của dự án. Để chạy dự án, chúng ta sẽ chạy uv run main.py nếu bạn dùng uv. Nếu bạn không dùng uv thì chỉ cần chạy python main.py. Hiện tại mình đang dùng uv, nên mình sẽ chạy lệnh uv run main.py. Khi chạy lệnh đó, bạn sẽ thấy một chat prompt hiện ra. Và nếu mình hỏi "what's one plus one", mình sẽ nhận được phản hồi khá nhanh. Phần thiết lập của chúng ta đến đây là xong. Giờ chúng ta có thể bắt đầu tập trung vào việc bổ sung thêm các tính năng mới cho ứng dụng này.
