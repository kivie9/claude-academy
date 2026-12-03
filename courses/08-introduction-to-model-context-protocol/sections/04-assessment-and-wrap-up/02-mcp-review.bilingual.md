# 4.2 — MCP review
**Tiêu đề (VI):** Ôn tập MCP
- **Khóa học:** Introduction to Model Context Protocol · **Chương 4:** Assessment and wrap Up
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296691
- **Bản tiếng Anh nguyên gốc:** [`02-mcp-review.en.md`](./02-mcp-review.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we've built our MCP server, let's review the three core server primitives and understand when to use each one. The key insight is that each primitive is controlled by a different part of your application stack.

**VI:** Sau khi đã xây dựng xong MCP server, hãy cùng ôn lại ba thành phần cốt lõi (primitive) của server và hiểu rõ khi nào nên dùng từng thành phần. Điểm mấu chốt là mỗi thành phần này được kiểm soát bởi một lớp khác nhau trong kiến trúc ứng dụng của bạn.

## Tools: Model-Controlled
## Tools: Do model kiểm soát

> **EN:**
> Tools are controlled entirely by Claude. The AI model decides when to call these functions, and the results are used directly by Claude to accomplish tasks.

**VI:** Tools được kiểm soát hoàn toàn bởi Claude. Model AI sẽ tự quyết định khi nào cần gọi các hàm này, và kết quả trả về được Claude sử dụng trực tiếp để hoàn thành tác vụ.

> **EN:**
> Tools are perfect for giving Claude additional capabilities it can use autonomously. When you ask Claude to "calculate the square root of 3 using JavaScript," it's Claude that decides to use a JavaScript execution tool to run the calculation.

**VI:** Tools rất phù hợp để trang bị cho Claude những khả năng bổ sung mà nó có thể tự chủ sử dụng. Khi bạn yêu cầu Claude "tính căn bậc hai của 3 bằng JavaScript", chính Claude sẽ quyết định gọi tool thực thi JavaScript để chạy phép tính đó.

## Resources: App-Controlled
## Resources: Do ứng dụng kiểm soát

> **EN:**
> Resources are controlled by your application code. Your app decides when to fetch resource data and how to use it - typically for UI elements or to add context to conversations.

**VI:** Resources được kiểm soát bởi mã nguồn ứng dụng của bạn. Ứng dụng sẽ quyết định khi nào cần lấy dữ liệu từ resource và sử dụng chúng ra sao — thường là để hiển thị trên UI hoặc bổ sung ngữ cảnh cho cuộc hội thoại.

> **EN:**
> In our project, we used resources in two ways:

**VI:** Trong dự án vừa rồi, chúng ta đã sử dụng resources theo hai cách:

> **EN:**
> - Fetching data to populate autocomplete options in the UI

**VI:** - Lấy dữ liệu để điền vào các tùy chọn tự động hoàn thành (autocomplete) trên UI

> **EN:**
> - Retrieving content to augment prompts with additional context

**VI:** - Truy xuất nội dung để bổ sung thêm ngữ cảnh cho prompt

> **EN:**
> Think of the "Add from Google Drive" feature in Claude's interface - the application code determines which documents to show and handles injecting their content into the chat context.

**VI:** Hãy hình dung tính năng "Add from Google Drive" trên giao diện của Claude — mã nguồn ứng dụng sẽ xác định những tài liệu nào được hiển thị và xử lý việc đưa nội dung của chúng vào ngữ cảnh trò chuyện.

## Prompts: User-Controlled
## Prompts: Do người dùng kiểm soát

> **EN:**
> Prompts are triggered by user actions. Users decide when to run these predefined workflows through UI interactions like button clicks, menu selections, or slash commands.

**VI:** Prompts được kích hoạt bởi thao tác của người dùng. Người dùng quyết định khi nào chạy các quy trình (workflow) định sẵn này thông qua tương tác UI như nhấn nút, chọn từ menu, hoặc gõ slash command.

> **EN:**
> Prompts are ideal for implementing workflows that users can trigger on demand. In Claude's interface, those workflow buttons below the chat input are examples of prompts - predefined, optimized workflows that users can start with a single click.

**VI:** Prompts là lựa chọn lý tưởng để triển khai các workflow mà người dùng có thể kích hoạt theo nhu cầu. Trên giao diện của Claude, các nút workflow nằm bên dưới khung nhập liệu chính là ví dụ về prompts — những quy trình được tối ưu và thiết lập sẵn để người dùng khởi chạy chỉ với một cú nhấp chuột.

## Choosing the Right Primitive
## Lựa chọn thành phần phù hợp

> **EN:**
> Here's a quick decision guide:

**VI:** Dưới đây là hướng dẫn chọn nhanh:

> **EN:**
> - **Need to give Claude new capabilities?** Use tools

**VI:** - **Cần cung cấp thêm khả năng mới cho Claude?** Hãy dùng tools

> **EN:**
> - **Need to get data into your app for UI or context?** Use resources

**VI:** - **Cần đưa dữ liệu vào ứng dụng cho UI hoặc làm ngữ cảnh?** Hãy dùng resources

> **EN:**
> - **Want to create predefined workflows for users?** Use prompts

**VI:** - **Muốn tạo các workflow định sẵn cho người dùng?** Hãy dùng prompts

> **EN:**
> You can see all three primitives in action in Claude's official interface. The workflow buttons demonstrate prompts, the Google Drive integration shows resources in action, and when Claude executes code or performs calculations, it's using tools behind the scenes.

**VI:** Bạn có thể thấy cả ba thành phần này hoạt động ngay trên giao diện chính thức của Claude. Các nút workflow thể hiện prompts, tính năng tích hợp Google Drive minh họa cho resources, và khi Claude thực thi mã hay tính toán, đó chính là lúc nó sử dụng tools ở phía sau.

> **EN:**
> These are high-level guidelines to help you choose the right primitive for your specific use case. Each serves a different part of your application stack - tools serve the model, resources serve your app, and prompts serve your users.

**VI:** Đây là những nguyên tắc tổng quan giúp bạn chọn đúng thành phần cho từng trường hợp sử dụng cụ thể. Mỗi thành phần phục vụ một phần khác nhau trong kiến trúc ứng dụng của bạn — tools phục vụ model, resources phục vụ ứng dụng, và prompts phục vụ người dùng.
