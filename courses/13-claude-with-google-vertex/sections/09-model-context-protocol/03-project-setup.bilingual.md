# 9.3 — Project setup
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289199
- **Bản tiếng Anh nguyên gốc:** [`03-project-setup.en.md`](./03-project-setup.en.md)
- **Video bài giảng:** Video Player - 09 - 003 - Project Setup.mp4
- **File phụ đề (.srt):** [`09-03-project-setup.en.srt`](../../transcripts/09-03-project-setup.en.srt)
- **Tệp đính kèm trên trang bài học:** [cli_project.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199), [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> We're going to build a CLI-based chatbot that demonstrates how MCP clients and servers work together. This hands-on project will give you practical experience with both sides of the MCP architecture.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What We're Building
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Our chatbot will allow users to interact with a collection of documents through natural language. The system consists of two main components:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - An MCP client that handles user interactions and communicates with Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - An MCP server that provides tools for reading and updating documents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The server will expose two tools to Claude:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Tool to read a document's contents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Tool to update a document's contents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All documents are stored in memory for simplicity - they include files like document.pdf, spreadsheet.xlsx, report.txt, and spec.md.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Important Architecture Note
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> In real-world projects, you typically implement either an MCP client or an MCP server, not both. You might build:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Just an MCP server to expose your service's capabilities to AI models

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Just an MCP client to connect to existing MCP servers built by other developers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> We're building both components in this project purely for educational purposes - to understand how they communicate and work together.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Project Setup
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Download the CLI_project.zip file attached to this video and extract it to your preferred development directory. Open your code editor in the project folder.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Configuration
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The project includes a README.md file with detailed setup instructions. You'll need to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add your Anthropic API key to the .env file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Install dependencies using either UV (recommended) or pip

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The .env file should contain:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
ANTHROPIC_API_KEY="your-api-key-here"
```

## Running the Project
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once setup is complete, navigate to your project directory in the terminal and run:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
# If using UV (recommended)
uv run main.py

# If using standard Python
python main.py
```

> **EN:**
> You should see a chat prompt appear. Test it by asking a simple question like "what's 1+1?" to verify everything is working correctly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The starter project already includes basic chat functionality with Claude. In the following videos, we'll add MCP server capabilities and document management features to create a fully functional document-aware chatbot.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [cli_project.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To better understand some aspects of MCP, we are going to start to implement our own CLI-based chatbot. This is going to give us a better idea of how clients and servers actually work together. In this video, I want to do a little bit of project setup and just help you understand exactly what we're going to make. I've got a lot of project description over here of what we're going to build. We're going to go through all this over time. Right now, I just want you to get a high-level understanding. So as I mentioned, it's going to be a CLI-based chatbot. We're going to allow users to work with a collection of documents. These are going to be fake documents. They're just going to be stored in memory. We're going to build out a small MCP client that is going to connect to our own custom MCP server. For right now, the server is going to have two tools implemented inside of it. One tool to read the contents of a document, and one tool to update the contents of a document. Again, these documents are here on the right-hand side. They're all fake, so they are going to be persisted only in memory. That's it.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:56]:** Now, before we go any further, there is a very important note, something I really want you to understand around this entire process. And that is that on a normal project, typically we would be implementing either a client or an MCP server. So on a real project, we might be authoring just an MCP server to distribute to the world and allow developers to access some service that we have built up. Alternatively, we might be building a project where we make only an MCP client. And the intent here would be that we would be connecting to some outside MCP servers that have already been implemented by some other engineers. So in this project, we are making both a client and a server. And we're just doing that in one project so you get a better understanding of how this stuff actually works together. All right, now that we have this disclaimer out of the way, let's go through just a little bit of setup.

**VI [00:56]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:46]:** Attached to this video, you should find a file named CLIproject.zip inside there is some starter code for our project. Make sure you download that zip file, extract it, and then open up your code editor inside of that project directory. Just to save a little bit of time, I have already done so. So I've already got my code editor open inside of that small project. Inside this project, I would encourage you to take a look at the readme.md file. Inside here, I've placed some setup directions. So it's going to walk you through the process of making sure you put your API key into the .emv file inside this project. And it's also going to walk you through the process of installing dependencies, either with uv or without uv. Once you have gone through all this setup, you can then run the starter project right away. To do so inside of your terminal, make sure that you are inside of your project directory.

**VI [01:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:34]:** So I called my project MCP. And inside there, I've got all my different project files and folders. To run the project, we will run uv run main.py if you're making use of uv. If you are not making use of uv, then it'll be just python main.py. Now I'm making use of uv. So I'm going to do a uv run main.py. And then when I run that, I should see a chat prompt appear. And if I ask what's one plus one, I should see a response rather quickly. That is it for our setup. So now we can start to focus on adding in some new features to this application.

**VI [02:34]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
