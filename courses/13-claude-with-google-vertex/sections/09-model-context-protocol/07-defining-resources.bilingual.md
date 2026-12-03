# 9.7 — Defining resources
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289248
- **Bản tiếng Anh nguyên gốc:** [`07-defining-resources.en.md`](./07-defining-resources.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP servers allow you to expose data to clients, similar to GET request handlers in a typical HTTP server. They're perfect for scenarios where you need to fetch information rather than perform actions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding Resources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Think of resources as read-only endpoints that can return any type of data - strings, JSON, binary files, etc. You set a 'mime_type' to give the client a hint about what kind of data you're returning.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Resources work by defining a URI (like a URL) that clients can request. When a client needs data, it sends a ReadResourceRequest with the specific URI, and your server responds with a ReadResourceResult containing the data.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two Types of Resources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> There are two main types of resources you can create:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Direct Resources - Have static URIs that don't contain any parameters (like "docs://documents")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Templated Resources - Include parameters in their URIs that get parsed and passed to your function (like "docs://documents/{doc_id}")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For templated resources, the Python SDK automatically parses parameters from the URI and passes them as keyword arguments to your function. The parameter names in the URI must match your function's parameter names exactly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Creating Resources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's how to implement both types of resources:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
@mcp.resource(
"docs://documents",
mime_type="application/json"
)
def list_docs() -> list[str]:
return list(docs.keys())

@mcp.resource(
"docs://documents/{doc_id}",
mime_type="text/plain"
)
def fetch_doc(doc_id: str) -> str:
if doc_id not in docs:
raise ValueError(f"Doc with id {doc_id} not found")
return docs[doc_id]
```

> **EN:**
> The MCP Python SDK automatically serializes whatever you return. You don't need to manually convert data to JSON strings - just return Python objects and the SDK handles the conversion.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing Your Resources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can test resources using the MCP Inspector. Start your server with:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `uv run mcp dev mcp_server.py`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Then connect to the inspector in your browser. You'll see two sections:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Resources - Lists your direct/static resources

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Resource Templates - Shows your templated resources

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Click on any resource to test it. For templated resources, you'll need to provide values for the parameters. The inspector shows you the exact response structure your client will receive, including the mime type and serialized data.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Practical Use Cases
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Resources are ideal for implementing features like document mentions in chat applications. For example, when a user types "@" to mention a document, you could:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use a direct resource to fetch a list of all available documents for autocomplete

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use a templated resource to fetch the contents of a specific document when mentioned

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This approach lets you preemptively inject document content into prompts without requiring the AI to use tools to fetch the information.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
