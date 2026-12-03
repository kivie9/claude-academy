# Tổng hợp Lộ trình Học & Ghi chú Cập nhật Quan trọng (Trọn bộ 29 Khóa học)

Tài liệu này tổng hợp bức tranh toàn cảnh sau khi hợp nhất cả **24 khóa học từ `anthropic.skilljar.com`** (kèm 219 phụ đề `.srt` gốc) và **5 khóa học mới + toàn bộ bản đính chính từ `academy.claude.com/courses`**.

---

## 1. Bảng Kiểm kê Toàn bộ Kho Học liệu Đã Lưu Về Máy

- **Tổng số khóa học:** **29 / 29 khóa học chính thức của Anthropic**
- **Tổng số bài giảng chi tiết:** **530 bài học** (mỗi bài đều có cặp `.en.md` và `.bilingual.md` song ngữ EN/VI)
- **Phụ đề & Lời giảng Video:** **219 file `.en.srt`** (có timestamp cho 3 khóa video lớn) + **109 bản Transcript video YouTube** đã nhúng thẳng vào bài học
- **Ghi chú đính chính SDK / Model mới:** **57 cảnh báo cập nhật** từ `academy.claude.com` đã gắn trực tiếp vào đầu các bài học có thay đổi API/code

---

## 2. Lộ trình Học Đề xuất từ Cơ bản đến Chuyên sâu (5 Nhánh)

### Nhánh 1: Làm chủ Claude cho Công việc Hằng ngày & Đội nhóm (Không cần biết lập trình)
1. [`01-claude-101`](./01-claude-101/syllabus.md) — Nền tảng sử dụng Claude, Projects, Artifacts, Skills, Research
2. [`04-introduction-to-claude-cowork`](./04-introduction-to-claude-cowork/syllabus.md) — Giao việc nhiều bước trên file máy tính, Chrome & Microsoft 365 *(nay đã tích hợp thẳng vào ứng dụng Claude)*
3. [`24-introduction-to-claude-tag`](./24-introduction-to-claude-tag/syllabus.md) *(Mới)* — Đưa Claude vào làm việc nhóm trên Slack
4. [`06-ai-fluency-framework-foundations`](./06-ai-fluency-framework-foundations/syllabus.md) → [`18-ai-capabilities-and-limitations`](./18-ai-capabilities-and-limitations/syllabus.md) — Tư duy cộng tác AI theo khung 4D & hiểu bản chất LLM
5. [`26-building-effective-human-agent-teams`](./26-building-effective-human-agent-teams/syllabus.md) *(Mới)* — Phối hợp đội nhóm người + nhiều AI Agent

### Nhánh 2: Lập trình viên Làm chủ Claude Code & Quy trình Phần mềm AI-Native
1. [`02-claude-code-101`](./02-claude-code-101/syllabus.md) — Kiến thức cốt lõi về Agentic Loop, Plan Mode, `CLAUDE.md`, MCP, Hooks
2. [`16-introduction-to-agent-skills`](./16-introduction-to-agent-skills/syllabus.md) — Viết Skills tái sử dụng chuẩn kiến thức dự án
3. [`17-introduction-to-subagents`](./17-introduction-to-subagents/syllabus.md) — Tách ngữ cảnh & điều phối Subagents chuyên biệt
4. [`05-claude-code-in-action`](./05-claude-code-in-action/syllabus.md) — Chạy phiên tự hành dài, Headless mode, Scheduled tasks, GitHub Actions
5. [`25-ai-native-sdlc-playbook`](./25-ai-native-sdlc-playbook/syllabus.md) *(Mới)* — Quy trình phát triển phần mềm toàn diện với AI từ Plan (`intent.md`) → Design → Build → Continuous Evals in CI → PR Review → Maintain

### Nhánh 3: Kỹ sư AI Xây dựng Ứng dụng Thực tế với Claude Platform, Messages API & MCP
1. [`03-claude-platform-101`](./03-claude-platform-101/syllabus.md) — Khởi đầu hiện đại nhất trên Claude Platform (chọn model Haiku/Sonnet/Opus/Fable, Agent Loop, Built-in Tools, Managed Agents)
2. [`28-introduction-to-evals`](./28-introduction-to-evals/syllabus.md) *(Mới)* — Xây dựng bộ đánh giá (Evals) tối thiểu trước khi tối ưu prompt hay nâng cấp model
3. [`27-tool-use-with-the-messages-api`](./27-tool-use-with-the-messages-api/syllabus.md) *(Mới)* — Kỹ thuật Tool Use sản xuất: Strict tool use, Parallel & Streaming tool calls, Code Execution, Web Search, Computer Use, giảm chi phí token
4. [`07-claude-with-the-anthropic-api`](./07-claude-with-the-anthropic-api/syllabus.md) — Kho kiến thức nền tảng toàn diện (85 bài: Prompting, RAG Hybrid BM25 + Reranking, Contextual Retrieval, Workflows & Agents)
5. [`08-introduction-to-model-context-protocol`](./08-introduction-to-model-context-protocol/syllabus.md) → [`11-model-context-protocol-advanced-topics`](./11-model-context-protocol-advanced-topics/syllabus.md) — Xây dựng MCP Server & Client bằng Python
6. *(Tùy hạ tầng Cloud)* [`12-claude-in-amazon-bedrock`](./12-claude-in-amazon-bedrock/syllabus.md) hoặc [`13-claude-with-google-vertex`](./13-claude-with-google-vertex/syllabus.md)

