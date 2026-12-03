# 9.8 — Accessing resources
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289247
- **Bản tiếng Anh nguyên gốc:** [`08-accessing-resources.en.md`](./08-accessing-resources.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP allow your server to expose data that can be directly included in prompts, rather than requiring tool calls to access information. This creates a more efficient way to provide context to AI models like Claude.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding the Resource Flow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When a user wants to access resource content, the flow works like this:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - User requests information about a resource (like "@report.pdf")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Your code needs a list of document names for autocomplete

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - MCP Client sends a ReadResourceRequest to the MCP Server

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Server responds with a ReadResourceResult containing the resource data

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Your code can then put this data directly into prompts

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementing Resource Reading
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To read resources from your MCP client, you'll need to implement a `read_resource` function. First, add the necessary imports:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
import json
from pydantic import AnyUrl
```

> **EN:**
> The core function makes a request to your MCP session and processes the response:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
async def read_resource(self, uri: str) -> Any:
result = await self.session().read_resource(AnyUrl(uri))
resource = result.contents[0]
```

## Handling Different Resource Types
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Resources can return different types of content, so you need to check the MIME type and parse accordingly:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
if isinstance(resource, types.TextResourceContents):
if resource.mimeType == "application/json":
return json.loads(resource.text)

return resource.text
```

> **EN:**
> This approach handles two main scenarios:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - JSON resources that need parsing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Plain text resources that can be returned as-is

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing Resource Access
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can verify your resource implementation works by testing it in your application. When you type "@" followed by a resource name, you should see an autocomplete list of available resources. Selecting one will include its contents directly in your prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key advantage of this approach is efficiency - Claude receives the document content immediately without needing to make additional tool calls to access the information.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Resource vs Tool Usage
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Resources are particularly useful when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You have static or semi-static content that's frequently referenced

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You want to reduce the number of API calls

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The content should be immediately available in the prompt context

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This differs from tools, which are better for dynamic operations or when you need the AI to decide whether to access certain information based on the conversation context.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
