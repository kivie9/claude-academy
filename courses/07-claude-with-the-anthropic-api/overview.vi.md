# Xây dựng ứng dụng với Claude API
**Tên gốc (EN):** Building with the Claude API

- **Mã khóa:** 07
- **Link khóa học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api
- **Nhóm chủ đề:** Claude API & Cloud Engineering
- **Nội dung:** **13 chương · 85 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Khóa học toàn diện này bao quát đầy đủ các khía cạnh khi làm việc với các mô hình của Anthropic thông qua Claude API

## Giới thiệu khóa học

Khóa học này cung cấp kiến thức toàn diện về Claude API, từ cách sử dụng cơ bản đến các kiến trúc agent nâng cao. Bạn sẽ học cách tích hợp Claude vào ứng dụng, triển khai tool calling, xây dựng các pipeline RAG, cũng như thiết kế cả workflow tất định (deterministic) lẫn các hệ thống agent linh hoạt.

## Mục tiêu học tập

- Sau khi hoàn thành khóa học này, bạn sẽ có thể:
- Gửi các request API đến mô hình Claude và xử lý phản hồi trả về
- Triển khai hội thoại nhiều lượt (multi-turn), streaming và tạo dữ liệu đầu ra có cấu trúc
- Xây dựng và đánh giá prompt một cách có hệ thống bằng các pipeline kiểm thử tự động
- Tạo các tool tùy chỉnh và tích hợp Claude với các dịch vụ bên ngoài
- Thiết kế và triển khai các hệ thống RAG kết hợp tìm kiếm lai (hybrid search) và xếp hạng lại (reranking)
- Sử dụng MCP (Model Context Protocol) để kết nối Claude với nhiều nguồn dữ liệu khác nhau
- Nắm vững các mô hình workflow và kiến trúc agent phổ biến

## Yêu cầu kiến thức

- Thành thạo lập trình Python
- Có kiến thức cơ bản về xử lý dữ liệu JSON
- Có quyền truy cập Anthropic API key

## Đối tượng phù hợp

- Các kỹ sư phần mềm cần tích hợp Claude vào ứng dụng thực tế (production). Dù bạn đang xây dựng chatbot, công cụ tự động hóa hay các tính năng tích hợp AI, khóa học này đều cung cấp đầy đủ các mẫu triển khai cần thiết.

## Đề cương chi tiết

### Chương 1: Giới thiệu (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Chào mừng đến với khóa học | Welcome to the course | [`Đọc tiếng Việt`](./sections/01-introduction/01-welcome-to-the-course.vi.md) |

### Chương 2: Tổng quan về Anthropic (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Tổng quan về các mô hình Claude | Overview of Claude models | [`Đọc tiếng Việt`](./sections/02-anthropic-overview/01-overview-of-claude-models.vi.md) |

### Chương 3: Truy cập Claude qua API (13 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Truy cập API | Accessing the API | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/01-accessing-the-api.vi.md) |
| 3.2 | Lấy API key | Getting an API key | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/02-getting-an-api-key.vi.md) |
| 3.3 | Gửi một request | Making a request | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/03-making-a-request.vi.md) |
| 3.4 | Hội thoại nhiều lượt | Multi-Turn conversations | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/04-multi-turn-conversations.vi.md) |
| 3.5 | Bài tập chat | Chat exercise | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/05-chat-exercise.vi.md) |
| 3.6 | System prompt | System prompts | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/06-system-prompts.vi.md) |
| 3.7 | Bài tập về system prompt | System prompts exercise | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/07-system-prompts-exercise.vi.md) |
| 3.8 | Tham số Temperature | Temperature | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/08-temperature.vi.md) |
| 3.9 | Khảo sát mức độ hài lòng về khóa học | Course satisfaction survey | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/09-course-satisfaction-survey.vi.md) |
| 3.10 | Streaming phản hồi | Response streaming | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/10-response-streaming.vi.md) |
| 3.11 | Dữ liệu có cấu trúc | Structured data | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/11-structured-data.vi.md) |
| 3.12 | Bài tập dữ liệu có cấu trúc | Structured data exercise | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/12-structured-data-exercise.vi.md) |
| 3.13 | Bài kiểm tra về truy cập Claude qua API | Quiz on accessing Claude with the API | [`Đọc tiếng Việt`](./sections/03-accessing-claude-with-the-api/13-quiz-on-accessing-claude-with-the-api.vi.md) |

