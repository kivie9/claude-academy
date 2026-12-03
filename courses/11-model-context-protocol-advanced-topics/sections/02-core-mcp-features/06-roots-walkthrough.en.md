# 2.6 — Roots walkthrough

- **Course:** Model Context Protocol: Advanced Topics
- **Section 2:** Core MCP features
- **Lesson URL:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839
- **Downloadable Attachments (from lesson page):** `roots.zip`

---

1. Defining rootsIdeally, a user will dictate which files/folders can be accessed by the MCP server.

This program is set up to accept a list of CLI arguments, which are interpretted as paths that the user wants to allow access to.

That list of paths is provided to the `MCPClient` down on lines 42.

2. Creating root objects

3. Roots callback

4. Using the roots

5. Accessing the roots

6. Authorizing access

7. Authorizing access

← Previous Next →

### Files

          📂
          core

          📄
          __init__.py

          📄
          chat.py

          📄
          claude.py

          📄
          cli_chat.py

          📄
          cli.py

          📄
          tools.py

          📄
          utils.py

          📄
          video_converter.py

          📄
          .env.example

          📄
          .gitignore

          📄
          main.py

          📄
          mcp_client.py

          📄
          mcp_server.py

          📄
          pyproject.toml

          📄
          README.md

main.py

28

29

30

31

32

(mode

l=cla

ude_m

odel)

    

# 

Get 

root 

direc

torie

s 

from 

comma

nd 

line 

argum

ents

    

root_

paths

 = 

sys.

argv

[1:]

    

if 

not 

root_

paths

:

     

   

print

("Usa

ge: 

uv

---

#### Downloads

- [roots.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839) *(tải từ trang bài học)*
