# Claude với Amazon Bedrock
**Tên gốc (EN):** Claude with Amazon Bedrock

- **Mã khóa:** 12
- **Link khóa học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock
- **Nhóm chủ đề:** Claude API & Cloud Engineering
- **Nội dung:** **11 chương · 83 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Khóa học toàn diện này bao quát đầy đủ mọi khía cạnh khi làm việc với các mô hình của Anthropic thông qua Amazon Bedrock

## Giới thiệu khóa học

Khóa học này hướng dẫn cách sử dụng các mô hình Claude thông qua AWS Bedrock API, từ những yêu cầu cơ bản cho đến triển khai agent nâng cao. Bạn sẽ học cách gọi API, triển khai tool use, xây dựng pipeline RAG, làm việc với các MCP server, cũng như tận dụng các tính năng như Claude Code và computer use để tự động hóa.

## Mục tiêu học tập

- Sau khi hoàn thành khóa học này, bạn sẽ có thể:
- Gửi request tới các mô hình Claude qua AWS Bedrock bằng boto3
- Triển khai hội thoại nhiều lượt (multi-turn), phản hồi dạng streaming và trích xuất dữ liệu có cấu trúc
- Xây dựng và đánh giá prompt thông qua pipeline kiểm thử tự động với cơ chế chấm điểm khách quan
- Tạo các tool tùy chỉnh và xử lý quy trình thực thi tool nhiều bước
- Thiết kế hệ thống RAG kết hợp chia nhỏ văn bản (text chunking), embeddings và tìm kiếm kết hợp (hybrid search: ngữ nghĩa + BM25)
- Kết nối Claude với các dịch vụ bên ngoài thông qua MCP (Model Context Protocol) server
- Sử dụng Claude Code cho quy trình phát triển tự động và thực thi tác vụ song song
- Cấu hình và tối ưu hóa các tính năng như prompt caching, extended thinking và xử lý hình ảnh
- Triển khai computer use cho kiểm thử tự động và tương tác giao diện người dùng (UI)

## Yêu cầu kiến thức

- Thành thạo lập trình Python
- Có kiến thức cơ bản về xử lý dữ liệu JSON
- Có tài khoản AWS đã được cấp quyền truy cập Bedrock

## Đối tượng phù hợp

- Các lập trình viên muốn tích hợp tính năng AI vào ứng dụng của mình

## Đề cương chi tiết

### Chương 1: Giới thiệu khóa học (2 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Giới thiệu khóa học | Introduction to the course | [`Đọc tiếng Việt`](./sections/01-course-introduction/01-introduction-to-the-course.vi.md) |
| 1.2 | Tổng quan về các mô hình Claude | Overview of Claude Models | [`Đọc tiếng Việt`](./sections/01-course-introduction/02-overview-of-claude-models.vi.md) |

### Chương 2: Làm việc với API (12 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Truy cập API | Accessing the API | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/01-accessing-the-api.vi.md) |
| 2.2 | Gửi một request | Making a request | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/02-making-a-request.vi.md) |
| 2.3 | Hội thoại nhiều lượt | Multi-Turn conversations | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/03-multi-turn-conversations.vi.md) |
| 2.4 | Bài tập xây dựng chatbot | Chat bot exercise | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/04-chat-bot-exercise.vi.md) |
| 2.5 | System prompt | System prompts | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/05-system-prompts.vi.md) |
| 2.6 | Bài tập về system prompt | System prompt exercise | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/06-system-prompt-exercise.vi.md) |
| 2.7 | Tham số Temperature | Temperature | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/07-temperature.vi.md) |
| 2.8 | Streaming | Streaming | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/08-streaming.vi.md) |
| 2.9 | Kiểm soát đầu ra của mô hình | Controlling model output | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/09-controlling-model-output.vi.md) |
| 2.10 | Dữ liệu có cấu trúc | Structured data | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/10-structured-data.vi.md) |
| 2.11 | Bài tập dữ liệu có cấu trúc | Structured data exercise | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/11-structured-data-exercise.vi.md) |
| 2.12 | Bài kiểm tra về làm việc với API | Quiz on working with the API | [`Đọc tiếng Việt`](./sections/02-working-with-the-api/12-quiz-on-working-with-the-api.vi.md) |

