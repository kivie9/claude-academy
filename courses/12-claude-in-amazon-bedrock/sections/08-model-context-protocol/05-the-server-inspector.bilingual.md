# 8.5 — The server inspector
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796
- **Bản tiếng Anh nguyên gốc:** [`05-the-server-inspector.en.md`](./05-the-server-inspector.en.md)
- **Video bài giảng:** Video Player - 11 - 005 - The Server Inspector.mp4
- **File phụ đề (.srt):** [`08-05-the-server-inspector.en.srt`](../../transcripts/08-05-the-server-inspector.en.srt)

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
> The MCP inspector is actively being developed, so the interface may look different by the time you use it. However, the core functionality remains consistent.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you first open the inspector, you'll see a "Connect" button on the left side. Click this to start your MCP server and load your tools.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing Your Tools
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once connected, look for a navigation bar with sections like Resources, Prompts, and Tools. Click on the Tools section to see your available tools.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Click "List Tools" to see all the tools your server provides. When you select a specific tool, the right panel updates to show a form where you can test that tool.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Running Tool Tests
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> For example, to test a document reading tool:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Select the `read_doc_contents` tool

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Enter a document ID (like "deposition.md")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Click "Run Tool"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The inspector will execute your tool and show the results, including success status and any returned data.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing Document Editing
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can also test more complex tools like document editing:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Switch to the `edit_document` tool

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Fill in the document ID, old text to replace, and new text

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Run the tool to see if it succeeds

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use the read tool again to verify the changes were applied

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Development Workflow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The inspector shows a history of your tool calls on the left side, making it easy to track what you've tested and repeat previous operations. This creates an efficient development loop where you can:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Make changes to your server code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Restart the inspector

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Test your tools immediately

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Verify the results

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This inspector tool becomes essential as you build more complex MCP servers. It eliminates the need to wire up your server to a full application just to test basic functionality, making development much faster and more reliable.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We have put together some functionality inside of our MCP server, but we have no idea if it works. So it'd be really great if we could test this out somehow. It turns out that by using this Python SDK, we automatically get access to an in browser debugger so we can make sure that this server is working as expected. Let me show you how to use it really quickly. Back inside my terminal, I want to make sure that I have my Python environment activated. Remember the read me document goes into detail on the exact command to run to make sure that you have activated that environment. Once you are sure that it is activated, we'll run MCP, dev, and then the name of the file that contains our server. In this case, it is MCP server.py.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:41]:** Once I run that, I'll then be told that I have a server listening on port 6277 and I'll be given a direct address to actually access it. I'm going to open up that address inside my browser. And once you go there, you'll see something that looks like this. This is the MCP inspector. Now, right away, there's something important I want you to understand here. This inspector is in active development. So by the time you are watching this video, what you see on the screen right now might be very, very different than what I am showing. Nonetheless, it's probably still going to have some very similar functionality. On the left hand side, you'll see a connect button that is going to start up your MCP server. So that file that we just edited, I'm going to click on connect, and then right away, we'll see a couple of different things on the screen up here. I first want you to notice the top menu bar up here. It lists out resources, prompts, tools, and some other stuff. Again, the UI might change by the time you watch this video. So if you do not see this menu bar up here, all we are really looking for here is some tools section. Once I click on tools, I will click on

**VI [00:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:45]:** list tools, and we'll see the name of the tools that we just put together. If I click on one, the right hand panel is then going to change. And I can use this panel over here to manually invoke one of my tools to make sure that it is working as expected. So this is how we can do some live development on our MCP server without actually having to wire it up to a real application. In order to use the read dot contents tool, all we have to do is put in a document ID. If I go back over to my editor and go up to the docs dictionary right here, I can copy one of these document IDs. So I will take out deposition.md. I will put it in as the doc ID and then click on run tool. I should then see run tool of success with the contents of the document. That is it right there. I can verify it. It's the same exact string as what I see right there. We can use this same exact technique to test out the other tool as well. So I will change over to the edit document tool.

**VI [01:45]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:46]:** Now I'll put in my document ID, my old string that I want to replace. How about we replace the word deposition actually about an easier word to type out about just this. That'll be a little bit easier. So my old string is this member that is going to be capital sensitive. And I'm going to replace it with a report. And if I run the tool, I'll then be given a success. Remember that tool does not actually return the document's contents. It just edits the document. So now to verify that the edit was done correctly, I can go back over to the read doc contents tool, run that one again with the same document ID. And I should see a report deposition and then blah, blah, blah.

**VI [02:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:28]:** All right, so as you can see, this MCP inspector allows us to very easily debug a MCP server that we are implementing without actually having to wire the server up to an actual application. As you start building your own MCP servers, I expect you will be using this inspector tool quite a bit. And we'll probably use it a little bit more inside of this module, just to make sure that our server development is going along pretty well.

**VI [03:28]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
