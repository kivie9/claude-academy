# 4.1 — Managed Agents là gì?

- **Khóa học:** Claude Platform 101 · **Chương 4:** Managed Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486263
- **Bản tiếng Anh gốc:** [`01-what-are-managed-agents.en.md`](./01-what-are-managed-agents.en.md)

---

### Managed Agents là gì?

**Claude Managed Agents** là bộ API giúp bạn xây dựng và triển khai các agent ở quy mô lớn. Bạn định nghĩa agent với các tool, persona (vai trò/tính cách) và năng lực cụ thể. Bạn cấu hình môi trường sandbox với đầy đủ các gói phần mềm (package) và cơ chế kiểm soát mạng phù hợp. Sau đó, bạn chỉ cần khởi chạy các session (phiên làm việc) từ ứng dụng của mình, và Claude sẽ thực hiện công việc bên trong một container cô lập với đầy đủ quyền truy cập hệ thống tệp, thực thi bash và tìm kiếm web.

## Vòng lặp agent được vận hành sẵn cho bạn

Bên dưới lớp vỏ đó là một **agent loop** (vòng lặp agent): Claude suy luận, gọi tool, đọc kết quả và lặp lại cho đến khi hoàn thành công việc. Nếu từng xây dựng agent trước đây, hẳn bạn đã tự tay viết loại vòng lặp này. Managed Agents đưa chính vòng lặp đó lên hạ tầng của Anthropic để vận hành, giúp bạn không phải tự mình quản lý và chạy nó nữa.

Bạn sẽ thấy Managed Agents nằm ở một mục riêng trong Claude Console.

Cách tốt nhất để hiểu những gì tính năng này mang lại là cùng điểm qua một vài ví dụ thực tế.

## Ví dụ 1: Bảng Kanban tự động xử lý công việc

Hãy hình dung một bảng Kanban được xây dựng trên nền Managed Agents. Khi bạn kéo một ticket sang cột "in progress", một **session** sẽ tự động được kích hoạt. Giả sử nội dung ticket là "tối ưu hiệu năng website". Quá trình diễn ra như sau:

- Back-end của bạn tạo một session mới.

- Session này trỏ tới một **environment** (môi trường) mà bạn đã cấu hình sẵn với Lighthouse và Puppeteer được cài đặt trước.

- GitHub repository của bạn được mount (gắn) vào trong container.

Lúc này, Claude đã có codebase, các công cụ cần thiết và một **rubric** (bảng tiêu chí đánh giá) định nghĩa thế nào là hoàn thành:

- Điểm Lighthouse trên 90

- Không còn tài nguyên chặn hiển thị (render-blocking resources)

- Toàn bộ hình ảnh đều áp dụng lazy loading

Claude chạy kiểm tra (audit), sau đó bắt đầu nén ảnh, nhúng trực tiếp (inline) CSS và trì hoãn tải (defer) các script. Mọi tool call đều được truyền trực tiếp về bảng Kanban theo thời gian thực thông qua **event stream** (luồng sự kiện), giúp bạn theo dõi quá trình làm việc ngay khi nó đang diễn ra.

Tiếp theo, rubric sẽ phát huy tác dụng. Một **grader** (bộ chấm điểm) độc lập, chạy trong context window riêng, sẽ đánh giá kết quả đầu ra dựa trên các tiêu chí của bạn. Claude đọc phản hồi đó, quay lại sửa những điểm còn thiếu sót rồi nộp lại. Trong bản demo, vòng lặp này giúp nâng điểm Lighthouse lên tới 96.

Thêm một điểm nữa: bạn hoàn toàn có thể kéo tiếp ticket thứ hai trong khi ticket đầu tiên vẫn đang chạy. Hai session, hai container, hai tác vụ tách biệt chạy song song với nhau.

