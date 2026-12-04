# 3.2 — Enterprise search
**Tiêu đề (VI):** Tìm kiếm doanh nghiệp (Enterprise Search)
- **Khóa học:** Claude 101 · **Chương 3:** Expanding Claude's reach
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/enterprise-search
- **Bản tiếng Anh nguyên gốc:** [`02-enterprise-search.en.md`](./02-enterprise-search.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Plan availability
> Enterprise Search is available on Team and Enterprise plans, and an Owner must set it up before members can use it. If you're on a Free, Pro, Max, or Ultra plan, you can skip this lesson.

**Bản dịch ghi chú cập nhật (VI):** Gói hỗ trợ
Enterprise Search khả dụng trên các gói Team và Enterprise, và cần được Owner thiết lập trước khi các thành viên có thể sử dụng. Nếu bạn đang dùng gói Free, Pro, Max hoặc Ultra, bạn có thể bỏ qua bài học này.

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 17 minutes*

**VI:** *Thời lượng ước tính: 17 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Explain what Enterprise Search is and the types of questions Enterprise Search can answer

**VI:** - Giải thích được Enterprise Search là gì và các loại câu hỏi mà tính năng này có thể trả lời

> **EN:**
> - Understand how the setup process works for both admins and users

**VI:** - Hiểu cách quy trình thiết lập hoạt động cho cả quản trị viên (admin) và người dùng

> **EN:**
> - Recognize how security and permissions protect organizational data

**VI:** - Nhận biết cách cơ chế bảo mật và phân quyền bảo vệ dữ liệu của tổ chức

> **EN:**
> Plan availability

**VI:** Gói hỗ trợ

> **EN:**
> Enterprise Search is available on Team and Enterprise plans, and must be enabled by a workspace admin. If you're on a Free, Pro, or Max plan, you can skip this lesson.

**VI:** Enterprise Search khả dụng trên các gói Team và Enterprise và phải được quản trị viên workspace (không gian làm việc) bật. Nếu bạn đang dùng gói Free, Pro hoặc Max, bạn có thể bỏ qua bài học này.

## What is Enterprise Search?
## Enterprise Search là gì?

> **EN:**
> Enterprise Search adds a dedicated "Ask {Your Org Name}" option to your sidebar. This is designed specifically for finding and synthesizing knowledge buried across your company's tools and data sources. Think of Enterprise Search as a pre-built project for your entire organization — your company's knowledge base is already loaded, so you can jump right in to get context-aware responses to your questions.

**VI:** Enterprise Search bổ sung tùy chọn chuyên biệt "Ask {Your Org Name}" vào thanh bên (sidebar). Tính năng này được thiết kế riêng để tìm kiếm và tổng hợp tri thức nằm rải rác trong các công cụ và nguồn dữ liệu của công ty bạn. Hãy hình dung Enterprise Search như một project dựng sẵn cho toàn bộ tổ chức — cơ sở tri thức của công ty đã được nạp sẵn, nên bạn có thể bắt đầu ngay để nhận câu trả lời phù hợp với ngữ cảnh cho các thắc mắc của mình.

> **EN:**
> Unlike regular chats with connectors enabled, Enterprise Search is specifically designed for information gathering, using custom instructions configured by the Anthropic team.

**VI:** Khác với các cuộc trò chuyện thông thường có bật Connectors, Enterprise Search được thiết kế chuyên biệt cho việc thu thập thông tin, sử dụng các chỉ dẫn tùy chỉnh (custom instructions) do đội ngũ Anthropic cấu hình sẵn.

## What can you ask?
## Bạn có thể hỏi những gì?

> **EN:**
> Enterprise Search is particularly valuable for questions that span multiple sources or require synthesizing information from across your organization. Here are some common use cases:

**VI:** Enterprise Search đặc biệt hữu ích đối với những câu hỏi liên quan đến nhiều nguồn dữ liệu hoặc đòi hỏi tổng hợp thông tin từ khắp tổ chức của bạn. Dưới đây là một số trường hợp sử dụng phổ biến:

> **EN:**
> **Getting up to speed**

**VI:** **Nắm bắt nhanh tình hình công việc**

> **EN:**
> - “What happened yesterday while I was out?”[Open in Claude](https://claude.ai/new?q=What%20happened%20yesterday%20while%20I%20was%20out%3F)

**VI:** - “Hôm qua có chuyện gì xảy ra khi tôi nghỉ?”[Mở trong Claude](https://claude.ai/new?q=What%20happened%20yesterday%20while%20I%20was%20out%3F)

> **EN:**
> - “Summarize key updates across the business from the last week”[Open in Claude](https://claude.ai/new?q=Summarize%20key%20updates%20across%20the%20business%20from%20the%20last%20week)

**VI:** - “Tóm tắt các cập nhật quan trọng trong toàn công ty từ tuần trước”[Mở trong Claude](https://claude.ai/new?q=Summarize%20key%20updates%20across%20the%20business%20from%20the%20last%20week)

> **EN:**
> - “What are the current blockers on the Platform project?”[Open in Claude](https://claude.ai/new?q=What%20are%20the%20current%20blockers%20on%20the%20Platform%20project%3F)

**VI:** - “Dự án Platform hiện đang gặp những trở ngại (blocker) nào?”[Mở trong Claude](https://claude.ai/new?q=What%20are%20the%20current%20blockers%20on%20the%20Platform%20project%3F)

> **EN:**
> **Policy and process questions**

**VI:** **Câu hỏi về chính sách và quy trình**

> **EN:**
> - “What is our company's remote work policy?”[Open in Claude](https://claude.ai/new?q=What%20is%20our%20company%27s%20remote%20work%20policy%3F)

**VI:** - “Chính sách làm việc từ xa của công ty chúng ta là gì?”[Mở trong Claude](https://claude.ai/new?q=What%20is%20our%20company%27s%20remote%20work%20policy%3F)

> **EN:**
> - “How do I submit an expense report?”[Open in Claude](https://claude.ai/new?q=How%20do%20I%20submit%20an%20expense%20report%3F)

**VI:** - “Tôi nộp báo cáo chi phí bằng cách nào?”[Mở trong Claude](https://claude.ai/new?q=How%20do%20I%20submit%20an%20expense%20report%3F)

> **EN:**
> - “What's the process for requesting time off?”[Open in Claude](https://claude.ai/new?q=What%27s%20the%20process%20for%20requesting%20time%20off%3F)

**VI:** - “Quy trình xin nghỉ phép như thế nào?”[Mở trong Claude](https://claude.ai/new?q=What%27s%20the%20process%20for%20requesting%20time%20off%3F)

> **EN:**
> **Research and analysis**

**VI:** **Nghiên cứu và phân tích**

> **EN:**
> - “What are the main reasons customers cite for choosing competitors?”[Open in Claude](https://claude.ai/new?q=What%20are%20the%20main%20reasons%20customers%20cite%20for%20choosing%20competitors%3F)

**VI:** - “Những lý do chính khiến khách hàng chọn đối thủ cạnh tranh là gì?”[Mở trong Claude](https://claude.ai/new?q=What%20are%20the%20main%20reasons%20customers%20cite%20for%20choosing%20competitors%3F)

> **EN:**
> - “Summarize discussions about the Q4 product roadmap”[Open in Claude](https://claude.ai/new?q=Summarize%20discussions%20about%20the%20Q4%20product%20roadmap)

**VI:** - “Tóm tắt các cuộc thảo luận về lộ trình sản phẩm quý 4”[Mở trong Claude](https://claude.ai/new?q=Summarize%20discussions%20about%20the%20Q4%20product%20roadmap)

> **EN:**
> - “Find information about our customer onboarding process”[Open in Claude](https://claude.ai/new?q=Find%20information%20about%20our%20customer%20onboarding%20process)

**VI:** - “Tìm thông tin về quy trình onboarding (hướng dẫn ban đầu) cho khách hàng của chúng ta”[Mở trong Claude](https://claude.ai/new?q=Find%20information%20about%20our%20customer%20onboarding%20process)

> **EN:**
> **Onboarding new team members**

**VI:** **Onboarding nhân sự mới**

> **EN:**
> - “How does our authentication system work?”[Open in Claude](https://claude.ai/new?q=How%20does%20our%20authentication%20system%20work%3F)

**VI:** - “Hệ thống xác thực của chúng ta hoạt động như thế nào?”[Mở trong Claude](https://claude.ai/new?q=How%20does%20our%20authentication%20system%20work%3F)

> **EN:**
> - “Who should I talk to about learning the billing system?”[Open in Claude](https://claude.ai/new?q=Who%20should%20I%20talk%20to%20about%20learning%20the%20billing%20system%3F)

**VI:** - “Tôi nên trao đổi với ai để tìm hiểu về hệ thống thanh toán (billing)?”[Mở trong Claude](https://claude.ai/new?q=Who%20should%20I%20talk%20to%20about%20learning%20the%20billing%20system%3F)

> **EN:**
> - “What tools does the engineering team use for deployment?”[Open in Claude](https://claude.ai/new?q=What%20tools%20does%20the%20engineering%20team%20use%20for%20deployment%3F)

**VI:** - “Đội ngũ kỹ thuật dùng những công cụ nào để triển khai (deployment)?”[Mở trong Claude](https://claude.ai/new?q=What%20tools%20does%20the%20engineering%20team%20use%20for%20deployment%3F)

> **EN:**
> **Performance and project tracking**

**VI:** **Theo dõi hiệu suất và tiến độ dự án**

> **EN:**
> - “Find discussions and documents related to the marketing campaign”[Open in Claude](https://claude.ai/new?q=Find%20discussions%20and%20documents%20related%20to%20the%20marketing%20campaign)

**VI:** - “Tìm các cuộc thảo luận và tài liệu liên quan đến chiến dịch marketing”[Mở trong Claude](https://claude.ai/new?q=Find%20discussions%20and%20documents%20related%20to%20the%20marketing%20campaign)

> **EN:**
> - “What were the key decisions from last week's leadership meetings?”[Open in Claude](https://claude.ai/new?q=What%20were%20the%20key%20decisions%20from%20last%20week%27s%20leadership%20meetings%3F)

**VI:** - “Những quyết định quan trọng từ các cuộc họp ban lãnh đạo tuần trước là gì?”[Mở trong Claude](https://claude.ai/new?q=What%20were%20the%20key%20decisions%20from%20last%20week%27s%20leadership%20meetings%3F)

> **EN:**
> - “Summarize team contributions to the Infrastructure initiative”[Open in Claude](https://claude.ai/new?q=Summarize%20team%20contributions%20to%20the%20Infrastructure%20initiative)

**VI:** - “Tóm tắt đóng góp của nhóm cho sáng kiến Hạ tầng (Infrastructure)”[Mở trong Claude](https://claude.ai/new?q=Summarize%20team%20contributions%20to%20the%20Infrastructure%20initiative)

> **EN:**
> When you ask a question, Claude searches across all your connected tools—such as SharePoint documents, Slack conversations, Gmail threads, and Google Drive files—and synthesizes information into a unified response. Plus, it always cites its sources so you can get the full context.

**VI:** Khi bạn đặt câu hỏi, Claude sẽ tìm kiếm trên tất cả các công cụ đã kết nối — chẳng hạn như tài liệu SharePoint, cuộc hội thoại Slack, chuỗi email Gmail và tệp Google Drive — rồi tổng hợp thông tin thành một câu trả lời thống nhất. Ngoài ra, Claude luôn trích dẫn nguồn để bạn có thể xem đầy đủ ngữ cảnh.

## Setting up Enterprise Search
## Thiết lập Enterprise Search

> **EN:**
> Enterprise Search requires a **two-step setup process**: first an admin configures it for the organization, then individual users authenticate with their personal accounts.

**VI:** Enterprise Search yêu cầu **quy trình thiết lập gồm hai bước**: đầu tiên quản trị viên cấu hình tính năng này cho tổ chức, sau đó từng người dùng tự xác thực bằng tài khoản cá nhân của mình.

### For admins (Owners)
### Dành cho quản trị viên (Owners)

> **EN:**
> The Enterprise Search project is enabled by default for all Team and Enterprise organizations, but an Owner needs to complete the initial setup before team members can use it:

**VI:** Project Enterprise Search được bật mặc định cho mọi tổ chức dùng gói Team và Enterprise, nhưng Owner cần hoàn tất thiết lập ban đầu trước khi các thành viên trong nhóm có thể sử dụng:

> **EN:**
> - Click "Ask Your Org" in the left sidebar.

**VI:** - Nhấp vào "Ask Your Org" ở thanh bên trái.

> **EN:**
> - Click "Set up for your org" to continue (or "Disable" to turn the feature off).

**VI:** - Nhấp vào "Set up for your org" để tiếp tục (hoặc "Disable" để tắt tính năng này).

> **EN:**
> - Connect your organization's tools. You'll be required to choose a connector for **Documents** (like Google Drive or SharePoint) and **Chat** (like Slack or Microsoft Teams). Email is recommended but optional.

**VI:** - Kết nối các công cụ của tổ chức. Bạn sẽ cần chọn một connector cho **Documents** (Tài liệu, như Google Drive hoặc SharePoint) và **Chat** (Trò chuyện, như Slack hoặc Microsoft Teams). Email được khuyến nghị kết nối nhưng không bắt buộc.

> **EN:**
> - Click "+ Add more" to set up any additional tools your team needs.

**VI:** - Nhấp vào "+ Add more" để thiết lập thêm bất kỳ công cụ nào khác mà nhóm của bạn cần.

> **EN:**
> - Customize the project name. Whatever you enter will appear as "Ask [Name]" in everyone's sidebar.

**VI:** - Tùy chỉnh tên project. Tên bạn nhập sẽ hiển thị dưới dạng "Ask [Name]" trong thanh bên của mọi người.

> **EN:**
> - Add a description, then click "Finish set up."

**VI:** - Thêm mô tả, sau đó nhấp vào "Finish set up."

> **EN:**
> Once setup is complete, the project becomes available to all members of your organization.

**VI:** Sau khi thiết lập hoàn tất, project này sẽ khả dụng cho tất cả thành viên trong tổ chức của bạn.

### For users
### Dành cho người dùng

> **EN:**
> After an admin has set up Enterprise Search, you'll see the "Ask {Org Name}" project starred in your sidebar. Here's how to get started:

**VI:** Sau khi quản trị viên đã thiết lập Enterprise Search, bạn sẽ thấy project "Ask {Org Name}" được gắn dấu sao ở thanh bên của mình. Dưới đây là cách bắt đầu:

> **EN:**
> - Click on the project in your sidebar.

**VI:** - Nhấp vào project đó trong thanh bên của bạn.

> **EN:**
> - Follow the guided onboarding flow to connect to the recommended services.

**VI:** - Làm theo luồng hướng dẫn (onboarding) để kết nối với các dịch vụ được khuyến nghị.

> **EN:**
> - Authenticate with each service you want to search (Slack, Google, Microsoft 365, etc.).

**VI:** - Xác thực với từng dịch vụ mà bạn muốn tìm kiếm (Slack, Google, Microsoft 365, v.v.).

> **EN:**
> - Start asking Claude questions about your organization's knowledge.

**VI:** - Bắt đầu đặt câu hỏi cho Claude về kho tri thức của tổ chức bạn.

> **EN:**
> The more connectors you enable, the more comprehensive your search results will be. You can always add more connectors later by clicking "Connect" in the project's Instructions section.

**VI:** Bạn bật càng nhiều Connectors thì kết quả tìm kiếm sẽ càng toàn diện. Bạn luôn có thể thêm các Connectors khác sau này bằng cách nhấp vào "Connect" trong phần Instructions của project.

## That's a lot of data … is this safe?
## Khối lượng dữ liệu lớn như vậy … liệu có an toàn không?

> **EN:**
> In short, yes. Enterprise Search only shows what you already have permission to access in the original connected tool. Plus, your conversations remain private, and your connected data isn't indexed or stored separately.

**VI:** Nói ngắn gọn là có. Enterprise Search chỉ hiển thị những nội dung mà bạn vốn đã có quyền truy cập trong công cụ gốc được kết nối. Thêm vào đó, các cuộc trò chuyện của bạn vẫn được giữ riêng tư, và dữ liệu đã kết nối không bị lập chỉ mục (index) hay lưu trữ riêng.

## Lesson reflection
## Tự chiêm nghiệm sau bài học

> **EN:**
> Before moving on, consider:

**VI:** Trước khi chuyển sang phần tiếp theo, hãy cân nhắc:

> **EN:**
> - What questions do you frequently ask colleagues that could be answered by searching your organization's documents and communications?

**VI:** - Bạn thường hỏi đồng nghiệp những câu hỏi nào mà thực tế có thể tự tìm câu trả lời bằng cách tra cứu tài liệu và trao đổi nội bộ của tổ chức?

> **EN:**
> - Are there onboarding or training scenarios where Enterprise Search could help new team members get up to speed faster?

**VI:** - Có tình huống onboarding hoặc đào tạo nào mà Enterprise Search có thể giúp thành viên mới bắt nhịp nhanh hơn không?

> **EN:**
> - Which data sources would be most valuable to connect for your specific role?

**VI:** - Những nguồn dữ liệu nào sẽ có giá trị nhất để kết nối đối với vai trò cụ thể của bạn?

## What's next
## Bước tiếp theo

> **EN:**
> In the next lesson, you'll learn about Research — Claude's capability for deep, multi-step investigations that go beyond quick lookups to comprehensive analysis.

**VI:** Trong bài học tiếp theo, bạn sẽ tìm hiểu về Research — khả năng điều tra chuyên sâu, nhiều bước của Claude, vượt xa việc tra cứu nhanh để mang lại phân tích toàn diện.

> **EN:**
> For more information on Enterprise Search, visit the [Anthropic Help Center](https://support.claude.com/en/articles/12489464-using-enterprise-search).

**VI:** Để biết thêm thông tin về Enterprise Search, hãy truy cập [Trung tâm Trợ giúp Anthropic](https://support.claude.com/en/articles/12489464-using-enterprise-search).
