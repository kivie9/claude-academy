# 4.1 — What are managed agents?
**Tiêu đề (VI):** Managed Agents là gì?
- **Khóa học:** Claude Platform 101 · **Chương 4:** Managed Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486263
- **Bản tiếng Anh nguyên gốc:** [`01-what-are-managed-agents.en.md`](./01-what-are-managed-agents.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### What are managed agents?
### Managed Agents là gì?

> **EN:**
> **Claude Managed Agents** is a suite of APIs for building and deploying
> agents at scale. You define agents with specific tools, personas, and
> capabilities. You configure sandbox environments with the right packages and
> network controls. Then you fire off sessions from your own application, and
> Claude does the work inside an isolated container with full file system
> access, bash execution, and web search.

**VI:** **Claude Managed Agents** là bộ API giúp bạn xây dựng và triển khai các agent ở quy mô lớn. Bạn định nghĩa agent với các tool, persona (vai trò/tính cách) và năng lực cụ thể. Bạn cấu hình môi trường sandbox với đầy đủ các gói phần mềm (package) và cơ chế kiểm soát mạng phù hợp. Sau đó, bạn chỉ cần khởi chạy các session (phiên làm việc) từ ứng dụng của mình, và Claude sẽ thực hiện công việc bên trong một container cô lập với đầy đủ quyền truy cập hệ thống tệp, thực thi bash và tìm kiếm web.

## The agent loop, hosted for you
## Vòng lặp agent được vận hành sẵn cho bạn

> **EN:**
> Under the hood, this is an **agent loop**: Claude reasons, calls a tool, reads the result, and repeats until the job is done. If you've built agents before, you've probably written this kind of loop yourself. Managed agents takes that same loop and hosts it on Anthropic's infrastructure, so you don't have to run it.

**VI:** Bên dưới lớp vỏ đó là một **agent loop** (vòng lặp agent): Claude suy luận, gọi tool, đọc kết quả và lặp lại cho đến khi hoàn thành công việc. Nếu từng xây dựng agent trước đây, hẳn bạn đã tự tay viết loại vòng lặp này. Managed Agents đưa chính vòng lặp đó lên hạ tầng của Anthropic để vận hành, giúp bạn không phải tự mình quản lý và chạy nó nữa.

> **EN:**
> You'll find Managed Agents in its own section of the Claude Console.

**VI:** Bạn sẽ thấy Managed Agents nằm ở một mục riêng trong Claude Console.

> **EN:**
> The best way to understand what this unlocks is to walk through a few examples.

**VI:** Cách tốt nhất để hiểu những gì tính năng này mang lại là cùng điểm qua một vài ví dụ thực tế.

## Example 1: A Kanban board that does the work
## Ví dụ 1: Bảng Kanban tự động xử lý công việc

> **EN:**
> Picture a Kanban board sitting on top of managed agents. You drag a ticket into the "in progress" column, and that fires off a **session** automatically. Say the ticket reads "optimize website performance." Here's what happens:

**VI:** Hãy hình dung một bảng Kanban được xây dựng trên nền Managed Agents. Khi bạn kéo một ticket sang cột "in progress", một **session** sẽ tự động được kích hoạt. Giả sử nội dung ticket là "tối ưu hiệu năng website". Quá trình diễn ra như sau:

> **EN:**
> - Your back end creates a session.

**VI:** - Back-end của bạn tạo một session mới.

> **EN:**
> - The session points to an **environment** you configured with Lighthouse and Puppeteer pre-installed.

**VI:** - Session này trỏ tới một **environment** (môi trường) mà bạn đã cấu hình sẵn với Lighthouse và Puppeteer được cài đặt trước.

> **EN:**
> - Your GitHub repo gets mounted into the container.

**VI:** - GitHub repository của bạn được mount (gắn) vào trong container.

> **EN:**
> Now Claude has the codebase, the tools, and a **rubric** that defines what done looks like:

**VI:** Lúc này, Claude đã có codebase, các công cụ cần thiết và một **rubric** (bảng tiêu chí đánh giá) định nghĩa thế nào là hoàn thành:

> **EN:**
> - Lighthouse score above 90

**VI:** - Điểm Lighthouse trên 90

> **EN:**
> - No render-blocking resources

**VI:** - Không còn tài nguyên chặn hiển thị (render-blocking resources)

> **EN:**
> - All images lazy loaded

**VI:** - Toàn bộ hình ảnh đều áp dụng lazy loading

> **EN:**
> Claude runs the audit, then starts compressing images, inlining CSS, and deferring scripts. Every tool call streams back to the board in real time through the **event stream**, so you can watch the work as it happens.

**VI:** Claude chạy kiểm tra (audit), sau đó bắt đầu nén ảnh, nhúng trực tiếp (inline) CSS và trì hoãn tải (defer) các script. Mọi tool call đều được truyền trực tiếp về bảng Kanban theo thời gian thực thông qua **event stream** (luồng sự kiện), giúp bạn theo dõi quá trình làm việc ngay khi nó đang diễn ra.

> **EN:**
> Then the rubric kicks in. A separate **grader**, running in its own context window, evaluates the output against your criteria. Claude reads that feedback, goes back in, fixes what it missed, and resubmits. In the demo, that loop takes the Lighthouse score up to 96.

**VI:** Tiếp theo, rubric sẽ phát huy tác dụng. Một **grader** (bộ chấm điểm) độc lập, chạy trong context window riêng, sẽ đánh giá kết quả đầu ra dựa trên các tiêu chí của bạn. Claude đọc phản hồi đó, quay lại sửa những điểm còn thiếu sót rồi nộp lại. Trong bản demo, vòng lặp này giúp nâng điểm Lighthouse lên tới 96.

> **EN:**
> One more thing: you can drag a second ticket over while the first is still running. Two sessions, two containers, two separate tasks running in parallel.

**VI:** Thêm một điểm nữa: bạn hoàn toàn có thể kéo tiếp ticket thứ hai trong khi ticket đầu tiên vẫn đang chạy. Hai session, hai container, hai tác vụ tách biệt chạy song song với nhau.

![A Kanban development board with two tickets in the In Progress column, each running its own agent session and streaming tool call events](https://academy.claude.com/assets/media/f2c489c96e8b17d074b04f4c24dfd19f290ec665bdcb5bfae3b3ea253edbf802.png)

## Example 2: A recurring research agent with memory
## Ví dụ 2: Agent nghiên cứu định kỳ có bộ nhớ

> **EN:**
> Here's a different shape of agent: one whose job is to track prices and plan changes across every SaaS tool your company pays for, with a report ready before stand-up.

**VI:** Dưới đây là một dạng agent khác: nhiệm vụ của nó là theo dõi giá cả và các thay đổi về gói dịch vụ của mọi công cụ SaaS mà công ty bạn đang trả phí, và chuẩn bị sẵn báo cáo trước buổi họp stand-up.

![The Pricing Research app with a Run Weekly Report button, an empty agent activity feed, a memory panel, and a deliverables list with an Excel report and executive summary](https://academy.claude.com/assets/media/682c8b1726cb7c24d8b52430bb9e77c013fd6d6fe23ee144be57426fe75c83aa.png)

> **EN:**
> On each run, the agent:

**VI:** Trong mỗi lần chạy, agent sẽ:

> **EN:**
> - Searches the web for current pricing pages, checks for plan tier changes, and flags new features that might affect your contracts

**VI:** - Tìm kiếm trên web các trang bảng giá hiện hành, kiểm tra thay đổi về phân hạng gói cước và gắn cờ các tính năng mới có thể ảnh hưởng đến hợp đồng của bạn

> **EN:**
> - Runs a cost analysis in Python inside the sandbox

**VI:** - Chạy phân tích chi phí bằng Python bên trong sandbox

> **EN:**
> - Uses an Excel spreadsheet skill and writes an executive summary

**VI:** - Sử dụng skill xử lý bảng tính Excel và viết bản tóm tắt điều hành (executive summary)

> **EN:**
> - Posts a link to Slack and creates a review task in Asana, both through **MCP servers**

**VI:** - Đăng liên kết lên Slack và tạo một tác vụ rà soát trên Asana, cả hai đều thực hiện qua các **MCP server**

> **EN:**
> The agent also reads from and writes to a **memory store**. Before it starts, it checks what it found last week. After it finishes, it stores what changed. So next Monday's report can say "compute costs are 15% lower since last week" instead of listing the same static pricing data every time.

**VI:** Agent này cũng đọc và ghi dữ liệu vào một **memory store** (kho lưu trữ bộ nhớ). Trước khi bắt đầu, nó kiểm tra những gì đã tìm thấy vào tuần trước. Sau khi hoàn tất, nó lưu lại các điểm thay đổi. Nhờ vậy, báo cáo vào thứ Hai tuần tới có thể nêu rõ "chi phí tính toán giảm 15% so với tuần trước" thay vì lặp lại cùng một bảng giá tĩnh qua mỗi tuần.

![The memory panel listing last week](https://academy.claude.com/assets/media/86b9b49f11ba4c0946dd95218cd5c7b5daaad4a0fada12b9a8709b258df6bfb3.png)

## Example 3: Incident response with multiple agents
## Ví dụ 3: Ứng phó sự cố với nhiều agent phối hợp

> **EN:**
> Now imagine an alert fires from your monitoring stack. Your back end receives the alert payload and sends it into a new session as a user message. If an agent needs more from your monitoring stack, it calls a **custom tool**: your back end runs it and returns the result to the same session. This session uses **multi-agent coordination**:

**VI:** Bây giờ, hãy tưởng tượng một cảnh báo (alert) được kích hoạt từ hệ thống giám sát (monitoring stack) của bạn. Back-end của bạn tiếp nhận payload cảnh báo và gửi nó vào một session mới dưới dạng tin nhắn người dùng. Nếu agent cần thêm dữ liệu từ hệ thống giám sát, nó sẽ gọi một **custom tool** (công cụ tùy chỉnh): back-end của bạn thực thi công cụ đó và trả kết quả về đúng session này. Session này sử dụng cơ chế **multi-agent coordination** (điều phối đa agent):

> **EN:**
> - A **coordinator agent** receives the alert and delegates to three specialists.

**VI:** - Một **coordinator agent** (agent điều phối) tiếp nhận cảnh báo và phân công công việc cho ba agent chuyên trách.

> **EN:**
> - Each specialist runs in its own context window on the same shared file system.

**VI:** - Mỗi agent chuyên trách chạy trong context window riêng trên cùng một hệ thống tệp dùng chung.

> **EN:**
> - The specialists report back, and the coordinator synthesizes their findings into a single incident summary.

**VI:** - Các agent chuyên trách báo cáo lại kết quả, và agent điều phối tổng hợp các phát hiện đó thành một bản tóm tắt sự cố duy nhất.

![An incident response dashboard for an API latency spike alert, with Diagnostics, Log Analysis, and Communications specialist panels pending while a Past Incidents panel searches memory for patterns](https://academy.claude.com/assets/media/3b13fbf85dfdb9de7661bacdcf8972dfe939bc9953b06563d22dcf72a4aff403.png)

> **EN:**
> Before the summary goes to Slack, the **permission policy** fires. You see the draft on screen, approve it, and the message goes out. Sensitive actions wait for a human.

**VI:** Trước khi bản tóm tắt được gửi lên Slack, **permission policy** (chính sách phân quyền) sẽ được kích hoạt. Bạn xem bản nháp trên màn hình, phê duyệt, rồi tin nhắn mới được gửi đi. Các hành động nhạy cảm luôn chờ con người xác nhận.

> **EN:**
> Memory ties all of this together. The coordinator checks past incidents in the memory store and flags a pattern: "this looks like the DNS resolution issue from two weeks ago that was caused by a misconfigured TTL." The next time a similar alert fires, the agent starts with that context instead of diagnosing from scratch.

**VI:** Bộ nhớ kết nối tất cả những mảnh ghép này lại với nhau. Agent điều phối kiểm tra các sự cố trước đây trong memory store và chỉ ra quy luật: "vấn đề này giống với lỗi phân giải DNS cách đây hai tuần do cấu hình sai TTL." Lần sau khi có cảnh báo tương tự, agent sẽ bắt đầu ngay với ngữ cảnh đó thay vì phải chẩn đoán lại từ đầu.

## The building blocks
## Các thành phần cốt lõi

> **EN:**
> Across these examples, managed agents gives developers the tools to deliver a fully managed, stateful agent experience built on:

**VI:** Qua các ví dụ trên, Managed Agents cung cấp cho nhà phát triển bộ công cụ để xây dựng trải nghiệm agent có trạng thái (stateful) và được quản lý toàn diện, dựa trên:

> **EN:**
> - **Agents** — definitions with specific tools, personas, and capabilities

**VI:** - **Agents** — các định nghĩa với tool, persona và năng lực cụ thể

> **EN:**
> - **Sessions** — individual runs you fire off from your own application

**VI:** - **Sessions** — từng phiên chạy riêng lẻ được bạn kích hoạt từ ứng dụng của mình

> **EN:**
> - **Environments** — sandboxes with the right packages and network controls

**VI:** - **Environments** — các môi trường sandbox với package và cơ chế kiểm soát mạng phù hợp

> **EN:**
> - **Tools** — including custom tools on your back end

**VI:** - **Tools** — bao gồm cả các custom tool trên back-end của bạn

> **EN:**
> - **MCP** — connections to services like Slack and Asana

**VI:** - **MCP** — kết nối tới các dịch vụ như Slack và Asana

> **EN:**
> - **Memory** — a store the agent reads before starting and writes to when done

**VI:** - **Memory** — kho lưu trữ mà agent đọc trước khi bắt đầu và ghi vào khi hoàn tất

> **EN:**
> - **Outcomes** — rubrics and graders that define and check what done looks like

**VI:** - **Outcomes** — các rubric và grader dùng để định nghĩa và kiểm tra tiêu chuẩn hoàn thành

> **EN:**
> - **Multi-agent coordination** — coordinators delegating to specialists

**VI:** - **Multi-agent coordination** — cơ chế điều phối viên phân công cho các agent chuyên trách

## Recap
## Tóm tắt

> **EN:**
> - **Claude Managed Agents** is a suite of APIs for building and deploying agents at scale, hosted on Anthropic's infrastructure.

**VI:** - **Claude Managed Agents** là bộ API giúp xây dựng và triển khai agent ở quy mô lớn, được vận hành trên hạ tầng của Anthropic.

> **EN:**
> - It runs the familiar agent loop — reason, call a tool, read the result, repeat — inside an isolated container with file system access, bash execution, and web search.

**VI:** - Hệ thống chạy vòng lặp agent quen thuộc — suy luận, gọi tool, đọc kết quả, lặp lại — bên trong một container cô lập có quyền truy cập hệ thống tệp, thực thi bash và tìm kiếm web.

> **EN:**
> - Sessions run in environments you configure, work in parallel, and stream tool calls back to your app in real time.

**VI:** - Các session chạy trong môi trường do bạn cấu hình, hoạt động song song và truyền các tool call về ứng dụng của bạn theo thời gian thực.

> **EN:**
> - Rubrics and separate graders let you define success criteria; Claude iterates until it meets them.

**VI:** - Rubric cùng các grader độc lập cho phép bạn định nghĩa tiêu chí thành công; Claude sẽ lặp đi lặp lại cho đến khi đáp ứng được các tiêu chí đó.

> **EN:**
> - Memory, MCP servers, custom tools, permission policies, and multi-agent coordination round out the stateful agent experience.

**VI:** - Bộ nhớ (Memory), MCP server, custom tool, chính sách phân quyền và cơ chế điều phối đa agent hoàn thiện trải nghiệm agent có trạng thái.

> **EN:**
> - You define what done looks like. Claude works until it gets there.

**VI:** - Bạn định nghĩa thế nào là hoàn thành. Claude sẽ làm việc cho đến khi đạt được kết quả đó.
