# 2.3 — Working with skills
**Tiêu đề (VI):** Làm việc với Skills
- **Khóa học:** Claude 101 · **Chương 2:** Organizing your work and knowledge
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/working-with-skills
- **Bản tiếng Anh nguyên gốc:** [`03-working-with-skills.en.md`](./03-working-with-skills.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Claude Cowork is now just Claude. What you learn here still works, just ask Claude

**Bản dịch ghi chú cập nhật (VI):** Claude Cowork nay chỉ còn gọi là Claude. Những gì bạn học ở đây vẫn hoạt động bình thường — bạn chỉ cần yêu cầu trực tiếp Claude

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 16 minutes*

**VI:** *Thời lượng ước tính: 16 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Explain what Skills are and how Claude uses them

**VI:** - Giải thích được Skills là gì và cách Claude sử dụng chúng

> **EN:**
> - Identify Anthropic's built-in Skills for document creation

**VI:** - Nhận biết các Skills tích hợp sẵn của Anthropic cho việc tạo tài liệu

> **EN:**
> - Enable and manage Skills in your settings

**VI:** - Bật và quản lý Skills trong phần cài đặt của bạn

## What are Skills?
## Skills là gì?

> **EN:**
> Skills are folders of instructions, scripts, and resources that Claude loads dynamically to improve performance on specialized tasks. Think of them as expertise packages—they teach Claude how to complete specific tasks in a repeatable way.

**VI:** Skills là các thư mục chứa hướng dẫn, script và tài nguyên mà Claude tải động khi cần để nâng cao hiệu quả xử lý các tác vụ chuyên biệt. Hãy hình dung chúng như những gói chuyên môn — giúp hướng dẫn Claude hoàn thành các tác vụ cụ thể một cách nhất quán và lặp lại được.

> **EN:**
> You've already seen Skills at work if you've used Claude to create Excel spreadsheets, PowerPoint presentations, Word documents, or PDFs. Those file creation capabilities are powered by Skills running behind the scenes. But Skills go far beyond document creation. Custom Skills can codify entire repeatable workflows — a quarterly variance analysis methodology, a brand voice review process, or a compliance checklist — so Claude follows the same rigorous steps every time.

**VI:** Bạn đã từng thấy Skills hoạt động nếu trước đây bạn từng dùng Claude để tạo bảng tính Excel, bài thuyết trình PowerPoint, tài liệu Word hoặc tệp PDF. Những khả năng tạo tệp đó đều được vận hành bởi Skills chạy ngầm phía sau. Nhưng Skills còn làm được nhiều hơn thế. Các Custom Skills (skill tùy chỉnh) có thể chuẩn hóa toàn bộ các quy trình làm việc lặp lại — chẳng hạn như phương pháp phân tích biến động theo quý, quy trình rà soát giọng điệu thương hiệu hoặc danh sách kiểm tra tuân thủ — để Claude luôn thực hiện đúng những bước chặt chẽ như nhau trong mọi lần.

## Types of Skills
## Các loại Skills

> **EN:**
> There are two categories of Skills you'll encounter:

**VI:** Có hai nhóm Skills chính mà bạn sẽ gặp:

> **EN:**
> - **Anthropic Skills** are created and maintained by Anthropic. These include enhanced document creation capabilities for Excel, Word, PowerPoint, and PDF files. Claude invokes them automatically when relevant, so you don't need to do anything special to use them.

**VI:** - **Anthropic Skills** do chính Anthropic tạo và duy trì. Nhóm này bao gồm các khả năng tạo tài liệu nâng cao cho tệp Excel, Word, PowerPoint và PDF. Claude sẽ tự động gọi chúng khi phù hợp, nên bạn không cần thao tác gì đặc biệt để sử dụng.

> **EN:**
> - **Custom Skills** are ones you or your organization create for specialized workflows and domain-specific tasks. For example, you might create a skill that applies your company's brand guidelines to presentations, structures meeting notes in a specific format, or executes your organization's data analysis workflows.

**VI:** - **Custom Skills** là các skill do bạn hoặc tổ chức của bạn tự tạo cho những quy trình chuyên biệt và tác vụ đặc thù theo lĩnh vực. Ví dụ: bạn có thể tạo một skill để áp dụng bộ quy chuẩn thương hiệu của công ty vào bài thuyết trình, định dạng biên bản cuộc họp theo mẫu cố định, hoặc chạy các quy trình phân tích dữ liệu của tổ chức.

## Enabling Skills
## Bật tính năng Skills

> **EN:**
> Skills are available on all plans. To use Skills, you'll need to have Code execution and file creation enabled, since Skills require Claude's secure sandboxed computing environment to function.

**VI:** Skills khả dụng trên tất cả các gói dịch vụ. Để sử dụng Skills, bạn cần bật tính năng thực thi mã và tạo tệp (Code execution and file creation), vì Skills cần môi trường tính toán sandbox bảo mật của Claude để hoạt động.

> **EN:**
> Here's how to enable Skills:

**VI:** Cách bật Skills như sau:

> **EN:**
> - Navigate to **Settings > Capabilities**

**VI:** - Truy cập **Settings > Capabilities**

> **EN:**
> - Ensure that **Code execution and file creation** is toggled on

**VI:** - Đảm bảo tùy chọn **Code execution and file creation** đã được bật

> **EN:**
> - Scroll to the **Skills** section

**VI:** - Cuộn xuống mục **Skills**

> **EN:**
> - Toggle individual skills on or off as needed

**VI:** - Bật hoặc tắt từng skill riêng lẻ tùy theo nhu cầu

> **EN:**
> For **Enterprise plans**, organization Owners must first enable both Code execution and Skills in Admin settings before individual members can access them.

**VI:** Đối với **gói Enterprise**, Chủ sở hữu tổ chức (Owner) phải bật cả Code execution và Skills trong phần cài đặt Admin trước thì từng thành viên mới có thể truy cập được.

> **EN:**
> For **Team plans**, this feature is enabled by default at the organization level.

**VI:** Đối với **gói Team**, tính năng này được bật mặc định ở cấp độ tổ chức.

> **EN:**
> Once enabled, you'll see available Skills listed in your settings, including Anthropic's built-in Skills and any custom Skills you've uploaded.

**VI:** Sau khi bật, bạn sẽ thấy danh sách các Skills khả dụng trong phần cài đặt, bao gồm các Skills tích hợp sẵn của Anthropic và mọi Custom Skills mà bạn đã tải lên.

## Using Skills in practice
## Sử dụng Skills trong thực tế

> **EN:**
> The beauty of Skills is that you typically don't need to think about them—Claude handles skill selection automatically based on your request. Here are some examples of prompts that would invoke Skills:

**VI:** Điểm tiện lợi của Skills là bạn thường không cần phải bận tâm đến chúng — Claude sẽ tự động chọn skill phù hợp dựa trên yêu cầu của bạn. Dưới đây là một số ví dụ về prompt sẽ kích hoạt Skills:

> **EN:**
> - “Create an Excel spreadsheet tracking monthly expenses with formulas for totals”[Open in Claude](https://claude.ai/new?q=Create%20an%20Excel%20spreadsheet%20tracking%20monthly%20expenses%20with%20formulas%20for%20totals)

**VI:** - “Tạo một bảng tính Excel theo dõi chi tiêu hằng tháng kèm công thức tính tổng” [Mở trong Claude](https://claude.ai/new?q=Create%20an%20Excel%20spreadsheet%20tracking%20monthly%20expenses%20with%20formulas%20for%20totals)

> **EN:**
> - “Turn this meeting notes document into a PowerPoint presentation”[Open in Claude](https://claude.ai/new?q=Turn%20this%20meeting%20notes%20document%20into%20a%20PowerPoint%20presentation)

**VI:** - “Chuyển tài liệu ghi chú cuộc họp này thành bài thuyết trình PowerPoint” [Mở trong Claude](https://claude.ai/new?q=Turn%20this%20meeting%20notes%20document%20into%20a%20PowerPoint%20presentation)

> **EN:**
> - “Generate a PDF report summarizing this data”[Open in Claude](https://claude.ai/new?q=Generate%20a%20PDF%20report%20summarizing%20this%20data)

**VI:** - “Tạo một báo cáo PDF tóm tắt dữ liệu này” [Mở trong Claude](https://claude.ai/new?q=Generate%20a%20PDF%20report%20summarizing%20this%20data)

> **EN:**
> - “Build a financial model in Excel with scenario analysis”[Open in Claude](https://claude.ai/new?q=Build%20a%20financial%20model%20in%20Excel%20with%20scenario%20analysis)

**VI:** - “Xây dựng một mô hình tài chính trên Excel kèm phân tích kịch bản” [Mở trong Claude](https://claude.ai/new?q=Build%20a%20financial%20model%20in%20Excel%20with%20scenario%20analysis)

> **EN:**
> When Claude uses a Skill, you'll see it mentioned in Claude's chain of thought as it works. The output will be a downloadable file you can save to your computer or directly to Google Drive. (On paid plans where Claude Slides and Claude Docs are enabled, asking for a deck or a document can create an artifact instead — one you keep working on with Claude, then export when you're done. The "Creating with artifacts" lesson covers how the two differ.)

**VI:** Khi Claude sử dụng một Skill, bạn sẽ thấy nó được nhắc tới trong chuỗi suy nghĩ (chain of thought) của Claude trong lúc xử lý. Kết quả đầu ra sẽ là một tệp có thể tải về máy tính hoặc lưu trực tiếp lên Google Drive. (Trên các gói trả phí có bật Claude Slides và Claude Docs, việc yêu cầu tạo slide hoặc tài liệu có thể tạo ra một artifact thay thế — nơi bạn có thể tiếp tục chỉnh sửa cùng Claude rồi xuất tệp khi hoàn tất. Bài học "Tạo nội dung với Artifacts" sẽ giải thích sự khác biệt giữa hai hình thức này.)

## File execution
## Thực thi trên tệp

> **EN:**
> **Claude works with you on slides, spreadsheets, and contract redlines**

**VI:** **Claude cùng bạn xử lý slide, bảng tính và chỉnh sửa hợp đồng (redlines)**

> **EN:**
> This same capability means that Claude can work with **your actual files** (within a contained environment) to create updated versions of your files (note: when you upload a file in Chat, Claude creates a new version rather than editing your original in place). Upload slides, spreadsheets, contracts, (or any .xlsx, .pptx, .docx, or .pdf files) and watch as Claude creates slides, performs analyses, and adds suggested edits. When Claude is done, you can download these files or open them in Drive.

**VI:** Chính khả năng này giúp Claude có thể làm việc trực tiếp với **các tệp thực tế của bạn** (trong một môi trường biệt lập) để tạo ra các phiên bản cập nhật (lưu ý: khi bạn tải tệp lên trong Chat, Claude sẽ tạo phiên bản mới chứ không sửa đè trực tiếp lên tệp gốc). Hãy tải lên slide, bảng tính, hợp đồng (hoặc bất kỳ tệp .xlsx, .pptx, .docx hay .pdf nào) và xem Claude tạo slide, thực hiện phân tích cũng như thêm các đề xuất chỉnh sửa. Khi Claude hoàn tất, bạn có thể tải xuống các tệp này hoặc mở trực tiếp trong Drive.

> **EN:**
> Note: To use these capabilities you'll need to give Claude access to external data sources. Simply toggle Allow limited network access on when prompted:

**VI:** Lưu ý: Để sử dụng các khả năng này, bạn cần cấp cho Claude quyền truy cập vào các nguồn dữ liệu bên ngoài. Chỉ cần bật tùy chọn Allow limited network access khi được nhắc:

![Claude requesting permission to access external data, with the "Allow limited network access" toggle turned on](https://academy.claude.com/assets/content/f1d96f79e3a8512f.png)

### Security considerations
### Lưu ý về bảo mật

> **EN:**
> Because Skills can include executable code, it's important to use them thoughtfully:

**VI:** Vì Skills có thể chứa mã thực thi, bạn nên sử dụng chúng một cách thận trọng:

> **EN:**
> - Only install custom Skills from trusted sources

**VI:** - Chỉ cài đặt các Custom Skills từ những nguồn đáng tin cậy

> **EN:**
> - Anthropic's built-in Skills are tested and maintained by Anthropic

**VI:** - Các Skills tích hợp sẵn của Anthropic đã được kiểm thử và duy trì bởi Anthropic

> **EN:**
> - Custom Skills you upload are private to your individual account

**VI:** - Các Custom Skills bạn tải lên ở chế độ riêng tư, chỉ thuộc tài khoản cá nhân của bạn

> **EN:**
> - If you're installing a custom Skill from an external source, review its contents before use to understand what it does.

**VI:** - Nếu bạn cài đặt một Custom Skill từ nguồn bên ngoài, hãy xem xét kỹ nội dung bên trong trước khi sử dụng để hiểu rõ nó làm gì.

## Creating custom skills
## Tạo Custom Skills

> **EN:**
> While Anthropic's built-in Skills cover common document creation tasks, the real power of Skills comes from creating your own. Custom Skills let you teach Claude your specific workflows, brand guidelines, and ways of working—so Claude can apply that knowledge automatically whenever it's relevant.

**VI:** Dù các Skills tích hợp sẵn của Anthropic đã đáp ứng tốt những tác vụ tạo tài liệu phổ biến, sức mạnh thực sự của Skills nằm ở việc bạn tự tạo skill cho riêng mình. Custom Skills cho phép bạn truyền đạt cho Claude quy trình làm việc đặc thù, quy chuẩn thương hiệu và cách thức vận hành của riêng bạn — để Claude có thể tự động áp dụng kiến thức đó bất cứ khi nào phù hợp.

> **EN:**
> The easiest way to create a custom Skill is through conversation with Claude itself. You don't need to write code or manually create files—Claude handles the technical structure for you.

**VI:** Cách dễ nhất để tạo một Custom Skill là trò chuyện trực tiếp với chính Claude. Bạn không cần viết code hay tạo tệp thủ công — Claude sẽ tự xử lý toàn bộ cấu trúc kỹ thuật cho bạn.

> **EN:**
> Here's how to create a Skill through conversation:

**VI:** Cách tạo một Skill qua hội thoại như sau:

> **EN:**
> - **Start a new chat** and tell Claude what you want to create. For example: "I want to create a skill for writing quarterly business reviews" or "I need a skill that applies our brand guidelines to presentations."

**VI:** - **Bắt đầu một cuộc trò chuyện mới** và cho Claude biết bạn muốn tạo gì. Ví dụ: "Tôi muốn tạo một skill để viết báo cáo tổng kết kinh doanh hằng quý" hoặc "Tôi cần một skill áp dụng quy chuẩn thương hiệu của công ty vào bài thuyết trình."

> **EN:**
> - **Answer Claude's questions.** Claude will interview you about your workflow, asking things like: What should this skill do? What makes good output for this type of work? Can you give examples of when you'd use this skill?

**VI:** - **Trả lời các câu hỏi của Claude.** Claude sẽ hỏi thăm chi tiết về quy trình làm việc của bạn với những câu như: Skill này nên làm gì? Đầu ra đạt chuẩn cho loại công việc này cần đáp ứng yếu tố nào? Bạn có thể nêu ví dụ về những lúc bạn sẽ dùng skill này không?

> **EN:**
> - **Upload reference materials** if you have them. Templates, style guides, brand assets, or examples of work you're proud of all help Claude understand exactly what you're looking for.

**VI:** - **Tải lên tài liệu tham khảo** nếu có. Các mẫu có sẵn, hướng dẫn phong cách (style guide), tài nguyên thương hiệu hoặc những sản phẩm mẫu mà bạn tâm đắc đều giúp Claude hiểu chính xác điều bạn mong muốn.

> **EN:**
> - **Save your skill.** When finished, Claude generates a file containing your properly structured skill. All you have to do is save it and the skill will be ready for Claude to use.

**VI:** - **Lưu skill của bạn.** Khi hoàn tất, Claude sẽ tạo một tệp chứa skill được cấu trúc chuẩn chỉnh. Bạn chỉ cần lưu lại là skill đã sẵn sàng để Claude sử dụng.

> **EN:**
> **See your skills.** Find the Customize tab in the left sidebar. There you can see all of the skills that are available to you and even edit the skills you use manually or by chatting with Claude.

**VI:** **Xem danh sách skills của bạn.** Hãy tìm tab Customize ở thanh bên trái. Tại đây, bạn có thể xem toàn bộ các skills khả dụng và thậm chí chỉnh sửa những skill mình đang dùng theo cách thủ công hoặc thông qua trò chuyện với Claude.

> **EN:**
> Your custom Skill will appear in your Skills list alongside Anthropic's built-in Skills. From that point forward, Claude will automatically invoke it whenever you work on relevant tasks—no manual triggering needed. You can improve your skills with iteration — ask Claude to edit a skill and it will update the files for you.

**VI:** Custom Skill của bạn sẽ xuất hiện trong danh sách Skills cùng với các Skills tích hợp sẵn của Anthropic. Từ đó trở đi, Claude sẽ tự động gọi skill này mỗi khi bạn xử lý các tác vụ liên quan — không cần kích hoạt thủ công. Bạn cũng có thể cải thiện skill qua từng vòng lặp — chỉ cần yêu cầu Claude chỉnh sửa skill và Claude sẽ tự cập nhật các tệp cho bạn.

## Skills vs. Projects
## So sánh Skills và Projects

> **EN:**
> You might be wondering—if both skills and projects can be used to give more context to Claude, when should I use each? Think of it this way: **projects store knowledge, skills perform tasks**.

**VI:** Có thể bạn sẽ thắc mắc — nếu cả Skills và Projects đều giúp cung cấp thêm ngữ cảnh cho Claude, vậy khi nào nên dùng cái nào? Hãy hiểu đơn giản thế này: **Projects lưu trữ kiến thức, còn Skills thực thi tác vụ**.

> **EN:**
> **Projects** are knowledge hubs. They hold the reference materials Claude needs to understand your work—project specs, meeting notes, research documents. When you upload files to a project, Claude draws on that information across every conversation within that project.

**VI:** **Projects** đóng vai trò là trung tâm kiến thức. Chúng lưu giữ các tài liệu tham khảo mà Claude cần để hiểu công việc của bạn — chẳng hạn như tài liệu đặc tả dự án, ghi chú cuộc họp, tài liệu nghiên cứu. Khi bạn tải tệp lên một project, Claude sẽ khai thác thông tin đó xuyên suốt mọi cuộc trò chuyện trong project ấy.

> **EN:**
> **Skills** are procedural machines. They encode *how* Claude should execute a task—the specific steps, order of operations, and methodology you want followed every time. Skills shine when you have repeatable workflows you want Claude to run consistently.

**VI:** **Skills** đóng vai trò là bộ máy quy trình. Chúng mã hóa *cách thức* Claude nên thực thi một tác vụ — các bước cụ thể, trình tự thao tác và phương pháp luận mà bạn muốn Claude tuân theo mỗi lần. Skills phát huy thế mạnh nhất khi bạn có những quy trình lặp đi lặp lại cần Claude thực hiện một cách nhất quán.

> **EN:**
> The two features complement each other. A skill can reference knowledge stored in a project—your "customer call prep" skill might pull from customer profiles uploaded to a project's knowledge base. The project provides the *what* (information), the skill provides the *how* (process).

**VI:** Hai tính năng này bổ trợ lẫn nhau. Một skill có thể tham chiếu đến kiến thức được lưu trong một project — ví dụ, skill "chuẩn bị cuộc gọi khách hàng" của bạn có thể lấy dữ liệu từ hồ sơ khách hàng đã tải lên kho kiến thức của project. Project cung cấp phần *cái gì* (thông tin), còn skill cung cấp phần *như thế nào* (quy trình).

> **EN:**
> |  | Projects | Skills |

**VI:** |  | Projects | Skills |

> **EN:**
> | **Purpose** | Store knowledge Claude references | Define processes Claude executes |

**VI:** | **Mục đích** | Lưu trữ kiến thức để Claude tham chiếu | Định nghĩa quy trình để Claude thực thi |

> **EN:**
> | **Best for** | Long-term context, reference materials, team collaboration | Repeatable workflows, multi-step tasks, consistent methodology |

**VI:** | **Phù hợp nhất cho** | Ngữ cảnh dài hạn, tài liệu tham khảo, cộng tác nhóm | Quy trình lặp lại, tác vụ nhiều bước, phương pháp luận nhất quán |

> **EN:**
> | **Example** | Customer hub, research buddy, feedback generator | Process guidelines (like brand or legal), Blog drafting, PDF creation |

**VI:** | **Ví dụ** | Kho thông tin khách hàng, trợ lý nghiên cứu, công cụ tạo phản hồi | Quy chuẩn quy trình (như thương hiệu hoặc pháp lý), viết nháp blog, tạo PDF |

> **EN:**
> | **Persistence** | Knowledge available across all chats in the project | Instructions applied when the skill is invoked |

**VI:** | **Phạm vi duy trì** | Kiến thức sẵn có xuyên suốt mọi cuộc trò chuyện trong project | Hướng dẫn được áp dụng khi skill được kích hoạt |

## Lesson reflection
## Suy ngẫm cuối bài

> **EN:**
> Before moving on, consider:

**VI:** Trước khi chuyển sang phần tiếp theo, bạn hãy thử suy ngẫm:

> **EN:**
> - What types of documents do you create regularly that could benefit from Claude's built-in Skills?

**VI:** - Bạn thường xuyên tạo những loại tài liệu nào có thể tận dụng các Skills tích hợp sẵn của Claude?

> **EN:**
> - Are there repetitive workflows in your work that might be good candidates for custom Skills?

**VI:** - Trong công việc của bạn có những quy trình lặp đi lặp lại nào phù hợp để xây dựng thành Skills tùy chỉnh không?

> **EN:**
> - How might Skills change the way you think about document creation and data analysis?

**VI:** - Skills có thể thay đổi cách bạn tiếp cận việc tạo tài liệu và phân tích dữ liệu như thế nào?

## What's next
## Bước tiếp theo

> **EN:**
> In the next set of lessons, you'll start to expand Claude's reach with connectors. These powerful tools make information gathering seamless, and can give Claude the ability to perform actions right inside the tools where your work is happening.

**VI:** Trong loạt bài học tiếp theo, bạn sẽ bắt đầu mở rộng phạm vi hoạt động của Claude với Connectors. Những công cụ mạnh mẽ này giúp việc thu thập thông tin diễn ra liền mạch, đồng thời mang lại cho Claude khả năng thực hiện hành động ngay bên trong các công cụ mà bạn đang sử dụng để làm việc.

> **EN:**
> For more information on Skills, including how to create your own custom Skills, visit the [Anthropic Help Center](https://support.claude.com/en/articles/12512176-what-are-skills).

**VI:** Để tìm hiểu thêm về Skills, bao gồm cách tự tạo Skills tùy chỉnh cho riêng bạn, hãy truy cập [Anthropic Help Center](https://support.claude.com/en/articles/12512176-what-are-skills).
