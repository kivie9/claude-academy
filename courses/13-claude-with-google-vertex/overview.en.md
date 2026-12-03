# Claude on Google Cloud

- **Course URL:** https://anthropic.skilljar.com/claude-with-google-vertex
- **Category:** Claude API & Cloud Engineering
- **Extracted Content:** 13 sections · 93 lessons · 73 English SRT transcripts

> This comprehensive course covers the full spectrum of working with Anthropic models on Google Cloud

## About this course

This course covers using Claude models on Google Cloud. You'll implement core API features like streaming and tool use, build systematic prompt evaluation pipelines, understand RAG systems, and investigate agent architectures.

## Learning objectives

By the end of this course, you'll be able to:
- Set up and authenticate Claude through Vertex AI using the Anthropic SDK
- Select appropriate Claude models based on intelligence, speed, and cost trade-offs
- Write and systematically evaluate prompts using objective scoring metrics
- Implement tool calling for web search, file operations, and custom functionality
- Build RAG pipelines with text chunking, embeddings, and hybrid search
- Use advanced features like extended thinking, citations, and prompt caching
- Connect Claude to external services using MCP (Model Context Protocol)
- Design workflows for known task sequences and agents for flexible problem-solving

## Prerequisites

- Proficiency in Python programming

- Basic knowledge of handling JSON data

- A Google Cloud account with Vertex AI access

## Who this course is for

Devs who want to add AI features to their apps

## Complete Curriculum

### 1. Introduction (1 lessons)

- [1.1 Welcome to the course](./sections/01-introduction/01-welcome-to-the-course.en.md)

### 2. Anthropic overview (1 lessons)

- [2.1 Overview of Claude models](./sections/02-anthropic-overview/01-overview-of-claude-models.en.md)

### 3. Accessing Claude with the API (14 lessons)

- [3.1 Accessing the API](./sections/03-accessing-claude-with-the-api/01-accessing-the-api.en.md)
- [3.2 Vertex AI Setup](./sections/03-accessing-claude-with-the-api/02-vertex-ai-setup.en.md)
- [3.3 Making a request](./sections/03-accessing-claude-with-the-api/03-making-a-request.en.md)
- [3.4 Multi-turn conversations](./sections/03-accessing-claude-with-the-api/04-multi-turn-conversations.en.md)
- [3.5 Chat exercise](./sections/03-accessing-claude-with-the-api/05-chat-exercise.en.md)
- [3.6 System prompts](./sections/03-accessing-claude-with-the-api/06-system-prompts.en.md)
- [3.7 System prompts exercise](./sections/03-accessing-claude-with-the-api/07-system-prompts-exercise.en.md)
- [3.8 Temperature](./sections/03-accessing-claude-with-the-api/08-temperature.en.md)
- [3.9 Course satisfaction survey](./sections/03-accessing-claude-with-the-api/09-course-satisfaction-survey.en.md)
- [3.10 Response streaming](./sections/03-accessing-claude-with-the-api/10-response-streaming.en.md)
- [3.11 Controlling model output](./sections/03-accessing-claude-with-the-api/11-controlling-model-output.en.md)
- [3.12 Structured data](./sections/03-accessing-claude-with-the-api/12-structured-data.en.md)
- [3.13 Structured data exercise](./sections/03-accessing-claude-with-the-api/13-structured-data-exercise.en.md)
- [3.14 Quiz on accessing Claude with the API](./sections/03-accessing-claude-with-the-api/14-quiz-on-accessing-claude-with-the-api.en.md)

### 4. Prompt evaluation (8 lessons)

- [4.1 Prompt evaluation](./sections/04-prompt-evaluation/01-prompt-evaluation.en.md)
- [4.2 A typical eval workflow](./sections/04-prompt-evaluation/02-a-typical-eval-workflow.en.md)
- [4.3 Generating test datasets](./sections/04-prompt-evaluation/03-generating-test-datasets.en.md)
- [4.4 Running the eval](./sections/04-prompt-evaluation/04-running-the-eval.en.md)
- [4.5 Model based grading](./sections/04-prompt-evaluation/05-model-based-grading.en.md)
- [4.6 Code based grading](./sections/04-prompt-evaluation/06-code-based-grading.en.md)
- [4.7 Exercise on prompt evals](./sections/04-prompt-evaluation/07-exercise-on-prompt-evals.en.md)
- [4.8 Quiz on prompt evaluation](./sections/04-prompt-evaluation/08-quiz-on-prompt-evaluation.en.md)

### 5. Prompt engineering techniques (7 lessons)

