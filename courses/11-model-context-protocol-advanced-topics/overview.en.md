# Model Context Protocol: Advanced Topics

- **Course URL:** https://anthropic.skilljar.com/model-context-protocol-advanced-topics
- **Category:** Model Context Protocol (MCP)
- **Extracted Content:** 4 sections · 15 lessons

> Deep dive into MCP's advanced features including sampling, notifications, and transport implementations

## About this course

This course covers the technical implementation of MCP servers and clients, from basic message passing to production deployment strategies. You'll learn how MCP enables language models like Claude to interact with external tools and data sources through standardized protocols, transports, and message formats.

## Learning objectives

By the end of this course, you'll be able to:
- Implement MCP servers with tool functions, logging, and progress notifications
- Handle bidirectional communication between MCP clients and servers
- Configure file system access using the roots permission model
- Work with both stdio and HTTP transports for local and remote deployments
- Implement sampling callbacks to enable server-initiated LLM requests
- Debug message flows using JSON-RPC message types
- Deploy scalable MCP servers using stateless HTTP configurations
- Troubleshoot common issues when transitioning from development to production

## Prerequisites

- Basic understanding of MCP servers and clients

- Familiarity with async programming patterns

## Who this course is for

Engineers building production MCP servers who need to understand the protocol's advanced capabilities

## Complete Curriculum

### 1. Introduction (1 lessons)

- [1.1 Let's get started!](./sections/01-introduction/01-let-s-get-started.en.md)

### 2. Core MCP features (7 lessons)

Learn the advanced features that make MCP servers more powerful. Covers sampling to offload AI costs to clients, implementing progress notifications for better UX, and using roots to safely handle file access.

- [2.1 Sampling](./sections/02-core-mcp-features/01-sampling.en.md)
- [2.2 Sampling walkthrough](./sections/02-core-mcp-features/02-sampling-walkthrough.en.md)
- [2.3 Log and progress notifications](./sections/02-core-mcp-features/03-log-and-progress-notifications.en.md)
- [2.4 Notifications walkthrough](./sections/02-core-mcp-features/04-notifications-walkthrough.en.md)
- [2.5 Roots](./sections/02-core-mcp-features/05-roots.en.md)
- [2.6 Roots walkthrough](./sections/02-core-mcp-features/06-roots-walkthrough.en.md)
- [2.7 Survey](./sections/02-core-mcp-features/07-survey.en.md)

### 3. Transports and communication (5 lessons)

Understand how MCP messages flow between clients and servers. Explores the JSON message protocol, STDIO transport for local development, and the complexities of StreamableHTTP including when to sacrifice features for scalability.

- [3.1 JSON message types](./sections/03-transports-and-communication/01-json-message-types.en.md)
- [3.2 The STDIO transport](./sections/03-transports-and-communication/02-the-stdio-transport.en.md)
- [3.3 The StreamableHTTP transport](./sections/03-transports-and-communication/03-the-streamablehttp-transport.en.md)
- [3.4 StreamableHTTP in depth](./sections/03-transports-and-communication/04-streamablehttp-in-depth.en.md)
- [3.5 State and the StreamableHTTP transport](./sections/03-transports-and-communication/05-state-and-the-streamablehttp-transport.en.md)

### 4. Assessment and next steps (2 lessons)

- [4.1 Assessment on MCP concepts](./sections/04-assessment-and-next-steps/01-assessment-on-mcp-concepts.en.md)
- [4.2 Wrapping up](./sections/04-assessment-and-next-steps/02-wrapping-up.en.md)
