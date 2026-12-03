# Claude with Amazon Bedrock

- **Course URL:** https://anthropic.skilljar.com/claude-in-amazon-bedrock
- **Category:** Claude API & Cloud Engineering
- **Extracted Content:** 11 sections · 83 lessons · 73 English SRT transcripts

> This comprehensive course covers the full spectrum of working with Anthropic models using Amazon Bedrock

## About this course

This course covers using Claude models through AWS Bedrock API, from basic requests through advanced agent implementations. You'll learn to make API calls, implement tool use, build RAG pipelines, work with MCP servers, and leverage features like Claude Code and computer use for automation.

## Learning objectives

By the end of this course, you'll be able to:
- Make requests to Claude models via AWS Bedrock using boto3
- Implement multi-turn conversations, streaming responses, and structured data extraction
- Build and evaluate prompts using automated testing pipelines with objective scoring
- Create custom tools and handle multi-step tool execution workflows
- Design RAG systems with text chunking, embeddings, and hybrid search (semantic + BM25)
- Connect Claude to external services using MCP (Model Context Protocol) servers
- Use Claude Code for automated development workflows and parallelized task execution
- Configure and optimize features like prompt caching, extended thinking, and image processing
- Implement computer use for automated testing and UI interaction

## Prerequisites

- Proficiency in Python programming

- Basic knowledge of handling JSON data

- AWS account with Bedrock access

## Who this course is for

Devs who want to add AI features to their apps

## Complete Curriculum

### 1. Course introduction (2 lessons)

- [1.1 Introduction to the course](./sections/01-course-introduction/01-introduction-to-the-course.en.md)
- [1.2 Overview of Claude Models](./sections/01-course-introduction/02-overview-of-claude-models.en.md)

### 2. Working with the API (12 lessons)

- [2.1 Accessing the API](./sections/02-working-with-the-api/01-accessing-the-api.en.md)
- [2.2 Making a request](./sections/02-working-with-the-api/02-making-a-request.en.md)
- [2.3 Multi-Turn conversations](./sections/02-working-with-the-api/03-multi-turn-conversations.en.md)
- [2.4 Chat bot exercise](./sections/02-working-with-the-api/04-chat-bot-exercise.en.md)
- [2.5 System prompts](./sections/02-working-with-the-api/05-system-prompts.en.md)
- [2.6 System prompt exercise](./sections/02-working-with-the-api/06-system-prompt-exercise.en.md)
- [2.7 Temperature](./sections/02-working-with-the-api/07-temperature.en.md)
- [2.8 Streaming](./sections/02-working-with-the-api/08-streaming.en.md)
- [2.9 Controlling model output](./sections/02-working-with-the-api/09-controlling-model-output.en.md)
- [2.10 Structured data](./sections/02-working-with-the-api/10-structured-data.en.md)
- [2.11 Structured data exercise](./sections/02-working-with-the-api/11-structured-data-exercise.en.md)
- [2.12 Quiz on working with the API](./sections/02-working-with-the-api/12-quiz-on-working-with-the-api.en.md)

### 3. Prompt evaluations (8 lessons)

- [3.1 Prompt evaluation](./sections/03-prompt-evaluations/01-prompt-evaluation.en.md)
- [3.2 A typical eval workflow](./sections/03-prompt-evaluations/02-a-typical-eval-workflow.en.md)
- [3.3 Generating test datasets](./sections/03-prompt-evaluations/03-generating-test-datasets.en.md)
- [3.4 Running the eval](./sections/03-prompt-evaluations/04-running-the-eval.en.md)
- [3.5 Model based grading](./sections/03-prompt-evaluations/05-model-based-grading.en.md)
- [3.6 Code based grading](./sections/03-prompt-evaluations/06-code-based-grading.en.md)
- [3.7 Exercise on prompt evals](./sections/03-prompt-evaluations/07-exercise-on-prompt-evals.en.md)
- [3.8 Quiz on prompt evaluations](./sections/03-prompt-evaluations/08-quiz-on-prompt-evaluations.en.md)

### 4. Prompt engineering (7 lessons)

- [4.1 Prompt engineering](./sections/04-prompt-engineering/01-prompt-engineering.en.md)
- [4.2 Being clear and direct](./sections/04-prompt-engineering/02-being-clear-and-direct.en.md)
- [4.3 Being specific](./sections/04-prompt-engineering/03-being-specific.en.md)
- [4.4 Structure with XML tags](./sections/04-prompt-engineering/04-structure-with-xml-tags.en.md)
- [4.5 Providing examples](./sections/04-prompt-engineering/05-providing-examples.en.md)
- [4.6 Exercise on prompting](./sections/04-prompt-engineering/06-exercise-on-prompting.en.md)
- [4.7 Quiz on prompt engineering](./sections/04-prompt-engineering/07-quiz-on-prompt-engineering.en.md)

### 5. Tool use (13 lessons)

- [5.1 Introducing tool use](./sections/05-tool-use/01-introducing-tool-use.en.md)
- [5.2 Tool functions](./sections/05-tool-use/02-tool-functions.en.md)
- [5.3 JSON Schema for tools](./sections/05-tool-use/03-json-schema-for-tools.en.md)
- [5.4 Handling tool use responses](./sections/05-tool-use/04-handling-tool-use-responses.en.md)
- [5.5 Running tool functions](./sections/05-tool-use/05-running-tool-functions.en.md)
- [5.6 Sending tool results](./sections/05-tool-use/06-sending-tool-results.en.md)
- [5.7 Multi-Turn conversations with tools](./sections/05-tool-use/07-multi-turn-conversations-with-tools.en.md)
- [5.8 Adding multiple tools](./sections/05-tool-use/08-adding-multiple-tools.en.md)
- [5.9 Batch tool use](./sections/05-tool-use/09-batch-tool-use.en.md)
- [5.10 Structured data with tools](./sections/05-tool-use/10-structured-data-with-tools.en.md)
- [5.11 Flexible tool extraction](./sections/05-tool-use/11-flexible-tool-extraction.en.md)
- [5.12 The text editor tool](./sections/05-tool-use/12-the-text-editor-tool.en.md)
- [5.13 Quiz on tool use](./sections/05-tool-use/13-quiz-on-tool-use.en.md)

