# 9.9 — Qualities of agents
**Tiêu đề (VI):** Những phẩm chất của agent
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276808
- **Bản tiếng Anh nguyên gốc:** [`09-qualities-of-agents.en.md`](./09-qualities-of-agents.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> After exploring Claude Code and Computer Use, we can identify key patterns that reveal what makes agents successful. Both tools demonstrate a systematic approach to problem-solving that relies on focused tool usage, environmental awareness, and iterative execution.

**VI:** Sau khi tìm hiểu Claude Code và Computer Use, chúng ta có thể nhận diện những mô thức cốt lõi lý giải điều gì tạo nên thành công cho các agent. Cả hai công cụ đều thể hiện một phương pháp giải quyết vấn đề có hệ thống, dựa trên việc sử dụng tool tập trung, nhận thức về môi trường và thực thi lặp đi lặp lại.

## How Agents Work in Practice
## Cách agent hoạt động trong thực tế

> **EN:**
> When Claude was asked to add a test for a specific corner case, it followed a clear pattern of tool usage. The agent made four distinct tool calls: two to read existing files, one to update a file, and one to run tests. This breakdown reveals something important about agent behavior.

**VI:** Khi được yêu cầu thêm một bài test cho một trường hợp biên cụ thể, Claude đã tuân theo một mô thức sử dụng tool rất rõ ràng. Agent thực hiện bốn tool call riêng biệt: hai lần để đọc các file hiện có, một lần để cập nhật file và một lần để chạy test. Sự phân bổ này cho thấy một điều quan trọng về hành vi của agent.

> **EN:**
> Three of these calls were purely about gathering information from the environment - understanding the existing codebase before making changes. Only one call actually modified the environment. This pattern of "observe first, then act" appears consistently across both Claude Code and Computer Use.

**VI:** Ba trong số các lệnh gọi đó thuần túy nhằm thu thập thông tin từ môi trường — hiểu rõ codebase hiện tại trước khi thực hiện thay đổi. Chỉ có duy nhất một lệnh gọi thực sự tác động làm thay đổi môi trường. Mô thức "quan sát trước, hành động sau" này xuất hiện nhất quán ở cả Claude Code lẫn Computer Use.

> **EN:**
> Computer Use follows the same approach when testing web applications. Each tool call returns a screenshot, giving Claude immediate visual feedback about the current state of the interface. This constant feedback loop allows the agent to understand what's happening and adjust its next actions accordingly.

**VI:** Computer Use cũng áp dụng cách tiếp cận tương tự khi kiểm thử các ứng dụng web. Mỗi tool call trả về một ảnh chụp màn hình, cung cấp cho Claude phản hồi trực quan tức thì về trạng thái hiện tại của giao diện. Vòng lặp phản hồi liên tục này cho phép agent hiểu chuyện gì đang xảy ra và điều chỉnh các hành động tiếp theo cho phù hợp.

## Comparing Agent Approaches
## So sánh các cách tiếp cận của agent

> **EN:**
> Both Claude Code and Computer Use share several fundamental characteristics that make them effective:

**VI:** Cả Claude Code và Computer Use đều chia sẻ một số đặc điểm nền tảng giúp chúng hoạt động hiệu quả:

> **EN:**
> - Tool-based execution: Both systems use tools extensively and run them in loops until reaching success criteria or hitting an error

**VI:** - Thực thi dựa trên tool: Cả hai hệ thống đều sử dụng tool một cách sâu rộng và chạy chúng trong các vòng lặp cho đến khi đạt tiêu chí thành công hoặc gặp lỗi

> **EN:**
> - Environmental context: Rather than relying on detailed prompts or RAG processes, they gather context directly through tool interactions

**VI:** - Ngữ cảnh từ môi trường: Thay vì dựa vào các prompt chi tiết hay quy trình RAG, chúng thu thập ngữ cảnh trực tiếp thông qua tương tác với tool

> **EN:**
> - Focused toolsets: Each agent has a small, well-defined set of tools with clear purposes

**VI:** - Bộ tool tập trung: Mỗi agent sở hữu một tập hợp nhỏ các tool được định nghĩa chặt chẽ với mục đích rõ ràng

> **EN:**
> - High-value, low-risk tasks: Both tackle complex problems where mistakes are manageable

**VI:** - Tác vụ giá trị cao, rủi ro thấp: Cả hai đều xử lý những bài toán phức tạp mà sai sót vẫn nằm trong tầm kiểm soát

> **EN:**
> - Low error costs: Computer Use has very low error costs, while Claude Code has low but not negligible costs

**VI:** - Chi phí sai sót thấp: Computer Use có chi phí sai sót rất thấp, trong khi chi phí của Claude Code cũng thấp nhưng không phải là không đáng kể

## Key Qualities of Effective Agents
## Những phẩm chất cốt lõi của một agent hiệu quả

> **EN:**
> Based on these observations, successful agents share four critical qualities:

**VI:** Dựa trên những quan sát này, các agent thành công đều có chung bốn phẩm chất thiết yếu:

### Focused Tool Sets Running in Loops
### Bộ tool tập trung vận hành trong vòng lặp

> **EN:**
> Agents work best with a small number of simple, well-defined tools. They keep executing these tools until reaching an iteration limit, encountering an error, or meeting success criteria. This iterative approach allows for course correction and refinement.

**VI:** Agent hoạt động hiệu quả nhất với một số lượng nhỏ các tool đơn giản và được định nghĩa rõ ràng. Chúng liên tục thực thi các tool này cho đến khi chạm giới hạn số lần lặp, gặp lỗi hoặc đáp ứng tiêu chí thành công. Cách tiếp cận lặp đi lặp lại này cho phép điều chỉnh hướng đi và tinh chỉnh kết quả.

### Context is Everything
### Ngữ cảnh là tất cả

> **EN:**
> Claude has no inherent knowledge of your specific environment. It needs tools to read from and understand the current state of whatever system it's working with. The quality of context gathering directly impacts agent performance.

**VI:** Claude không có sẵn bất kỳ hiểu biết nào về môi trường cụ thể của bạn. Nó cần các tool để đọc và nắm bắt trạng thái hiện tại của hệ thống mà nó đang làm việc cùng. Chất lượng thu thập ngữ cảnh tác động trực tiếp đến hiệu suất của agent.

### High Value Tasks with Low Error Costs
### Tác vụ giá trị cao với chi phí sai sót thấp

> **EN:**
> Agents excel at complex, knowledge-intensive work where mistakes won't cause major damage. Writing code is a perfect example - it requires significant expertise, but errors can be caught and fixed without catastrophic consequences. Avoid using agents for high-stakes decisions where errors could have serious economic or safety impacts.

**VI:** Agent phát huy thế mạnh vượt trội ở những công việc phức tạp, đòi hỏi nhiều tri thức chuyên môn nhưng sai sót không gây thiệt hại lớn. Viết code là một ví dụ điển hình — công việc này đòi hỏi chuyên môn cao, nhưng lỗi sai có thể được phát hiện và khắc phục mà không dẫn đến hậu quả thảm khốc. Tránh sử dụng agent cho các quyết định mang tính sống còn, nơi sai sót có thể gây ra tác động nghiêm trọng về kinh tế hoặc an toàn.

### Continuous Evaluation
### Đánh giá liên tục

> **EN:**
> The only reliable way to build effective agents is through rigorous testing. Create evaluation criteria and continuously test your agent's performance against real scenarios. This feedback loop is essential for identifying weaknesses and improving reliability.

**VI:** Cách đáng tin cậy duy nhất để xây dựng các agent hiệu quả là thông qua kiểm thử nghiêm ngặt. Hãy thiết lập các tiêu chí đánh giá và liên tục kiểm tra hiệu suất của agent trên các kịch bản thực tế. Vòng lặp phản hồi này là yếu tố thiết yếu để phát hiện điểm yếu và nâng cao độ tin cậy.

> **EN:**
> Understanding these patterns helps explain why Claude Code and Computer Use work so well - they're designed around these fundamental principles of effective agent architecture. When building your own agents, keep these qualities in mind to create systems that are both powerful and reliable.

**VI:** Hiểu rõ những mô thức này sẽ lý giải vì sao Claude Code và Computer Use hoạt động hiệu quả đến vậy — chúng được thiết kế xoay quanh chính những nguyên tắc nền tảng của kiến trúc agent hiệu quả. Khi tự xây dựng agent của riêng mình, bạn hãy ghi nhớ những phẩm chất này để tạo ra các hệ thống vừa mạnh mẽ vừa đáng tin cậy.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We have now taken a look at two agent type tools authored by Anthropic. So let's now spend some time to reflect on how they work and use that knowledge to better understand what agents are all about. First, I want to review Claude code. I went back to our small project and gave Claude an additional task. I asked it to write out some tasks for a particular corner case. Claude then used a series of tools to fulfill the request. And I've shown the entire log for this operation on the screen. Now, out of all these different tool calls, two were used to read existing files inside the project, one was used to write to a file, and one was used to run a test. Now, I'd like to think critically about each of these different tool calls and what they were meant to achieve.

**VI [00:00]:** Chúng ta vừa cùng xem qua hai công cụ dạng agent do Anthropic phát triển. Bây giờ, hãy dành chút thời gian nhìn lại cách chúng hoạt động và vận dụng kiến thức đó để hiểu sâu hơn bản chất của agent. Đầu tiên, tôi muốn xem xét lại Claude Code. Tôi đã quay lại dự án nhỏ của chúng ta và giao thêm một nhiệm vụ cho Claude: yêu cầu nó viết ra một số tác vụ cho một trường hợp biên cụ thể. Sau đó, Claude đã sử dụng hàng loạt tool để hoàn thành yêu cầu này, và tôi đã hiển thị toàn bộ nhật ký thao tác trên màn hình. Trong số các tool call đó, có hai lần dùng để đọc các file hiện có trong dự án, một lần dùng để ghi vào file và một lần dùng để chạy test. Bây giờ, hãy cùng phân tích kỹ từng tool call này và mục đích thực sự đằng sau chúng.

> **EN [00:37]:** In other words, why did Claude decide to use each? Well, three out of the four tool calls were really intended to gather information about the environment. By environment here, I really mean the code base that Claude was operating on. The one remaining call was intended to modify the environment in some way. We can see a similar pattern with computer use. When I asked Claude to test out that mentioner component, Claude made a variety of different tool calls. Just so you know, the computer use tools automatically return screenshots. So if Claude attempts to type or move the mouse, it'll immediately get some visual feedback of the environment.

**VI [00:37]:** Nói cách khác, tại sao Claude lại quyết định dùng từng tool như vậy? Thực chất, ba trong số bốn tool call đó đều nhằm thu thập thông tin về môi trường. Ở đây, khái niệm môi trường chính là codebase mà Claude đang thao tác trên đó. Lệnh gọi duy nhất còn lại nhằm thay đổi môi trường theo một cách nào đó. Chúng ta cũng thấy mô thức tương tự ở Computer Use. Khi tôi yêu cầu Claude kiểm thử component mentioner đó, Claude đã thực hiện nhiều tool call khác nhau. Để bạn dễ hình dung, các tool của Computer Use sẽ tự động trả về ảnh chụp màn hình. Nhờ vậy, mỗi khi Claude thử gõ phím hay di chuyển chuột, nó sẽ nhận được ngay phản hồi trực quan về môi trường.

> **EN [01:13]:** So as we examine the tool use of Claude code and computer use, we start to notice a pattern really quickly. Both of them are using tools and these tools are largely focused on just delivering or getting information into Claude. Let's summarize some of this tool use inside of a table and use it to better understand what agents are all about and what really goes into making a successful agent. So in both Claude code and computer use, we're going to see that they share a wide variety of different qualities in how they work, how they run and how they are getting information into Claude. Both these make use of tools extensively and they both run tools inside of a loop until some goal is achieved or until some unrecoverable error occurs.

**VI [01:13]:** Vì vậy, khi quan sát cách dùng tool của Claude Code và Computer Use, chúng ta nhanh chóng nhận ra một mô thức chung. Cả hai đều sử dụng các tool và phần lớn các tool này tập trung vào việc cung cấp hoặc đưa thông tin vào cho Claude. Hãy cùng tóm tắt một phần cách sử dụng tool này trong một bảng so sánh để hiểu rõ hơn bản chất của agent và những yếu tố thực sự tạo nên một agent thành công. Ở cả Claude Code và Computer Use, chúng ta sẽ thấy chúng chia sẻ rất nhiều điểm chung về cách hoạt động, cách vận hành và cách thu thập thông tin cho Claude. Cả hai đều sử dụng tool rất nhiều và chạy các tool đó trong một vòng lặp cho đến khi đạt được mục tiêu hoặc gặp phải một lỗi không thể khắc phục.

> **EN [01:54]:** They both rely upon tool calls as their primary source of information about the environment, as opposed to relying upon some kind of rag process or relying upon a developer to write out a super detail prompt or relying upon a user to write out extensive instructions. They're both given a very small, very focused set of tools where each tool has a very clear purpose. Finally, they are both intended to work on high value problems, where failure doesn't cost much money. In other words, Claude is writing code, which is traditionally a very high value task. It takes a tremendous amount of knowledge and experience to write effective code. At the same time, if Claude makes a mistake in the code it generates, there's not necessarily an immediate, inherent economic or safety impact.

**VI [01:54]:** Cả hai đều dựa vào các tool call làm nguồn thông tin chính về môi trường, thay vì phụ thuộc vào một quy trình RAG nào đó, hay phụ thuộc vào việc lập trình viên phải viết một prompt siêu chi tiết, hoặc người dùng phải soạn hướng dẫn dài dòng. Cả hai đều được cấp một tập hợp tool rất nhỏ và rất tập trung, trong đó mỗi tool có một mục đích hết sức rõ ràng. Cuối cùng, cả hai đều được thiết kế để giải quyết các bài toán giá trị cao, nơi thất bại không gây tốn kém nhiều chi phí. Nói cách khác, Claude đang viết code — vốn là một công việc mang lại giá trị rất cao. Để viết được code hiệu quả đòi hỏi lượng lớn kiến thức và kinh nghiệm. Đồng thời, nếu Claude mắc lỗi trong đoạn code nó tạo ra, lỗi đó không nhất thiết gây ra tác động tức thời hay cố hữu về mặt kinh tế hoặc an toàn.

> **EN [02:37]:** Compare this to Claude, say, building a complex design for a bridge where an error could have a very large safety impact. In summary, when we consider building an agent, there are a few concepts we need to keep in mind. First, an agent is a language model that has access to a set of tools and is being executed repeatedly until a goal has been achieved. Second, context is king. Claude doesn't have any knowledge of the outside world at all, and it relies entirely upon being given a set of tools to inspect the environment. Third, we really want to think about using agents only when we have a high value task, where an error or failure won't have a large economic or safety impact.

**VI [02:37]:** Hãy thử so sánh điều này với việc Claude, chẳng hạn, thực hiện một thiết kế phức tạp cho một cây cầu, nơi chỉ một sai sót nhỏ cũng có thể gây ra hậu quả an toàn rất lớn. Tóm lại, khi cân nhắc xây dựng một agent, có một vài khái niệm cốt lõi chúng ta cần ghi nhớ. Thứ nhất, agent là một mô hình ngôn ngữ có quyền truy cập vào một tập hợp các tool và được thực thi lặp đi lặp lại cho đến khi hoàn thành mục tiêu. Thứ hai, ngữ cảnh là vua. Claude hoàn toàn không có bất kỳ kiến thức nào về thế giới bên ngoài và phụ thuộc hoàn toàn vào bộ tool được cung cấp để kiểm tra môi trường. Thứ ba, chúng ta chỉ nên cân nhắc dùng agent cho những tác vụ mang lại giá trị cao, nơi sai sót hay thất bại sẽ không gây ra tác động lớn về kinh tế hay an toàn.

> **EN [03:15]:** And finally, the best way to make sure you are building an effective agent is EVALS, creating some evaluation criteria and evaluating your agent against it is the only way to ensure that you are making an effective agent.

**VI [03:15]:** Và cuối cùng, cách tốt nhất để đảm bảo bạn đang xây dựng một agent hiệu quả chính là eval — việc thiết lập các tiêu chí đánh giá và kiểm chứng agent dựa trên các tiêu chí đó là cách duy nhất để chắc chắn rằng bạn đang tạo ra một agent hiệu quả.
