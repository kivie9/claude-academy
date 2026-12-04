# 3.1 — Chat, Projects, Artifacts, Research
**Tiêu đề (VI):** Chat, Projects, Artifacts và Research
- **Khóa học:** Claude Platform & Model Foundations · **Chương 3:** Core Entry Points
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`01-chat-projects-artifacts-research.en.md`](./01-chat-projects-artifacts-research.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Core Entry Points · · · 10 min*

**VI:** *Bài giảng · Các điểm truy cập cốt lõi · · · 10 phút*

> **EN:**
> Claude appears in one interface, but that interface offers four distinct working entry points: Chat, Projects, Artifacts, and Research Mode. Choosing the right one before starting work determines how efficiently the session runs and whether the context you build today carries forward to tomorrow.

**VI:** Claude xuất hiện trong một giao diện thống nhất, nhưng giao diện đó cung cấp bốn điểm truy cập (entry point) làm việc riêng biệt: Chat, Projects, Artifacts và Research Mode. Chọn đúng công cụ trước khi bắt tay vào việc sẽ quyết định phiên làm việc hiệu quả đến đâu và ngữ cảnh bạn xây dựng hôm nay có được kế thừa sang ngày mai hay không.

### Tab: Chat
### Thẻ: Chat

> **EN:**
> **Chat** is the default entry point, an unstructured conversation. A Chat is saved to your history and can be continued later, and Memory plus past-chat search can carry key context into new sessions; what Chat does not give you is a Project's deliberate persistence, standing instructions and a curated knowledge base. Use Chat for one-off questions, quick drafts, exploratory prompting, and tasks you will not repeat. Chat works well for any task where the work starts and ends in that session. However, when you find yourself opening a new Chat by pasting the same background paragraph you pasted last week, that workstream has outgrown Chat.

**VI:** **Chat** là điểm truy cập mặc định cho một cuộc hội thoại tự do. Chat được lưu vào lịch sử để bạn tiếp tục sau này, đồng thời Memory cùng tính năng tìm kiếm lịch sử chat có thể mang ngữ cảnh quan trọng sang phiên mới; điều Chat không có là tính bền vững chủ đích của Project với bộ chỉ dẫn cố định và kho tri thức chọn lọc. Hãy dùng Chat cho các câu hỏi đơn lẻ, bản nháp nhanh, thử nghiệm prompt và các tác vụ không lặp lại. Chat rất phù hợp với mọi công việc bắt đầu và kết thúc gọn trong một phiên. Tuy nhiên, khi bạn thấy mình mở một Chat mới rồi lại dán đúng đoạn thông tin nền tuần trước từng dán, luồng công việc đó đã vượt quá sức chứa của Chat.

### Tab: Projects
### Thẻ: Projects

> **EN:**
> **Projects** are persistent workspaces. A Project holds three things:

**VI:** **Projects** là các không gian làm việc bền vững. Một Project lưu giữ ba thành phần:

> **EN:**
> - **Standing instructions:** what Claude should know and do consistently across every conversation in this space

**VI:** - **Chỉ dẫn cố định (Standing instructions):** những gì Claude cần biết và thực hiện nhất quán trong mọi cuộc hội thoại thuộc không gian này

> **EN:**
> - **Knowledge base:** documents, policies, and reference files uploaded once so Claude can draw on them without re-uploading each session

**VI:** - **Kho tri thức (Knowledge base):** tài liệu, chính sách và tệp tham chiếu chỉ cần tải lên một lần để Claude sử dụng mà không phải tải lại ở mỗi phiên

> **EN:**
> - **Conversation history:** each Project maintains its own conversation list, separate from your global conversation history. Conversations within a Project share the Project's instructions and knowledge base, but they do not share context with each other.

**VI:** - **Lịch sử hội thoại:** mỗi Project duy trì danh sách hội thoại riêng, tách biệt với lịch sử hội thoại chung của bạn. Các cuộc trò chuyện trong cùng một Project dùng chung chỉ dẫn và kho tri thức của Project đó, nhưng không tự chia sẻ ngữ cảnh trực tiếp giữa các đoạn chat với nhau.

> **EN:**
> Projects solve the most common productivity drain in AI-assisted professional work: re-explaining the same background every session. Set the context once in the Project's standing instructions and knowledge base. Every conversation that follows starts with that context already in place.

**VI:** Projects giải quyết sự lãng phí năng suất phổ biến nhất khi làm việc chuyên môn cùng AI: phải giải thích lại cùng một bối cảnh ở mỗi phiên. Bạn chỉ cần thiết lập ngữ cảnh một lần trong phần chỉ dẫn cố định và kho tri thức của Project. Mọi cuộc trò chuyện sau đó đều khởi đầu với đầy đủ ngữ cảnh đã sẵn sàng.

> **EN:**
> what makes a project worth building

**VI:** khi nào một Project đáng để xây dựng

> **EN:**
> The task recurs, the background context is stable, and the output format is consistent. If any two of those conditions hold, a Project saves more time than it costs to build.

**VI:** Tác vụ có tính lặp lại, bối cảnh nền ổn định và định dạng đầu ra nhất quán. Nếu thỏa mãn từ hai điều kiện trở lên, một Project sẽ tiết kiệm nhiều thời gian hơn công sức bỏ ra để thiết lập.

### Tab: Artifacts
### Thẻ: Artifacts

> **EN:**
> **Artifacts** are the right output format when the result is a deliverable rather than a conversational reply. When Claude produces an Artifact, it appears as a separate, editable block alongside the chat rather than flowing into the conversation thread. Use Artifacts for draft documents, data tables, formatted reports, and code. Use inline responses for answers you will act on within the conversation.

**VI:** **Artifacts** là định dạng đầu ra phù hợp khi kết quả là một sản phẩm hoàn chỉnh thay vì một câu trả lời hội thoại. Khi Claude tạo một Artifact, nó hiển thị thành một khối độc lập, có thể chỉnh sửa nằm cạnh khung chat thay vì trôi theo luồng tin nhắn. Hãy dùng Artifacts cho bản thảo tài liệu, bảng dữ liệu, báo cáo định dạng chuẩn và mã nguồn. Dùng phản hồi nội tuyến (inline) cho những câu trả lời bạn sẽ xử lý tiếp ngay trong cuộc trò chuyện.

### Tab: Research
### Thẻ: Research

> **EN:**
> **Research** enables deep multi-source synthesis (available on paid plans). Regular Chat can search the web: web search is available on all Claude plans as a per-chat toggle in the chat input; on Team and Enterprise plans, an Owner or Primary Owner must first enable web search for the workspace in the organization's capability settings before members can switch it on. Official documentation does not specify whether the toggle is on or off by default. Research goes further: it runs multi-step searches across multiple sources and synthesizes them. Use Research when the task needs deep investigation across a range of sources, or synthesis of current information beyond a quick lookup.

**VI:** **Research** cho phép tổng hợp chuyên sâu từ nhiều nguồn (có trên các gói trả phí). Chat thông thường vẫn tìm kiếm web được: tính năng tìm kiếm web khả dụng trên mọi gói Claude dưới dạng nút bật/tắt theo từng đoạn chat ở khung nhập liệu; trên các gói Team và Enterprise, Owner hoặc Primary Owner phải bật tìm kiếm web cho workspace trong phần cài đặt năng lực của tổ chức trước khi thành viên có thể sử dụng. Tài liệu chính thức không quy định rõ nút này mặc định bật hay tắt. Research còn tiến xa hơn: nó thực hiện tìm kiếm nhiều bước trên hàng loạt nguồn khác nhau rồi tổng hợp lại. Hãy dùng Research khi tác vụ cần điều tra sâu qua nhiều nguồn hoặc tổng hợp thông tin thời sự vượt quá mức tra cứu nhanh.

## Selection logic
## Logic lựa chọn

> **EN:**
> | Task type | Entry point |
> | --- | --- |
> | One-off question or quick task, no plan to reuse | Chat |
> | Recurring work with stable context requirements | Project |
> | Output is a deliverable the recipient will open and read | Artifact |
> | Requires deep multi-source investigation or synthesis (quick current-information lookups: web search in Chat) | Research |

**VI:** | Loại tác vụ | Điểm truy cập |
| --- | --- |
| Câu hỏi đơn lẻ hoặc việc nhanh, không có kế hoạch tái sử dụng | Chat |
| Công việc lặp lại với yêu cầu bối cảnh ổn định | Project |
| Đầu ra là một sản phẩm hoàn chỉnh để người nhận mở và đọc | Artifact |
| Cần điều tra hoặc tổng hợp chuyên sâu từ nhiều nguồn (tra cứu nhanh thông tin mới: dùng web search trong Chat) | Research |
