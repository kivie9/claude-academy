# 3.3 — Research for deep dives
**Tiêu đề (VI):** Research cho nghiên cứu chuyên sâu
- **Khóa học:** Claude 101 · **Chương 3:** Expanding Claude's reach
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/research-mode-for-deep-dives
- **Bản tiếng Anh nguyên gốc:** [`03-research-for-deep-dives.en.md`](./03-research-for-deep-dives.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Plan availability
> Research is available on paid plans (Pro, Max, Ultra, Team, and Enterprise).
> Important
> Web search must be enabled for Research to function. If you haven't already turned on web search, you can do so from the same + menu. If you have the new Claude experience, there's no web search toggle. Claude searches the web when it helps.

**Bản dịch ghi chú cập nhật (VI):** Phạm vi gói hỗ trợ
Research hiện khả dụng trên các gói trả phí (Pro, Max, Ultra, Team và Enterprise).

Lưu ý quan trọng
Tính năng tìm kiếm web phải được bật để Research có thể hoạt động. Nếu bạn chưa bật tìm kiếm web, bạn có thể bật ngay trong cùng menu +. Nếu bạn đang sử dụng giao diện Claude mới, sẽ không có nút bật/tắt tìm kiếm web riêng — Claude sẽ tự động tìm kiếm web khi cần thiết.

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 12 minutes*

**VI:** *Thời lượng ước tính: 12 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Explain what Research does: systematic, multi-source investigation

**VI:** - Giải thích được chức năng của Research: điều tra thông tin một cách có hệ thống từ nhiều nguồn

> **EN:**
> - Identify when to use Research for comprehensive information gathering

**VI:** - Xác định được thời điểm nên dùng Research để thu thập thông tin toàn diện

> **EN:**
> - Understand how Research uses Thinking to plan its approach before it gathers information

**VI:** - Hiểu cách Research sử dụng Thinking để lập kế hoạch tiếp cận trước khi thu thập thông tin

> **EN:**
> - Write effective Research prompts for complex investigations

**VI:** - Viết được các prompt hiệu quả cho Research khi thực hiện những nghiên cứu phức tạp

## Researching with Claude
## Nghiên cứu cùng Claude

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - **Research transforms how Claude finds and analyzes information.** Instead of a single search, Claude operates agentically—conducting multiple searches that build on each other while determining exactly what to investigate next. It explores different angles of your question automatically and works through open questions systematically.

**VI:** - **Research thay đổi hoàn toàn cách Claude tìm kiếm và phân tích thông tin.** Thay vì chỉ thực hiện một lượt tìm kiếm đơn lẻ, Claude vận hành theo cơ chế agentic (tự chủ từng bước) — thực hiện nhiều lượt tìm kiếm nối tiếp và bổ trợ lẫn nhau, đồng thời tự xác định chính xác nội dung cần điều tra tiếp theo. Claude sẽ tự động khai thác các góc nhìn khác nhau của câu hỏi và xử lý các vấn đề còn bỏ ngỏ một cách có hệ thống.

> **EN:**
> - **Research takes longer than your usual search** — a few minutes or more, depending on the question. That's because it isn't one lookup: Claude can send out many searches at once, sometimes across hundreds of sources, and pull what they find into one answer. That work isn't instant.

**VI:** - **Research mất nhiều thời gian hơn tìm kiếm thông thường** — khoảng vài phút hoặc lâu hơn tùy thuộc vào câu hỏi. Lý do là vì đây không phải một lượt tra cứu đơn lẻ: Claude có thể triển khai nhiều lượt tìm kiếm cùng lúc, đôi khi quét qua hàng trăm nguồn dữ liệu, rồi tổng hợp các kết quả tìm được thành một câu trả lời duy nhất. Quá trình này không thể diễn ra tức thì.

> **EN:**
> - **Research works with Thinking, so Claude can plan its approach before it searches.** It breaks a complex request into manageable pieces, then gathers what each piece needs.

**VI:** - **Research kết hợp cùng Thinking để Claude lập kế hoạch tiếp cận trước khi tìm kiếm.** Claude chia nhỏ một yêu cầu phức tạp thành các phần dễ xử lý hơn, sau đó thu thập đúng thông tin mà từng phần cần.

> **EN:**
> - **Citations make verification easy.** Research delivers thorough answers complete with easy-to-check citations, so you can trust Claude's findings and quickly verify sources yourself.

**VI:** - **Trích dẫn giúp việc kiểm chứng trở nên dễ dàng.** Research cung cấp câu trả lời chi tiết kèm theo các trích dẫn dễ kiểm tra, giúp bạn tin tưởng vào kết quả của Claude và nhanh chóng tự đối chiếu nguồn thông tin.

## What is Research?
## Research là gì?

> **EN:**
> Research is an advanced feature that transforms Claude from a conversational assistant into a systematic investigator. When you enable Research, Claude doesn't just answer your question—it explores it from multiple angles, synthesizing information from across the web and your connected integrations.

**VI:** Research là một tính năng nâng cao giúp biến Claude từ một trợ lý hội thoại thành một nhà nghiên cứu có hệ thống. Khi bạn bật Research, Claude không chỉ trả lời câu hỏi một cách đơn thuần mà sẽ khảo sát vấn đề từ nhiều góc độ, tổng hợp thông tin từ khắp mạng web cũng như các tích hợp bạn đã kết nối.

> **EN:**
> Think of it as having a skilled research assistant who gathers information, cross-references sources, and compiles a comprehensive report while you stay on your own work.

**VI:** Hãy hình dung tính năng này như một trợ lý nghiên cứu lành nghề: thu thập thông tin, đối chiếu chéo các nguồn và biên soạn thành một báo cáo toàn diện trong khi bạn vẫn tập trung vào công việc riêng của mình.

> **EN:**
> Research is particularly valuable when you need more than a quick answer. It's designed for situations where a thorough understanding requires pulling together information from multiple sources, comparing different perspectives, and synthesizing findings into actionable insights.

**VI:** Research đặc biệt hữu ích khi bạn cần nhiều hơn một câu trả lời nhanh. Tính năng này được thiết kế cho những tình huống đòi hỏi sự thấu hiểu sâu sắc: phải tập hợp thông tin từ nhiều nguồn, so sánh các quan điểm khác nhau và tổng hợp kết quả thành những nhận định có thể áp dụng ngay.

## When to use Research
## Khi nào nên dùng Research

> **EN:**
> Understanding when to use Research versus other Claude capabilities helps you get the best results for your specific needs.

**VI:** Hiểu rõ khi nào nên dùng Research thay vì các khả năng khác của Claude sẽ giúp bạn đạt được kết quả tốt nhất cho từng nhu cầu cụ thể.

> **EN:**
> [Embedded: Research or not? — interactive exercise](https://academy.claude.com/embed/courses/claude-101/ResearchOrNot?lesson=research-mode-for-deep-dives&props=%7B%22title%22%3A%22Research%20or%20not%3F%20%E2%80%94%20interactive%20exercise%22%7D)

**VI:** [Nội dung nhúng: Có nên dùng Research hay không? — bài tập tương tác](https://academy.claude.com/embed/courses/claude-101/ResearchOrNot?lesson=research-mode-for-deep-dives&props=%7B%22title%22%3A%22Research%20or%20not%3F%20%E2%80%94%20interactive%20exercise%22%7D)

> **EN:**
> **Use Research when you need:**

**VI:** **Hãy dùng Research khi bạn cần:**

> **EN:**
> - Comprehensive reports that synthesize information from multiple sources

**VI:** - Các báo cáo toàn diện tổng hợp thông tin từ nhiều nguồn

> **EN:**
> - In-depth analysis across the web and your connected integrations (like Google Workspace)

**VI:** - Phân tích chuyên sâu trên web và các tích hợp đã kết nối của bạn (như Google Workspace)

> **EN:**
> - Thorough investigations that would typically require hours of manual work

**VI:** - Những cuộc tìm hiểu kỹ lưỡng mà thông thường bạn phải mất hàng giờ làm thủ công

> **EN:**
> - Comparative analysis, such as evaluating competitors or vendor options

**VI:** - Phân tích so sánh, chẳng hạn như đánh giá đối thủ cạnh tranh hoặc các lựa chọn nhà cung cấp

> **EN:**
> - Reports with citations you can verify

**VI:** - Báo cáo đi kèm trích dẫn để bạn có thể kiểm chứng

> **EN:**
> **Research is ideal for tasks like:**

**VI:** **Research rất lý tưởng cho các tác vụ như:**

> **EN:**
> - Market analysis and competitive research

**VI:** - Phân tích thị trường và nghiên cứu đối thủ cạnh tranh

> **EN:**
> - Planning complex projects, like team offsites or product launches

**VI:** - Lập kế hoạch cho các dự án phức tạp, chẳng hạn như tổ chức sự kiện gắn kết đội ngũ (team offsite) hoặc ra mắt sản phẩm

> **EN:**
> - Synthesizing information from your email, calendar, and documents

**VI:** - Tổng hợp thông tin từ email, lịch và tài liệu của bạn

> **EN:**
> - Creating technical documentation that draws from multiple sources

**VI:** - Tạo tài liệu kỹ thuật dựa trên nhiều nguồn tham khảo

> **EN:**
> - Preparing briefings that require current, verified information

**VI:** - Chuẩn bị báo cáo tóm tắt đòi hỏi thông tin cập nhật và đã được xác thực

> **EN:**
> **Consider web search instead when:**

**VI:** **Thay vào đó, hãy cân nhắc dùng tìm kiếm web thông thường khi:**

> **EN:**
> - You need a quick, specific fact (like today's stock price or a company's address)

**VI:** - Bạn cần một dữ kiện nhanh, cụ thể (như giá cổ phiếu hôm nay hoặc địa chỉ của một công ty)

> **EN:**
> - The answer requires only one or two sources

**VI:** - Câu trả lời chỉ cần một hoặc hai nguồn thông tin

> **EN:**
> - Speed matters more than comprehensiveness

**VI:** - Tốc độ quan trọng hơn mức độ toàn diện

> **EN:**
> **Consider turning on Thinking instead when:**

**VI:** **Thay vào đó, hãy cân nhắc bật Thinking khi:**

> **EN:**
> - You need deep reasoning on a complex problem that doesn't require external information

**VI:** - Bạn cần suy luận chuyên sâu về một bài toán phức tạp mà không cần thông tin từ bên ngoài

> **EN:**
> - You're working on mathematical problems, code debugging, or logical analysis

**VI:** - Bạn đang giải quyết bài toán toán học, gỡ lỗi mã nguồn (debugging) hoặc phân tích logic

> **EN:**
> - The answer comes from reasoning through a problem rather than gathering information

**VI:** - Câu trả lời đến từ việc lập luận giải quyết vấn đề thay vì thu thập thông tin

> **EN:**
> **Consider enterprise search instead when:**

**VI:** **Thay vào đó, hãy cân nhắc dùng tìm kiếm doanh nghiệp (enterprise search) khi:**

> **EN:**
> - You need answers that draw from your organization's internal knowledge — documents, Slack threads, emails, meeting notes

**VI:** - Bạn cần câu trả lời khai thác từ kho tri thức nội bộ của tổ chức — tài liệu, chuỗi tin nhắn Slack, email, biên bản cuộc họp

> **EN:**
> - You're onboarding and want to quickly find how your company handles something (like policies, processes, or past decisions)

**VI:** - Bạn đang trong quá trình hội nhập nhân sự mới (onboarding) và muốn nhanh chóng tìm hiểu cách công ty xử lý một vấn đề nào đó (như chính sách, quy trình hoặc các quyết định trước đây)

> **EN:**
> - You're asking a question that's specific to your company, not the public web

**VI:** - Bạn đang đặt câu hỏi mang tính đặc thù riêng của công ty, không có trên mạng web công khai

## How Research works
## Cách Research hoạt động

> **EN:**
> When you enable Research, you're activating an agentic, multi-step process that goes far beyond a simple web search. Claude autonomously decides what to search next based on what it has already found, pursuing leads and filling gaps without you needing to direct each step.

**VI:** Khi bật Research, bạn đang kích hoạt một quy trình nhiều bước theo cơ chế agentic, vượt xa một lượt tìm kiếm web đơn giản. Claude tự chủ quyết định nội dung cần tìm tiếp theo dựa trên những gì đã phát hiện, lần theo các manh mối và lấp đầy những khoảng trống thông tin mà không cần bạn phải chỉ dẫn từng bước.

> **EN:**
> - **Step 1: Claude plans its approach.** Claude thinks through its approach before it searches: it breaks down your request, identifies what information it needs, and plans how to investigate the different angles of your question.

**VI:** - **Bước 1: Claude lập kế hoạch tiếp cận.** Trước khi tìm kiếm, Claude suy nghĩ thấu đáo về hướng đi: phân tách yêu cầu của bạn, xác định những thông tin cần có và lên kế hoạch khai thác các khía cạnh khác nhau của câu hỏi.

> **EN:**
> - **Step 2: Claude conducts multiple searches.** Rather than running a single search, Claude conducts many searches that build on each other. It determines what to investigate next based on what it finds, pursuing promising leads and filling in gaps.

**VI:** - **Bước 2: Claude thực hiện nhiều lượt tìm kiếm.** Thay vì chỉ chạy một lần tìm kiếm duy nhất, Claude thực hiện hàng loạt lượt tìm kiếm nối tiếp và bổ trợ cho nhau. Dựa vào kết quả thu được, Claude quyết định bước điều tra tiếp theo, bám sát các đầu mối tiềm năng và bù đắp các thông tin còn thiếu.

> **EN:**
> - **Step 3: Claude synthesizes findings.** After gathering information from multiple sources—including the web and any connected integrations like Gmail, Google Calendar, or Google Drive—Claude compiles everything into a comprehensive, well-organized report.

**VI:** - **Bước 3: Claude tổng hợp kết quả.** Sau khi thu thập thông tin từ nhiều nguồn — bao gồm mạng web và các tích hợp đã kết nối như Gmail, Google Calendar hay Google Drive — Claude biên tập toàn bộ nội dung thành một báo cáo đầy đủ và có cấu trúc rõ ràng.

> **EN:**
> - **Step 4: Claude provides citations.** Every claim in Research reports links back to its source, making it easy to verify information and dig deeper when needed.

**VI:** - **Bước 4: Claude cung cấp trích dẫn.** Mọi nhận định trong báo cáo Research đều được gắn liên kết về nguồn gốc, giúp bạn dễ dàng kiểm chứng thông tin và tìm hiểu sâu hơn khi cần.

## Using Research in practice
## Sử dụng Research trong thực tế

> **EN:**
> Here's how to enable and use Research:

**VI:** Dưới đây là cách bật và sử dụng Research:

> **EN:**
> - Click the **+** button on the bottom left of your chat interface

**VI:** - Nhấn vào nút **+** ở góc dưới bên trái giao diện trò chuyện

> **EN:**
> - Select **Research** from the menu—it appears highlighted once active

**VI:** - Chọn **Research** từ menu — mục này sẽ được tô sáng sau khi kích hoạt

> **EN:**
> - Enter your prompt and submit

**VI:** - Nhập prompt của bạn và gửi đi

> **EN:**
> - Claude will work in the background, and you'll see progress indicators as it searches and analyzes

**VI:** - Claude sẽ xử lý ở chế độ nền, và bạn sẽ thấy các chỉ báo tiến độ trong lúc Claude tìm kiếm và phân tích

> **EN:**
> Important

**VI:** Lưu ý quan trọng

> **EN:**
> Web search must be enabled for Research to function. If you haven't already turned on web search, you can do so from the same **+** menu.

**VI:** Tính năng tìm kiếm web phải được bật để Research có thể hoạt động. Nếu bạn chưa bật tìm kiếm web, bạn có thể bật ngay trong cùng menu **+**.

### Tips for effective Research prompts
### Mẹo viết prompt hiệu quả cho Research

> **EN:**
> Since a Research run takes minutes rather than seconds, investing time in crafting your prompt pays off. Here are some strategies:

**VI:** Vì một lượt chạy Research mất vài phút thay vì vài giây, việc đầu tư thời gian trau chuốt prompt sẽ mang lại kết quả xứng đáng. Dưới đây là một số chiến lược hữu ích:

> **EN:**
> - **Be specific about your goals.** Instead of "Tell me about the EV market," try "Analyze the electric vehicle battery market—identify key players, technology trends, and supply chain challenges that might affect investment decisions."

**VI:** - **Nêu cụ thể mục tiêu của bạn.** Thay vì viết "Hãy cho tôi biết về thị trường xe điện", hãy thử "Phân tích thị trường pin xe điện — xác định các doanh nghiệp chủ chốt, xu hướng công nghệ và những thách thức về chuỗi cung ứng có thể ảnh hưởng đến quyết định đầu tư."

> **EN:**
> - **Specify the sections or structure you want.** Claude will organize its findings around the structure you provide. For example: "Compare venue options for a team offsite including: location and accessibility, meeting space and amenities, catering options, and pricing considerations."

**VI:** - **Chỉ rõ các phần hoặc cấu trúc bạn mong muốn.** Claude sẽ sắp xếp kết quả nghiên cứu theo đúng cấu trúc bạn đưa ra. Ví dụ: "So sánh các lựa chọn địa điểm tổ chức team offsite bao gồm: vị trí và khả năng di chuyển, không gian họp và tiện nghi, dịch vụ ăn uống, cùng các yếu tố về chi phí."

> **EN:**
> - **Include relevant constraints.** Budget ranges, timelines, geographic requirements, and other parameters help Claude focus its research on relevant options.

**VI:** - **Đưa vào các ràng buộc liên quan.** Mức ngân sách, mốc thời gian, yêu cầu về địa lý và các thông số khác sẽ giúp Claude tập trung nghiên cứu vào những phương án phù hợp.

> **EN:**
> - **Ask Claude to help refine your prompt.** If you're not sure how to frame your research question, you can even ask Claude to help you write a better Research prompt before enabling the feature.

**VI:** - **Nhờ Claude hỗ trợ tinh chỉnh prompt.** Nếu bạn chưa chắc nên đặt câu hỏi nghiên cứu như thế nào, bạn hoàn toàn có thể nhờ Claude giúp viết một prompt tốt hơn cho Research trước khi bật tính năng này.

### Working with connected integrations
### Làm việc với các tích hợp đã kết nối

> **EN:**
> When you have Google Workspace or other integrations connected, Research becomes even more powerful. Claude can pull context from your emails, calendar, and documents alongside web research.

**VI:** Khi bạn đã kết nối Google Workspace hoặc các tích hợp khác, Research sẽ trở nên mạnh mẽ hơn nữa. Claude có thể lấy ngữ cảnh từ email, lịch và tài liệu của bạn song song với việc nghiên cứu trên web.

> **EN:**
> For example, you might ask Claude to:

**VI:** Ví dụ, bạn có thể yêu cầu Claude:

> **EN:**
> - “Summarize what's been discussed about Project X across my emails and Slack, then research industry best practices for similar initiatives”[Open in Claude](https://claude.ai/new?q=Summarize%20what%27s%20been%20discussed%20about%20Project%20X%20across%20my%20emails%20and%20Slack%2C%20then%20research%20industry%20best%20practices%20for%20similar%20initiatives)

**VI:** - “Tóm tắt những gì đã được thảo luận về Dự án X qua email và Slack của tôi, sau đó nghiên cứu các phương pháp hay nhất (best practices) trong ngành cho những sáng kiến tương tự”[Mở trong Claude](https://claude.ai/new?q=Summarize%20what%27s%20been%20discussed%20about%20Project%20X%20across%20my%20emails%20and%20Slack%2C%20then%20research%20industry%20best%20practices%20for%20similar%20initiatives)

> **EN:**
> - “Review my calendar commitments for next week and research each company I'm meeting with”[Open in Claude](https://claude.ai/new?q=Review%20my%20calendar%20commitments%20for%20next%20week%20and%20research%20each%20company%20I%27m%20meeting%20with)

**VI:** - “Rà soát lịch hẹn của tôi trong tuần tới và nghiên cứu về từng công ty mà tôi sẽ gặp”[Mở trong Claude](https://claude.ai/new?q=Review%20my%20calendar%20commitments%20for%20next%20week%20and%20research%20each%20company%20I%27m%20meeting%20with)

> **EN:**
> - “Find all internal documents about our pricing strategy and compare to how competitors are positioning themselves”[Open in Claude](https://claude.ai/new?q=Find%20all%20internal%20documents%20about%20our%20pricing%20strategy%20and%20compare%20to%20how%20competitors%20are%20positioning%20themselves)

**VI:** - “Tìm tất cả tài liệu nội bộ về chiến lược định giá của chúng ta và so sánh với cách các đối thủ đang định vị sản phẩm”[Mở trong Claude](https://claude.ai/new?q=Find%20all%20internal%20documents%20about%20our%20pricing%20strategy%20and%20compare%20to%20how%20competitors%20are%20positioning%20themselves)

> **EN:**
> When using Research with integrations, you can steer Claude by saying things like "Pull relevant context from my Google Drive" or "Include insights from my recent emails on this topic."

**VI:** Khi sử dụng Research cùng các tích hợp, bạn có thể định hướng Claude bằng những câu như "Lấy ngữ cảnh liên quan từ Google Drive của tôi" hoặc "Bổ sung thêm thông tin từ các email gần đây của tôi về chủ đề này."

## Lesson reflection
## Câu hỏi suy ngẫm

> **EN:**
> Before moving on, consider:

**VI:** Trước khi chuyển sang phần tiếp theo, hãy thử suy nghĩ:

> **EN:**
> - What research tasks in your work typically require gathering information from multiple sources?

**VI:** - Trong công việc của bạn, những tác vụ nghiên cứu nào thường đòi hỏi phải thu thập thông tin từ nhiều nguồn?

> **EN:**
> - How might combining Research with your connected integrations (like Google Workspace) change your workflow?

**VI:** - Việc kết hợp Research với các tích hợp đã kết nối (như Google Workspace) có thể thay đổi quy trình làm việc của bạn như thế nào?

> **EN:**
> - What's a complex question you've been putting off because it would take too much research time?

**VI:** - Có câu hỏi phức tạp nào bạn vẫn đang trì hoãn vì nghĩ rằng sẽ mất quá nhiều thời gian để nghiên cứu không?

## What's next
## Tiếp theo

> **EN:**
> In the next section we're putting it all together. You'll see how everything you've learned comes together through real-world use cases organized by role, and discover additional ways to interact with Claude beyond the web interface.

**VI:** Trong phần tiếp theo, chúng ta sẽ tổng hợp lại toàn bộ kiến thức. Bạn sẽ thấy mọi điều đã học kết hợp với nhau như thế nào qua các tình huống ứng dụng thực tế được phân theo vai trò, đồng thời khám phá thêm những cách tương tác với Claude ngoài giao diện web.

> **EN:**
> For more information on Research, including video tutorials, visit the [Anthropic Help Center](https://support.claude.com/en/articles/11088861-using-research-on-claude-ai).

**VI:** Để biết thêm thông tin về tính năng Research, bao gồm các video hướng dẫn, hãy truy cập [Anthropic Help Center](https://support.claude.com/en/articles/11088861-using-research-on-claude-ai).
