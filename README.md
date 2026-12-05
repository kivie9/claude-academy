# Claude Academy · Học & Dịch Song ngữ EN / VI

Nền tảng web tự học song ngữ Anh – Việt tổng hợp trọn bộ **29 khóa học** và **530 bài giảng** từ Anthropic / Claude Academy, kèm lộ trình học, ghi chú cập nhật SDK/Model mới và sổ tay cá nhân.

## Tính năng chính

- **Kho khóa học đầy đủ:** 29 khóa học (530 bài giảng), gồm 219 file phụ đề `.en.srt`, 109 transcript video YouTube và 57 ghi chú cập nhật SDK/Model mới.
- **Lộ trình học 5 nhánh (`/roadmaps`):** Từ người dùng hằng ngày, lập trình viên Claude Code & AI-Native SDLC, kỹ sư AI (API, Evals, MCP, Bedrock/Vertex), quản trị Enterprise đến AI Fluency theo từng lĩnh vực.
- **Trang cập nhật Breaking Changes (`/updates`):** Tổng hợp các thay đổi về model mặc định và phiên bản SDK mới so với bài giảng gốc.
- **Sổ tay & tìm kiếm nhanh (`/notebook`):** Lưu ghi chú/tiến độ học tập cục bộ trên trình duyệt và tra cứu toàn văn qua chỉ mục JSON.
- **Tối ưu cho Cloudflare Workers Static Assets:** SPA thuần tĩnh với cache header chuẩn và tự động sinh dữ liệu từ `courses/` khi build.

## Công nghệ sử dụng

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS 4, React Router 7
- **Markdown & UI:** `react-markdown`, `remark-gfm`, `lucide-react`
- **Build & Deploy:** Node script (`web/scripts/build-data.mjs`), `pnpm`, Cloudflare Workers Static Assets (`web/wrangler.jsonc`)

## Cấu trúc thư mục

```text
claude-academy/
├── courses/          # Dữ liệu gốc 80 khóa học (course.json, translations.vi.json, catalog.json, taxonomy.json)
│   ├── README.md     # Danh mục chi tiết 80 khóa học & cấu trúc dữ liệu
│   └── SYNTHESIS_AND_UPDATES.md
├── web/              # Ứng dụng web React + Vite
│   ├── scripts/      # build-data.mjs sinh JSON vào web/public/data/ trước khi build
│   ├── public/       # _headers, _redirects và dữ liệu sinh tự động
│   ├── src/          # Mã nguồn giao diện (Home, Roadmaps, Updates, Notebook, Course, Lesson)
│   └── wrangler.jsonc
├── DEPLOY.md         # Hướng dẫn deploy lên Cloudflare Workers Builds
└── README.md
```

## Chạy thử trên máy (Local)

Yêu cầu Node.js và `pnpm`:

```powershell
# Cài dependencies trong web/
pnpm --dir web install

# Chạy dev server (tự động đồng bộ dữ liệu từ courses/)
pnpm --dir web run dev

# Build bản production ra web/dist/
pnpm --dir web run build
```

## Deploy lên Cloudflare

Xem hướng dẫn chi tiết từng bước tại [DEPLOY.md](./DEPLOY.md) (kết nối GitHub với Cloudflare Workers Builds, thiết lập `Path: /web`, theo dõi `courses/*` và gắn Custom Domain).

## Tài liệu khóa học

Xem bảng danh mục đầy đủ 29 khóa học và cấu trúc file bài giảng tại [courses/README.md](./courses/README.md).