### Chương 4: Đánh giá prompt (8 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Đánh giá prompt | Prompt evaluation | [`Đọc tiếng Việt`](./sections/04-prompt-evaluation/01-prompt-evaluation.vi.md) |
| 4.2 | Quy trình eval điển hình | A typical eval workflow | [`Đọc tiếng Việt`](./sections/04-prompt-evaluation/02-a-typical-eval-workflow.vi.md) |
| 4.3 | Tạo tập dữ liệu kiểm thử | Generating test datasets | [`Đọc tiếng Việt`](./sections/04-prompt-evaluation/03-generating-test-datasets.vi.md) |
| 4.4 | Chạy eval | Running the eval | [`Đọc tiếng Việt`](./sections/04-prompt-evaluation/04-running-the-eval.vi.md) |
| 4.5 | Chấm điểm dựa trên mô hình | Model based grading | [`Đọc tiếng Việt`](./sections/04-prompt-evaluation/05-model-based-grading.vi.md) |
| 4.6 | Chấm điểm dựa trên code | Code based grading | [`Đọc tiếng Việt`](./sections/04-prompt-evaluation/06-code-based-grading.vi.md) |
| 4.7 | Bài tập về prompt evals | Exercise on prompt evals | [`Đọc tiếng Việt`](./sections/04-prompt-evaluation/07-exercise-on-prompt-evals.vi.md) |
| 4.8 | Bài kiểm tra về đánh giá prompt | Quiz on prompt evaluation | [`Đọc tiếng Việt`](./sections/04-prompt-evaluation/08-quiz-on-prompt-evaluation.vi.md) |

### Chương 5: Các kỹ thuật prompt engineering (7 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 5.1 | Kỹ thuật Prompt Engineering | Prompt engineering | [`Đọc tiếng Việt`](./sections/05-prompt-engineering-techniques/01-prompt-engineering.vi.md) |
| 5.2 | Rõ ràng và trực tiếp | Being clear and direct | [`Đọc tiếng Việt`](./sections/05-prompt-engineering-techniques/02-being-clear-and-direct.vi.md) |
| 5.3 | Cụ thể hóa yêu cầu | Being specific | [`Đọc tiếng Việt`](./sections/05-prompt-engineering-techniques/03-being-specific.vi.md) |
| 5.4 | Tạo cấu trúc bằng thẻ XML | Structure with XML tags | [`Đọc tiếng Việt`](./sections/05-prompt-engineering-techniques/04-structure-with-xml-tags.vi.md) |
| 5.5 | Cung cấp ví dụ | Providing examples | [`Đọc tiếng Việt`](./sections/05-prompt-engineering-techniques/05-providing-examples.vi.md) |
| 5.6 | Bài tập về prompting | Exercise on prompting | [`Đọc tiếng Việt`](./sections/05-prompt-engineering-techniques/06-exercise-on-prompting.vi.md) |
| 5.7 | Bài kiểm tra về các kỹ thuật prompt engineering | Quiz on prompt engineering techniques | [`Đọc tiếng Việt`](./sections/05-prompt-engineering-techniques/07-quiz-on-prompt-engineering-techniques.vi.md) |

### Chương 6: Tool use với Claude (13 bài)

Mở rộng khả năng của Claude bằng các tool và hàm tùy chỉnh. Xây dựng ứng dụng với function calling, tương tác tool nhiều lượt, gọi tool hàng loạt (batch tool calling) và tận dụng các tiện ích tích hợp sẵn.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 6.1 | Giới thiệu về tool use | Introducing tool use | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/01-introducing-tool-use.vi.md) |
| 6.2 | Tổng quan dự án | Project overview | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/02-project-overview.vi.md) |
| 6.3 | Hàm công cụ (Tool functions) | Tool functions | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/03-tool-functions.vi.md) |
| 6.4 | Tool schema | Tool schemas | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/04-tool-schemas.vi.md) |
| 6.5 | Xử lý message block | Handling message blocks | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/05-handling-message-blocks.vi.md) |
| 6.6 | Gửi kết quả tool | Sending tool results | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/06-sending-tool-results.vi.md) |
| 6.7 | Hội thoại nhiều lượt với tools | Multi-turn conversations with tools | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/07-multi-turn-conversations-with-tools.vi.md) |
| 6.8 | Triển khai hội thoại nhiều lượt | Implementing multiple turns | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/08-implementing-multiple-turns.vi.md) |
| 6.9 | Sử dụng nhiều tool | Using multiple tools | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/09-using-multiple-tools.vi.md) |
| 6.10 | Gọi tool chi tiết (Fine-grained tool calling) | Fine grained tool calling | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/10-fine-grained-tool-calling.vi.md) |
| 6.11 | Công cụ chỉnh sửa văn bản | The text edit tool | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/11-the-text-edit-tool.vi.md) |
| 6.12 | Công cụ Web Search | The web search tool | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/12-the-web-search-tool.vi.md) |
| 6.13 | Bài kiểm tra về tool use với Claude | Quiz on tool use with Claude | [`Đọc tiếng Việt`](./sections/06-tool-use-with-claude/13-quiz-on-tool-use-with-claude.vi.md) |

