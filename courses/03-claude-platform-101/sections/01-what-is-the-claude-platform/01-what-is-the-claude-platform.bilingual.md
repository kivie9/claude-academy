# 1.1 — What is the Claude Platform?
**Tiêu đề (VI):** Claude Platform là gì?
- **Khóa học:** Claude Platform 101 · **Chương 1:** What is the Claude Platform?
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486250
- **Bản tiếng Anh nguyên gốc:** [`01-what-is-the-claude-platform.en.md`](./01-what-is-the-claude-platform.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### What is the Claude Platform?
### Claude Platform là gì?

> **EN:**
> The **Claude Platform** is Anthropic's infrastructure for building with
> Claude programmatically. Instead of chatting with Claude in a browser, you
> send structured requests from your code and get structured responses back,
> with control over every detail: which model to use, how many tokens to
> spend, what tools Claude can use, and what system instructions it follows.

**VI:** **Claude Platform** là hạ tầng của Anthropic giúp bạn xây dựng ứng dụng tích hợp Claude bằng mã nguồn. Thay vì trò chuyện với Claude trên trình duyệt, bạn gửi các request có cấu trúc từ code và nhận về response có cấu trúc, đồng thời kiểm soát mọi chi tiết: chọn model nào, sử dụng bao nhiêu token, Claude được dùng những tool nào và tuân theo hướng dẫn hệ thống (system instruction) nào.

> **EN:**
> Concretely, the platform is made up of a few pieces:

**VI:** Cụ thể, nền tảng này bao gồm một số thành phần sau:

> **EN:**
> - A **REST API** you can call from any language

**VI:** - Một **REST API** bạn có thể gọi từ bất kỳ ngôn ngữ lập trình nào

> **EN:**
> - **SDKs** for different programming languages

**VI:** - Các **SDK** cho nhiều ngôn ngữ lập trình khác nhau

> **EN:**
> - **Command line interfaces**

**VI:** - **Giao diện dòng lệnh (CLI)**

> **EN:**
> - A **console** where you manage API keys, monitor usage, deploy managed agents, and test prompts

**VI:** - Một **console** (bảng điều khiển) nơi bạn quản lý API key, theo dõi mức sử dụng, triển khai managed agent và kiểm thử prompt

## The three layers of the platform
## Ba tầng của nền tảng

> **EN:**
> A useful way to picture the platform is as three layers stacked on top of each other.

**VI:** Một cách trực quan để hình dung nền tảng này là xem nó gồm ba tầng xếp chồng lên nhau.

> **EN:**
> - **Primitives** — the API building blocks tuned to Claude. This is the Messages API, tool use, files, web search, code execution, MCP servers, and skills. These are the pieces you actually call from your code.

**VI:** - **Primitives** (Thành phần nền tảng) — các khối xây dựng API được tinh chỉnh riêng cho Claude. Đây là Messages API, tool use, files, web search, code execution, MCP server và skill. Đây là những thành phần bạn sẽ trực tiếp gọi từ code của mình.

> **EN:**
> - **Infrastructure** — what you need to build and scale agentic systems past a prototype. Managed agents, retries, queues, observability — the plumbing that keeps things running when one Claude call becomes a thousand.

**VI:** - **Infrastructure** (Hạ tầng) — những gì bạn cần để xây dựng và mở rộng các hệ thống agentic vượt ra khỏi giai đoạn nguyên mẫu (prototype). Managed agent, cơ chế thử lại (retry), hàng đợi (queue), khả năng quan sát (observability) — lớp hạ tầng vận hành giúp hệ thống chạy ổn định khi một lượt gọi Claude tăng lên hàng nghìn lượt.

> **EN:**
> - **Controls** — the tools for running those systems in production, like dashboards and evals. These are the dials your team uses once it's live.

**VI:** - **Controls** (Kiểm soát) — các công cụ để vận hành hệ thống ở môi trường production, chẳng hạn như dashboard và eval. Đây là những công cụ điều chỉnh mà đội ngũ của bạn sử dụng khi hệ thống đã đi vào hoạt động thực tế.

![Diagram of the Claude Platform](https://academy.claude.com/assets/media/c0b387c11cfeb9623b40a5f857693c4bf88212403b7307cba592b040a3d351a6.png)

> **EN:**
> The shorthand: **build with primitives, scale on infrastructure, run with control.**

**VI:** Nói ngắn gọn: **xây dựng với primitives, mở rộng trên infrastructure, vận hành với control.**

> **EN:**
> You can see this structure reflected in the Claude Console itself — it's where the infrastructure and control layers live, with sections for building, managing agents, and analytics.

**VI:** Bạn có thể thấy cấu trúc này được thể hiện ngay trong Claude Console — đây là nơi đặt tầng infrastructure và control, với các mục dành cho việc xây dựng, quản lý agent và phân tích dữ liệu.

## A real example: drafting help desk replies
## Ví dụ thực tế: soạn thảo phản hồi hỗ trợ khách hàng

> **EN:**
> Say you manage a basic help desk app, and you've been asked to add a feature: draft a reply based on the contents of a ticket, following your team's tone and guidelines. You want to wire this up to a button in the UI.

**VI:** Giả sử bạn đang quản lý một ứng dụng help desk cơ bản và được yêu cầu bổ sung một tính năng: tự động soạn bản nháp câu trả lời dựa trên nội dung của ticket, tuân theo văn phong và hướng dẫn của đội ngũ. Bạn muốn gắn tính năng này vào một nút bấm trên giao diện người dùng (UI).

![A help desk app showing an open support ticket about a duplicate charge, with a Draft reply with Claude button above an empty reply box](https://academy.claude.com/assets/media/95d639f351882b6778e264a898638447582768595d77be27fa478e7f80e8a611.png)

> **EN:**
> This is a perfect use case for the **Messages API**. The flow looks like this:

**VI:** Đây là một trường hợp sử dụng lý tưởng cho **Messages API**. Luồng xử lý sẽ như sau:

> **EN:**
> - Define a client

**VI:** - Khởi tạo một client

> **EN:**
> - Retrieve the ticket the chat refers to

**VI:** - Lấy thông tin ticket mà cuộc trò chuyện đề cập đến

> **EN:**
> - Call `messages.create`

**VI:** - Gọi `messages.create`

> **EN:**
> - Return the response to the button to render

**VI:** - Trả response về cho nút bấm để hiển thị lên giao diện

```
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-haiku-4-5",   # Haiku: a good fit for a simple drafting task
    max_tokens=1024,
    system=TONE_AND_GUIDELINES,
    messages=[
        {"role": "user", "content": ticket_content}
    ],
)

draft = response.content
```

> **EN:**
> Each parameter does a specific job:

**VI:** Mỗi tham số đảm nhận một vai trò cụ thể:

> **EN:**
> - **model** — which model handles the request. Here that's **Haiku**, since drafting a reply is a simple task.

**VI:** - **model** — chỉ định model nào sẽ xử lý request. Ở đây là **Haiku**, vì soạn thảo câu trả lời là một tác vụ đơn giản.

> **EN:**
> - **max_tokens** — caps how long Claude's response can be.

**VI:** - **max_tokens** — giới hạn độ dài tối đa cho câu trả lời của Claude.

> **EN:**
> - **system** — the system prompt, where you define the role Claude plays. The relevant tone and guidelines go here.

**VI:** - **system** — system prompt, nơi bạn định nghĩa vai trò của Claude. Văn phong và các hướng dẫn liên quan sẽ được đặt tại đây.

> **EN:**
> - **messages** — an array of objects. The `user` role tells Claude this is user input; the ticket content goes there.

**VI:** - **messages** — một mảng các object. Role `user` báo cho Claude biết đây là đầu vào từ người dùng; nội dung ticket sẽ được đưa vào đây.

> **EN:**
> Then you retrieve the response and return it to the button to render. Done.

**VI:** Sau đó, bạn lấy response và trả về cho nút bấm để hiển thị. Thế là xong.

![The help desk app](https://academy.claude.com/assets/media/0d0ae20981f7f5d29a69c70fc35854a5063c0c58eb8f454ac2571eb77ef6e308.png)

## From "ask Claude a question" to "Claude is part of my product"
## Từ "hỏi Claude một câu" đến "Claude là một phần của sản phẩm"

> **EN:**
> Notice what happened in that example: you're not building a chatbot from scratch. You're adding Claude into a product that already exists, and the API is how you wire it in.

**VI:** Hãy để ý điều vừa diễn ra trong ví dụ trên: bạn không phải xây dựng một chatbot từ đầu. Bạn đang tích hợp Claude vào một sản phẩm sẵn có, và API chính là cầu nối giúp bạn làm điều đó.

> **EN:**
> That's the core idea. The Claude Platform is your API-level access to Claude's models, tools, and infrastructure. It's how you go from *ask Claude a question* to *Claude is part of my product*.

**VI:** Đó chính là ý tưởng cốt lõi. Claude Platform là cánh cổng truy cập ở cấp độ API vào các model, tool và hạ tầng của Claude. Đây là cách bạn chuyển từ *hỏi Claude một câu* sang *biến Claude thành một phần của sản phẩm*.

> **EN:**
> And when your product needs agents, the platform doesn't just hand you the model. With **managed agents**, it runs them for you.

**VI:** Và khi sản phẩm của bạn cần đến agent, nền tảng không chỉ cung cấp model. Với **managed agents**, nền tảng sẽ trực tiếp vận hành các agent đó cho bạn.

## Recap
## Tóm tắt

> **EN:**
> - The Claude Platform is Anthropic's infrastructure for building with Claude programmatically: a REST API, SDKs, CLIs, and a console for keys, usage, managed agents, and prompt testing.

**VI:** - Claude Platform là hạ tầng của Anthropic giúp xây dựng ứng dụng với Claude bằng mã nguồn: bao gồm REST API, các SDK, CLI và một console để quản lý API key, theo dõi mức sử dụng, vận hành managed agent và kiểm thử prompt.

> **EN:**
> - Think of it as three layers: **primitives** (Messages API, tool use, files, web search, code execution, MCP servers, skills), **infrastructure** (managed agents, retries, queues, observability), and **controls** (dashboards, evals).

**VI:** - Hãy hình dung nền tảng gồm ba tầng: **primitives** (Messages API, tool use, files, web search, code execution, MCP server, skill), **infrastructure** (managed agent, retry, queue, observability) và **controls** (dashboard, eval).

> **EN:**
> - The shorthand: build with primitives, scale on infrastructure, run with control.

**VI:** - Nói ngắn gọn: xây dựng với primitives, mở rộng trên infrastructure, vận hành với control.

> **EN:**
> - A single `messages.create` call gives you full control over the model, response length, system prompt, and user input — enough to wire Claude into an existing feature like drafting help desk replies.

**VI:** - Chỉ một lần gọi `messages.create` đã cho bạn toàn quyền kiểm soát model, độ dài phản hồi, system prompt và đầu vào của người dùng — đủ để tích hợp Claude vào một tính năng sẵn có như soạn thảo phản hồi hỗ trợ khách hàng.

> **EN:**
> - The platform takes you from asking Claude questions to making Claude part of your product — and with managed agents, it can run your agents for you.

**VI:** - Nền tảng đưa bạn từ việc chỉ đặt câu hỏi cho Claude tiến tới việc biến Claude thành một phần trong sản phẩm của mình — và với managed agents, nền tảng còn có thể trực tiếp vận hành các agent thay cho bạn.
