# Model Context Protocol: Advanced Topics
**Tên tiếng Việt:** *(Chưa dịch — điền tiêu đề tiếng Việt tại đây)*

- **Link khóa học gốc:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics
- **Nhóm chủ đề:** Model Context Protocol (MCP)
- **Đã tải về:** **4 chương · 15 bài học đầy đủ**
- **Theo dõi tiến độ:** [`syllabus.md`](./syllabus.md)

---

## Summary / Tóm tắt

> **EN:** Deep dive into MCP's advanced features including sampling, notifications, and transport implementations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## About this course / Giới thiệu khóa học

> **EN:** This course covers the technical implementation of MCP servers and clients, from basic message passing to production deployment strategies. You'll learn how MCP enables language models like Claude to interact with external tools and data sources through standardized protocols, transports, and message formats.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Learning objectives / Mục tiêu học tập

> **EN:** By the end of this course, you'll be able to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Implement MCP servers with tool functions, logging, and progress notifications

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Handle bidirectional communication between MCP clients and servers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Configure file system access using the roots permission model

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Work with both stdio and HTTP transports for local and remote deployments

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Implement sampling callbacks to enable server-initiated LLM requests

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Debug message flows using JSON-RPC message types

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Deploy scalable MCP servers using stateless HTTP configurations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Troubleshoot common issues when transitioning from development to production

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prerequisites / Yêu cầu đầu vào

> **EN:** Basic understanding of MCP servers and clients

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:** Familiarity with async programming patterns

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Who this course is for / Đối tượng học viên

> **EN:** Engineers building production MCP servers who need to understand the protocol's advanced capabilities

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Complete Curriculum / Danh sách bài học chi tiết

### Chương 1: Introduction (1 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 1.1 | Let's get started! | *(Chưa dịch)* | [`Mở bài học`](./sections/01-introduction/01-let-s-get-started.bilingual.md) |

### Chương 2: Core MCP features (7 bài)
**Tên chương (VI):** *(Chưa dịch)*

> **EN:** Learn the advanced features that make MCP servers more powerful. Covers sampling to offload AI costs to clients, implementing progress notifications for better UX, and using roots to safely handle file access.

**VI:** *(Nhập bản dịch mô tả chương tại đây)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 2.1 | Sampling | *(Chưa dịch)* | [`Mở bài học`](./sections/02-core-mcp-features/01-sampling.bilingual.md) |
| 2.2 | Sampling walkthrough | *(Chưa dịch)* | [`Mở bài học`](./sections/02-core-mcp-features/02-sampling-walkthrough.bilingual.md) |
| 2.3 | Log and progress notifications | *(Chưa dịch)* | [`Mở bài học`](./sections/02-core-mcp-features/03-log-and-progress-notifications.bilingual.md) |
| 2.4 | Notifications walkthrough | *(Chưa dịch)* | [`Mở bài học`](./sections/02-core-mcp-features/04-notifications-walkthrough.bilingual.md) |
| 2.5 | Roots | *(Chưa dịch)* | [`Mở bài học`](./sections/02-core-mcp-features/05-roots.bilingual.md) |
| 2.6 | Roots walkthrough | *(Chưa dịch)* | [`Mở bài học`](./sections/02-core-mcp-features/06-roots-walkthrough.bilingual.md) |
| 2.7 | Survey | *(Chưa dịch)* | [`Mở bài học`](./sections/02-core-mcp-features/07-survey.bilingual.md) |

### Chương 3: Transports and communication (5 bài)
**Tên chương (VI):** *(Chưa dịch)*

> **EN:** Understand how MCP messages flow between clients and servers. Explores the JSON message protocol, STDIO transport for local development, and the complexities of StreamableHTTP including when to sacrifice features for scalability.

**VI:** *(Nhập bản dịch mô tả chương tại đây)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 3.1 | JSON message types | *(Chưa dịch)* | [`Mở bài học`](./sections/03-transports-and-communication/01-json-message-types.bilingual.md) |
| 3.2 | The STDIO transport | *(Chưa dịch)* | [`Mở bài học`](./sections/03-transports-and-communication/02-the-stdio-transport.bilingual.md) |
| 3.3 | The StreamableHTTP transport | *(Chưa dịch)* | [`Mở bài học`](./sections/03-transports-and-communication/03-the-streamablehttp-transport.bilingual.md) |
| 3.4 | StreamableHTTP in depth | *(Chưa dịch)* | [`Mở bài học`](./sections/03-transports-and-communication/04-streamablehttp-in-depth.bilingual.md) |
| 3.5 | State and the StreamableHTTP transport | *(Chưa dịch)* | [`Mở bài học`](./sections/03-transports-and-communication/05-state-and-the-streamablehttp-transport.bilingual.md) |

### Chương 4: Assessment and next steps (2 bài)
**Tên chương (VI):** *(Chưa dịch)*

| # | Bài học (EN) | Bản dịch tên bài (VI) | Học Song ngữ |
|---|---|---|---|
| 4.1 | Assessment on MCP concepts | *(Chưa dịch)* | [`Mở bài học`](./sections/04-assessment-and-next-steps/01-assessment-on-mcp-concepts.bilingual.md) |
| 4.2 | Wrapping up | *(Chưa dịch)* | [`Mở bài học`](./sections/04-assessment-and-next-steps/02-wrapping-up.bilingual.md) |
