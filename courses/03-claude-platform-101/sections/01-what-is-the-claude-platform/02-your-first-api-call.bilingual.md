# 1.2 — Your first API call
**Tiêu đề (VI):** Lệnh gọi API đầu tiên của bạn
- **Khóa học:** Claude Platform 101 · **Chương 1:** What is the Claude Platform?
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486251
- **Bản tiếng Anh nguyên gốc:** [`02-your-first-api-call.en.md`](./02-your-first-api-call.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Your first API call
### Lệnh gọi API đầu tiên của bạn

> **EN:**
> Saying hi to Claude might warm your heart, but it's not really useful. In
> this lesson we'll send Claude something real and get structured insight
> back — in just under 20 lines of code.

**VI:** Chào hỏi Claude nghe thì vui đấy, nhưng chẳng giúp ích được nhiều. Trong bài học này, chúng ta sẽ gửi cho Claude một tác vụ thực tế và nhận về phân tích có cấu trúc — chỉ với chưa đầy 20 dòng code.

## Get set up
## Thiết lập ban đầu

> **EN:**
> First, grab an **API key** from platform.claude.com. Before your first API call, check that you have credit on the [Billing page](https://platform.claude.com/settings/billing) in the Claude Console. If you have none, add credit there.

**VI:** Đầu tiên, hãy lấy một **API key** từ platform.claude.com. Trước khi thực hiện lệnh gọi API đầu tiên, hãy kiểm tra xem bạn đã có số dư (credit) trên [trang Billing](https://platform.claude.com/settings/billing) trong Claude Console chưa. Nếu chưa có, hãy nạp thêm credit tại đó.

![The Claude Console dialog showing a newly created API key with a Copy key button and a warning that the key won](https://academy.claude.com/assets/media/a2c759d789a3f677d109348d41c475d48fbd003d445582291e6d1e3d6fbba28c.png)

> **EN:**
> Take the API key and store it in a `.env.local` file so it stays out of your version control. Hardcoding keys in source files is how they end up leaked on GitHub — keep them in environment files instead.

**VI:** Lấy API key đó và lưu vào file `.env.local` để tránh đưa nhầm vào hệ thống quản lý phiên bản (version control). Việc viết cứng (hardcode) key trực tiếp trong file mã nguồn rất dễ khiến chúng bị lộ lên GitHub — thay vào đó, hãy luôn lưu chúng trong các file biến môi trường.

> **EN:**
> Next, install the SDK:

**VI:** Tiếp theo, hãy cài đặt SDK:

> **EN:**
> `npm install @anthropic-ai/sdk`

**VI:** `npm install @anthropic-ai/sdk`

## The anatomy of a request
## Cấu trúc của một request

> **EN:**
> Every API call goes through the **`messages.create`** function. You specify three things:

**VI:** Mọi lệnh gọi API đều đi qua hàm **`messages.create`**. Bạn cần chỉ định ba thành phần:

> **EN:**
> - A **model** — which Claude model handles the request

**VI:** - Một **model** — model Claude nào sẽ xử lý request

> **EN:**
> - A **max tokens limit** — a cap on how long the response can be

**VI:** - Một **giới hạn max tokens** — mức trần quy định độ dài tối đa của phản hồi

> **EN:**
> - A list of **messages** — objects with either `user` or `assistant` roles, structured similarly to how you'd have a conversation with Claude elsewhere

**VI:** - Một danh sách **messages** — các object mang vai trò `user` hoặc `assistant`, có cấu trúc tương tự như cách bạn trò chuyện với Claude ở những nơi khác

> **EN:**
> Here's what that looks like in its most basic form:

**VI:** Dưới đây là dạng cơ bản nhất của cấu trúc đó:

```
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const msg = await client.messages.create({
  model: "claude-sonnet-5",
  max_tokens: 2048,
  messages: [{
    role: "user",
    content: "Hello, Claude",
  }],
});
```

## A real example: reviewing buggy code
## Ví dụ thực tế: review đoạn code bị lỗi

> **EN:**
> Let's give Claude something a little more interesting than "hello." We'll point it at some buggy code and ask for a review. Here's the whole thing — one file, about 20 lines of code:

**VI:** Hãy gửi cho Claude thứ gì đó thú vị hơn câu chào "hello". Chúng ta sẽ đưa cho Claude một đoạn code có lỗi và yêu cầu review. Toàn bộ ví dụ chỉ gói gọn trong một file, khoảng 20 dòng code:

```
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const buggyCode = `
function add(a, b) {
  return a - b;
}
`;

const response = await client.messages.create({
  model: "claude-sonnet-5",
  max_tokens: 2048,
  system: "You are a terse senior code reviewer. Give feedback in one paragraph.",
  messages: [
    { role: "user", content: `Review this code:\n${buggyCode}` },
  ],
});

for (const block of response.content) {
  if (block.type === "text") {
    console.log(block.text);
  }
}
```

> **EN:**
> Two things to notice here:

**VI:** Có hai điểm cần lưu ý ở đây:

> **EN:**
> - The **`system`** prompt is where you shape the persona. I want a terse senior reviewer, not a chatty one — so I just say that.

**VI:** - **`system`** prompt là nơi bạn định hình vai trò (persona) cho Claude. Tôi muốn một senior reviewer súc tích, không dài dòng — nên tôi chỉ cần mô tả đúng như vậy.

> **EN:**
> - The **`message.content`** in the response is an **array of blocks**, not a string. For a basic text reply there's usually just one block of type `text`, but Claude can return multiple blocks — text, tool calls, thinking — so we always loop and check the type.

**VI:** - **`message.content`** trong phản hồi là một **mảng các block** (array of blocks), chứ không phải một chuỗi (string). Với câu trả lời văn bản thông thường, thường chỉ có một block mang type `text`, nhưng Claude có thể trả về nhiều block khác nhau — như text, tool calls, thinking — vì vậy chúng ta luôn cần duyệt qua mảng và kiểm tra type.

> **EN:**
> Run it, and Claude spots that `add` is subtracting and tells you in one paragraph. That's it. That's the whole API call.

**VI:** Hãy chạy thử, Claude sẽ phát hiện ra hàm `add` đang thực hiện phép trừ và giải thích cho bạn chỉ trong một đoạn ngắn. Thế là xong — đó là toàn bộ một lệnh gọi API.

![Terminal output from running the script: Claude responds that the function is named add but uses subtraction, and suggests changing return a - b to return a + b](https://academy.claude.com/assets/media/dce7c9afcff7179ab8479e35af39099e6f199f94e09ac965b1d5e814e80cf428.png)

## From script to product
## Từ script đến sản phẩm thực tế

> **EN:**
> In a real product, this same `messages.create` shape is the engine behind something like a summarize endpoint. Pull a meeting transcript out of the database, hand it to Claude with a system prompt that says "extract insights and risks," save the result back on the row, and return it to the UI. It's the same call — just wrapped in a route handler.

**VI:** Trong một sản phẩm thực tế, chính cấu trúc `messages.create` này là phần lõi đứng sau những tính năng như endpoint tóm tắt nội dung. Bạn lấy bản ghi cuộc họp từ cơ sở dữ liệu, đưa cho Claude kèm theo system prompt yêu cầu "trích xuất các điểm chính và rủi ro", lưu kết quả ngược lại vào bản ghi đó rồi trả về cho UI. Vẫn là cùng một lệnh gọi như vậy — chỉ được bọc bên trong một route handler.

![A meetings dashboard in a demo web app listing recorded project meetings, each with a transcript preview and a Generate summary button powered by the same API call](https://academy.claude.com/assets/media/4d065f9ff24a1b89c8e1c60748cec11485c48c40ac6134b1df0bd2de8f7ea429.png)

## Recap
## Tóm tắt

> **EN:**
> - Your first API call is a **`messages.create`** function with a **model**, a **token limit**, and **messages**.

**VI:** - Lệnh gọi API đầu tiên của bạn là hàm **`messages.create`** với **model**, **giới hạn token** và **messages**.

> **EN:**
> - Store your API key in a `.env.local` file to keep it out of version control.

**VI:** - Lưu API key trong file `.env.local` để không đưa nhầm vào hệ thống quản lý phiên bản.

> **EN:**
> - Add a **system prompt** to shape Claude's behavior.

**VI:** - Thêm **system prompt** để định hình hành vi của Claude.

> **EN:**
> - The response `content` is an array of blocks — loop and check each block's `type`.

**VI:** - Trường `content` trong phản hồi là một mảng các block — hãy duyệt qua mảng và kiểm tra `type` của từng block.

> **EN:**
> - From here, everything builds on this pattern.

**VI:** - Từ đây, mọi thứ đều được xây dựng dựa trên khuôn mẫu này.
