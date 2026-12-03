# 9.5 — The server inspector
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289207
- **Bản tiếng Anh nguyên gốc:** [`05-the-server-inspector.en.md`](./05-the-server-inspector.en.md)
- **Video bài giảng:** Video Player - 09 - 005 - The Server Inspector.mp4
- **File phụ đề (.srt):** [`09-05-the-server-inspector.en.srt`](../../transcripts/09-05-the-server-inspector.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building MCP servers, you need a way to test your functionality without connecting to a full application. The Python MCP SDK includes a built-in browser-based inspector that lets you debug and test your server in real-time.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Starting the Inspector
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> First, make sure your Python environment is activated (check your project's README for the exact command). Then run the inspector with:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
mcp dev mcp_server.py
```

> **EN:**
> This starts a development server and gives you a local URL (typically on port 6277) to access the inspector in your browser.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Using the Inspector Interface
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The MCP inspector is actively being developed, so the interface may look different when you use it. However, the core functionality remains consistent.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After clicking "Connect" to start your MCP server, you'll see a navigation bar with sections for:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Resources

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Prompts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Tools

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Other server capabilities

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing Your Tools
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The Tools section is where you'll spend most of your debugging time. Click "List Tools" to see all the tools your server provides.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you select a tool, the right panel shows its details and provides input fields for testing. For example, to test the `read_doc_contents` tool:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Select the tool from the list

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Enter a document ID (like "deposition.md")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Click "Run Tool"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Check the results for success and expected output

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing Tool Interactions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can test multiple tools in sequence to verify they work together correctly. For instance, after using the `edit_document` tool to modify content:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run the `read_doc_contents` tool again with the same document ID to confirm your changes were applied:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Development Workflow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The inspector creates an efficient development loop:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Make changes to your MCP server code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Test individual tools with various inputs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Verify tool interactions work as expected

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Debug issues without needing a full application setup

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This browser-based testing environment is essential for MCP server development. It saves time by letting you catch issues early and verify functionality before integrating with Claude or other applications.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We have put together some functionality inside of our MCP server, but we have no idea if it works, so it'd be really great if we could test this out somehow. It turns out that by using this Python SDK, we automatically get access to an in-browser debugger, so we can make sure that this server is working as expected. Let me show you how to use it really quickly. Back inside my terminal, I went to make sure that I have my Python environment activated. Remember, the ReadMe document goes into detail on the exact command to run to make sure that you have activated that environment. Once you are sure that it is activated, we'll run MCP, Dev, and then the name of the file that contains our server. In this case, it is MCPServer.py.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:42]:** Once I run that, I'll then be told that I have a server listening on port 6277, and I'll be given a direct address to actually access it. I'm going to open up that address inside my browser. And once you go there, you'll see something that looks like this. This is the MCP Inspector. Now right away, there's something important I want you to understand here. This inspector is in active development. So by the time you are watching this video, what you see on the screen right now might be very, very different than what I am showing. Nonetheless, it's probably still going to have some very similar functionality. On the left-hand side, you'll see a Connect button. That is going to start up your MCP server, so that file that we just edited. I'm going to click on Connect, and then right away, we'll see a couple of different things on the screen appear. I first want you to notice the top menu bar up here. It lists out resources, prompts, tools, and some other stuff. Again, the UI might change by the time you watch this video, so if you do not see this menu bar up here, all we are really looking for here is some Tools section.

**VI [00:42]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:43]:** Once I click on Tools, I will click on List Tools, and I'll see the name of the tools that we just put together. If I click on one, the right-hand panel is then going to change. And I can use this panel over here to manually invoke one of my tools to make sure that it is working as expected. So this is how we can do some live development on our MCP server without actually having to wire it up to a real application. In order to use the Read.Contents tool, all we have to do is put in a document ID. If I go back over to my editor and go up to the docs dictionary right here, I can copy one of these document IDs so I will take out deposition.md. I will put it in as the doc ID and then click on run tool. I should then see run tool of success with the contents of the document.

**VI [01:43]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:34]:** And that is it right there. I can verify it. So same exact string is what I see right there. We can use this same exact technique to test out the other tool as well. So I will change over to the edit document tool. Now I'll put in my document ID. My old string that I want to replace, how about replace the word deposition? Actually, I have an easier word to type out. How about just this? That'll be a little bit easier. So my old string is this. Remember, that is going to be a capital sensitive, and I'm going to replace it with a report. And if I run the tool, I'll then be given a success. Remember, that tool does not actually return the document's contents. It just edits the document. So now to verify that the edit was done correctly, I can go back over to the redock contents tool, run that one again with the same document ID, and I should see a report deposition, and then blah, blah, blah. All right, so as you can see, this MCP inspector allows us to very easily debug a MCP server that we are implementing without actually having to wire

**VI [02:34]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:38]:** the server up to an actual application. As you start building your own MCP servers, I expect you'll be using this inspector tool quite a bit. And we'll probably use it a little bit more inside of this module, just to make sure that our server development is going along pretty well.

**VI [03:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