### Chương 7: RAG và Agentic Search (7 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 7.1 | Giới thiệu về Retrieval Augmented Generation | Introducing Retrieval Augmented Generation | [`Đọc tiếng Việt`](./sections/07-rag-and-agentic-search/01-introducing-retrieval-augmented-generation.vi.md) |
| 7.2 | Chiến lược chia nhỏ văn bản | Text chunking strategies | [`Đọc tiếng Việt`](./sections/07-rag-and-agentic-search/02-text-chunking-strategies.vi.md) |
| 7.3 | Text embeddings (Nhúng văn bản) | Text embeddings | [`Đọc tiếng Việt`](./sections/07-rag-and-agentic-search/03-text-embeddings.vi.md) |
| 7.4 | Quy trình RAG hoàn chỉnh | The full RAG flow | [`Đọc tiếng Việt`](./sections/07-rag-and-agentic-search/04-the-full-rag-flow.vi.md) |
| 7.5 | Triển khai luồng RAG | Implementing the RAG flow | [`Đọc tiếng Việt`](./sections/07-rag-and-agentic-search/05-implementing-the-rag-flow.vi.md) |
| 7.6 | Tìm kiếm từ vựng BM25 | BM25 lexical search | [`Đọc tiếng Việt`](./sections/07-rag-and-agentic-search/06-bm25-lexical-search.vi.md) |
| 7.7 | RAG pipeline đa chỉ mục | A Multi-Index RAG pipeline | [`Đọc tiếng Việt`](./sections/07-rag-and-agentic-search/07-a-multi-index-rag-pipeline.vi.md) |

### Chương 8: Các tính năng của Claude (9 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 8.1 | Extended thinking | Extended thinking | [`Đọc tiếng Việt`](./sections/08-features-of-claude/01-extended-thinking.vi.md) |
| 8.2 | Hỗ trợ hình ảnh | Image support | [`Đọc tiếng Việt`](./sections/08-features-of-claude/02-image-support.vi.md) |
| 8.3 | Hỗ trợ PDF | PDF support | [`Đọc tiếng Việt`](./sections/08-features-of-claude/03-pdf-support.vi.md) |
| 8.4 | Trích dẫn nguồn (Citations) | Citations | [`Đọc tiếng Việt`](./sections/08-features-of-claude/04-citations.vi.md) |
| 8.5 | Prompt caching | Prompt caching | [`Đọc tiếng Việt`](./sections/08-features-of-claude/05-prompt-caching.vi.md) |
| 8.6 | Các quy tắc của prompt caching | Rules of prompt caching | [`Đọc tiếng Việt`](./sections/08-features-of-claude/06-rules-of-prompt-caching.vi.md) |
| 8.7 | Prompt caching trong thực tế | Prompt caching in action | [`Đọc tiếng Việt`](./sections/08-features-of-claude/07-prompt-caching-in-action.vi.md) |
| 8.8 | Thực thi mã và Files API | Code execution and the Files API | [`Đọc tiếng Việt`](./sections/08-features-of-claude/08-code-execution-and-the-files-api.vi.md) |
| 8.9 | Bài kiểm tra về các tính năng của Claude | Quiz on features of Claude | [`Đọc tiếng Việt`](./sections/08-features-of-claude/09-quiz-on-features-of-claude.vi.md) |

