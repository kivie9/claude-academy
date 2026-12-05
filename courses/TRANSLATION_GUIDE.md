# Hướng dẫn Dịch thuật Claude Academy (EN → VI)

Tài liệu này chuẩn hóa quy trình, prompt mẫu, cấu trúc dữ liệu, văn phong và bảng thuật ngữ để dịch các khóa học từ tiếng Anh sang tiếng Việt đồng bộ với 29 khóa nền tảng và `P01`–`P03`.

---

## 1. Cấu trúc thư mục & dữ liệu JSON song song

Kho `courses/` lưu trữ **thuần JSON song song** (Single Source of Truth) với cấu trúc gọn nhẹ:

```text
courses/
├── catalog.json                  # Danh mục tổng 80 khóa học
├── taxonomy.json                 # Chứng chỉ & Vai trò
├── README.md / TRANSLATION_GUIDE.md / ...
└── <courseId>/
    ├── course.json               # Nguồn gốc tiếng Anh (metadata, markdown_en, transcript_en, academy_updates)
    ├── translations.vi.json      # Nguồn dịch tiếng Việt song song theo block ID (b-0, b-1, t-0, ...)
    └── transcripts/*.en.srt      # (Tùy chọn, chỉ có ở các khóa video Skilljar cũ)
```

> [!NOTE]
> - Repo **không lưu và không tự sinh** các file Markdown bài học (`*.en.md`, `*.vi.md`, `*.bilingual.md`, `overview.*.md`, `syllabus.md`, `sections/*/README.md`).
> - Mọi dữ liệu web (`web/public/data/courses/<courseId>.json`, `catalog.json`, `search-index.json`, `updates-index.json`) được `web/scripts/build-data.mjs` biên dịch trực tiếp từ cặp `course.json` + `translations.vi.json` khi chạy `pnpm --dir web run dev` hoặc `build` (thư mục `web/public/data/` nằm trong `.gitignore`, không commit).
> - Tính năng tải `.bilingual.md` trên web được tạo động ngay trên trình duyệt từ JSON.

### Schema `courses/<courseId>/translations.vi.json`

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

## 2. Prompt chuẩn dùng cho các đợt dịch tiếp theo

```text
Bạn là biên dịch viên kỹ thuật chuyên dịch tài liệu đào tạo AI của Anthropic sang tiếng Việt cho nền tảng Claude Academy (repo claude-academy).

=== 1. PHẠM VI & NGUYÊN TẮC TIẾT KIỆM QUOTA ===
- Chỉ dịch các khóa được yêu cầu (ví dụ: P04 -> P06).
- Làm TUẦN TỰ từng khóa, KHÔNG chạy song song, KHÔNG gọi subagent để tiết kiệm quota.
- Dùng công cụ sẵn có trong repo (chỉ làm việc trên JSON qua script, không đọc thẳng file khổng lồ, không tạo hay sửa file `.en.md` / `.vi.md` / `.bilingual.md` vì repo đã dùng thuần JSON song song):
  1. Nếu khóa mới chưa tách dòng danh sách: chạy `node web/scripts/normalize-partner-lists.mjs` và `pnpm --dir web run build` trước (P01–P51 hiện đã chuẩn hóa sẵn).
  2. Tách từng mẻ nhỏ 4–6 bài (~10k–15k ký tự/mẻ) bằng:
     `node web/scripts/translation-helper.mjs extract <courseId> --lessons <slug1,slug2,...> --out <scratch>/extract.json`
  3. Dịch đúng các key có trong file extract, ghi bản dịch ra `<scratch>/patch.json` (lưu file tạm ở thư mục scratch ngoài repo).
  4. Ghép ngay sau mỗi mẻ (resume-safe) bằng:
     `node web/scripts/translation-helper.mjs merge <courseId> <scratch>/patch.json`
  5. Sau khi xong toàn bộ bài của một khóa, chạy:
     `node web/scripts/translation-helper.mjs validate <courseId>`
     Bắt buộc đạt **0 errors, 0 warnings** rồi mới chuyển sang khóa tiếp theo.
  6. Sau khi xong đợt, chạy `pnpm --dir web run build` để biên dịch dữ liệu JSON vào `web/public/data/` và build web (`tsc` 0 lỗi, số bài `pre-translated VI` tăng đúng bằng số bài mới dịch, và không phát sinh file `.md` trong `courses/`).

=== 2. CẤU TRÚC & QUY TẮC ĐỊNH DẠNG (BẮT BUỘC) ===
1. Đầu vào/đầu ra dùng đúng schema `translations.vi.json`:
   - `course`: `titleVi`, `taglineVi`, `aboutVi[]`, `learningObjectivesVi[]`, `prerequisitesVi[]`, `audienceVi[]`
     (độ dài các mảng phải khớp 1-1 với bản gốc EN, ví dụ `aboutVi.length === about.length`).
   - `sections`: `{ "<sectionIndex>": { "titleVi": "...", "summaryVi": "..." } }`
   - `lessons`: `{ "<lessonSlug>": { "titleVi": "...", "blocks": { "b-0": "...", ... } } }`
2. Ánh xạ 1-1 tuyệt đối từng block `b-*`:
   - KHÔNG gộp nhiều block thành một, KHÔNG tách một block thành nhiều block.
   - Mỗi mục danh sách đã được tách thành block riêng bắt đầu bằng `- ` (hoặc `1. `) để trên web mỗi dòng có nút **Soi gốc (EN)** độc lập:
     - Giữ nguyên dấu `- ` ở đầu dòng.
     - KHÔNG tự thêm số kiểu `- 1. ...` vào dòng đã có `- ` (sẽ gây hiển thị lỗi `• 1.` trên web).
3. Giữ nguyên hoàn toàn cú pháp Markdown:
   - Cấp tiêu đề `#`, `##`, `###`, `####` khớp đúng số dấu `#` với bản EN.
   - Bảng Markdown (`| ... |`): giữ nguyên đúng số cột, dòng phân cách `| --- |`, không chèn dòng trống vào giữa bảng.
   - Nhấn mạnh `**...**`, `*...*`.
   - **Inline code (`` `...` ``):** giữ nguyên 100% nội dung trong dấu backtick (tên lệnh, tham số, tên file, model ID, JSON key).
   - **Link `[nhãn](URL)`:** dịch tự nhiên phần `nhãn`, GIỮ NGUYÊN TUYỆT ĐỐI phần `URL` (kể cả query string, `#anchor` hoặc `file:///...`).
   - Không dịch block `code`, đường kẻ `hr` và ảnh đứng riêng (`![...](...)`).
