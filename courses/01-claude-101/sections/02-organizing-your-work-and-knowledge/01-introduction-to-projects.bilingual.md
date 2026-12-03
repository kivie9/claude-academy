# 2.1 — Introduction to projects
**Tiêu đề (VI):** Giới thiệu về Projects
- **Khóa học:** Claude 101 · **Chương 2:** Organizing your work and knowledge
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/introduction-to-projects
- **Bản tiếng Anh nguyên gốc:** [`01-introduction-to-projects.en.md`](./01-introduction-to-projects.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Pro tip
> Name your files descriptively. Claude uses file names to understand and
> retrieve the right information, so "Q4-2024-Brand-Guidelines.pdf" is more
> helpful than "document1.pdf."

**Bản dịch ghi chú cập nhật (VI):** Mẹo hay
Hãy đặt tên file thật mô tả rõ nội dung. Claude sử dụng tên file để hiểu và
truy xuất đúng thông tin, nên tên như "Q4-2024-Brand-Guidelines.pdf" sẽ hữu ích hơn
nhiều so với "document1.pdf."

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 14 minutes*

**VI:** *Thời lượng dự kiến: 14 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Explain what projects are and when to use them

**VI:** - Giải thích được Projects là gì và khi nào nên sử dụng chúng

> **EN:**
> - Create a new project with a name, description, and visibility settings

**VI:** - Tạo một project mới với tên, mô tả và thiết lập quyền hiển thị

> **EN:**
> - Add documents and files to your project's knowledge base

**VI:** - Thêm tài liệu và tệp tin vào cơ sở tri thức (knowledge base) của project

> **EN:**
> - Write effective project instructions to guide Claude's behavior

**VI:** - Viết hướng dẫn (instructions) hiệu quả cho project để định hướng hành vi của Claude

> **EN:**
> - Share projects with teammates (for Claude for Work (Team and Enterprise plan) users)

**VI:** - Chia sẻ Projects với đồng đội (dành cho người dùng gói Claude for Work — Team và Enterprise)

## Video
## Video

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - **Projects are self-contained workspaces** with their own memory, chat histories, knowledge bases, and customized instructions. Think of them as dedicated environments for specific work streams.

**VI:** - **Projects là các không gian làm việc độc lập** với bộ nhớ, lịch sử trò chuyện, cơ sở tri thức và hướng dẫn tùy chỉnh riêng. Hãy xem chúng như những môi trường chuyên biệt dành cho từng luồng công việc cụ thể.

> **EN:**
> - **Project knowledge enhances Claude's understanding** by letting you upload relevant documents that Claude references across all chats within that project. No more re-uploading the same files each time.

**VI:** - **Tri thức của project (project knowledge) giúp nâng cao khả năng thấu hiểu của Claude** bằng cách cho phép bạn tải lên các tài liệu liên quan để Claude tham chiếu xuyên suốt mọi cuộc trò chuyện trong project đó. Bạn không cần phải tải lại cùng một file mỗi lần nữa.

> **EN:**
> - **Project instructions guide Claude's behavior**—you can specify tone, expertise level, response style, and more. These instructions apply to every conversation within the project.

**VI:** - **Hướng dẫn của project (project instructions) định hướng cách Claude hành xử**—bạn có thể chỉ định giọng điệu, mức độ chuyên môn, phong cách phản hồi và nhiều yếu tố khác. Những hướng dẫn này được áp dụng cho mọi cuộc hội thoại trong project.

> **EN:**
> - **Projects scale automatically.** When your knowledge base approaches context limits, Claude switches to searching your project knowledge and pulling in only what's relevant, expanding capacity by up to 10x while maintaining response quality.

**VI:** - **Projects tự động mở rộng quy mô.** Khi cơ sở tri thức của bạn tiệm cận giới hạn ngữ cảnh, Claude sẽ chuyển sang tìm kiếm trong tri thức project và chỉ nạp vào những phần liên quan, giúp mở rộng sức chứa lên đến 10 lần mà vẫn duy trì chất lượng phản hồi.

> **EN:**
> - **For Claude for Work users, projects enable collaboration.** Share projects with teammates so everyone benefits from the same context, instructions, and accumulated knowledge.

**VI:** - **Với người dùng Claude for Work, Projects hỗ trợ cộng tác nhóm.** Hãy chia sẻ Projects với đồng đội để mọi người cùng tận dụng chung một ngữ cảnh, bộ hướng dẫn và lượng tri thức đã tích lũy.

## What are Projects?
## Projects là gì?

> **EN:**
> Projects are ideal for storing knowledge Claude should reference, organizing related chats around a specific topic or work area, and collaborating with team members who need access to the same shared context.

**VI:** Projects là lựa chọn lý tưởng để lưu trữ tri thức mà Claude cần tham chiếu, sắp xếp các cuộc trò chuyện liên quan xoay quanh một chủ đề hoặc mảng công việc cụ thể, và cộng tác với các thành viên trong nhóm cần dùng chung một ngữ cảnh.

### When to use Projects
### Khi nào nên sử dụng Projects

> **EN:**
> Projects are particularly valuable when you're working on something ongoing—not just a one-off question. Consider creating a project when you have a workflow with:

**VI:** Projects đặc biệt hữu ích khi bạn làm việc trên một đầu việc liên tục—chứ không chỉ là một câu hỏi đơn lẻ. Hãy cân nhắc tạo một project khi quy trình làm việc của bạn có:

> **EN:**
> - **Reference materials you'll use repeatedly** (meeting notes, survey results, reports, historical data, etc.)

**VI:** - **Tài liệu tham khảo dùng lặp đi lặp lại** (ghi chú cuộc họp, kết quả khảo sát, báo cáo, dữ liệu lịch sử, v.v.)

> **EN:**
> - **Consistent requirements** for how Claude should respond (always use formal language, always cite sources, always follow our template)

**VI:** - **Yêu cầu nhất quán** về cách Claude phản hồi (luôn dùng ngôn ngữ trang trọng, luôn trích dẫn nguồn, luôn tuân theo mẫu có sẵn)

> **EN:**
> - **Team collaboration needs** where multiple people should work from the same foundation

**VI:** - **Nhu cầu cộng tác nhóm**, nơi nhiều người cần làm việc dựa trên cùng một nền tảng thông tin

## Creating your first project
## Tạo project đầu tiên của bạn

> **EN:**
> Setting up a project takes just a few minutes. Here's how to get started:

**VI:** Việc thiết lập một project chỉ mất vài phút. Dưới đây là các bước để bắt đầu:

### Step 1: Set up your project
### Bước 1: Thiết lập project

> **EN:**
> - Hover over the left sidebar and click "Projects," or navigate directly to claude.ai/projects

**VI:** - Di chuột qua thanh bên trái và nhấp vào "Projects", hoặc truy cập trực tiếp vào claude.ai/projects

> **EN:**
> - Click "+ New Project" in the upper right corner

**VI:** - Nhấp vào "+ New Project" ở góc trên bên phải

> **EN:**
> - Give your project a descriptive name (e.g., "Q4 Marketing Campaign" or "Product Documentation")

**VI:** - Đặt cho project một cái tên mô tả rõ ràng (ví dụ: "Q4 Marketing Campaign" hoặc "Product Documentation")

> **EN:**
> - Add a brief description of what you're working on. While Claude doesn't see this description directly, it helps you and your teammates understand the project's purpose.

**VI:** - Thêm mô tả ngắn gọn về những gì bạn đang thực hiện. Dù Claude không trực tiếp đọc phần mô tả này, nó giúp bạn và đồng đội hiểu rõ mục đích của project.

> **EN:**
> - Choose your visibility settings: keep it private or share with your organization (for Claude for Work users)

**VI:** - Chọn thiết lập quyền hiển thị: giữ ở chế độ riêng tư hoặc chia sẻ với tổ chức của bạn (dành cho người dùng Claude for Work)

### Step 2: Add project instructions
### Bước 2: Thêm hướng dẫn cho project

> **EN:**
> Project instructions tell Claude how to behave across all conversations in this project. Click on "Instructions" to open the instructions panel.

**VI:** Hướng dẫn của project cho Claude biết cách hành xử xuyên suốt mọi cuộc hội thoại trong project này. Nhấp vào "Instructions" để mở bảng nhập hướng dẫn.

> **EN:**
> Good project instructions typically include:

**VI:** Một bộ hướng dẫn project tốt thường bao gồm:

> **EN:**
> - **Context about what you're working on:** "This project is for creating marketing content for our B2B software product."

**VI:** - **Ngữ cảnh về công việc bạn đang làm:** "Project này dùng để tạo nội dung marketing cho sản phẩm phần mềm B2B của chúng tôi."

> **EN:**
> - **Process instructions:** "First consider a blog structure that will entice this audience, then write the draft."

**VI:** - **Hướng dẫn quy trình:** "Trước tiên hãy lên cấu trúc bài blog thu hút nhóm độc giả này, sau đó mới viết bản nháp."

> **EN:**
> - **Tone and style preferences:** "Use a professional but conversational tone. Avoid jargon when possible."

**VI:** - **Sở thích về giọng điệu và văn phong:** "Sử dụng giọng văn chuyên nghiệp nhưng gần gũi. Tránh dùng từ ngữ chuyên ngành quá mức khi có thể."

> **EN:**
> - **Specific requirements:** "Always include a call-to-action at the end of marketing copy."

**VI:** - **Các yêu cầu cụ thể:** "Luôn thêm lời kêu gọi hành động (call-to-action) ở cuối nội dung marketing."

> **EN:**
> Once you've written your instructions, click "Save instructions." These will apply to every chat in this project and work alongside any user preferences and styles you've set.

**VI:** Sau khi viết xong hướng dẫn, hãy nhấp vào "Save instructions." Các hướng dẫn này sẽ áp dụng cho mọi cuộc trò chuyện trong project và hoạt động song song với bất kỳ tùy chọn người dùng và phong cách nào bạn đã thiết lập.

> **EN:**
> You can also use project instructions to automate workflows — for example, "When I upload a meeting transcript, create a structured summary using this template." Think of instructions as programming Claude's behavior for this project.

**VI:** Bạn cũng có thể dùng hướng dẫn của project để tự động hóa quy trình — ví dụ: "Khi tôi tải lên bản ghi cuộc họp, hãy tạo bản tóm tắt có cấu trúc theo mẫu này." Hãy xem phần hướng dẫn như cách lập trình hành vi của Claude riêng cho project này.

### Step 3: Build your knowledge base
### Bước 3: Xây dựng cơ sở tri thức

> **EN:**
> Your project's knowledge base is where you upload documents that Cla

**VI:** Cơ sở tri thức của project là nơi bạn tải lên các tài liệu mà Cla

> **EN:**
> - Reference documents (brand guidelines, style guides, templates)

**VI:** - Tài liệu tham khảo (bộ nhận diện thương hiệu, hướng dẫn văn phong, biểu mẫu)

> **EN:**
> - Background materials (research reports, meeting notes, requirements docs)

**VI:** - Tài liệu nền (báo cáo nghiên cứu, ghi chú cuộc họp, tài liệu yêu cầu)

> **EN:**
> - Examples of work you want Claude to emulate

**VI:** - Các bài mẫu mà bạn muốn Claude mô phỏng theo

> **EN:**
> - Technical documentation or specifications

**VI:** - Tài liệu kỹ thuật hoặc đặc tả hệ thống

> **EN:**
> Pro tip

**VI:** Mẹo hay

> **EN:**
> Name your files descriptively. Claude uses file names to understand and
> retrieve the right information, so "Q4-2024-Brand-Guidelines.pdf" is more
> helpful than "document1.pdf."

**VI:** Hãy đặt tên file thật mô tả rõ nội dung. Claude sử dụng tên file để hiểu và
truy xuất đúng thông tin, nên tên như "Q4-2024-Brand-Guidelines.pdf" sẽ hữu ích hơn
nhiều so với "document1.pdf."

### How projects handle large knowledge bases
### Cách Projects xử lý các cơ sở tri thức lớn

> **EN:**
> You might wonder what happens when you upload a lot of content. Projects automatically scale to handle large amounts through a process called Retrieval Augmented Generation (RAG). At a high level, this means that Claude can automatically find and use the most relevant parts of your uploaded documents when answering, without you needing to tell it which file to look at.

**VI:** Có thể bạn thắc mắc điều gì sẽ xảy ra khi bạn tải lên rất nhiều nội dung. Projects tự động mở rộng quy mô để xử lý khối lượng dữ liệu lớn thông qua một quy trình gọi là Retrieval Augmented Generation (RAG - Tạo sinh tăng cường truy xuất). Hiểu đơn giản là Claude có thể tự động tìm và sử dụng những phần liên quan nhất trong các tài liệu bạn đã tải lên khi trả lời, mà bạn không cần phải chỉ đích danh file nào để xem.

> **EN:**
> When your project knowledge approaches the context window limit, Claude stops loading everything at once and instead searches your project's files, retrieving only what's relevant to your question. This expands your project's capacity by up to 10x while maintaining response quality.

**VI:** Khi tri thức của project tiệm cận giới hạn **context window** (cửa sổ ngữ cảnh), Claude sẽ ngừng nạp toàn bộ nội dung cùng lúc và chuyển sang tìm kiếm trong các file của project, chỉ truy xuất những phần liên quan đến câu hỏi của bạn. Điều này giúp mở rộng sức chứa của project lên đến 10 lần mà vẫn giữ vững chất lượng phản hồi.

> **EN:**
> You'll see a visual indicator when your project is RAG-enabled, but the experience should feel the same—you can still upload documents, chat with Claude, and get context-aware responses.

**VI:** Bạn sẽ thấy một chỉ báo trực quan khi project của mình được bật RAG, nhưng trải nghiệm sử dụng vẫn không thay đổi—bạn vẫn có thể tải tài liệu lên, trò chuyện với Claude và nhận các câu trả lời bám sát ngữ cảnh.

## Working within your project
## Làm việc trong project của bạn

> **EN:**
> Once your project is set up, you can start chatting with Claude. Each conversation within the project automatically has access to your knowledge base and follows your project instructions.

**VI:** Sau khi thiết lập xong project, bạn có thể bắt đầu trò chuyện với Claude. Mỗi cuộc hội thoại trong project sẽ tự động có quyền truy cập vào cơ sở tri thức và tuân theo hướng dẫn của project.

## Collaboration features
## Tính năng cộng tác

> **EN:**
> For users on Claude for Work (Team and Enterprise) plans, projects become even more powerful through collaboration features.

**VI:** Đối với người dùng các gói Claude for Work (Team và Enterprise), Projects còn trở nên mạnh mẽ hơn nữa nhờ các tính năng cộng tác.

### Permission levels
### Các cấp độ phân quyền

> **EN:**
> When sharing a project, you can choose from three permission levels:

**VI:** Khi chia sẻ một project, bạn có thể chọn một trong ba cấp độ quyền hạn:

> **EN:**
> - **Can view:** Members can see project contents, access knowledge, and chat—but can't make changes. Think of this as read-only access with discussion rights.

**VI:** - **Can view (Có thể xem):** Thành viên có thể xem nội dung project, truy cập tri thức và trò chuyện—nhưng không thể chỉnh sửa. Hãy coi đây là quyền chỉ đọc kèm quyền thảo luận.

> **EN:**
> - **Can edit:** Members have full collaboration power. They can modify instructions, update knowledge, manage other members, and actively contribute to the project.

**VI:** - **Can edit (Có thể chỉnh sửa):** Thành viên có toàn quyền cộng tác. Họ có thể sửa hướng dẫn, cập nhật tri thức, quản lý các thành viên khác và chủ động đóng góp vào project.

> **EN:**
> - **Owner:** Project creators control everything, including who sees the project. They can share with specific people or make projects visible to the entire organization.

**VI:** - **Owner (Chủ sở hữu):** Người tạo project kiểm soát mọi thứ, bao gồm cả việc ai được nhìn thấy project. Họ có thể chia sẻ với từng cá nhân cụ thể hoặc mở hiển thị cho toàn bộ tổ chức.

### Sharing your project
### Chia sẻ project của bạn

> **EN:**
> To share a project:

**VI:** Để chia sẻ một project:

> **EN:**
> - Open the project you want to share

**VI:** - Mở project bạn muốn chia sẻ

> **EN:**
> - Click the "Share project" button to the right of the project name

**VI:** - Nhấp vào nút "Share project" ở bên phải tên project

> **EN:**
> - Add individual members using their name or email, or copy and paste a list of email addresses for bulk sharing (in this case, the project will show up in their "Shared with you" section)

**VI:** - Thêm từng thành viên bằng tên hoặc email của họ, hoặc sao chép và dán danh sách địa chỉ email để chia sẻ hàng loạt (trong trường hợp này, project sẽ xuất hiện trong mục "Shared with you" của họ)

> **EN:**
> - Or, share with "Everyone at [your organization]" to make your project discoverable within the Team tab

**VI:** - Hoặc chia sẻ với "Everyone at [your organization]" để mọi người có thể tìm thấy project của bạn trong tab Team

> **EN:**
> Team members will receive email notifications when you share a project with them, and they can find shared projects in their "Shared with me" tab.

**VI:** Các thành viên trong nhóm sẽ nhận được email thông báo khi bạn chia sẻ project với họ, và họ có thể tìm thấy các project được chia sẻ trong tab "Shared with me" của mình.

## Example projects to inspire you
## Một số project mẫu gợi ý cho bạn

> **EN:**
> Not sure where to start? Here are some common project types across different functions:

**VI:** Chưa biết bắt đầu từ đâu? Dưới đây là một số dạng project phổ biến thuộc các bộ phận khác nhau:

> **EN:**
> - **Q4 product launch:** Upload your product specs, competitive analysis, and messaging brainstorming notes. Claude will have this context top of mind for any inquiry or document draft.

**VI:** - **Ra mắt sản phẩm quý 4:** Tải lên tài liệu đặc tả sản phẩm, phân tích đối thủ cạnh tranh và ghi chú lên ý tưởng thông điệp. Claude sẽ luôn nắm sẵn ngữ cảnh này cho bất kỳ câu hỏi hay bản nháp tài liệu nào.

> **EN:**
> - **Research support:** Centralize your competitive review, user research data, and customer feedback. Claude can help you synthesize sources, draft reports, and maintain consistency across recommendations.

**VI:** - **Hỗ trợ nghiên cứu:** Tập trung các đánh giá đối thủ, dữ liệu nghiên cứu người dùng và phản hồi khách hàng vào một nơi. Claude có thể giúp bạn tổng hợp nguồn tài liệu, soạn thảo báo cáo và giữ sự nhất quán giữa các đề xuất.

> **EN:**
> - **Client account hub:** Keep your client's brand guidelines, past deliverables, and communication history in one place. Set instructions so Claude matches their tone and references their specific context when creating proposals or reports.

**VI:** - **Trung tâm quản lý khách hàng:** Lưu giữ bộ nhận diện thương hiệu của khách hàng, các sản phẩm bàn giao trước đây và lịch sử trao đổi tại một nơi duy nhất. Thiết lập hướng dẫn để Claude dùng đúng giọng văn của họ và tham chiếu đúng ngữ cảnh riêng khi tạo đề xuất (proposal) hoặc báo cáo.

> **EN:**
> - **Event planning workspace:** Upload venue contracts, speaker bios, and attendee data. Claude can help generate run-of-show documents, attendee communications, and post-event reports that stay consistent with your event's theme.

**VI:** - **Không gian lập kế hoạch sự kiện:** Tải lên hợp đồng địa điểm, tiểu sử diễn giả và dữ liệu người tham dự. Claude có thể hỗ trợ tạo kịch bản chương trình (run-of-show), thông báo gửi người tham dự và báo cáo sau sự kiện nhất quán với chủ đề của sự kiện.

> **EN:**
> - **Job description generator:** Gather past job descriptions, team charters, and internal headcount request docs. Work with Claude to draft job descriptions that reflect your team's actual work and culture.

**VI:** - **Trình tạo mô tả công việc (JD):** Tập hợp các bản mô tả công việc trước đây, điều lệ nhóm (team charter) và tài liệu đề xuất tuyển dụng nội bộ. Làm việc cùng Claude để soạn thảo những bản mô tả công việc phản ánh sát công việc thực tế và văn hóa của nhóm bạn.

## Best practices for projects
## Các phương pháp hay nhất (best practices) cho Projects

> **EN:**
> To get the most out of projects:

**VI:** Để khai thác tối đa hiệu quả của Projects:

> **EN:**
> - **Start focused, then expand.** Begin with a specific use case rather than trying to create one project for everything. You can always add more content as you go.

**VI:** - **Bắt đầu tập trung, rồi mở rộng dần.** Hãy bắt đầu từ một trường hợp sử dụng cụ thể thay vì cố tạo một project duy nhất cho mọi thứ. Bạn luôn có thể bổ sung thêm nội dung trong quá trình làm việc.

> **EN:**
> - **Keep your knowledge base current.** Outdated documents can lead to outdated responses. Review and update your project knowledge periodically.

**VI:** - **Giữ cho cơ sở tri thức luôn được cập nhật.** Tài liệu lỗi thời có thể dẫn đến các phản hồi lỗi thời. Hãy định kỳ rà soát và cập nhật tri thức cho project của bạn.

> **EN:**
> - **Write clear instructions.** Be specific about what you want. Vague instructions lead to inconsistent results.

**VI:** - **Viết chỉ dẫn rõ ràng.** Hãy nêu cụ thể điều bạn muốn. Các chỉ dẫn mơ hồ sẽ dẫn đến kết quả thiếu nhất quán.

> **EN:**
> - **Name your documents descriptively.** (e.g., 'Q4-2025-Sales-Report.pdf' not 'report.pdf') and group related files together. Claude uses filenames and proximity to understand relationships between documents.

**VI:** - **Đặt tên tài liệu mang tính mô tả.** (ví dụ: 'Q4-2025-Sales-Report.pdf' thay vì 'report.pdf') và nhóm các tệp liên quan lại với nhau. Claude sử dụng tên tệp và sự sắp xếp gần nhau để hiểu mối quan hệ giữa các tài liệu.

> **EN:**
> - **Reference documents by name.** When asking questions, you can mention specific documents to help Claude focus its search: "Based on our Q3 report, what were the top customer concerns?"

**VI:** - **Đề cập tài liệu theo tên.** Khi đặt câu hỏi, bạn có thể nhắc đến các tài liệu cụ thể để giúp Claude tập trung tìm kiếm: "Dựa trên báo cáo Q3 của chúng ta, đâu là những vấn đề khách hàng quan tâm hàng đầu?"

## Lesson reflection
## Nhìn lại bài học

> **EN:**
> Before moving on, consider:

**VI:** Trước khi chuyển sang phần tiếp theo, hãy cân nhắc:

> **EN:**
> - What ongoing work could benefit from having a dedicated project with persistent context?

**VI:** - Công việc đang triển khai nào có thể hưởng lợi từ việc có một project riêng với ngữ cảnh được duy trì liên tục?

> **EN:**
> - What documents do you expect you'll be re-uploading or re-explaining to Claude on a regular basis?

**VI:** - Những tài liệu nào bạn dự kiến sẽ phải tải lên lại hoặc giải thích lại cho Claude một cách thường xuyên?

> **EN:**
> - If you're on a team, are there projects that would benefit from shared knowledge and instructions?

**VI:** - Nếu bạn làm việc theo nhóm, có project nào sẽ hưởng lợi từ việc chia sẻ kiến thức và chỉ dẫn chung không?

## What's next
## Nội dung tiếp theo

> **EN:**
> In the next lesson, we'll learn about artifacts — the designs, decks, documents, and interactive pages Claude builds with you, saved so you can keep editing and sharing them.

**VI:** Trong bài học tiếp theo, chúng ta sẽ tìm hiểu về Artifacts — các bản thiết kế, bộ slide thuyết trình, tài liệu và trang tương tác mà Claude cùng bạn tạo ra, được lưu lại để bạn có thể tiếp tục chỉnh sửa và chia sẻ.

> **EN:**
> For more information on getting started with projects, visit the [Anthropic Help Center](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects).

**VI:** Để biết thêm thông tin về cách bắt đầu với Projects, hãy truy cập [Trung tâm Trợ giúp Anthropic](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects).
