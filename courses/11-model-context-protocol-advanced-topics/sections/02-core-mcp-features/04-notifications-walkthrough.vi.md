# 2.4 — Hướng dẫn thực hành Notifications

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 2:** Các tính năng cốt lõi của MCP
- **Link bài học gốc:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036
- **Bản tiếng Anh gốc:** [`04-notifications-walkthrough.en.md`](./04-notifications-walkthrough.en.md)

---

1. Hàm tool nhận tham số Context

2. Tạo log và tiến trình với context

3. Định nghĩa các callback trên client

4. Truyền callback vào các hàm phù hợp

← Trước Tiếp →

### Tệp

📄
          .gitignore

📄
          client.py

📄
          pyproject.toml

📄
          README.md

📄
          server.py

server.py

2

3

4

5

6

7

8

9

import

FastMCP

,

Context

import

asyncio

mcp =

FastMCP

(name="

Demo

Server"

)

@mcp.

tool()

async

def add

(a:

int,

b:

int,

ctx:

Context

) ->

int:

awa

it

ctx

.

inf

o

("P

rep

ari

---

#### Tải xuống

- [notifications.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036) *(tải từ trang bài học)*