![A Kanban development board with two tickets in the In Progress column, each running its own agent session and streaming tool call events](https://academy.claude.com/assets/media/f2c489c96e8b17d074b04f4c24dfd19f290ec665bdcb5bfae3b3ea253edbf802.png)

## Ví dụ 2: Agent nghiên cứu định kỳ có bộ nhớ

Dưới đây là một dạng agent khác: nhiệm vụ của nó là theo dõi giá cả và các thay đổi về gói dịch vụ của mọi công cụ SaaS mà công ty bạn đang trả phí, và chuẩn bị sẵn báo cáo trước buổi họp stand-up.

![The Pricing Research app with a Run Weekly Report button, an empty agent activity feed, a memory panel, and a deliverables list with an Excel report and executive summary](https://academy.claude.com/assets/media/682c8b1726cb7c24d8b52430bb9e77c013fd6d6fe23ee144be57426fe75c83aa.png)

Trong mỗi lần chạy, agent sẽ:

- Tìm kiếm trên web các trang bảng giá hiện hành, kiểm tra thay đổi về phân hạng gói cước và gắn cờ các tính năng mới có thể ảnh hưởng đến hợp đồng của bạn

- Chạy phân tích chi phí bằng Python bên trong sandbox

- Sử dụng skill xử lý bảng tính Excel và viết bản tóm tắt điều hành (executive summary)

- Đăng liên kết lên Slack và tạo một tác vụ rà soát trên Asana, cả hai đều thực hiện qua các **MCP server**

Agent này cũng đọc và ghi dữ liệu vào một **memory store** (kho lưu trữ bộ nhớ). Trước khi bắt đầu, nó kiểm tra những gì đã tìm thấy vào tuần trước. Sau khi hoàn tất, nó lưu lại các điểm thay đổi. Nhờ vậy, báo cáo vào thứ Hai tuần tới có thể nêu rõ "chi phí tính toán giảm 15% so với tuần trước" thay vì lặp lại cùng một bảng giá tĩnh qua mỗi tuần.

![The memory panel listing last week](https://academy.claude.com/assets/media/86b9b49f11ba4c0946dd95218cd5c7b5daaad4a0fada12b9a8709b258df6bfb3.png)

## Ví dụ 3: Ứng phó sự cố với nhiều agent phối hợp

Bây giờ, hãy tưởng tượng một cảnh báo (alert) được kích hoạt từ hệ thống giám sát (monitoring stack) của bạn. Back-end của bạn tiếp nhận payload cảnh báo và gửi nó vào một session mới dưới dạng tin nhắn người dùng. Nếu agent cần thêm dữ liệu từ hệ thống giám sát, nó sẽ gọi một **custom tool** (công cụ tùy chỉnh): back-end của bạn thực thi công cụ đó và trả kết quả về đúng session này. Session này sử dụng cơ chế **multi-agent coordination** (điều phối đa agent):

- Một **coordinator agent** (agent điều phối) tiếp nhận cảnh báo và phân công công việc cho ba agent chuyên trách.

- Mỗi agent chuyên trách chạy trong context window riêng trên cùng một hệ thống tệp dùng chung.

- Các agent chuyên trách báo cáo lại kết quả, và agent điều phối tổng hợp các phát hiện đó thành một bản tóm tắt sự cố duy nhất.

![An incident response dashboard for an API latency spike alert, with Diagnostics, Log Analysis, and Communications specialist panels pending while a Past Incidents panel searches memory for patterns](https://academy.claude.com/assets/media/3b13fbf85dfdb9de7661bacdcf8972dfe939bc9953b06563d22dcf72a4aff403.png)

Trước khi bản tóm tắt được gửi lên Slack, **permission policy** (chính sách phân quyền) sẽ được kích hoạt. Bạn xem bản nháp trên màn hình, phê duyệt, rồi tin nhắn mới được gửi đi. Các hành động nhạy cảm luôn chờ con người xác nhận.

Bộ nhớ kết nối tất cả những mảnh ghép này lại với nhau. Agent điều phối kiểm tra các sự cố trước đây trong memory store và chỉ ra quy luật: "vấn đề này giống với lỗi phân giải DNS cách đây hai tuần do cấu hình sai TTL." Lần sau khi có cảnh báo tương tự, agent sẽ bắt đầu ngay với ngữ cảnh đó thay vì phải chẩn đoán lại từ đầu.

## Các thành phần cốt lõi

Qua các ví dụ trên, Managed Agents cung cấp cho nhà phát triển bộ công cụ để xây dựng trải nghiệm agent có trạng thái (stateful) và được quản lý toàn diện, dựa trên:

- **Agents** — các định nghĩa với tool, persona và năng lực cụ thể

- **Sessions** — từng phiên chạy riêng lẻ được bạn kích hoạt từ ứng dụng của mình

- **Environments** — các môi trường sandbox với package và cơ chế kiểm soát mạng phù hợp

- **Tools** — bao gồm cả các custom tool trên back-end của bạn

- **MCP** — kết nối tới các dịch vụ như Slack và Asana

- **Memory** — kho lưu trữ mà agent đọc trước khi bắt đầu và ghi vào khi hoàn tất

- **Outcomes** — các rubric và grader dùng để định nghĩa và kiểm tra tiêu chuẩn hoàn thành

- **Multi-agent coordination** — cơ chế điều phối viên phân công cho các agent chuyên trách

## Tóm tắt

- **Claude Managed Agents** là bộ API giúp xây dựng và triển khai agent ở quy mô lớn, được vận hành trên hạ tầng của Anthropic.

- Hệ thống chạy vòng lặp agent quen thuộc — suy luận, gọi tool, đọc kết quả, lặp lại — bên trong một container cô lập có quyền truy cập hệ thống tệp, thực thi bash và tìm kiếm web.

- Các session chạy trong môi trường do bạn cấu hình, hoạt động song song và truyền các tool call về ứng dụng của bạn theo thời gian thực.

- Rubric cùng các grader độc lập cho phép bạn định nghĩa tiêu chí thành công; Claude sẽ lặp đi lặp lại cho đến khi đáp ứng được các tiêu chí đó.

- Bộ nhớ (Memory), MCP server, custom tool, chính sách phân quyền và cơ chế điều phối đa agent hoàn thiện trải nghiệm agent có trạng thái.

- Bạn định nghĩa thế nào là hoàn thành. Claude sẽ làm việc cho đến khi đạt được kết quả đó.