### Chương 9: Model Context Protocol (12 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 9.1 | Giới thiệu về MCP | Introducing MCP | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/01-introducing-mcp.vi.md) |
| 9.2 | Các MCP client | MCP clients | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/02-mcp-clients.vi.md) |
| 9.3 | Thiết lập dự án | Project setup | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/03-project-setup.vi.md) |
| 9.4 | Định nghĩa tool với MCP | Defining tools with MCP | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/04-defining-tools-with-mcp.vi.md) |
| 9.5 | Trình kiểm tra server | The server inspector | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/05-the-server-inspector.vi.md) |
| 9.6 | Triển khai client | Implementing a client | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/06-implementing-a-client.vi.md) |
| 9.7 | Định nghĩa resources | Defining resources | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/07-defining-resources.vi.md) |
| 9.8 | Truy cập resources | Accessing resources | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/08-accessing-resources.vi.md) |
| 9.9 | Định nghĩa prompt | Defining prompts | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/09-defining-prompts.vi.md) |
| 9.10 | Prompt trong client | Prompts in the client | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/10-prompts-in-the-client.vi.md) |
| 9.11 | Ôn tập MCP | MCP review | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/11-mcp-review.vi.md) |
| 9.12 | Bài kiểm tra về Model Context Protocol | Quiz on Model Context Protocol | [`Đọc tiếng Việt`](./sections/09-model-context-protocol/12-quiz-on-model-context-protocol.vi.md) |

### Chương 10: Ứng dụng của Anthropic - Claude Code và computer use (4 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 10.1 | Các ứng dụng của Anthropic | Anthropic apps | [`Đọc tiếng Việt`](./sections/10-anthropic-apps-claude-code-and-computer-use/01-anthropic-apps.vi.md) |
| 10.2 | Cài đặt Claude Code | Claude Code setup | [`Đọc tiếng Việt`](./sections/10-anthropic-apps-claude-code-and-computer-use/02-claude-code-setup.vi.md) |
| 10.3 | Claude Code trong thực tế | Claude Code in action | [`Đọc tiếng Việt`](./sections/10-anthropic-apps-claude-code-and-computer-use/03-claude-code-in-action.vi.md) |
| 10.4 | Mở rộng khả năng với MCP server | Enhancements with MCP servers | [`Đọc tiếng Việt`](./sections/10-anthropic-apps-claude-code-and-computer-use/04-enhancements-with-mcp-servers.vi.md) |

### Chương 11: Agents và workflows (8 bài)

Các mẫu kiến trúc cho hệ thống AI tự chủ. Hiểu rõ cách thực thi song song, xâu chuỗi thao tác, định tuyến có điều kiện và các chiến lược gỡ lỗi hiệu quả.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 11.1 | Agent và Workflow | Agents and workflows | [`Đọc tiếng Việt`](./sections/11-agents-and-workflows/01-agents-and-workflows.vi.md) |
| 11.2 | Quy trình xử lý song song | Parallelization workflows | [`Đọc tiếng Việt`](./sections/11-agents-and-workflows/02-parallelization-workflows.vi.md) |
| 11.3 | Tạo chuỗi workflow | Chaining workflows | [`Đọc tiếng Việt`](./sections/11-agents-and-workflows/03-chaining-workflows.vi.md) |
| 11.4 | Quy trình điều hướng | Routing workflows | [`Đọc tiếng Việt`](./sections/11-agents-and-workflows/04-routing-workflows.vi.md) |
| 11.5 | Agent và công cụ | Agents and tools | [`Đọc tiếng Việt`](./sections/11-agents-and-workflows/05-agents-and-tools.vi.md) |
| 11.6 | Kiểm tra môi trường | Environment inspection | [`Đọc tiếng Việt`](./sections/11-agents-and-workflows/06-environment-inspection.vi.md) |
| 11.7 | Workflow so với Agent | Workflows vs agents | [`Đọc tiếng Việt`](./sections/11-agents-and-workflows/07-workflows-vs-agents.vi.md) |
| 11.8 | Bài kiểm tra về Agents và Workflows | Quiz on Agents and Workflows | [`Đọc tiếng Việt`](./sections/11-agents-and-workflows/08-quiz-on-agents-and-workflows.vi.md) |

### Chương 12: Bài kiểm tra cuối khóa (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 12.1 | Bài đánh giá cuối khóa | Final Assessment | [`Đọc tiếng Việt`](./sections/12-final-assessment/01-final-assessment.vi.md) |

### Chương 13: Tổng kết! (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 13.1 | Tổng kết khóa học | Course Wrap Up | [`Đọc tiếng Việt`](./sections/13-wrapping-up/01-course-wrap-up.vi.md) |