4. Quy tắc JSON sạch:
   - JSON hợp lệ hoàn toàn (chỉ dùng escape chuẩn JSON như `\"`, `\\`, `\n`).
   - KHÔNG escape dấu `$` trong JSON (viết `"$40"`, không viết `"\$40"`).

=== 3. VĂN PHONG & THUẬT NGỮ (ĐỒNG BỘ VỚI 29 KHÓA CŨ + P01–P03) ===
- Văn phong: tự nhiên, súc tích, chính xác như tài liệu kỹ thuật viết gốc bằng tiếng Việt; xưng hô "bạn"; tránh dịch máy từng chữ nhưng không thêm bớt ý.
- GIỮ NGUYÊN tiếng Anh (không dịch):
  Claude, Claude.ai, Claude Code, Claude Desktop, Claude Enterprise, Anthropic,
  Chat, Projects, Artifacts, Research, Skills, Code Execution, Memory, Incognito mode,
  API, SDK, CLI, MCP, MCP server, CLAUDE.md, Plan Mode, Auto-accept, Auto mode,
  Subagent, Hook, Prompt, Token, Tool use, Tool call, Structured Outputs,
  Prompt Caching, Extended Thinking, Adaptive Thinking, RAG, Evals, Guardrails,
  SSO, RBAC, CI/CD, GitHub, IDE, Terminal, Codebase, Pull Request, Commit,
  Refactor, Debug, Deploy, Production, Latency, Observability, Seat,
  tên model (Haiku, Sonnet, Opus...), tên chứng chỉ chính thức, tên công ty giả lập (Meridian, Northwind, Contoso, Globex...).
- Chú thích tiếng Việt trong ngoặc ở lần xuất hiện đầu tiên khi cần làm rõ, sau đó dùng ngắn gọn thống nhất:
  - entry point -> điểm truy cập (entry point)
  - context window -> context window (cửa sổ ngữ cảnh)
  - agentic loop -> agentic loop (vòng lặp tác tử)
  - AI coding agent -> AI coding agent (tác tử lập trình AI)
  - hallucination -> ảo giác (hallucination)
  - knowledge grounding -> neo kiến thức (knowledge grounding)
  - workflow -> quy trình làm việc (workflow)
  - Khung 4D AI Fluency: Delegation (Ủy quyền), Description (Mô tả), Discernment (Đánh giá), Diligence (Thẩm định kỹ lưỡng).
- Nhãn khung bài học / SCORM / tương tác:
  - `═══ HERO ═══` -> `═══ TỔNG QUAN ═══`
  - `═══ TOPIC N ═══` -> `═══ CHỦ ĐỀ N ═══`
  - `LESSON X OF Y · ...` -> `BÀI X / Y · ...`
  - `Next: **...**` -> `Tiếp theo: **...**` | `Back: **...**` -> `Quay lại: **...**`
  - `Card N: ...` -> `Thẻ N: ...` | `Flip ↻` -> `Lật thẻ ↻`
  - Nút UI tương tác (`Submit`, `Skip for now`, `Reveal model answer`) -> dịch gọn (`Nộp bài`, `Bỏ qua lúc này`, `Xem đáp án mẫu`).

=== 4. KIỂM TRA TRƯỚC KHI KẾT THÚC ===
- `translation-helper.mjs validate <courseId>`: 0 errors, 0 warnings.
- `pnpm --dir web run build`: exit code 0, kiểm tra lại số `pre-translated VI` tăng đúng số bài vừa dịch.
- Kiểm tra nhanh 1 bài tiêu biểu có danh sách bullet trong `web/public/data/courses/<courseId>.json` (hoặc `translations.vi.json`) để chắc chắn từng mục đã tách block `b-*` riêng và không bị lỗi định dạng (`• 1.`).
```

---

## 3. Bộ lệnh hỗ trợ

```bash
# 0. Chuẩn hóa tách từng dòng danh sách cho khóa Partner mới (nếu vừa lấy tài liệu mới về)
node web/scripts/normalize-partner-lists.mjs

# 1. Trích các block chưa dịch (có thể lọc theo --lessons)
node web/scripts/translation-helper.mjs extract P04-workflow-integration-solution-design --lessons 01-01-workflow-integration-and-solution-design --out extract.json

# 2. Sau khi dịch xong bản patch JSON, ghép vào translations.vi.json
node web/scripts/translation-helper.mjs merge P04-workflow-integration-solution-design patch.json

# 3. Kiểm tra 100% key, heading, URL, inline code
node web/scripts/translation-helper.mjs validate P04-workflow-integration-solution-design

# 4. Biên dịch dữ liệu JSON và build web
pnpm --dir web run build
```