- [5.1 Prompt engineering](./sections/05-prompt-engineering-techniques/01-prompt-engineering.en.md)
- [5.2 Being clear and direct](./sections/05-prompt-engineering-techniques/02-being-clear-and-direct.en.md)
- [5.3 Being specific](./sections/05-prompt-engineering-techniques/03-being-specific.en.md)
- [5.4 Structure with XML tags](./sections/05-prompt-engineering-techniques/04-structure-with-xml-tags.en.md)
- [5.5 Providing examples](./sections/05-prompt-engineering-techniques/05-providing-examples.en.md)
- [5.6 Exercise on prompting](./sections/05-prompt-engineering-techniques/06-exercise-on-prompting.en.md)
- [5.7 Quiz on prompt engineering techniques](./sections/05-prompt-engineering-techniques/07-quiz-on-prompt-engineering-techniques.en.md)

### 6. Tool use with Claude (14 lessons)

Extend Claude with custom tools and functions. Build apps with function calling, multi-turn tool interactions, batch tool calling, and leverage built-in utilities.

- [6.1 Introducing tool use](./sections/06-tool-use-with-claude/01-introducing-tool-use.en.md)
- [6.2 Project overview](./sections/06-tool-use-with-claude/02-project-overview.en.md)
- [6.3 Tool functions](./sections/06-tool-use-with-claude/03-tool-functions.en.md)
- [6.4 Tool schemas](./sections/06-tool-use-with-claude/04-tool-schemas.en.md)
- [6.5 Handling message blocks](./sections/06-tool-use-with-claude/05-handling-message-blocks.en.md)
- [6.6 Sending tool results](./sections/06-tool-use-with-claude/06-sending-tool-results.en.md)
- [6.7 Multi-turn conversations with tools](./sections/06-tool-use-with-claude/07-multi-turn-conversations-with-tools.en.md)
- [6.8 Implementing multiple turns](./sections/06-tool-use-with-claude/08-implementing-multiple-turns.en.md)
- [6.9 Using multiple tools](./sections/06-tool-use-with-claude/09-using-multiple-tools.en.md)
- [6.10 The batch tool](./sections/06-tool-use-with-claude/10-the-batch-tool.en.md)
- [6.11 Tools for structured data](./sections/06-tool-use-with-claude/11-tools-for-structured-data.en.md)
- [6.12 The text edit tool](./sections/06-tool-use-with-claude/12-the-text-edit-tool.en.md)
- [6.13 The web search tool](./sections/06-tool-use-with-claude/13-the-web-search-tool.en.md)
- [6.14 Quiz on tool use with Claude](./sections/06-tool-use-with-claude/14-quiz-on-tool-use-with-claude.en.md)

### 7. Retrieval Augmented Generation (10 lessons)

Implementation guide for production RAG systems. Covers text chunking, embeddings, hybrid search with BM25, multi-index architectures, reranking, and contextual retrieval.

- [7.1 Introducing Retrieval Augmented Generation](./sections/07-retrieval-augmented-generation/01-introducing-retrieval-augmented-generation.en.md)
- [7.2 Text chunking strategies](./sections/07-retrieval-augmented-generation/02-text-chunking-strategies.en.md)
- [7.3 Text embeddings](./sections/07-retrieval-augmented-generation/03-text-embeddings.en.md)
- [7.4 The full RAG flow](./sections/07-retrieval-augmented-generation/04-the-full-rag-flow.en.md)
- [7.5 Implementing the RAG flow](./sections/07-retrieval-augmented-generation/05-implementing-the-rag-flow.en.md)
- [7.6 BM25 lexical search](./sections/07-retrieval-augmented-generation/06-bm25-lexical-search.en.md)
- [7.7 A Multi-index RAG pipeline](./sections/07-retrieval-augmented-generation/07-a-multi-index-rag-pipeline.en.md)
- [7.8 Reranking results](./sections/07-retrieval-augmented-generation/08-reranking-results.en.md)
- [7.9 Contextual retrieval](./sections/07-retrieval-augmented-generation/09-contextual-retrieval.en.md)
- [7.10 Quiz on Retrieval Augmented Generation](./sections/07-retrieval-augmented-generation/10-quiz-on-retrieval-augmented-generation.en.md)

### 8. Features of Claude (8 lessons)

