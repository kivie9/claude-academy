# 3.1 — Accessing the API
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289151
- **Bản tiếng Anh nguyên gốc:** [`01-accessing-the-api.en.md`](./01-accessing-the-api.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building applications with Claude, understanding the complete request lifecycle helps you architect better systems and debug issues more effectively. Let's walk through what happens when a user sends a message to your AI-powered chat application.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Complete Request Flow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The journey from user input to AI response involves five distinct steps: Request to Server, Request to Vertex, Model Processing, Response to Server, and Response to Client. Each step plays a crucial role in delivering that "magical" response users expect.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why You Need a Server
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Never make API requests directly from client-side code. Here's why:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - API requests require secret credentials that must stay secure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Exposing credentials in client code makes them visible to anyone

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Your server acts as a secure intermediary between your app and Vertex

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Always route requests through your own server that you control and secure.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Making the API Request
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Your server communicates with Vertex using either Anthropic's SDKs or Google's official Vertex SDKs. Anthropic provides official SDKs for Python, TypeScript, Go, and Ruby.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Every request must include these key fields:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - API Key - Identifies your request to Anthropic

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Model - Name of the specific model to use

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Messages - List containing the user's input text

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Max Tokens - Limits how many tokens the model can generate

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The user's input gets placed inside a "user" message, which then goes into a list of messages sent to the API.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Inside Claude: Text Generation Process
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once Vertex receives your request, Claude processes it through four stages: Tokenization, Embedding, Contextualization, and Generation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Tokenization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude first breaks down the input text into smaller chunks called tokens. These can be whole words, parts of words, spaces, or symbols. For simplicity, think of each word as one token.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Embedding
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each token gets converted into an embedding - a long list of numbers that represents all possible meanings of that word. Think of embeddings as number-based definitions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Contextualization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Since words can have multiple meanings, Claude uses context to determine the right interpretation. The word "quantum" could refer to physics, computing, or just mean "very small" - context from surrounding words clarifies the intended meaning.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> During contextualization, each embedding gets adjusted based on its neighbors, highlighting the meaning that makes most sense given the context.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Generation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The contextualized embeddings pass through an output layer that produces probabilities for each possible next word. Claude doesn't always pick the highest probability word - it uses a mix of probability and randomness to create more natural, varied responses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After selecting a word, Claude adds it to the sequence and repeats the entire process for the next word.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When Generation Stops
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> After generating each token, Claude checks several conditions to decide whether to continue:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Max tokens reached - Has it hit the limit you specified?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Natural ending - Did it generate an end-of-sequence token?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Stop sequence - Did it encounter a predefined stop phrase?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The end-of-sequence token is a special signal (not visible text) that Claude uses to indicate it has reached a natural conclusion.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Response
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once generation completes, Vertex sends a response back to your server containing:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Message - The generated text

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Usage - Count of input and output tokens

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Stop Reason - Why the model stopped generating

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your server then forwards the generated text to your client application, where it appears in the chat interface.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Complete Picture
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This entire process - from user input through tokenization, embedding, contextualization, generation, and back to the user - happens in seconds. Understanding this flow helps you build more robust applications and troubleshoot issues when they arise.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key takeaway: always use a server as an intermediary, understand that text generation is an iterative process, and pay attention to the response metadata to monitor usage and understand model behavior.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