### Chương 3: Đánh giá prompt (8 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Đánh giá prompt | Prompt evaluation | [`Đọc tiếng Việt`](./sections/03-prompt-evaluations/01-prompt-evaluation.vi.md) |
| 3.2 | Quy trình eval điển hình | A typical eval workflow | [`Đọc tiếng Việt`](./sections/03-prompt-evaluations/02-a-typical-eval-workflow.vi.md) |
| 3.3 | Tạo tập dữ liệu kiểm thử | Generating test datasets | [`Đọc tiếng Việt`](./sections/03-prompt-evaluations/03-generating-test-datasets.vi.md) |
| 3.4 | Chạy eval | Running the eval | [`Đọc tiếng Việt`](./sections/03-prompt-evaluations/04-running-the-eval.vi.md) |
| 3.5 | Chấm điểm dựa trên mô hình | Model based grading | [`Đọc tiếng Việt`](./sections/03-prompt-evaluations/05-model-based-grading.vi.md) |
| 3.6 | Chấm điểm dựa trên code | Code based grading | [`Đọc tiếng Việt`](./sections/03-prompt-evaluations/06-code-based-grading.vi.md) |
| 3.7 | Bài tập về prompt evals | Exercise on prompt evals | [`Đọc tiếng Việt`](./sections/03-prompt-evaluations/07-exercise-on-prompt-evals.vi.md) |
| 3.8 | Bài kiểm tra về đánh giá prompt | Quiz on prompt evaluations | [`Đọc tiếng Việt`](./sections/03-prompt-evaluations/08-quiz-on-prompt-evaluations.vi.md) |

### Chương 4: Kỹ thuật thiết kế prompt (Prompt engineering) (7 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Kỹ thuật Prompt Engineering | Prompt engineering | [`Đọc tiếng Việt`](./sections/04-prompt-engineering/01-prompt-engineering.vi.md) |
| 4.2 | Rõ ràng và trực tiếp | Being clear and direct | [`Đọc tiếng Việt`](./sections/04-prompt-engineering/02-being-clear-and-direct.vi.md) |
| 4.3 | Cụ thể hóa yêu cầu | Being specific | [`Đọc tiếng Việt`](./sections/04-prompt-engineering/03-being-specific.vi.md) |
| 4.4 | Tạo cấu trúc bằng thẻ XML | Structure with XML tags | [`Đọc tiếng Việt`](./sections/04-prompt-engineering/04-structure-with-xml-tags.vi.md) |
| 4.5 | Cung cấp ví dụ | Providing examples | [`Đọc tiếng Việt`](./sections/04-prompt-engineering/05-providing-examples.vi.md) |
| 4.6 | Bài tập về prompting | Exercise on prompting | [`Đọc tiếng Việt`](./sections/04-prompt-engineering/06-exercise-on-prompting.vi.md) |
| 4.7 | Bài kiểm tra về Prompt Engineering | Quiz on prompt engineering | [`Đọc tiếng Việt`](./sections/04-prompt-engineering/07-quiz-on-prompt-engineering.vi.md) |

