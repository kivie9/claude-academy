# 2.6 — Hướng dẫn chi tiết về Roots

- **Khóa học:** Model Context Protocol: Các chủ đề nâng cao · **Chương 2:** Các tính năng cốt lõi của MCP
- **Link bài học gốc:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839
- **Bản tiếng Anh gốc:** [`06-roots-walkthrough.en.md`](./06-roots-walkthrough.en.md)

---

1. Định nghĩa các root
Lý tưởng nhất, người dùng sẽ chỉ định những file/thư mục nào mà MCP server có thể truy cập.

Chương trình này được thiết lập để nhận một danh sách các tham số CLI, được hiểu là các đường dẫn mà người dùng muốn cấp quyền truy cập.

Danh sách đường dẫn đó được truyền cho `MCPClient` ở dòng 42 bên dưới.

2. Tạo các đối tượng root

3. Roots callback

4. Sử dụng các root

5. Truy cập các root

6. Cấp quyền truy cập

7. Cấp quyền truy cập

← Trước Tiếp →

### Các file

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

#### Tải xuống

- [roots.zip](https://anthropic.skilljar.com/model-context-protocol-advanced-topics/295839) *(tải từ trang bài học)*