### Nhánh 4: Triển khai & Quản trị Cấp Doanh nghiệp (Enterprise Admins / Tech Leads)
1. [`23-deploying-claude-enterprise-with-confidence`](./23-deploying-claude-enterprise-with-confidence/syllabus.md) — 5 quyết định cốt lõi khi triển khai Claude Enterprise (Structure & Identity, Access, Governance, Spend, Visibility)

### Nhánh 5: AI Fluency Chuyên biệt theo Lĩnh vực
- Kỹ sư / Product Makers: [`20-ai-fluency-for-builders`](./20-ai-fluency-for-builders/syllabus.md)
- Sáng tạo nội dung / Thiết kế: [`22-ai-fluency-for-creative-work`](./22-ai-fluency-for-creative-work/syllabus.md)
- Doanh nghiệp nhỏ: [`19-ai-fluency-for-small-businesses`](./19-ai-fluency-for-small-businesses/syllabus.md)
- Tổ chức phi lợi nhuận: [`15-ai-fluency-for-nonprofits`](./15-ai-fluency-for-nonprofits/syllabus.md)
- Giáo dục đại học & Sinh viên: [`09-ai-fluency-for-educators`](./09-ai-fluency-for-educators/syllabus.md) · [`10-ai-fluency-for-students`](./10-ai-fluency-for-students/syllabus.md) · [`14-teaching-ai-fluency`](./14-teaching-ai-fluency/syllabus.md)
- Giáo dục phổ thông (pK–12): [`21-path-ai-fluency-for-pk-12-educators`](./21-path-ai-fluency-for-pk-12-educators/README.md)

---

## 3. Bảng Tra cứu Nhanh Các Thay đổi Code / Model Mới (Tránh lỗi khi thực hành)

Khi thực hành code trong các khóa `07`, `08`, `11`, `12`, `13`, lưu ý các thay đổi mới đã được gắn đầu từng bài học:

| Chủ đề | Code cũ trong video | Bản cập nhật mới trên Claude Academy |
|---|---|---|
| **Model mặc định trong khóa API** | `claude-sonnet-4-0` *(đã ngừng hoạt động)* | Dùng `claude-haiku-4-5` (hoặc `claude-sonnet-5` / `claude-opus-5-5`) |
| **Phiên bản Python SDK cho bài cũ** | `pip install anthropic` | Dùng `pip install "anthropic<1" python-dotenv` nếu chạy đúng cú pháp cũ trong khóa `07` |
| **Google Vertex AI** | Region cố định | Cài `anthropic[vertex]<1`, dùng `region="global"` và model `claude-haiku-4-5@20251001` |
| **AWS Bedrock** | Model ID thế hệ 3.7/4 | Dùng inference profile `us.anthropic.claude-haiku-4-5-20251001-v1:0` |
| **Extended Thinking & Temperature** | `thinking={"type": "enabled", "budget_tokens": ...}` và `temperature` | Từ dòng Claude 4.7+ / Claude 5 chuyển sang **Adaptive Thinking** (`budget_tokens` và `temperature` truyền kiểu cũ sẽ báo lỗi trên model mới) |
| **Assistant Prefill** | Điền sẵn tin nhắn `role: "assistant"` cuối mảng | Từ Claude 4.6+ không còn hỗ trợ prefill; dùng **Structured Outputs / Strict Tool Use** thay thế |
| **Prompt Caching tối thiểu** | 1.024 tokens | Trên `claude-haiku-4-5`, ngưỡng cache tối thiểu là **4.096 tokens** |
| **MCP Python SDK & Spec mới** | `pip install mcp[cli]` | Khóa `08` & `11` dùng `mcp[cli]<2` (`FastMCP`). Bản đặc tả MCP `2026-07-28` đã lược bỏ `sampling`, `logging`, `roots` và bước bắt tay `initialize` cũ |
| **Claude Code `/agents` & Skills** | Slash commands rời | Custom commands nay đã gộp chung vào **Skills**; giao diện tạo `/agents` từ `v2.1.198+` tinh gọn hơn video |