### Chương 5: Sử dụng tool (Tool use) (13 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 5.1 | Giới thiệu về tool use | Introducing tool use | [`Đọc tiếng Việt`](./sections/05-tool-use/01-introducing-tool-use.vi.md) |
| 5.2 | Hàm công cụ (Tool functions) | Tool functions | [`Đọc tiếng Việt`](./sections/05-tool-use/02-tool-functions.vi.md) |
| 5.3 | JSON Schema cho tool | JSON Schema for tools | [`Đọc tiếng Việt`](./sections/05-tool-use/03-json-schema-for-tools.vi.md) |
| 5.4 | Xử lý phản hồi tool use | Handling tool use responses | [`Đọc tiếng Việt`](./sections/05-tool-use/04-handling-tool-use-responses.vi.md) |
| 5.5 | Chạy các hàm tool | Running tool functions | [`Đọc tiếng Việt`](./sections/05-tool-use/05-running-tool-functions.vi.md) |
| 5.6 | Gửi kết quả tool | Sending tool results | [`Đọc tiếng Việt`](./sections/05-tool-use/06-sending-tool-results.vi.md) |
| 5.7 | Hội thoại nhiều lượt với tool | Multi-Turn conversations with tools | [`Đọc tiếng Việt`](./sections/05-tool-use/07-multi-turn-conversations-with-tools.vi.md) |
| 5.8 | Thêm nhiều tool | Adding multiple tools | [`Đọc tiếng Việt`](./sections/05-tool-use/08-adding-multiple-tools.vi.md) |
| 5.9 | Sử dụng batch tool | Batch tool use | [`Đọc tiếng Việt`](./sections/05-tool-use/09-batch-tool-use.vi.md) |
| 5.10 | Dữ liệu có cấu trúc với tools | Structured data with tools | [`Đọc tiếng Việt`](./sections/05-tool-use/10-structured-data-with-tools.vi.md) |
| 5.11 | Trích xuất dữ liệu linh hoạt với tool | Flexible tool extraction | [`Đọc tiếng Việt`](./sections/05-tool-use/11-flexible-tool-extraction.vi.md) |
| 5.12 | Công cụ Text Editor | The text editor tool | [`Đọc tiếng Việt`](./sections/05-tool-use/12-the-text-editor-tool.vi.md) |
| 5.13 | Bài kiểm tra về tool use | Quiz on tool use | [`Đọc tiếng Việt`](./sections/05-tool-use/13-quiz-on-tool-use.vi.md) |

### Chương 6: Retrieval Augmented Generation (RAG) (10 bài)

Hướng dẫn triển khai hệ thống RAG cho môi trường production. Bao gồm kỹ thuật chia nhỏ văn bản (text chunking), embeddings, tìm kiếm kết hợp (hybrid search) với BM25, kiến trúc đa chỉ mục (multi-index), xếp hạng lại (reranking) và truy xuất theo ngữ cảnh (contextual retrieval).

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 6.1 | Giới thiệu về Retrieval Augmented Generation | Introducing Retrieval Augmented Generation | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/01-introducing-retrieval-augmented-generation.vi.md) |
| 6.2 | Chiến lược chia nhỏ văn bản | Text chunking strategies | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/02-text-chunking-strategies.vi.md) |
| 6.3 | Text embeddings (Nhúng văn bản) | Text embeddings | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/03-text-embeddings.vi.md) |
| 6.4 | Quy trình RAG hoàn chỉnh | The full RAG flow | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/04-the-full-rag-flow.vi.md) |
| 6.5 | Triển khai luồng RAG | Implementing the RAG flow | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/05-implementing-the-rag-flow.vi.md) |
| 6.6 | Tìm kiếm từ vựng BM25 | BM25 lexical search | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/06-bm25-lexical-search.vi.md) |
| 6.7 | Pipeline RAG đa tìm kiếm | A multi-search RAG pipeline | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/07-a-multi-search-rag-pipeline.vi.md) |
| 6.8 | Xếp hạng lại kết quả | Reranking results | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/08-reranking-results.vi.md) |
| 6.9 | Truy xuất theo ngữ cảnh (Contextual retrieval) | Contextual retrieval | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/09-contextual-retrieval.vi.md) |
| 6.10 | Bài kiểm tra về Retrieval Augmented Generation | Quiz on Retrieval Augmented Generation | [`Đọc tiếng Việt`](./sections/06-retrieval-augmented-generation/10-quiz-on-retrieval-augmented-generation.vi.md) |

### Chương 7: Các tính năng của Claude (8 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 7.1 | Extended thinking | Extended thinking | [`Đọc tiếng Việt`](./sections/07-features-of-claude/01-extended-thinking.vi.md) |
| 7.2 | Hỗ trợ hình ảnh | Image support | [`Đọc tiếng Việt`](./sections/07-features-of-claude/02-image-support.vi.md) |
| 7.3 | Hỗ trợ PDF | PDF support | [`Đọc tiếng Việt`](./sections/07-features-of-claude/03-pdf-support.vi.md) |
| 7.4 | Trích dẫn nguồn (Citations) | Citations | [`Đọc tiếng Việt`](./sections/07-features-of-claude/04-citations.vi.md) |
| 7.5 | Prompt caching | Prompt caching | [`Đọc tiếng Việt`](./sections/07-features-of-claude/05-prompt-caching.vi.md) |
| 7.6 | Các quy tắc của prompt caching | Rules of prompt caching | [`Đọc tiếng Việt`](./sections/07-features-of-claude/06-rules-of-prompt-caching.vi.md) |
| 7.7 | Prompt caching trong thực tế | Prompt caching in action | [`Đọc tiếng Việt`](./sections/07-features-of-claude/07-prompt-caching-in-action.vi.md) |
| 7.8 | Bài kiểm tra về các tính năng của Claude | Quiz on features of Claude | [`Đọc tiếng Việt`](./sections/07-features-of-claude/08-quiz-on-features-of-claude.vi.md) |

