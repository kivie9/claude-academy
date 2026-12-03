# 4.2 — Other ways to work with Claude
**Tiêu đề (VI):** Các cách khác để làm việc với Claude
- **Khóa học:** Claude 101 · **Chương 4:** Putting it all together
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/other-ways-to-work-with-claude
- **Bản tiếng Anh nguyên gốc:** [`02-other-ways-to-work-with-claude.en.md`](./02-other-ways-to-work-with-claude.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Availability
> Claude Design inside your conversations is available on every plan,
> including Free. On Team an admin can turn it off, and on Enterprise an admin
> manages it in Organization settings > Artifacts. The standalone
> claude.ai/design space has its own separate settings. The "Creating with
> artifacts" lesson covers how it fits alongside Claude Slides and Claude Docs.
> Setup
> Claude for Outlook is installed from its own Microsoft AppSource listing. See
> Claude for Outlook
> for the steps.
> Important note
> Claude in Chrome is available on all paid plans (Pro, Max, Ultra, Team,
> and Enterprise); it isn't available on the Free plan. On Team and Enterprise
> plans, admins can turn it on or off for the whole organization and limit
> which sites it can access. Anthropic recommends using it for low-risk tasks
> on trusted websites. How often Claude asks before it acts depends on
> the permission mode you choose, and if you skip all approvals it doesn't
> pause to ask. It cannot access certain types of high-risk websites. See
> Use Claude in Chrome safely.

**Bản dịch ghi chú cập nhật (VI):** Khả dụng
Claude Design trong các cuộc hội thoại hiện có mặt trên mọi gói, bao gồm cả gói Free. Ở gói Team, quản trị viên có thể tắt tính năng này; ở gói Enterprise, quản trị viên quản lý tính năng này tại Organization settings > Artifacts. Không gian độc lập claude.ai/design có phần cài đặt riêng. Bài học "Tạo nội dung với Artifacts" sẽ hướng dẫn cách công cụ này kết hợp cùng Claude Slides và Claude Docs.

Cài đặt
Claude for Outlook được cài đặt từ trang danh sách riêng trên Microsoft AppSource. Xem Claude for Outlook để biết các bước thực hiện.

Lưu ý quan trọng
Claude in Chrome có mặt trên tất cả các gói trả phí (Pro, Max, Ultra, Team và Enterprise); tính năng này không có trên gói Free. Trên các gói Team và Enterprise, quản trị viên có thể bật hoặc tắt tiện ích cho toàn tổ chức và giới hạn các trang web được phép truy cập. Anthropic khuyến nghị chỉ dùng tiện ích này cho các tác vụ ít rủi ro trên những trang web đáng tin cậy. Tần suất Claude hỏi xin phép trước khi hành động phụ thuộc vào chế độ cấp quyền bạn chọn, và nếu bạn bỏ qua mọi bước phê duyệt thì Claude sẽ không tạm dừng để hỏi. Tiện ích không thể truy cập một số loại trang web có rủi ro cao. Xem bài viết Sử dụng Claude in Chrome an toàn.

## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 17 minutes*

**VI:** *Thời gian ước tính: 17 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau khi hoàn thành bài học này, bạn sẽ có thể:

> **EN:**
> - Understand when to use Claude Code, Claude Tag, Claude Design, Claude for Microsoft 365, and Claude in Chrome

**VI:** - Hiểu rõ khi nào nên sử dụng Claude Code, Claude Tag, Claude Design, Claude for Microsoft 365 và Claude in Chrome

> **EN:**
> As we mentioned at the start of this course, Claude is an intelligence. [Claude.ai](https://Claude.ai) is just one way of working with it.

**VI:** Như đã đề cập ở đầu khóa học, Claude là một trí tuệ nhân tạo. [Claude.ai](https://Claude.ai) chỉ là một trong nhiều cách để bạn làm việc cùng Claude.

> **EN:**
> Claude is also available in several specialized tools designed to meet you where you already work. This lesson introduces additional ways to work with Claude, each tailored to specific workflows and use cases.

**VI:** Claude còn được tích hợp vào nhiều công cụ chuyên biệt được thiết kế để đồng hành ngay trong môi trường bạn đang làm việc. Bài học này giới thiệu các phương thức làm việc bổ sung với Claude, mỗi công cụ được tối ưu riêng cho từng quy trình và trường hợp sử dụng cụ thể.

## Claude Code
## Claude Code

> **EN:**
> Claude Code is an agentic coding tool that works where you work — in your
> terminal, IDE, browser, or even in Slack. It understands your codebase,
> executes commands, and handles entire development workflows through natural
> language.

**VI:** Claude Code là một công cụ lập trình tự chủ (agentic coding) hoạt động ngay tại nơi bạn làm việc — trong terminal, IDE, trình duyệt hoặc thậm chí trong Slack. Công cụ này hiểu rõ codebase của bạn, thực thi các câu lệnh và xử lý toàn bộ quy trình phát triển phần mềm thông qua ngôn ngữ tự nhiên.

> **EN:**
> **When to use Claude Code:**

**VI:** **Khi nào nên dùng Claude Code:**

> **EN:**
> - You want to build features by describing what you need in plain English, and have Claude write the code, run tests, and create commits

**VI:** - Bạn muốn xây dựng tính năng bằng cách mô tả yêu cầu bằng ngôn ngữ tự nhiên, để Claude viết mã nguồn, chạy test và tạo commit

> **EN:**
> - You need to debug issues by pasting error messages and having Claude analyze your codebase to identify and fix problems

**VI:** - Bạn cần gỡ lỗi (debug) bằng cách dán thông báo lỗi để Claude phân tích codebase, xác định nguyên nhân và sửa lỗi

> **EN:**
> - You're navigating an unfamiliar codebase and want to ask questions about how different parts work together

**VI:** - Bạn đang tìm hiểu một codebase mới lạ và muốn đặt câu hỏi về cách các thành phần phối hợp với nhau

> **EN:**
> - You want to automate tedious tasks like fixing lint errors, resolving merge conflicts, or writing release notes

**VI:** - Bạn muốn tự động hóa các tác vụ lặp đi lặp lại như sửa lỗi lint, giải quyết merge conflict hoặc viết release notes

> **EN:**
> - You prefer working in your terminal alongside your existing IDE and development tools rather than switching to a separate interface

**VI:** - Bạn thích làm việc ngay trong terminal song song với IDE và bộ công cụ phát triển sẵn có, thay vì phải chuyển sang một giao diện tách biệt

## Claude Tag
## Claude Tag

> **EN:**
> Claude Tag brings Claude directly into Slack, allowing you to get help in
> channels and threads or bring Slack context into your Claude conversations —
> just tag Claude in any thread.

**VI:** Claude Tag đưa Claude trực tiếp vào Slack, cho phép bạn nhận hỗ trợ ngay trong các channel và thread hoặc đưa ngữ cảnh từ Slack vào cuộc hội thoại với Claude — chỉ cần gắn thẻ (tag) Claude trong bất kỳ thread nào.

> **EN:**
> **When to use [Claude Tag](https://claude.com/product/tag):**

**VI:** **Khi nào nên dùng [Claude Tag](https://claude.com/product/tag):**

> **EN:**
> - You want to draft responses to messages, summarize lengthy threads, or break down complex discussions without leaving Slack

**VI:** - Bạn muốn soạn thảo câu trả lời tin nhắn, tóm tắt các thread dài hoặc phân tích các cuộc thảo luận phức tạp mà không cần rời khỏi Slack

> **EN:**
> - You need to prepare for meetings by having Claude pull together relevant conversations and shared documents from your workspace

**VI:** - Bạn cần chuẩn bị cho cuộc họp bằng cách nhờ Claude tổng hợp các cuộc trao đổi liên quan và tài liệu được chia sẻ trong workspace

> **EN:**
> - You're onboarding to a new team and want help understanding ongoing projects by reviewing channel history

**VI:** - Bạn mới gia nhập một nhóm và muốn nhanh chóng nắm bắt các dự án đang triển khai thông qua lịch sử channel

> **EN:**
> - You want to hand off coding tasks directly from a bug report or feature discussion—just tag Claude and it can spin up a Claude Code session using the surrounding context

**VI:** - Bạn muốn giao trực tiếp các tác vụ lập trình ngay từ một bug report hoặc thảo luận tính năng — chỉ cần tag Claude, công cụ sẽ khởi chạy một phiên Claude Code sử dụng ngữ cảnh xung quanh đó

> **EN:**
> - You need to quickly get answers about industry trends, technical concepts, or company information during a conversation

**VI:** - Bạn cần tra cứu nhanh thông tin về xu hướng ngành, khái niệm kỹ thuật hoặc dữ liệu nội bộ công ty ngay giữa cuộc trò chuyện

## Claude Design
## Claude Design

> **EN:**
> Claude Design turns ideas into working interfaces. Describe what you want in plain language — or start from a sketch or screenshot — and Claude builds an interactive prototype as an artifact you can edit directly, share with your team, or hand to Claude Code to build. It works inside any conversation with Claude and in the Artifacts tab, and it's also available as a dedicated space at claude.ai/design.

**VI:** Claude Design biến ý tưởng thành giao diện hoạt động thực tế. Bạn chỉ cần mô tả yêu cầu bằng ngôn ngữ tự nhiên — hoặc bắt đầu từ bản phác thảo hay ảnh chụp màn hình — và Claude sẽ tạo một prototype tương tác dưới dạng artifact để bạn chỉnh sửa trực tiếp, chia sẻ với nhóm hoặc chuyển giao cho Claude Code triển khai. Công cụ này hoạt động trong mọi cuộc hội thoại với Claude, trong thẻ Artifacts, và đồng thời có một không gian chuyên biệt tại claude.ai/design.

> **EN:**
> **When to use Claude Design:**

**VI:** **Khi nào nên dùng Claude Design:**

> **EN:**
> - You want to go from a written brief, sketch, or reference screenshot to a working UI prototype without writing code

**VI:** - Bạn muốn đi từ mô tả văn bản, bản phác thảo hoặc ảnh tham chiếu đến một UI prototype hoạt động được mà không cần viết code

> **EN:**
> - You're exploring design directions and want to generate and compare several variations quickly

**VI:** - Bạn đang thăm dò các hướng thiết kế và muốn tạo nhanh nhiều phương án để so sánh

> **EN:**
> - You need to iterate on layout, copy, or interactions without editing markup — on the canvas, with a comment, or by asking (the "Creating with artifacts" lesson covers the mechanics)

**VI:** - Bạn cần tinh chỉnh bố cục, nội dung chữ hoặc tương tác mà không cần sửa markup — thao tác trực tiếp trên canvas, qua bình luận hoặc bằng cách yêu cầu Claude (bài học "Tạo nội dung với Artifacts" sẽ giải thích chi tiết cơ chế này)

> **EN:**
> - You want a prototype that uses your team's design system, so what you hand off matches what engineering will build

**VI:** - Bạn muốn tạo prototype sử dụng đúng design system của nhóm, đảm bảo sản phẩm bàn giao khớp với những gì đội ngũ kỹ sư sẽ xây dựng

> **EN:**
> Availability

**VI:** Khả dụng

> **EN:**
> Claude Design inside your conversations is in beta and available on paid
> plans (Pro, Max, Team, and Enterprise). On Pro and Max it's on by default.
> On Team it's on by default, and an admin can turn it off. On Enterprise an
> admin turns it on in Organization settings > Artifacts. The standalone
> claude.ai/design space has its own separate settings. The "Creating with
> artifacts" lesson covers how it fits alongside Claude Slides and Claude Docs.

**VI:** Claude Design trong các cuộc hội thoại đang ở giai đoạn beta và khả dụng trên các gói trả phí (Pro, Max, Team và Enterprise). Trên gói Pro và Max, tính năng này được bật mặc định. Trên gói Team, tính năng được bật mặc định và quản trị viên có thể tắt. Trên gói Enterprise, quản trị viên bật tính năng tại Organization settings > Artifacts. Không gian độc lập claude.ai/design có phần cài đặt riêng. Bài học "Tạo nội dung với Artifacts" sẽ trình bày cách công cụ này kết hợp cùng Claude Slides và Claude Docs.

## Claude for Excel
## Claude for Excel

> **EN:**
> Claude for Excel brings Claude directly into Microsoft Excel through a
> sidebar, allowing you to analyze, understand, and modify spreadsheets
> through conversation.

**VI:** Claude for Excel tích hợp Claude trực tiếp vào Microsoft Excel dưới dạng thanh bên (sidebar), giúp bạn phân tích, tìm hiểu và chỉnh sửa bảng tính thông qua hội thoại.

> **EN:**
> **When to use Claude for Excel:**

**VI:** **Khi nào nên dùng Claude for Excel:**

> **EN:**
> - You're working with a complex multi-tab workbook and want to understand how specific formulas or calculation flows work across sheets

**VI:** - Bạn đang làm việc với một workbook phức tạp có nhiều tab và muốn hiểu cách các công thức hoặc luồng tính toán cụ thể vận hành xuyên suốt các sheet

> **EN:**
> - You need to update assumptions or inputs across your model while preserving formula dependencies and relationships

**VI:** - Bạn cần cập nhật các giả định hoặc dữ liệu đầu vào trong mô hình mà vẫn giữ nguyên cấu trúc phụ thuộc và liên kết giữa các công thức

> **EN:**
> - You're debugging spreadsheet errors like #REF!, #VALUE!, or circular references and want Claude to trace them to their source and suggest fixes

**VI:** - Bạn đang xử lý các lỗi bảng tính như #REF!, #VALUE! hoặc tham chiếu vòng (circular reference) và muốn Claude truy tìm tận gốc nguyên nhân cũng như đề xuất cách khắc phục

> **EN:**
> - You want to create new spreadsheets or populate existing templates with data while maintaining proper formula structure

**VI:** - Bạn muốn tạo bảng tính mới hoặc điền dữ liệu vào các mẫu (template) có sẵn mà vẫn đảm bảo cấu trúc công thức chuẩn xác

> **EN:**
> - You need to quickly build pivot tables or charts to visualize your data

**VI:** - Bạn cần tạo nhanh pivot table hoặc biểu đồ để trực quan hóa dữ liệu

## Claude for PowerPoint
## Claude for PowerPoint

> **EN:**
> Claude for PowerPoint brings Claude into Microsoft PowerPoint as a sidebar, so you can draft, edit, and restructure presentations through conversation while keeping your existing template and brand styling intact.

**VI:** Claude for PowerPoint đưa Claude vào Microsoft PowerPoint dưới dạng thanh bên, giúp bạn soạn thảo, chỉnh sửa và tái cấu trúc bài thuyết trình qua hội thoại mà vẫn giữ nguyên template và phong cách nhận diện thương hiệu sẵn có.

> **EN:**
> **When to use Claude for PowerPoint:**

**VI:** **Khi nào nên dùng Claude for PowerPoint:**

> **EN:**
> - You want to turn an outline, document, or set of notes into a first-draft slide deck without building each slide by hand

**VI:** - Bạn muốn chuyển dàn ý, tài liệu hoặc ghi chú thành bộ slide nháp đầu tiên mà không cần tự tay dựng từng slide

> **EN:**
> - You need to rewrite or tighten slide copy — shortening bullets, adding speaker notes, or adjusting tone for a specific audience

**VI:** - Bạn cần viết lại hoặc cô đọng nội dung trên slide — rút gọn gạch đầu dòng, bổ sung ghi chú cho người trình bày (speaker notes) hoặc điều chỉnh giọng văn phù hợp với từng đối tượng khán giả

> **EN:**
> - You're restructuring an existing deck and want help reordering sections, splitting dense slides, or merging overlapping ones

**VI:** - Bạn đang tái cấu trúc một bộ slide có sẵn và cần hỗ trợ sắp xếp lại các phần, tách slide quá dày chữ hoặc gộp các slide trùng lặp nội dung

> **EN:**
> - You want consistent formatting applied across the deck — titles, bullet styles, and layouts — without manually fixing each slide

**VI:** - Bạn muốn áp dụng định dạng đồng nhất cho toàn bộ bài thuyết trình — từ tiêu đề, kiểu gạch đầu dòng đến bố cục — mà không phải chỉnh sửa thủ công từng slide

> **EN:**
> - You'd like quick visual suggestions for a slide, such as which layout or chart type best fits the point you're making

**VI:** - Bạn muốn nhận gợi ý trực quan nhanh cho một slide, chẳng hạn như bố cục hoặc loại biểu đồ nào phù hợp nhất với luận điểm bạn đang trình bày

## Claude for Word
## Claude for Word

> **EN:**
> Claude for Word brings Claude into Microsoft Word as a sidebar, so you can draft, revise, and restructure the document you have open — working with tracked changes and comments, and pulling context from connected sources to ground what you write.

**VI:** Claude for Word tích hợp Claude vào Microsoft Word dưới dạng thanh bên, cho phép bạn soạn thảo, chỉnh sửa và tái cấu trúc chính tài liệu đang mở — làm việc trực tiếp với các thay đổi được theo dõi (tracked changes) và bình luận (comments), đồng thời lấy ngữ cảnh từ các nguồn đã kết nối để làm cơ sở cho nội dung bạn viết.

> **EN:**
> **When to use Claude for Word:**

**VI:** **Khi nào nên dùng Claude for Word:**

> **EN:**
> - You want to turn an outline or rough notes into a structured first draft in your team's template

**VI:** - Bạn muốn biến dàn ý hoặc ghi chú sơ bộ thành bản nháp đầu tiên có cấu trúc chặt chẽ dựa trên template của nhóm

> **EN:**
> - You need to revise a section — tighten the writing, adjust the tone for a specific reader, or rework the structure — without leaving the document

**VI:** - Bạn cần biên tập lại một phần nội dung — làm câu văn súc tích hơn, điều chỉnh giọng văn cho một nhóm độc giả cụ thể hoặc sắp xếp lại bố cục — ngay trong tài liệu đang mở

> **EN:**
> - You're responding to reviewer comments and tracked changes and want help working through them in place

**VI:** - Bạn đang phản hồi các bình luận của người duyệt và xử lý tracked changes, cần hỗ trợ giải quyết từng điểm ngay tại chỗ

> **EN:**
> - You want the draft grounded in source material you've connected, so claims in the document trace back to where they came from

**VI:** - Bạn muốn bản nháp bám sát các tài liệu nguồn đã kết nối, giúp mọi nhận định trong văn bản đều có thể truy ngược về nguồn gốc ban đầu

## Claude for Outlook
## Claude for Outlook

> **EN:**
> Claude for Outlook brings Claude into your inbox as a sidebar, so you can triage mail, draft replies with context from related threads and your calendar, and turn a long email chain into a clear summary or a set of next steps.

**VI:** Claude for Outlook đưa Claude vào hộp thư đến dưới dạng thanh bên, giúp bạn phân loại email, soạn thư trả lời dựa trên ngữ cảnh từ các chuỗi thư liên quan và lịch làm việc, cũng như tóm tắt một chuỗi email dài thành bản tổng hợp rõ ràng hoặc danh sách các bước tiếp theo.

> **EN:**
> Availability

**VI:** Khả dụng

> **EN:**
> Claude for Outlook is currently in beta and is installed separately from the
> other Microsoft 365 add-ins. See
> [Claude for Outlook](https://support.claude.com/en/articles/14855664-use-claude-for-outlook)
> for setup.

**VI:** Claude for Outlook hiện đang ở giai đoạn beta và được cài đặt tách biệt với các add-in Microsoft 365 khác. Xem [Claude for Outlook](https://support.claude.com/en/articles/14855664-use-claude-for-outlook) để biết hướng dẫn cài đặt.

## Claude in Chrome
## Claude in Chrome

> **EN:**
> Claude in Chrome is a browser extension that adds Claude as a sidebar in
> Google Chrome. It can observe what you're working on and take actions
> directly within your browser.

**VI:** Claude in Chrome là một tiện ích mở rộng (browser extension) bổ sung Claude dưới dạng thanh bên trên Google Chrome. Tiện ích này có thể quan sát những gì bạn đang làm và thực hiện thao tác trực tiếp ngay trong trình duyệt.

> **EN:**
> **When to use Claude in Chrome:**

**VI:** **Khi nào nên dùng Claude in Chrome:**

> **EN:**
> - You want to summarize articles, research papers, or web pages while browsing

**VI:** - Bạn muốn tóm tắt bài viết, tài liệu nghiên cứu hoặc trang web ngay trong lúc duyệt web

> **EN:**
> - You need help drafting email responses or managing your inbox

**VI:** - Bạn cần hỗ trợ soạn thảo email phản hồi hoặc quản lý hộp thư đến

> **EN:**
> - You're filling out repetitive forms and want to automate the process

**VI:** - Bạn phải điền các biểu mẫu lặp đi lặp lại và muốn tự động hóa quy trình này

> **EN:**
> - You want to test website features or navigate multi-step workflows without manually clicking through each step

**VI:** - Bạn muốn kiểm thử tính năng trang web hoặc điều hướng qua các quy trình nhiều bước mà không cần tự tay nhấp chuột từng bước một

> **EN:**
> - You need a browsing assistant that maintains context as you move between tabs and tasks. This makes it great for pulling context from niche internal tools, CRMs, or dashboards.

**VI:** - Bạn cần một trợ lý duyệt web duy trì được ngữ cảnh khi chuyển qua lại giữa các tab và tác vụ. Điều này đặc biệt hữu ích khi lấy ngữ cảnh từ các công cụ nội bộ đặc thù, hệ thống CRM hoặc dashboard.

> **EN:**
> Important note

**VI:** Lưu ý quan trọng

> **EN:**
> Claude in Chrome is generally available. It's on by default on the Pro, Max,
> and Team plans, and on the Enterprise plan it's off by default until an org
> admin turns it on. It isn't available on the Free plan. Anthropic recommends
> using it for low-risk tasks on trusted websites. The extension asks for
> permission before taking high-risk actions like purchasing or sharing
> personal data, and certain categories of websites (financial services, adult
> content) are blocked by default.

**VI:** Claude in Chrome đã được phát hành rộng rãi. Tiện ích được bật mặc định trên các gói Pro, Max và Team; trên gói Enterprise, tiện ích tắt mặc định cho đến khi quản trị viên tổ chức bật lên. Tiện ích không khả dụng trên gói Free. Anthropic khuyến nghị sử dụng cho các tác vụ ít rủi ro trên những trang web đáng tin cậy. Tiện ích sẽ xin phép trước khi thực hiện các hành động rủi ro cao như mua hàng hoặc chia sẻ dữ liệu cá nhân, và một số nhóm trang web nhất định (dịch vụ tài chính, nội dung người lớn) bị chặn theo mặc định.

## Summary
## Tóm tắt

> **EN:**
> Each of these tools extends Claude's capabilities into the specific environments where you work:

**VI:** Mỗi công cụ trên mở rộng năng lực của Claude vào đúng môi trường làm việc chuyên biệt của bạn:

> **EN:**
> | Tool | Best for | Where it runs |

**VI:** | Công cụ | Phù hợp nhất cho | Nơi hoạt động |

> **EN:**
> | Claude.ai | General tasks, research, writing, analysis, file creation | Web, desktop, and mobile apps |

**VI:** | Claude.ai | Tác vụ tổng quát, nghiên cứu, viết lách, phân tích, tạo tệp | Ứng dụng web, máy tính và di động |

> **EN:**
> | Claude Code | Software development, codebase navigation, git workflows | Terminal/command line, IDE, or your browser |

**VI:** | Claude Code | Phát triển phần mềm, điều hướng codebase, quy trình git | Terminal/dòng lệnh, IDE hoặc trình duyệt |

> **EN:**
> | Claude Cowork | Complex, multi-step tasks: research briefs, document creation, file organization, data analysis | Desktop (plus web and mobile, in beta, on eligible plans) |

**VI:** | Claude Cowork | Tác vụ phức tạp nhiều bước: tóm tắt nghiên cứu, tạo tài liệu, sắp xếp tệp, phân tích dữ liệu | Máy tính (cùng web và di động ở bản beta trên các gói đủ điều kiện) |

> **EN:**
> | Claude Tag | Team collaboration, meeting prep, quick answers in context | Slack workspace |

**VI:** | Claude Tag | Cộng tác nhóm, chuẩn bị cuộc họp, trả lời nhanh theo ngữ cảnh | Không gian làm việc Slack |

> **EN:**
> | Claude Design | UI prototypes, design exploration, design-system-aware mockups | Any conversation with Claude (paid plans), plus claude.ai/design |

**VI:** | Claude Design | Tạo prototype giao diện (UI), khám phá thiết kế, tạo mockup bám sát design system | Mọi cuộc hội thoại với Claude (gói trả phí), cùng với claude.ai/design |

> **EN:**
> | Claude for Microsoft 365 | Editing in place and carrying context across documents | Excel, PowerPoint, Word, and Outlook sidebars |

**VI:** | Claude for Microsoft 365 | Chỉnh sửa trực tiếp tại chỗ và giữ ngữ cảnh xuyên suốt các tài liệu | Thanh bên (sidebar) của Excel, PowerPoint, Word và Outlook |

> **EN:**
> | Claude in Chrome | Web research, email management, browser automation | Chrome browser sidebar |

**VI:** | Claude in Chrome | Nghiên cứu web, quản lý email, tự động hóa trình duyệt | Thanh bên trình duyệt Chrome |

## What's next
## Bước tiếp theo

> **EN:**
> Wrap up with a short recap of this course and a quiz to earn your completion badge that you can share on LinkedIn, and with your team.

**VI:** Tổng kết khóa học với phần tóm tắt ngắn gọn và bài kiểm tra để nhận huy hiệu hoàn thành khóa học mà bạn có thể chia sẻ trên LinkedIn cũng như với đội ngũ của mình.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** This lesson's video contains no spoken narration (screen demonstration with background audio only).

**VI:** Video của bài học này không có lời thuyết minh (chỉ có phần trình diễn màn hình kèm âm thanh nền).

> **EN:** This is Claude for Excel. So you may be familiar with Claude in other contexts. Claude has a mobile app and a desktop application, as well as our website Claude.ai and even Claude Code. But Claude is also available inside the environment that you use the most, inside your Excel workbooks. And I wanna show you today what that looks like.

**VI:** Đây là Claude for Excel. Có thể bạn đã quen thuộc với Claude trong những ngữ cảnh khác. Claude có ứng dụng di động, ứng dụng máy tính, trang web Claude.ai và cả Claude Code. Tuy nhiên, Claude cũng có mặt ngay trong môi trường mà bạn sử dụng nhiều nhất: bên trong các bảng tính Excel của bạn. Hôm nay, tôi muốn cho bạn xem trải nghiệm đó trông như thế nào.

> **EN:** So here I've got an HR headcount plan. Let's say you just inherited this headcount planning model from a colleague. It's got multiple tabs, formulas linking everywhere, and you need to get up to speed. But instead of clicking through each sheet trying to piece it together, let's just ask Claude.

**VI:** Ở đây tôi có một kế hoạch nhân sự (headcount plan) của bộ phận HR. Giả sử bạn vừa tiếp quản mô hình lập kế hoạch nhân sự này từ một đồng nghiệp. File có rất nhiều tab, các công thức liên kết khắp nơi và bạn cần nhanh chóng nắm bắt nó. Nhưng thay vì bấm qua từng trang tính để tự ghép nối thông tin, hãy cứ hỏi thẳng Claude.

> **EN:** So the first thing I'm going to do is open Claude from the upper right. I'm going to make it a little bit bigger so we can see it a little bit better. And then I'm going to start asking it questions. So the first question I have here is really just about context. Walk me through this workbook. What's on each tab and how do they connect?

**VI:** Việc đầu tiên tôi sẽ làm là mở Claude từ góc trên bên phải. Tôi sẽ phóng to cửa sổ lên một chút để chúng ta dễ nhìn hơn, rồi bắt đầu đặt câu hỏi cho nó. Câu hỏi đầu tiên ở đây chỉ đơn thuần là để nắm ngữ cảnh: hãy giải thích tổng quan bảng tính này giúp tôi — mỗi tab chứa nội dung gì và chúng liên kết với nhau như thế nào?

> **EN:** And what you'll see Claude doing is starting to explore the workbook. It's not just listing the tabs. It's explaining the data flow. It's reading everything and understanding how everything links together. And you can see here it's talking about how assumptions is the place where the central inputs come in that affect the model. And then that links into headcount, which feeds into compensation, which ultimately rolls up into a summary tab. So in seconds, you can understand how the whole model works. This is exactly the kind of analysis that you could get from the person who created the model in the first place. But in this case, Claude is really just doing it for you inside your context.

**VI:** Và bạn sẽ thấy Claude bắt đầu khám phá bảng tính. Nó không chỉ liệt kê các tab mà còn giải thích luồng dữ liệu. Nó đọc toàn bộ nội dung và hiểu cách mọi thứ liên kết với nhau. Như bạn thấy ở đây, nó chỉ ra rằng tab assumptions là nơi nhập các dữ liệu đầu vào trung tâm tác động đến mô hình. Phần này sau đó liên kết sang tab headcount, rồi cấp dữ liệu cho compensation và cuối cùng tổng hợp vào tab summary. Chỉ trong vài giây, bạn đã hiểu cách toàn bộ mô hình vận hành. Đây chính xác là kiểu phân tích mà bạn có thể nhận được từ chính người tạo ra mô hình ban đầu, nhưng ở đây Claude thực hiện điều đó giúp bạn ngay trong ngữ cảnh làm việc của mình.

> **EN:** Now you can see here, something interesting came up. It's found an error. There's a ref error in the headcount tab. And we can go over here to the headcount tab to take a look at that. So you can see, yep, there's at least one, maybe several ref errors here. The first one is in E15. And so Claude is offering to investigate and fix the references that are cascading throughout this workbook. So let's do that.

**VI:** Bây giờ bạn có thể thấy một điểm thú vị vừa xuất hiện. Nó đã tìm thấy một lỗi: có lỗi tham chiếu (ref error) trong tab headcount. Chúng ta có thể chuyển sang tab headcount ở đây để xem thử. Đúng vậy, có ít nhất một, thậm chí vài lỗi ref tại đây. Lỗi đầu tiên nằm ở ô E15. Claude đang đề nghị kiểm tra và sửa các tham chiếu bị lỗi dây chuyền trong toàn bộ bảng tính này. Hãy làm điều đó ngay.

> **EN:** So we'll tell Claude there's a ref error in cell E15 on the headcount tab. You know, can you diagnose and can you fix this? And what Claude will do is trace the error. It already understands a fair amount of the specific context from its initial analysis. And here it can see the issue, right? It can see what's going on. It understands what the broken problem is.

**VI:** Chúng ta sẽ nói với Claude rằng có một lỗi tham chiếu (ref error) ở ô E15 trong tab headcount, nhờ nó chẩn đoán và khắc phục. Claude sẽ lần theo dấu vết của lỗi. Từ bước phân tích ban đầu, nó đã nắm được khá nhiều ngữ cảnh cụ thể, nên giờ nó có thể thấy ngay vấn đề đang xảy ra là gì và hiểu rõ nguyên nhân gây hỏng.

> **EN:** Now, it's giving you a choice. It's saying, well, my recommendation would be to replace the formula with zero, and there's other ways to do this. You could set it to one if you are planning to hire someone, or it could be a different value you specify. So in this case, I'm actually just gonna say to Claude, use your best judgment. I could give it a specific answer to the question, saying zero, one, or other, but in this case, I wanna see what Claude does. And so Claude is going to analyze and decide essentially as it recommended to set the planned hires to zero. So now you can see that on the left, the problem has been fixed, the ref errors have gone away. And in fact, the cascade has already happened through the rest of the sheets, you know, creating the appropriate data.

**VI:** Lúc này, nó đưa ra cho bạn các lựa chọn. Nó gợi ý rằng giải pháp nên làm là thay công thức bằng 0, ngoài ra còn có những cách khác: bạn có thể đặt thành 1 nếu dự định tuyển thêm người, hoặc nhập một giá trị khác do bạn chỉ định. Trong trường hợp này, tôi sẽ bảo Claude tự đưa ra phán đoán tốt nhất. Tôi hoàn toàn có thể trả lời cụ thể là 0, 1 hay một giá trị khác, nhưng lần này tôi muốn xem Claude sẽ xử lý ra sao. Claude tiến hành phân tích và quyết định làm theo đúng khuyến nghị của nó là đặt số lượng tuyển dụng dự kiến về 0. Giờ bạn có thể thấy ở phía bên trái, sự cố đã được khắc phục, các lỗi ref đã biến mất, và thực tế các thay đổi dây chuyền cũng đã được cập nhật xuyên suốt các trang tính còn lại để tạo ra dữ liệu chính xác.

> **EN:** So now let's look at something like a scenario model, which is exactly what this model was designed for. And here's where Claude really shines. So let's say leadership asks, what if attrition runs higher than expected this year? So instead of manually updating cells and hoping you didn't break anything, you just say what you want. So I'll go back to the assumptions tab, take a look at this. I've got 10% as my attrition rate. Let's say instead that I want to update my plan to assume 15% attrition instead of 10%. Show me what changes.

**VI:** Bây giờ hãy cùng thử chạy mô hình kịch bản (scenario model), cũng chính là mục đích thiết kế của bảng tính này — và đây là nơi Claude thực sự tỏa sáng. Giả sử ban lãnh đạo hỏi: điều gì sẽ xảy ra nếu tỷ lệ nghỉ việc (attrition) năm nay cao hơn dự kiến? Thay vì tự tay sửa từng ô rồi cầu mong không làm hỏng công thức nào, bạn chỉ cần nói rõ mong muốn của mình. Tôi sẽ quay lại tab assumptions để xem thử: hiện tỷ lệ nghỉ việc đang là 10%. Giả sử tôi muốn cập nhật kế hoạch với giả định tỷ lệ nghỉ việc là 15% thay vì 10%, rồi yêu cầu Claude cho xem những gì thay đổi.

> **EN:** And what you'll see here is that Claude will make the edit and then give you an analysis across the other tabs of what actually has changed. This will also be reflected in the model itself so you can go and look at it on your own, but Claude is gonna give you a walkthrough and it's gonna help you understand what actually changed. Now the headcount projections, compensation costs, all of those things recalculated correctly because the formulas are helping to do that. It's not just individual cells. And some of this is purely built into Excel. Other things are things that Claude is able to pull out for you and also help you recalculate based on those relationships.

**VI:** Bạn sẽ thấy Claude thực hiện chỉnh sửa, sau đó cung cấp bản phân tích xuyên suốt các tab khác về những gì thực sự đã thay đổi. Những thay đổi này cũng được phản ánh trực tiếp trong mô hình để bạn tự kiểm tra, đồng thời Claude sẽ dẫn giải chi tiết giúp bạn hiểu rõ tác động cụ thể. Các dự báo nhân sự, chi phí lương thưởng và mọi hạng mục liên quan đều được tính toán lại chính xác nhờ hệ thống công thức sẵn có chứ không chỉ sửa đơn lẻ từng ô. Một phần trong số đó là cơ chế tính toán thuần túy của Excel, phần khác do Claude tự trích xuất và hỗ trợ tính toán lại dựa trên các mối liên hệ đó.

> **EN:** So now let's try to visualize this data. Let's say that leadership wants a visual breakdown of headcount by department and level. We'll go over to the summary tab because that's probably the most logical place to put it. So now what we really want, let's just say a pivot table and a chart would be really helpful. So we'll give Claude that direction. And let's see what Claude does. So you can see Claude is planning to create a pivot table from the headcount data, and it's also gonna create a bar chart to go with it. And you can see this is the pivot table right here. And it managed to produce that pretty quickly. And then it's gonna create a stacked bar chart. That sounds like the right basic visual. And you can see down here, yep, that's exactly what I get. I could have given it more specific direction on formatting or on exactly how to produce this, but that really seems just about right to me. And so you can see over here, you know, essentially it's giving me the option of continuing to adjust the formatting. But there's no digging through menus. There's no formatting headaches. You just tell Claude what you need and it builds it.

**VI:** Giờ hãy thử trực quan hóa dữ liệu này. Giả sử ban lãnh đạo muốn xem biểu đồ phân tích nhân sự theo phòng ban và cấp bậc. Chúng ta sẽ chuyển sang tab summary vì đó là vị trí hợp lý nhất để đặt biểu đồ. Lúc này, một pivot table và một biểu đồ sẽ rất hữu ích, nên hãy giao yêu cầu đó cho Claude và xem nó làm gì. Bạn có thể thấy Claude lên kế hoạch tạo một pivot table từ dữ liệu nhân sự, kèm theo một biểu đồ cột. Và đây chính là pivot table nó vừa tạo xong rất nhanh chóng. Tiếp theo, nó tạo thêm một biểu đồ cột xếp chồng (stacked bar chart) — một dạng biểu đồ cơ bản rất phù hợp. Ở bên dưới, đúng như mong đợi, tôi đã có ngay kết quả cần thiết. Đáng lẽ tôi có thể yêu cầu chi tiết hơn về định dạng hay cách trình bày cụ thể, nhưng kết quả này đã rất vừa ý rồi. Ở bên này, Claude vẫn cho tôi tùy chọn tiếp tục tinh chỉnh định dạng. Không cần lục lọi qua hàng loạt menu, không còn đau đầu với việc căn chỉnh — bạn chỉ cần nói với Claude điều bạn cần và nó sẽ tự dựng lên cho bạn.

> **EN:** All right, one last thing. Let's say that you wanna add a new calculation that doesn't exist yet. So if I scroll over a little bit here, you'll see I have base salary as my last item in here. And what I'd really like is something like fully loaded cost. So let's add that. Let's add a column that calculates the fully loaded cost per employee using the rates on the assumptions tab, but in the context in this case of the headcount tab. So Claude's gonna add this column and it's gonna use a formula that references the assumptions tab, right? It's not just copying the numbers, it's building formulas. These are the things that you would need to ultimately maintain this model yourself. And so you can see here, it's putting in place fully loaded costs. And it's going to, again, calculate this based on the various things that it knows are going on in this worksheet, and then gives you a fully loaded cost for your team.

**VI:** Được rồi, còn một điểm cuối cùng nữa. Giả sử bạn muốn thêm một phép tính mới chưa từng có trong bảng. Nếu cuộn sang phải một chút, bạn sẽ thấy mức lương cơ bản (base salary) là cột cuối cùng hiện tại. Điều tôi thực sự muốn thêm là tổng chi phí nhân sự trọn gói (fully loaded cost). Vậy hãy thêm một cột tính tổng chi phí trọn gói trên mỗi nhân viên bằng cách sử dụng các tỷ lệ ở tab assumptions, nhưng đặt trong ngữ cảnh của tab headcount. Claude sẽ thêm cột này và dùng công thức tham chiếu trực tiếp sang tab assumptions — tức là nó không chỉ sao chép con số thô mà thực sự xây dựng công thức, đúng thứ bạn cần để tự duy trì mô hình về sau. Bạn có thể thấy nó đang thiết lập cột chi phí trọn gói, tính toán dựa trên mọi yếu tố liên quan trong trang tính và trả về tổng chi phí trọn gói cho cả đội ngũ của bạn.

> **EN:** So that's Claude for Excel. Whether you're exploring an unfamiliar model, debugging errors, running scenarios, or building visualizations, Claude's working alongside you. It's helping to analyze the work and actually working within your frameworks rather than giving you something that you have to copy and paste. Claude works alongside you, right in your spreadsheet. Thanks.

**VI:** Đó chính là Claude for Excel. Dù bạn đang tìm hiểu một mô hình lạ lẫm, gỡ lỗi công thức, chạy các kịch bản giả định hay xây dựng biểu đồ trực quan, Claude luôn đồng hành cùng bạn. Nó hỗ trợ phân tích công việc và thao tác trực tiếp ngay trên cấu trúc sẵn có của bạn, thay vì chỉ đưa ra kết quả rời rạc để bạn tự sao chép và dán lại. Claude làm việc sát cánh bên bạn, ngay trong chính bảng tính của bạn. Cảm ơn đã theo dõi.

> **EN:** Claude for Chrome brings the power of Sonnet 4.5, our state-of-the-art model for computer use, directly to your browser. In this example, Claude is helping with a home renovation. It will organize your renovation budget, which is currently spread across a planning doc and several contractor email exchanges.

**VI:** Claude for Chrome mang sức mạnh của Sonnet 4.5 — model tiên tiến nhất của chúng tôi cho tác vụ điều khiển máy tính (computer use) — vào thẳng trình duyệt của bạn. Trong ví dụ này, Claude đang hỗ trợ việc cải tạo nhà cửa bằng cách sắp xếp lại ngân sách sửa chữa hiện đang nằm rải rác giữa một tài liệu lập kế hoạch và nhiều chuỗi email trao đổi với nhà thầu.

> **EN:** Once prompted, Claude gets to work to collect the right context. In this case, finding all the relevant emails and receipts you've requested. Claude uses what it learns and actively works with your spreadsheet, tracking down the missing numbers and updating your budget in real time. Finally, Claude makes it easy for you to share your plans with your partner by drafting an email for you. But don't worry, you're still in control of the final edits before you send that email.

**VI:** Ngay khi nhận được prompt, Claude bắt tay vào thu thập đúng ngữ cảnh cần thiết — trong trường hợp này là tìm kiếm toàn bộ email và hóa đơn liên quan mà bạn đã yêu cầu. Claude tận dụng những thông tin vừa thu được để chủ động thao tác trực tiếp trên bảng tính của bạn, truy tìm các con số còn thiếu và cập nhật ngân sách theo thời gian thực. Cuối cùng, Claude giúp bạn dễ dàng chia sẻ kế hoạch với bạn đời bằng cách soạn sẵn một email nháp. Nhưng đừng lo, bạn vẫn hoàn toàn nắm quyền chỉnh sửa lần cuối trước khi nhấn gửi email đó.

> **EN:** We took many steps to build this product with safety and security at its core. For example, you control what actions Claude can take through granular permissions. We've also implemented protection against prompt injection attacks and added restrictions around what websites Claude can use. And it always asks before taking sensitive actions like making purchases. Bring Claude to your browser today.

**VI:** Chúng tôi đã thực hiện nhiều bước để xây dựng sản phẩm này với sự an toàn và bảo mật làm cốt lõi. Ví dụ, bạn kiểm soát những hành động mà Claude có thể thực hiện thông qua cơ chế phân quyền chi tiết. Chúng tôi cũng đã triển khai các biện pháp bảo vệ chống lại tấn công prompt injection và bổ sung giới hạn đối với những trang web mà Claude có thể sử dụng. Bên cạnh đó, Claude luôn hỏi trước khi thực hiện các hành động nhạy cảm như mua hàng. Hãy đưa Claude lên trình duyệt của bạn ngay hôm nay.
