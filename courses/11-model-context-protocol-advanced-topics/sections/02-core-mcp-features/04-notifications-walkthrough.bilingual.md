# 2.4 — Notifications walkthrough
**Tiêu đề (VI):** Hướng dẫn thực hành Notifications
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 2:** Core MCP features
- **Link bài học gốc:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036
- **Bản tiếng Anh nguyên gốc:** [`04-notifications-walkthrough.en.md`](./04-notifications-walkthrough.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 1. Tool function receives Context argument

**VI:** 1. Hàm tool nhận tham số Context

> **EN:**
> 2. Create logs and progress with context

**VI:** 2. Tạo log và tiến trình với context

> **EN:**
> 3. Define callbacks on the client

**VI:** 3. Định nghĩa các callback trên client

> **EN:**
> 4. Pass callbacks to appropriate functions

**VI:** 4. Truyền callback vào các hàm phù hợp

> **EN:**
> ← Previous Next →

**VI:** ← Trước Tiếp →

### Files
### Tệp

> **EN:**
> 📄
>           .gitignore

**VI:** 📄
          .gitignore

> **EN:**
> 📄
>           client.py

**VI:** 📄
          client.py

> **EN:**
> 📄
>           pyproject.toml

**VI:** 📄
          pyproject.toml

> **EN:**
> 📄
>           README.md

**VI:** 📄
          README.md

> **EN:**
> 📄
>           server.py

**VI:** 📄
          server.py

> **EN:**
> server.py

**VI:** server.py

> **EN:**
> 2

**VI:** 2

> **EN:**
> 3

**VI:** 3

> **EN:**
> 4

**VI:** 4

> **EN:**
> 5

**VI:** 5

> **EN:**
> 6

**VI:** 6

> **EN:**
> 7

**VI:** 7

> **EN:**
> 8

**VI:** 8

> **EN:**
> 9

**VI:** 9

> **EN:**
> import

**VI:** import

> **EN:**
> FastMCP

**VI:** FastMCP

> **EN:**
> ,

**VI:** ,

> **EN:**
> Context

**VI:** Context

> **EN:**
> import

**VI:** import

> **EN:**
> asyncio

**VI:** asyncio

> **EN:**
> mcp =

**VI:** mcp =

> **EN:**
> FastMCP

**VI:** FastMCP

> **EN:**
> (name="

**VI:** (name="

> **EN:**
> Demo

**VI:** Demo

> **EN:**
> Server"

**VI:** Server"

> **EN:**
> )

**VI:** )

> **EN:**
> @mcp.

**VI:** @mcp.

> **EN:**
> tool()

**VI:** tool()

> **EN:**
> async

**VI:** async

> **EN:**
> def add

**VI:** def add

> **EN:**
> (a:

**VI:** (a:

> **EN:**
> int,

**VI:** int,

> **EN:**
> b:

**VI:** b:

> **EN:**
> int,

**VI:** int,

> **EN:**
> ctx:

**VI:** ctx:

> **EN:**
> Context

**VI:** Context

> **EN:**
> ) ->

**VI:** ) ->

> **EN:**
> int:

**VI:** int:

> **EN:**
> awa

**VI:** awa

> **EN:**
> it

**VI:** it

> **EN:**
> ctx

**VI:** ctx

> **EN:**
> .

**VI:** .

> **EN:**
> inf

**VI:** inf

> **EN:**
> o

**VI:** o

> **EN:**
> ("P

**VI:** ("P

> **EN:**
> rep

**VI:** rep

> **EN:**
> ari

**VI:** ari

---

#### Downloads
#### Tải xuống

> **EN:**
> - [notifications.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036) *(tải từ trang bài học)*

**VI:** - [notifications.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036) *(tải từ trang bài học)*
