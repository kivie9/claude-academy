# 2.6 — Roots walkthrough
**Tiêu đề (VI):** Hướng dẫn chi tiết về Roots
- **Khóa học:** Model Context Protocol: Advanced Topics · **Chương 2:** Core MCP features
- **Link bài học gốc:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839
- **Bản tiếng Anh nguyên gốc:** [`06-roots-walkthrough.en.md`](./06-roots-walkthrough.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 1. Defining rootsIdeally, a user will dictate which files/folders can be accessed by the MCP server.

**VI:** 1. Định nghĩa các root
Lý tưởng nhất, người dùng sẽ chỉ định những file/thư mục nào mà MCP server có thể truy cập.

> **EN:**
> This program is set up to accept a list of CLI arguments, which are interpretted as paths that the user wants to allow access to.

**VI:** Chương trình này được thiết lập để nhận một danh sách các tham số CLI, được hiểu là các đường dẫn mà người dùng muốn cấp quyền truy cập.

> **EN:**
> That list of paths is provided to the `MCPClient` down on lines 42.

**VI:** Danh sách đường dẫn đó được truyền cho `MCPClient` ở dòng 42 bên dưới.

> **EN:**
> 2. Creating root objects

**VI:** 2. Tạo các đối tượng root

> **EN:**
> 3. Roots callback

**VI:** 3. Roots callback

> **EN:**
> 4. Using the roots

**VI:** 4. Sử dụng các root

> **EN:**
> 5. Accessing the roots

**VI:** 5. Truy cập các root

> **EN:**
> 6. Authorizing access

**VI:** 6. Cấp quyền truy cập

> **EN:**
> 7. Authorizing access

**VI:** 7. Cấp quyền truy cập

> **EN:**
> ← Previous Next →

**VI:** ← Trước Tiếp →

### Files
### Các file

> **EN:**
> 📂
>           core

**VI:** 📂
          core

> **EN:**
> 📄
>           __init__.py

**VI:** 📄
          __init__.py

> **EN:**
> 📄
>           chat.py

**VI:** 📄
          chat.py

> **EN:**
> 📄
>           claude.py

**VI:** 📄
          claude.py

> **EN:**
> 📄
>           cli_chat.py

**VI:** 📄
          cli_chat.py

> **EN:**
> 📄
>           cli.py

**VI:** 📄
          cli.py

> **EN:**
> 📄
>           tools.py

**VI:** 📄
          tools.py

> **EN:**
> 📄
>           utils.py

**VI:** 📄
          utils.py

> **EN:**
> 📄
>           video_converter.py

**VI:** 📄
          video_converter.py

> **EN:**
> 📄
>           .env.example

**VI:** 📄
          .env.example

> **EN:**
> 📄
>           .gitignore

**VI:** 📄
          .gitignore

> **EN:**
> 📄
>           main.py

**VI:** 📄
          main.py

> **EN:**
> 📄
>           mcp_client.py

**VI:** 📄
          mcp_client.py

> **EN:**
> 📄
>           mcp_server.py

**VI:** 📄
          mcp_server.py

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
> main.py

**VI:** main.py

> **EN:**
> 28

**VI:** 28

> **EN:**
> 29

**VI:** 29

> **EN:**
> 30

**VI:** 30

> **EN:**
> 31

**VI:** 31

> **EN:**
> 32

**VI:** 32

> **EN:**
> (mode

**VI:** (mode

> **EN:**
> l=cla

**VI:** l=cla

> **EN:**
> ude_m

**VI:** ude_m

> **EN:**
> odel)

**VI:** odel)

> **EN:**
> #

**VI:** #

> **EN:**
> Get

**VI:** Get

> **EN:**
> root

**VI:** root

> **EN:**
> direc

**VI:** direc

> **EN:**
> torie

**VI:** torie

> **EN:**
> s

**VI:** s

> **EN:**
> from

**VI:** from

> **EN:**
> comma

**VI:** comma

> **EN:**
> nd

**VI:** nd

> **EN:**
> line

**VI:** line

> **EN:**
> argum

**VI:** argum

> **EN:**
> ents

**VI:** ents

> **EN:**
> root_

**VI:** root_

> **EN:**
> paths

**VI:** paths

> **EN:**
> =

**VI:** =

> **EN:**
> sys.

**VI:** sys.

> **EN:**
> argv

**VI:** argv

> **EN:**
> [1:]

**VI:** [1:]

> **EN:**
> if

**VI:** if

> **EN:**
> not

**VI:** not

> **EN:**
> root_

**VI:** root_

> **EN:**
> paths

**VI:** paths

> **EN:**
> :

**VI:** :

> **EN:**
> print

**VI:** print

> **EN:**
> ("Usa

**VI:** ("Usa

> **EN:**
> ge:

**VI:** ge:

> **EN:**
> uv

**VI:** uv

---

#### Downloads
#### Tải xuống

> **EN:**
> - [roots.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839) *(tải từ trang bài học)*

**VI:** - [roots.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839) *(tải từ trang bài học)*