- [8.1 Extended thinking](./sections/08-features-of-claude/01-extended-thinking.en.md)
- [8.2 Image support](./sections/08-features-of-claude/02-image-support.en.md)
- [8.3 PDF support](./sections/08-features-of-claude/03-pdf-support.en.md)
- [8.4 Citations](./sections/08-features-of-claude/04-citations.en.md)
- [8.5 Prompt caching](./sections/08-features-of-claude/05-prompt-caching.en.md)
- [8.6 Rules of prompt caching](./sections/08-features-of-claude/06-rules-of-prompt-caching.en.md)
- [8.7 Prompt caching in action](./sections/08-features-of-claude/07-prompt-caching-in-action.en.md)
- [8.8 Quiz on features of Claude](./sections/08-features-of-claude/08-quiz-on-features-of-claude.en.md)

### 9. Model Context Protocol (12 lessons)

- [9.1 Introducing MCP](./sections/09-model-context-protocol/01-introducing-mcp.en.md)
- [9.2 MCP clients](./sections/09-model-context-protocol/02-mcp-clients.en.md)
- [9.3 Project setup](./sections/09-model-context-protocol/03-project-setup.en.md)
- [9.4 Defining tools with MCP](./sections/09-model-context-protocol/04-defining-tools-with-mcp.en.md)
- [9.5 The server inspector](./sections/09-model-context-protocol/05-the-server-inspector.en.md)
- [9.6 Implementing a client](./sections/09-model-context-protocol/06-implementing-a-client.en.md)
- [9.7 Defining resources](./sections/09-model-context-protocol/07-defining-resources.en.md)
- [9.8 Accessing resources](./sections/09-model-context-protocol/08-accessing-resources.en.md)
- [9.9 Defining prompts](./sections/09-model-context-protocol/09-defining-prompts.en.md)
- [9.10 Prompts in the client](./sections/09-model-context-protocol/10-prompts-in-the-client.en.md)
- [9.11 MCP review](./sections/09-model-context-protocol/11-mcp-review.en.md)
- [9.12 Quiz on Model Context Protocol](./sections/09-model-context-protocol/12-quiz-on-model-context-protocol.en.md)

### 10. Anthropic apps - Claude Code and computer use (8 lessons)

- [10.1 Anthropic apps](./sections/10-anthropic-apps-claude-code-and-computer-use/01-anthropic-apps.en.md)
- [10.2 Claude Code setup](./sections/10-anthropic-apps-claude-code-and-computer-use/02-claude-code-setup.en.md)
- [10.3 Claude Code in action](./sections/10-anthropic-apps-claude-code-and-computer-use/03-claude-code-in-action.en.md)
- [10.4 Enhancements with MCP servers](./sections/10-anthropic-apps-claude-code-and-computer-use/04-enhancements-with-mcp-servers.en.md)
- [10.5 Parallelizing Claude Code](./sections/10-anthropic-apps-claude-code-and-computer-use/05-parallelizing-claude-code.en.md)
- [10.6 Automated debugging](./sections/10-anthropic-apps-claude-code-and-computer-use/06-automated-debugging.en.md)
- [10.7 Computer use](./sections/10-anthropic-apps-claude-code-and-computer-use/07-computer-use.en.md)
- [10.8 How computer use works](./sections/10-anthropic-apps-claude-code-and-computer-use/08-how-computer-use-works.en.md)

### 11. Agents and workflows (8 lessons)

Architecture patterns for autonomous AI systems. Understand parallel execution, operation chaining, conditional routing, and effective debugging strategies.

- [11.1 Agents and workflows](./sections/11-agents-and-workflows/01-agents-and-workflows.en.md)
- [11.2 Parallelization workflows](./sections/11-agents-and-workflows/02-parallelization-workflows.en.md)
- [11.3 Chaining workflows](./sections/11-agents-and-workflows/03-chaining-workflows.en.md)
- [11.4 Routing workflows](./sections/11-agents-and-workflows/04-routing-workflows.en.md)
- [11.5 Agents and tools](./sections/11-agents-and-workflows/05-agents-and-tools.en.md)
- [11.6 Environment inspection](./sections/11-agents-and-workflows/06-environment-inspection.en.md)
- [11.7 Workflows vs agents](./sections/11-agents-and-workflows/07-workflows-vs-agents.en.md)
- [11.8 Quiz on agents and workflows](./sections/11-agents-and-workflows/08-quiz-on-agents-and-workflows.en.md)

### 12. Final assessment (1 lessons)

- [12.1 Final assessment quiz](./sections/12-final-assessment/01-final-assessment-quiz.en.md)

### 13. Wrapping up! (1 lessons)

- [13.1 Course Wrap Up](./sections/13-wrapping-up/01-course-wrap-up.en.md)
