# 5.1 — Building with Claude Code
**Tiêu đề (VI):** Xây dựng với Claude Code
- **Khóa học:** Claude Platform 101 · **Chương 5:** Building with Claude Code
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486266
- **Bản tiếng Anh nguyên gốc:** [`01-building-with-claude-code.en.md`](./01-building-with-claude-code.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### Building with Claude Code
### Xây dựng với Claude Code

> **EN:**
> Writing code that calls the Claude API by hand works fine, but there's an
> even faster path: have Claude write it for you. In this lesson, we'll use
> **Claude Code** to fill in an API integration from a stubbed-out
> file — using the same primitives you've learned throughout this course.

**VI:** Viết code gọi Claude API thủ công cũng ổn, nhưng có một cách nhanh hơn nữa: để Claude viết giúp bạn. Trong bài học này, chúng ta sẽ dùng **Claude Code** để hoàn thiện phần tích hợp API từ một file đã dựng sẵn stub — sử dụng đúng những thành phần cốt lõi (primitives) mà bạn đã học xuyên suốt khóa học này.

## Starting from a stub
## Bắt đầu từ một stub

> **EN:**
> The project is simple: a TypeScript file that gets weather. It contains two stubs:

**VI:** Dự án này rất đơn giản: một file TypeScript lấy thông tin thời tiết, gồm hai stub:

> **EN:**
> - **getWeather** — accepts a city and returns the temperature and conditions.

**VI:** - **getWeather** — nhận vào tên thành phố và trả về nhiệt độ cùng điều kiện thời tiết.

> **EN:**
> - **run** — a function that should use the **tool runner** and the Claude TypeScript SDK.

**VI:** - **run** — hàm cần sử dụng **tool runner** và Claude TypeScript SDK.

> **EN:**
> The tool runner is the piece that handles tool calling and the agent loop for you, so you don't have to wire that up manually.

**VI:** Tool runner là thành phần xử lý việc gọi tool (tool calling) và vòng lặp agent (agent loop) thay cho bạn, giúp bạn không phải tự kết nối thủ công.

## The Claude API skill
## Skill Claude API

> **EN:**
> Claude Code comes with a built-in skill called **Claude API**. You can invoke it directly with `/claude-api`, or Claude Code will invoke it automatically when it detects that you're using the TypeScript SDK.

**VI:** Claude Code được tích hợp sẵn một skill tên là **Claude API**. Bạn có thể gọi trực tiếp bằng lệnh `/claude-api`, hoặc Claude Code sẽ tự động kích hoạt nó khi phát hiện bạn đang dùng TypeScript SDK.

## One prompt, working code
## Một prompt, có ngay code chạy được

> **EN:**
> Open the project folder in your terminal and launch Claude Code.

**VI:** Mở thư mục dự án trong terminal và khởi chạy Claude Code.

> **EN:**
> From there, it takes a single prompt. A good prompt does three things:

**VI:** Từ đó, bạn chỉ cần một prompt duy nhất. Một prompt tốt sẽ làm ba việc:

> **EN:**
> - It **names the file** you want changed.

**VI:** - **Chỉ rõ tên file** bạn muốn chỉnh sửa.

> **EN:**
> - It **names the pattern** you want used.

**VI:** - **Chỉ rõ pattern** bạn muốn áp dụng.

> **EN:**
> - It **names the end state** you expect.

**VI:** - **Chỉ rõ trạng thái cuối cùng** bạn mong đợi.

> **EN:**
> Claude Code then fills in `getWeather` and `run` against the types, appends a call at the bottom of the file, executes the script, and reports the output. If something errors out, it reads the error message and patches the code in place.

**VI:** Sau đó, Claude Code sẽ viết hoàn chỉnh `getWeather` và `run` theo đúng các kiểu dữ liệu, thêm lệnh gọi hàm ở cuối file, chạy script và báo cáo kết quả đầu ra. Nếu có lỗi xảy ra, nó sẽ đọc thông báo lỗi và sửa code trực tiếp ngay tại chỗ.

![Claude Code in the terminal reading weather.ts and the tool runner file after receiving the prompt](https://academy.claude.com/assets/media/2a4537bcd3845e6c8cf2d160eebd10f487f57729d007fc1ceec56bf67b515bf0.png)

## What Claude Code produced
## Kết quả Claude Code tạo ra

> **EN:**
> In this run, Claude Code created a **Zod tool** that parsed the input and returned the output based on the city type. It also created the tool runner and the `run` function we asked for, and printed the final results of the agent loop.

**VI:** Trong lần chạy này, Claude Code đã tạo một **Zod tool** để phân tích đầu vào và trả về kết quả dựa trên kiểu dữ liệu của thành phố. Nó cũng tạo tool runner cùng hàm `run` như yêu cầu và in ra kết quả cuối cùng của agent loop.

![Claude Code generating the weather code in the terminal, with the betaZodTool import and hardcoded city data visible](https://academy.claude.com/assets/media/d78d1f952202fef1bf8ed8d77662dd31f66b6dc6dc15e894c2b58fe57214e6c6.png)

## The pattern to remember
## Pattern cần ghi nhớ

> **EN:**
> Most of what you write against the Claude API has a familiar shape:

**VI:** Phần lớn code bạn viết để tương tác với Claude API đều có chung một cấu trúc quen thuộc:

> **EN:**
> - Define a tool.

**VI:** - Định nghĩa một tool.

> **EN:**
> - Hand it to a runner.

**VI:** - Đưa nó cho một runner xử lý.

> **EN:**
> - Return the result.

**VI:** - Trả về kết quả.

> **EN:**
> You don't need to type that from memory every single time. Instead, stub the file, hand it to Claude Code, and just review the diff.

**VI:** Bạn không cần phải tự nhớ và gõ lại toàn bộ cấu trúc đó mỗi lần. Thay vào đó, hãy tạo stub cho file, giao cho Claude Code xử lý, rồi kiểm tra lại phần diff.

## Recap
## Tóm tắt

> **EN:**
> - **Claude Code** is an agent that edits files and runs commands inside your terminal.

**VI:** - **Claude Code** là một agent có khả năng chỉnh sửa file và chạy lệnh ngay trong terminal của bạn.

> **EN:**
> - The built-in **Claude API** skill loads automatically when Claude Code detects the TypeScript SDK, or you can invoke it with `/claude-api`.

**VI:** - Skill tích hợp sẵn **Claude API** sẽ tự động được nạp khi Claude Code phát hiện TypeScript SDK, hoặc bạn có thể gọi thủ công bằng `/claude-api`.

> **EN:**
> - Give it a prompt that names the file, the pattern, and the end state — it writes the code, runs it, and fixes errors in place.

**VI:** - Hãy đưa ra một prompt nêu rõ tên file, pattern và trạng thái cuối cùng — Claude Code sẽ tự viết code, chạy thử và sửa lỗi ngay tại chỗ.

> **EN:**
> - Claude API code follows a familiar shape: define a tool, hand it to a runner, return the result. Stub it, delegate it, review the diff.

**VI:** - Code dùng Claude API thường theo một cấu trúc quen thuộc: định nghĩa tool, đưa cho runner, trả về kết quả. Hãy tạo stub, giao việc cho agent và xem lại diff.