### 6. Retrieval Augmented Generation (10 lessons)

Implementation guide for production RAG systems. Covers text chunking, embeddings, hybrid search with BM25, multi-index architectures, reranking, and contextual retrieval.

- [6.1 Introducing Retrieval Augmented Generation](./sections/06-retrieval-augmented-generation/01-introducing-retrieval-augmented-generation.en.md)
- [6.2 Text chunking strategies](./sections/06-retrieval-augmented-generation/02-text-chunking-strategies.en.md)
- [6.3 Text embeddings](./sections/06-retrieval-augmented-generation/03-text-embeddings.en.md)
- [6.4 The full RAG flow](./sections/06-retrieval-augmented-generation/04-the-full-rag-flow.en.md)
- [6.5 Implementing the RAG flow](./sections/06-retrieval-augmented-generation/05-implementing-the-rag-flow.en.md)
- [6.6 BM25 lexical search](./sections/06-retrieval-augmented-generation/06-bm25-lexical-search.en.md)
- [6.7 A multi-search RAG pipeline](./sections/06-retrieval-augmented-generation/07-a-multi-search-rag-pipeline.en.md)
- [6.8 Reranking results](./sections/06-retrieval-augmented-generation/08-reranking-results.en.md)
- [6.9 Contextual retrieval](./sections/06-retrieval-augmented-generation/09-contextual-retrieval.en.md)
- [6.10 Quiz on Retrieval Augmented Generation](./sections/06-retrieval-augmented-generation/10-quiz-on-retrieval-augmented-generation.en.md)

### 7. Features of Claude (8 lessons)

- [7.1 Extended thinking](./sections/07-features-of-claude/01-extended-thinking.en.md)
- [7.2 Image support](./sections/07-features-of-claude/02-image-support.en.md)
- [7.3 PDF support](./sections/07-features-of-claude/03-pdf-support.en.md)
- [7.4 Citations](./sections/07-features-of-claude/04-citations.en.md)
- [7.5 Prompt caching](./sections/07-features-of-claude/05-prompt-caching.en.md)
- [7.6 Rules of prompt caching](./sections/07-features-of-claude/06-rules-of-prompt-caching.en.md)
- [7.7 Prompt caching in action](./sections/07-features-of-claude/07-prompt-caching-in-action.en.md)
- [7.8 Quiz on features of Claude](./sections/07-features-of-claude/08-quiz-on-features-of-claude.en.md)

### 8. Model Context Protocol (12 lessons)

- [8.1 Introducing MCP](./sections/08-model-context-protocol/01-introducing-mcp.en.md)
- [8.2 MCP clients](./sections/08-model-context-protocol/02-mcp-clients.en.md)
- [8.3 Project setup](./sections/08-model-context-protocol/03-project-setup.en.md)
- [8.4 Defining tools with MCP](./sections/08-model-context-protocol/04-defining-tools-with-mcp.en.md)
- [8.5 The server inspector](./sections/08-model-context-protocol/05-the-server-inspector.en.md)
- [8.6 Implementing a client](./sections/08-model-context-protocol/06-implementing-a-client.en.md)
- [8.7 Defining resources](./sections/08-model-context-protocol/07-defining-resources.en.md)
- [8.8 Accessing resources](./sections/08-model-context-protocol/08-accessing-resources.en.md)
- [8.9 Defining prompts](./sections/08-model-context-protocol/09-defining-prompts.en.md)
- [8.10 Prompts in the client](./sections/08-model-context-protocol/10-prompts-in-the-client.en.md)
- [8.11 MCP review](./sections/08-model-context-protocol/11-mcp-review.en.md)
- [8.12 Quiz on Model Context Protocol](./sections/08-model-context-protocol/12-quiz-on-model-context-protocol.en.md)

### 9. Agents (9 lessons)

- [9.1 Agents overview](./sections/09-agents/01-agents-overview.en.md)
- [9.2 Claude Code setup](./sections/09-agents/02-claude-code-setup.en.md)
- [9.3 Claude Code in action](./sections/09-agents/03-claude-code-in-action.en.md)
- [9.4 Enhancements with MCP servers](./sections/09-agents/04-enhancements-with-mcp-servers.en.md)
- [9.5 Parallelizing Claude Code](./sections/09-agents/05-parallelizing-claude-code.en.md)
- [9.6 Automated debugging](./sections/09-agents/06-automated-debugging.en.md)
- [9.7 Computer Use](./sections/09-agents/07-computer-use.en.md)
- [9.8 How Computer Use works](./sections/09-agents/08-how-computer-use-works.en.md)
- [9.9 Qualities of agents](./sections/09-agents/09-qualities-of-agents.en.md)

### 10. Final assessment (1 lessons)

- [10.1 Final assessment quiz](./sections/10-final-assessment/01-final-assessment-quiz.en.md)

### 11. Wrap up (1 lessons)

- [11.1 Course wrap up](./sections/11-wrap-up/01-course-wrap-up.en.md)