### Chương 8: Model Context Protocol (MCP) (12 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 8.1 | Giới thiệu về MCP | Introducing MCP | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/01-introducing-mcp.vi.md) |
| 8.2 | Các MCP client | MCP clients | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/02-mcp-clients.vi.md) |
| 8.3 | Thiết lập dự án | Project setup | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/03-project-setup.vi.md) |
| 8.4 | Định nghĩa tool với MCP | Defining tools with MCP | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/04-defining-tools-with-mcp.vi.md) |
| 8.5 | Trình kiểm tra server | The server inspector | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/05-the-server-inspector.vi.md) |
| 8.6 | Triển khai client | Implementing a client | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/06-implementing-a-client.vi.md) |
| 8.7 | Định nghĩa resources | Defining resources | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/07-defining-resources.vi.md) |
| 8.8 | Truy cập resources | Accessing resources | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/08-accessing-resources.vi.md) |
| 8.9 | Định nghĩa prompt | Defining prompts | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/09-defining-prompts.vi.md) |
| 8.10 | Prompt trong client | Prompts in the client | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/10-prompts-in-the-client.vi.md) |
| 8.11 | Ôn tập MCP | MCP review | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/11-mcp-review.vi.md) |
| 8.12 | Bài kiểm tra về Model Context Protocol | Quiz on Model Context Protocol | [`Đọc tiếng Việt`](./sections/08-model-context-protocol/12-quiz-on-model-context-protocol.vi.md) |

### Chương 9: Agent (9 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 9.1 | Tổng quan về Agents | Agents overview | [`Đọc tiếng Việt`](./sections/09-agents/01-agents-overview.vi.md) |
| 9.2 | Cài đặt Claude Code | Claude Code setup | [`Đọc tiếng Việt`](./sections/09-agents/02-claude-code-setup.vi.md) |
| 9.3 | Claude Code trong thực tế | Claude Code in action | [`Đọc tiếng Việt`](./sections/09-agents/03-claude-code-in-action.vi.md) |
| 9.4 | Mở rộng khả năng với MCP server | Enhancements with MCP servers | [`Đọc tiếng Việt`](./sections/09-agents/04-enhancements-with-mcp-servers.vi.md) |
| 9.5 | Chạy song song Claude Code | Parallelizing Claude Code | [`Đọc tiếng Việt`](./sections/09-agents/05-parallelizing-claude-code.vi.md) |
| 9.6 | Debug tự động | Automated debugging | [`Đọc tiếng Việt`](./sections/09-agents/06-automated-debugging.vi.md) |
| 9.7 | Computer Use | Computer Use | [`Đọc tiếng Việt`](./sections/09-agents/07-computer-use.vi.md) |
| 9.8 | Cách hoạt động của Computer Use | How Computer Use works | [`Đọc tiếng Việt`](./sections/09-agents/08-how-computer-use-works.vi.md) |
| 9.9 | Những phẩm chất của agent | Qualities of agents | [`Đọc tiếng Việt`](./sections/09-agents/09-qualities-of-agents.vi.md) |

### Chương 10: Bài kiểm tra cuối khóa (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 10.1 | Bài kiểm tra đánh giá cuối khóa | Final assessment quiz | [`Đọc tiếng Việt`](./sections/10-final-assessment/01-final-assessment-quiz.vi.md) |

### Chương 11: Tổng kết khóa học (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 11.1 | Tổng kết khóa học | Course wrap up | [`Đọc tiếng Việt`](./sections/11-wrap-up/01-course-wrap-up.vi.md) |
