# Hướng dẫn Dịch thuật Claude Academy (EN → VI)

Tài liệu này chuẩn hóa quy trình, cấu trúc dữ liệu, văn phong và bảng thuật ngữ để dịch các khóa học từ tiếng Anh sang tiếng Việt đồng bộ với 29 khóa nền tảng đã dịch.

---

## 1. Cấu trúc `courses/<courseId>/translations.vi.json`

Mỗi khóa học dùng một file nguồn dịch duy nhất `translations.vi.json` đặt ngay trong thư mục khóa học (`courses/<courseId>/translations.vi.json`). Khi chạy `pnpm --dir web run build`, script `web/scripts/build-data.mjs` sẽ đọc file này để tự động sinh:
- `overview.vi.md`
- `sections/<chương>/<bài>.vi.md` và cập nhật `<bài>.bilingual.md`
- Dữ liệu JSON cho web (`web/public/data/courses/<courseId>.json`)

```json
{
  "course": {
    "titleVi": "Tên khóa học",
    "taglineVi": "Mô tả ngắn",
    "aboutVi": ["Đoạn giới thiệu 1", "Đoạn giới thiệu 2"],
    "learningObjectivesVi": [],
    "prerequisitesVi": [],
    "audienceVi": []
  },
  "sections": {
    "1": {
      "titleVi": "Tên chương 1",
      "summaryVi": ""
    }
  },
  "lessons": {
    "01-01-overview": {
      "titleVi": "Tên bài học",
      "academyUpdatesVi": [],
      "blocks": {
        "b-0": "...",
        "b-1": "..."
      },
      "transcript": {}
    }
  }
}
```

---

## 2. Prompt & Quy ước Dịch thuật Chuẩn

- **Ngôi xưng & Văn phong:** Dịch tự nhiên, chuẩn xác về mặt kỹ thuật như tài liệu viết gốc bằng tiếng Việt; xưng hô **"bạn"**; tránh dịch máy từng chữ nhưng không thêm bớt ý.
- **Giữ nguyên cú pháp Markdown:**
  - Cấp tiêu đề `#`, `##`, `###`, `####` khớp đúng số dấu `#` với bản gốc.
  - Danh sách (`-`, `1.`), nhấn mạnh (`**...**`, `*...*`).
  - **Inline code (`` `...` ``):** giữ nguyên 100% nội dung bên trong dấu backtick (tên lệnh, tham số, tên file, model ID, key JSON).
  - **Link `[nhãn](URL)`:** dịch phần `nhãn`, giữ nguyên tuyệt đối `URL` (kể cả query string và anchor `#...`).
  - Không dịch block `code`, đường kẻ `hr` và ảnh đứng riêng (`![...](...)`).
- **Nhãn slide / SCORM (nếu có):**
  - `═══ HERO ═══` → `═══ TỔNG QUAN ═══`
  - `═══ TOPIC N ═══` → `═══ CHỦ ĐỀ N ═══`
  - `LESSON X OF Y · ...` → `BÀI X / Y · ...`
  - `Next: **...**` → `Tiếp theo: **...**`
  - `Back: **...**` → `Quay lại: **...**`
  - `Card N: ...` → `Thẻ N: ...`

### Glossary (Bảng thuật ngữ đồng bộ)

- **Giữ nguyên tiếng Anh:** `Claude`, `Claude.ai`, `Claude Code`, `Claude Desktop`, `Claude Enterprise`, `Anthropic`, `API`, `SDK`, `CLI`, `MCP`, `MCP server`, `CLAUDE.md`, `Skills`, `Projects`, `Artifacts`, `Plan Mode`, `Auto-accept`, `Auto mode`, `Subagent`, `Hook`, `Prompt`, `Token`, `Tool use`, `Tool call`, `Structured Outputs`, `Prompt Caching`, `Extended Thinking`, `Adaptive Thinking`, `RAG`, `Evals`, `Guardrails`, `SSO`, `RBAC`, `CI/CD`, `GitHub`, `IDE`, `Terminal`, `Codebase`, `Pull Request`, `Commit`, `Refactor`, `Debug`, `Deploy`, `Production`, `Latency`, `Observability`, tên model (`Haiku`, `Sonnet`, `Opus`), tên công ty giả lập (`Meridian`, …) và tên chứng chỉ chính thức.
- **Chú thích tiếng Việt trong ngoặc ở lần xuất hiện đầu tiên khi cần làm rõ:**
  - `context window` → `context window (cửa sổ ngữ cảnh)`
  - `entry point` → `entry point (điểm truy cập)`
  - `agentic loop` → `agentic loop (vòng lặp tác tử)`
  - `AI coding agent` → `AI coding agent (tác tử lập trình AI)`
  - `permission modes` → `chế độ phân quyền (permission modes)`
  - `knowledge grounding` → `neo kiến thức (knowledge grounding)`
  - `workflow` → `quy trình làm việc (workflow)`

---

## 3. Quy trình Extract / Merge / Validate tiết kiệm quota

Chạy `web/scripts/translation-helper.mjs` để tách mẻ nhỏ (tránh đốt quota), ghép từng phần an toàn và kiểm tra tự động trước khi build:

```bash
# 1. Trích các block chưa dịch (có thể lọc theo --lessons)
node web/scripts/translation-helper.mjs extract P01-claude-platform-model-foundations --lessons 01-01-overview,02-01-what-to-expect-from-generative-ai --out extract.json

# 2. Sau khi dịch xong bản patch JSON, ghép vào translations.vi.json
node web/scripts/translation-helper.mjs merge P01-claude-platform-model-foundations patch.json

# 3. Kiểm tra 100% key, heading, URL, inline code
node web/scripts/translation-helper.mjs validate P01-claude-platform-model-foundations

# 4. Biên dịch ra .vi.md, .bilingual.md và dữ liệu web
pnpm --dir web run build
```
