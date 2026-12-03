# 9.3 — Project setup

- **Course:** Claude on Google Cloud
- **Section 9:** Model Context Protocol
- **Lesson URL:** https://anthropic.skilljar.com/claude-with-google-vertex/289199
- **Video:** Video Player - 09 - 003 - Project Setup.mp4
- **Subtitle File (.srt):** [`09-03-project-setup.en.srt`](../../transcripts/09-03-project-setup.en.srt)
- **Downloadable Attachments (from lesson page):** `cli_project.zip`, `cli_project_COMPLETE.zip`

---

We're going to build a CLI-based chatbot that demonstrates how MCP clients and servers work together. This hands-on project will give you practical experience with both sides of the MCP architecture.

## What We're Building

Our chatbot will allow users to interact with a collection of documents through natural language. The system consists of two main components:

- An MCP client that handles user interactions and communicates with Claude

- An MCP server that provides tools for reading and updating documents

The server will expose two tools to Claude:

- Tool to read a document's contents

- Tool to update a document's contents

All documents are stored in memory for simplicity - they include files like document.pdf, spreadsheet.xlsx, report.txt, and spec.md.

## Important Architecture Note

In real-world projects, you typically implement either an MCP client or an MCP server, not both. You might build:

- Just an MCP server to expose your service's capabilities to AI models

- Just an MCP client to connect to existing MCP servers built by other developers

We're building both components in this project purely for educational purposes - to understand how they communicate and work together.

## Project Setup

Download the CLI_project.zip file attached to this video and extract it to your preferred development directory. Open your code editor in the project folder.

## Configuration

The project includes a README.md file with detailed setup instructions. You'll need to:

- Add your Anthropic API key to the .env file

- Install dependencies using either UV (recommended) or pip

The .env file should contain:

```
ANTHROPIC_API_KEY="your-api-key-here"
```

## Running the Project

Once setup is complete, navigate to your project directory in the terminal and run:

```
# If using UV (recommended)
uv run main.py

# If using standard Python
python main.py
```

You should see a chat prompt appear. Test it by asking a simple question like "what's 1+1?" to verify everything is working correctly.

The starter project already includes basic chat functionality with Claude. In the following videos, we'll add MCP server capabilities and document management features to create a fully functional document-aware chatbot.

#### Downloads

- [cli_project.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

- [cli_project_COMPLETE.zip](https://anthropic.skilljar.com/claude-with-google-vertex/289199) *(tải từ trang bài học)*

---

## Video Transcript (English)

**[00:00]** To better understand some aspects of MCP, we are going to start to implement our own CLI-based chatbot. This is going to give us a better idea of how clients and servers actually work together. In this video, I want to do a little bit of project setup and just help you understand exactly what we're going to make. I've got a lot of project description over here of what we're going to build. We're going to go through all this over time. Right now, I just want you to get a high-level understanding. So as I mentioned, it's going to be a CLI-based chatbot. We're going to allow users to work with a collection of documents. These are going to be fake documents. They're just going to be stored in memory. We're going to build out a small MCP client that is going to connect to our own custom MCP server. For right now, the server is going to have two tools implemented inside of it. One tool to read the contents of a document, and one tool to update the contents of a document. Again, these documents are here on the right-hand side. They're all fake, so they are going to be persisted only in memory. That's it.

**[00:56]** Now, before we go any further, there is a very important note, something I really want you to understand around this entire process. And that is that on a normal project, typically we would be implementing either a client or an MCP server. So on a real project, we might be authoring just an MCP server to distribute to the world and allow developers to access some service that we have built up. Alternatively, we might be building a project where we make only an MCP client. And the intent here would be that we would be connecting to some outside MCP servers that have already been implemented by some other engineers. So in this project, we are making both a client and a server. And we're just doing that in one project so you get a better understanding of how this stuff actually works together. All right, now that we have this disclaimer out of the way, let's go through just a little bit of setup.

**[01:46]** Attached to this video, you should find a file named CLIproject.zip inside there is some starter code for our project. Make sure you download that zip file, extract it, and then open up your code editor inside of that project directory. Just to save a little bit of time, I have already done so. So I've already got my code editor open inside of that small project. Inside this project, I would encourage you to take a look at the readme.md file. Inside here, I've placed some setup directions. So it's going to walk you through the process of making sure you put your API key into the .emv file inside this project. And it's also going to walk you through the process of installing dependencies, either with uv or without uv. Once you have gone through all this setup, you can then run the starter project right away. To do so inside of your terminal, make sure that you are inside of your project directory.

**[02:34]** So I called my project MCP. And inside there, I've got all my different project files and folders. To run the project, we will run uv run main.py if you're making use of uv. If you are not making use of uv, then it'll be just python main.py. Now I'm making use of uv. So I'm going to do a uv run main.py. And then when I run that, I should see a chat prompt appear. And if I ask what's one plus one, I should see a response rather quickly. That is it for our setup. So now we can start to focus on adding in some new features to this application.
