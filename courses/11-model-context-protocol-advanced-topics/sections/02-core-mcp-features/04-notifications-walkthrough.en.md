# 2.4 — Notifications walkthrough

- **Course:** Model Context Protocol: Advanced Topics
- **Section 2:** Core MCP features
- **Lesson URL:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036
- **Downloadable Attachments (from lesson page):** `notifications.zip`

---

1. Tool function receives Context argument

2. Create logs and progress with context

3. Define callbacks on the client

4. Pass callbacks to appropriate functions

← Previous Next →

### Files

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

#### Downloads

- [notifications.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/291036) *(tải từ trang bài học)*
