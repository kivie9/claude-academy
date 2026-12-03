# 8.3 — Project setup

- **Course:** Claude with Amazon Bedrock
- **Section 8:** Model Context Protocol
- **Lesson URL:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792
- **Video:** Video Player - 11 - 003 - Project Setup.mp4
- **Subtitle File (.srt):** [`08-03-project-setup.en.srt`](../../transcripts/08-03-project-setup.en.srt)
- **Downloadable Attachments (from lesson page):** `cli_starter.zip`, `cli_project_complete.zip`

---

We're going to build our own CLI-based chatbot to better understand how MCP clients and servers work together. This hands-on project will give you practical experience with both sides of the MCP architecture.

## What We're Building

Our chatbot will be a command-line interface that allows users to chat with a set of documents. Here's what the system will include:

- A CLI-based chatbot interface

- Document reading and editing capabilities for Claude

- Document "mention" functionality using `@doc_name` syntax

- Command execution with `/command_name` syntax

- A collection of fake documents stored in memory

## System Architecture

The project consists of three main components working together:

- Our MCP Client - Handles user interaction and chat interface

- Our MCP Server - Provides tools for document operations

- Document Storage - In-memory collection of various file types

The MCP server will implement two core tools:

- Tool to read document contents

- Tool to update document contents

All documents (PDFs, spreadsheets, text files, markdown files) will be stored in memory rather than on disk, keeping the project simple and focused on MCP concepts.

## Important Architecture Note

In real-world projects, you typically implement either an MCP client or an MCP server - not both. You might:

- Build an MCP server to distribute a service to other developers

- Build an MCP client that connects to existing third-party MCP servers

Our project implements both components in a single codebase purely for educational purposes, so you can see how clients and servers interact with each other.

 

#### Downloads

- [cli_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792) *(tải từ trang bài học)*

- [cli_project_complete.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276792) *(tải từ trang bài học)*

---

## Video Transcript (English)

**[00:00]** To better understand some aspects of MCP, we are going to start to implement our own CLI-based chatbot. This is going to give us a better idea of how clients and servers actually work together. In this video, I want to do a little bit of project setup and just help you understand exactly what we're going to make. I've got a lot of product description over here of what we're going to build. We're going to go through all this over time. Right now, I just want you to get a high level understanding. So as I mentioned, it's going to be a CLI -based chatbot. We're going to allow users to work with a collection of documents. These are going to be fake documents. They're just going to be stored in memory. We're going to build out a small M CP client that is going to connect to our own custom MCP server. For right now, the server is going to have two tools implemented inside of it. One tool to read the contents of a document and one tool to update the contents of a document. Again, these documents are here on the right hand side.

**[00:52]** They're all fake, so they are going to be persisted only in memory. That's it. Now, before we go any further, there is a very important note, something I really want you to understand around this entire process. And that is that on a normal project, typically, we would be implementing either a client or an MCP server. So on a real project, we might be authoring just an MCP server to distribute to the world and allow developers to access some service that we have built up. Alternatively, we might be building a project where we make only a MCP client. And the intent here would be that we would be connecting to some outside MCP servers that have already been implemented by some other engineers.

**[01:31]** So in this project, we are making both a client and a server. And we 're just doing that in one project. So you get a better understanding of how this stuff actually works together. All right, now that we have this disclaimer out of the way, let's go through just a little bit of setup. Attached to this video, you should find a file named CLI project.zip. Inside there is some starter code for our project. Make sure you download that zip file, extract it, and then open up your code editor inside of that project directory. Just to save a little bit of time, I have already done so. So I've already got my code editor open inside of that smaller project. Inside this project, I would encourage you to take a look at the read me document. I put in some setup directions inside of here. And it's really critical that you go through these setup. You're going to do a little bit of environment variable configuration by specifying the bedrock region and a model ID.

**[02:22]** The region and the model ID can be the exact same one that used previously inside of all of our different Jupyter notebooks. And then after that, you're going to go through a little bit of dependency installation. So all you have to do is set up a Python environment, install a couple of packages, and that's it. Once you have gone through all this setup, you can then run the starter project right away. To do so inside of your terminal, make sure sure that you are inside of your project directory. So I called my project mcp. And inside there, I've got all my different project files and folders. To run the project, we will run uv run main.py if you're making use of uv. If you are not making use of uv, then it'll be just python main.py. Now I'm making use of uv. So I'm going to do a uv run main.py. And then when I run that, I should see a chat prompt appear. And if I ask what's one plus one, I should see a response rather quickly. That is it for our setup. So now we can start to focus on adding in some new features to this application.
