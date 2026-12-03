# 1.3 — Configuration and multi-file skills
**Tiêu đề (VI):** Cấu hình và skill đa tệp
- **Khóa học:** Introduction to agent skills · **Chương 1:** Introduction to agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/configuration-and-multi-file-skills
- **Bản tiếng Anh nguyên gốc:** [`03-configuration-and-multi-file-skills.en.md`](./03-configuration-and-multi-file-skills.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 11 minutes*

**VI:** *Thời gian ước tính: 11 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Configure advanced skill metadata fields including allowed-tools and model

**VI:** - Cấu hình các trường metadata nâng cao của skill, bao gồm allowed-tools và model

> **EN:**
> - Write effective skill descriptions that reliably trigger on the right requests

**VI:** - Viết mô tả skill hiệu quả để kích hoạt chính xác cho đúng yêu cầu

> **EN:**
> - Use allowed-tools to pre-approve the tools a skill needs without limiting Claude to them

**VI:** - Sử dụng allowed-tools để phê duyệt trước các tool mà skill cần mà không giới hạn Claude chỉ trong các tool đó

> **EN:**
> - Organize complex skills using progressive disclosure and multi-file structures

**VI:** - Tổ chức các skill phức tạp bằng kỹ thuật progressive disclosure (hiển thị tăng dần) và cấu trúc đa tệp

## Configuration and multi-file skills
## Cấu hình và skill đa tệp

> **EN:**
> This video covers the advanced techniques that make skills more powerful:
> the key metadata fields, how to write descriptions that trigger
> reliably, pre-approving the tools a skill needs, and
> organizing larger skills across multiple files using progressive
> disclosure. You'll learn how to keep your skills efficient while still
> supporting complex use cases.

**VI:** Video này trình bày các kỹ thuật nâng cao giúp skill mạnh mẽ hơn:
các trường metadata quan trọng, cách viết mô tả để kích hoạt ổn định,
phê duyệt trước các tool mà skill cần và tổ chức các skill lớn hơn
trên nhiều tệp bằng progressive disclosure (hiển thị tăng dần).
Bạn sẽ học cách giữ cho skill hoạt động hiệu quả mà vẫn đáp ứng được
các tình huống sử dụng phức tạp.

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - **Every frontmatter field is optional in Claude Code**, and only `description` is recommended. `allowed-tools` and `model` are two of the most useful additions

**VI:** - **Mọi trường frontmatter đều là tùy chọn trong Claude Code** và chỉ có `description` được khuyến nghị. `allowed-tools` và `model` là hai phần bổ sung hữu ích nhất

> **EN:**
> - A good description **answers two questions**: What does the skill do? When should Claude use it?

**VI:** - Một mô tả tốt sẽ **trả lời hai câu hỏi**: Skill này làm gì? Khi nào Claude nên dùng nó?

> **EN:**
> - **`allowed-tools`** pre-approves the listed tools while the skill is active, so Claude can use them without asking, and it doesn't limit Claude to those tools

**VI:** - **`allowed-tools`** phê duyệt trước các tool được liệt kê khi skill đang hoạt động, nhờ đó Claude có thể dùng chúng mà không cần hỏi xin phép, và không giới hạn Claude chỉ ở các tool đó

> **EN:**
> - **Progressive disclosure**: keep SKILL.md under 500 lines and link to supporting files (references, scripts, assets) that Claude reads only when needed

**VI:** - **Progressive disclosure (hiển thị tăng dần)**: giữ SKILL.md dưới 500 dòng và liên kết đến các tệp hỗ trợ (references, scripts, assets) để Claude chỉ đọc khi cần

> **EN:**
> - **Scripts execute without loading their contents into context** — only the output consumes tokens, keeping context efficient

**VI:** - **Script thực thi mà không nạp nội dung vào ngữ cảnh** — chỉ phần đầu ra mới tiêu tốn token, giúp tối ưu hóa ngữ cảnh

> **EN:**
> A basic skill works with just a name and description, but there are several advanced techniques that can make your skills much more effective in Claude Code. Let's walk through the key fields, best practices for descriptions, tool permissions, and how to structure larger skills.

**VI:** Một skill cơ bản chỉ cần name và description là đã hoạt động, nhưng có một số kỹ thuật nâng cao giúp skill của bạn hiệu quả hơn nhiều trong Claude Code. Hãy cùng tìm hiểu các trường quan trọng, phương pháp hay nhất khi viết mô tả, quyền sử dụng tool và cách cấu trúc các skill lớn hơn.

## Skill Metadata Fields
## Các trường Metadata của Skill

> **EN:**
> The agent skills open standard defines the core fields in the SKILL.md frontmatter, and Claude Code adds many of its own, such as `model`. In Claude Code, all fields are optional, and only `description` is recommended. These four are a good place to start (the [frontmatter reference](https://code.claude.com/docs/en/skills#frontmatter-reference) lists the rest):

**VI:** Chuẩn mở agent skills định nghĩa các trường cốt lõi trong phần frontmatter của SKILL.md, và Claude Code bổ sung thêm nhiều trường riêng như `model`. Trong Claude Code, mọi trường đều là tùy chọn và chỉ có `description` được khuyến nghị. Bốn trường dưới đây là điểm khởi đầu phù hợp ([tài liệu tham chiếu frontmatter](https://code.claude.com/docs/en/skills#frontmatter-reference) liệt kê phần còn lại):

> **EN:**
> - **name** (optional) — Identifies your skill. Defaults to the directory name. If you upload the skill to Claude.ai or the Claude API, it's required and limited to lowercase letters, numbers, and hyphens, up to 64 characters.

**VI:** - **name** (tùy chọn) — Định danh cho skill của bạn. Mặc định lấy theo tên thư mục. Nếu bạn tải skill lên Claude.ai hoặc Claude API, trường này là bắt buộc và giới hạn trong các chữ cái viết thường, chữ số và dấu gạch nối, tối đa 64 ký tự.

> **EN:**
> - **description** (recommended) — Tells Claude when to use the skill. If you upload the skill to Claude.ai or the Claude API, it's required and capped at 1,024 characters. This is the most important field because Claude uses it for matching.

**VI:** - **description** (khuyến nghị) — Cho Claude biết khi nào cần sử dụng skill. Nếu bạn tải skill lên Claude.ai hoặc Claude API, trường này là bắt buộc và giới hạn tối đa 1.024 ký tự. Đây là trường quan trọng nhất vì Claude dựa vào nó để đối khớp.

> **EN:**
> - **allowed-tools** (optional) — Pre-approves the listed tools, so Claude can use them without asking permission while the skill is active.

**VI:** - **allowed-tools** (tùy chọn) — Phê duyệt trước các tool được liệt kê, giúp Claude có thể sử dụng chúng mà không cần hỏi xin phép trong khi skill đang hoạt động.

> **EN:**
> - **model** (optional) — Specifies which Claude model to use for the skill.

**VI:** - **model** (tùy chọn) — Chỉ định model Claude nào sẽ được dùng cho skill.

## Writing Effective Descriptions
## Viết mô tả hiệu quả

> **EN:**
> Be explicit with your instructions. If someone told you "your job is to help with docs," you wouldn't know what to do — and Claude thinks the same way.

**VI:** Hãy đưa ra chỉ dẫn thật rõ ràng. Nếu ai đó nói với bạn "công việc của bạn là hỗ trợ tài liệu", bạn sẽ không biết phải làm gì — và Claude cũng suy nghĩ theo cách tương tự.

> **EN:**
> A good description answers two questions:

**VI:** Một mô tả tốt sẽ trả lời hai câu hỏi:

> **EN:**
> - What does the skill do?

**VI:** - Skill này làm gì?

> **EN:**
> - When should Claude use it?

**VI:** - Khi nào Claude nên dùng nó?

> **EN:**
> If your skill isn't triggering when you expect it to, try adding more keywords that match how you actually phrase your requests. The description is what Claude uses to decide whether a skill is relevant, so the language matters.

**VI:** Nếu skill của bạn không kích hoạt đúng lúc bạn mong đợi, hãy thử thêm các từ khóa khớp với cách bạn thực sự diễn đạt yêu cầu. Claude sử dụng phần mô tả để quyết định xem một skill có phù hợp hay không, vì vậy cách dùng từ rất quan trọng.

## Pre-approving tools with allowed-tools
## Phê duyệt trước tool bằng allowed-tools

> **EN:**
> Sometimes a skill relies on the same handful of tools every time it runs, and you don't want to approve each call by hand. The `allowed-tools` field pre-approves the tools you list, so Claude can use them without a permission prompt for the rest of the turn that invoked the skill. The grant clears when you send your next message.

**VI:** Đôi khi một skill luôn dựa vào cùng một nhóm nhỏ các tool mỗi lần chạy và bạn không muốn phải phê duyệt thủ công từng lệnh gọi. Trường `allowed-tools` sẽ phê duyệt trước các tool bạn liệt kê, giúp Claude sử dụng chúng mà không hiện hộp thoại xin phép trong phần còn lại của lượt gọi skill đó. Quyền cấp trước này sẽ được xóa khi bạn gửi tin nhắn tiếp theo.

![](https://academy.claude.com/assets/media/621465b21ab002652a474badb3067969c4a1d8d41ba549845efb08df03a59c41.png)

> **EN:**
> In this example, the `allowed-tools` field is set to `Read, Grep, Glob, Bash`. When this skill is active, Claude can use those four tools without asking permission. It doesn't lose access to anything else: if the skill's instructions lead Claude to edit or write a file, that goes through your normal permission settings like any other tool call. One caution: listing `Bash` on its own pre-approves shell commands in general, so reserve that for skills you trust, or narrow it to a pattern such as `Bash(git status *)`.

**VI:** Trong ví dụ này, trường `allowed-tools` được đặt thành `Read, Grep, Glob, Bash`. Khi skill này hoạt động, Claude có thể dùng bốn tool đó mà không cần hỏi xin phép. Nó không mất quyền truy cập vào bất kỳ tool nào khác: nếu chỉ dẫn của skill dẫn đến việc Claude cần chỉnh sửa hoặc ghi tệp, thao tác đó vẫn đi qua thiết lập cấp quyền thông thường của bạn như mọi tool call khác. Một lưu ý nhỏ: việc liệt kê riêng `Bash` sẽ phê duyệt trước mọi lệnh shell nói chung, vì vậy chỉ nên dùng cách này cho những skill bạn tin tưởng, hoặc thu hẹp lại theo một mẫu cụ thể như `Bash(git status *)`.

```yaml
---
name: codebase-onboarding
description: Helps new developers understand the system works.
allowed-tools: Read, Grep, Glob, Bash
model: sonnet
---

```

> **EN:**
> If you omit `allowed-tools` entirely, nothing is pre-approved and Claude uses its normal permission model for every tool. To go the other way and take tools away while a skill is active, use a separate Claude Code frontmatter field, `disallowed-tools`, which removes the tools you list from the set Claude can use.

**VI:** Nếu bạn bỏ qua hoàn toàn `allowed-tools`, sẽ không có tool nào được phê duyệt trước và Claude sẽ dùng mô hình cấp quyền thông thường cho mọi tool. Ở chiều ngược lại, để thu hồi quyền dùng tool khi một skill đang hoạt động, hãy dùng một trường frontmatter riêng của Claude Code là `disallowed-tools` — trường này sẽ loại bỏ các tool bạn liệt kê khỏi tập hợp các tool Claude có thể sử dụng.

## Progressive Disclosure
## Progressive Disclosure (Hiển thị tăng dần)

> **EN:**
> Skills share Claude's context window with your conversation. When Claude activates a skill, it loads the contents of that SKILL.md into context. But sometimes you need references, examples, or utility scripts that the skill depends on.

**VI:** Các skill dùng chung context window (cửa sổ ngữ cảnh) của Claude với cuộc trò chuyện của bạn. Khi Claude kích hoạt một skill, nó sẽ nạp nội dung của tệp SKILL.md đó vào ngữ cảnh. Tuy nhiên, đôi khi bạn cần thêm tài liệu tham khảo, ví dụ hoặc các script tiện ích mà skill phụ thuộc vào.

> **EN:**
> Cramming everything into one 2,000-line file has two problems: it takes up a lot of context window space, and it's not fun to maintain.

**VI:** Nhồi nhét mọi thứ vào một tệp dài 2.000 dòng gây ra hai vấn đề: tốn rất nhiều dung lượng context window và rất khó bảo trì.

> **EN:**
> Progressive disclosure solves this. Keep essential instructions in SKILL.md and put detailed reference material in separate files that Claude reads only when needed.

**VI:** Progressive disclosure giải quyết vấn đề này. Hãy giữ các chỉ dẫn cốt lõi trong SKILL.md và đặt tài liệu tham khảo chi tiết vào các tệp riêng biệt mà Claude chỉ đọc khi cần.

> **EN:**
> The open standard suggests organizing your skill directory with:

**VI:** Chuẩn mở gợi ý tổ chức thư mục skill của bạn gồm:

> **EN:**
> - **scripts/** — Executable code

**VI:** - **scripts/** — Mã có thể thực thi

> **EN:**
> - **references/** — Additional documentation

**VI:** - **references/** — Tài liệu bổ sung

> **EN:**
> - **assets/** — Images, templates, or other data files

**VI:** - **assets/** — Hình ảnh, mẫu (template) hoặc các tệp dữ liệu khác

> **EN:**
> Then in SKILL.md, link to the supporting files with clear instructions about when to load them:

**VI:** Sau đó trong SKILL.md, hãy liên kết đến các tệp hỗ trợ kèm theo chỉ dẫn rõ ràng về thời điểm cần nạp chúng:

![](https://academy.claude.com/assets/media/eb7c2e2da1af718a5bd29c2cbaec5cf809dfd5a0e21769d49861997d98199328.png)

> **EN:**
> In this example, Claude reads `architecture-guide.md` only when someone asks about system design. If they're asking where to add a component, it never loads that file. It's like having a table of contents in the context window rather than the entire document.

**VI:** Trong ví dụ này, Claude chỉ đọc `architecture-guide.md` khi có người hỏi về thiết kế hệ thống. Nếu họ hỏi cần thêm một component vào đâu, Claude sẽ không bao giờ nạp tệp đó. Cách này giống như việc chỉ đặt mục lục trong context window thay vì toàn bộ tài liệu.

> **EN:**
> A good rule of thumb: **keep SKILL.md under 500 lines**. If you're exceeding that, consider whether the content should be split into separate reference files.

**VI:** Một nguyên tắc hữu ích: **hãy giữ SKILL.md dưới 500 dòng**. Nếu vượt quá con số đó, bạn nên cân nhắc tách nội dung sang các tệp tham khảo riêng.

## Using Scripts Efficiently
## Sử dụng Script hiệu quả

> **EN:**
> Scripts in your skill directory can run without loading their contents into context. The script executes and only the output consumes tokens. The key instruction to include in your SKILL.md is to tell Claude to *run* the script, not *read* it.

**VI:** Các script trong thư mục skill có thể chạy mà không cần nạp nội dung của chúng vào ngữ cảnh. Script sẽ được thực thi và chỉ phần đầu ra mới tiêu tốn token. Chỉ dẫn quan trọng cần đưa vào SKILL.md là bảo Claude *chạy* (run) script đó, chứ không phải *đọc* (read) nó.

> **EN:**
> This is particularly useful for:

**VI:** Cách này đặc biệt hữu ích cho:

> **EN:**
> - Environment validation

**VI:** - Kiểm tra hợp lệ môi trường

> **EN:**
> - Data transformations that need to be consistent

**VI:** - Các phép biến đổi dữ liệu đòi hỏi tính nhất quán

> **EN:**
> - Operations that are more reliable as tested code than generated code

**VI:** - Các thao tác có độ tin cậy cao hơn khi dùng mã đã được kiểm thử thay vì mã được sinh ra

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Think about a skill you'd like to build that involves multiple files. How would you structure the SKILL.md versus supporting reference files?

**VI:** - Hãy nghĩ về một skill bạn muốn xây dựng có liên quan đến nhiều tệp. Bạn sẽ cấu trúc tệp SKILL.md và các tệp tham khảo hỗ trợ như thế nào?

> **EN:**
> - For a skill your team shares, which tools would you pre-approve with `allowed-tools`, and which would you rather Claude keep asking about?

**VI:** - Với một skill mà nhóm của bạn dùng chung, bạn sẽ phê duyệt trước những tool nào bằng `allowed-tools`, và những tool nào bạn muốn Claude vẫn tiếp tục hỏi xin phép?

## What's next
## Bước tiếp theo

> **EN:**
> In the next lesson, we'll compare skills to the other ways you can customize Claude Code — CLAUDE.md, subagents, hooks, and MCP servers — so you can choose the right tool for each situation.

**VI:** Trong bài học tiếp theo, chúng ta sẽ so sánh skill với những cách khác để tùy chỉnh Claude Code — CLAUDE.md, subagent, hook và MCP server — để bạn có thể chọn đúng công cụ cho từng tình huống.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: The video says allowed-tools restricts which tools Claude can use. It doesn't. The words in brackets, at 0:40, 1:20, and 3:35, correct what the video says.

**VI:** Đính chính: Video nói rằng allowed-tools giới hạn các tool mà Claude có thể sử dụng. Thực tế không phải vậy. Các đoạn chữ trong ngoặc vuông ở 0:40, 1:20 và 3:35 là phần đính chính lại nội dung trong video.

> **EN:** A basic skill works with just a name and description, but here are some other advanced tips that can make your skills really effective in Claude Code. The agentskills.io open standard has many available fields. We already went over the name, which identifies your skill, uses lowercase letters, numbers, and hyphens only, a maximum of 64 characters and should match your directory name, a description, which is also required, which tells Claude when to use the skill. This is a maximum of 1,024 characters and is the most important field. Claude uses this for matching, but we can also add other optional fields. One of them is the allowed tools field, [which pre-approves tools so Claude can use them without asking during the turn that invokes the skill]. The model field, which specifies which Claude model to use for the skill.

**VI:** Một skill cơ bản chỉ cần name và description là đã hoạt động, nhưng sau đây là một số mẹo nâng cao khác giúp skill của bạn thực sự hiệu quả trong Claude Code. Chuẩn mở agentskills.io có rất nhiều trường khả dụng. Chúng ta đã tìm hiểu về name, dùng để định danh skill, chỉ sử dụng chữ cái viết thường, chữ số và dấu gạch nối, tối đa 64 ký tự và nên trùng với tên thư mục; cùng với description, cũng là trường bắt buộc, cho Claude biết khi nào nên dùng skill. Trường này có tối đa 1.024 ký tự và là trường quan trọng nhất. Claude dùng nó để đối khớp, nhưng chúng ta cũng có thể thêm các trường tùy chọn khác. Một trong số đó là trường allowed-tools, [giúp phê duyệt trước các tool để Claude có thể sử dụng chúng mà không cần hỏi xin phép trong lượt gọi skill đó]. Và trường model, dùng để chỉ định model Claude nào sẽ sử dụng cho skill.

> **EN:** Try to be explicit with your instructions. For example, if someone told me my job was to help with docs, I wouldn't know what to do. So we have to assume Claude would think the same way. A good description answers two questions. What does this skill do? And when should Claude use it? Now, if this job description was given to me, I'd feel a little bit more confident that I could get the job done. If your skill isn't triggering, add more keywords that match how you phrase requests.

**VI:** Hãy cố gắng đưa ra chỉ dẫn thật rõ ràng. Chẳng hạn, nếu ai đó nói công việc của tôi là hỗ trợ tài liệu, tôi sẽ không biết phải làm gì. Vì vậy, chúng ta phải giả định rằng Claude cũng sẽ nghĩ như vậy. Một mô tả tốt cần trả lời hai câu hỏi. Skill này làm gì? Và khi nào Claude nên dùng nó? Nếu tôi được giao bản mô tả công việc rõ ràng như thế này, tôi sẽ tự tin hơn một chút rằng mình có thể hoàn thành tốt công việc. Nếu skill của bạn không được kích hoạt, hãy thêm nhiều từ khóa khớp với cách bạn diễn đạt các yêu cầu.

> **EN:** [Some skills use the same few tools every run, and you don't want to approve each call. The allowed-tools field pre-approves them. Claude can still use other tools, and those follow your normal permission settings. To take a tool away, use a different field, disallowed-tools. If you omit allowed-tools,] Claude uses its normal permission model.

**VI:** [Một số skill sử dụng cùng một vài tool ở mỗi lần chạy và bạn không muốn phải phê duyệt từng lệnh gọi. Trường allowed-tools sẽ phê duyệt trước chúng. Claude vẫn có thể sử dụng các tool khác và những tool đó tuân theo thiết lập cấp quyền thông thường của bạn. Để thu hồi một tool, hãy dùng một trường khác là disallowed-tools. Nếu bạn bỏ qua allowed-tools,] Claude sẽ sử dụng mô hình cấp quyền thông thường của nó.

> **EN:** Skills share Claude's context window with your conversation. When Claude wants to use a skill, it will decide to load the contents of that skill into context. However, sometimes you'll need some references, examples, or some utility scripts that are required by the skill. But cramming it all into one 2000 line text file means you take up a lot of space in the context window. And let's be real here, it's just not a lot of fun to maintain that. This is where progressive disclosure comes in. Put your essential instructions in SKILL.md and detailed reference material in separate files that Claude reads only when needed.

**VI:** Các skill dùng chung context window (cửa sổ ngữ cảnh) của Claude với cuộc trò chuyện của bạn. Khi muốn sử dụng một skill, Claude sẽ quyết định nạp nội dung của skill đó vào ngữ cảnh. Tuy nhiên, đôi khi bạn sẽ cần thêm tài liệu tham khảo, ví dụ minh họa hoặc một số script tiện ích phục vụ cho skill. Việc nhồi nhét tất cả vào một tệp văn bản dài 2.000 dòng đồng nghĩa với việc bạn tiêu tốn rất nhiều không gian trong context window. Và nói thẳng ra là việc bảo trì một tệp như vậy chẳng dễ chịu chút nào. Đây chính là lúc progressive disclosure (nạp thông tin theo từng lớp) phát huy tác dụng. Hãy đặt những hướng dẫn cốt lõi trong SKILL.md và tách các tài liệu tham khảo chi tiết ra những tệp riêng để Claude chỉ đọc khi cần thiết.

> **EN:** The open standard also suggests having a scripts folder for executable code, references for additional documentation, and assets for images, templates, or other data files that would be relevant for that skill. Then, in SKILL.md, link to the supporting files. Here, Claude reads architecture.md only when someone asks about system design. If they're asking where to add a component, let's say, it just never loads. It's like having a table of contents in the context window rather than fitting the whole entire document in there. Keep SKILL.md under 500 lines. If you're exceeding that, then maybe consider, should this be split up into different content?

**VI:** Chuẩn mở này cũng gợi ý tổ chức thư mục scripts cho mã thực thi, references cho tài liệu bổ sung, và assets cho hình ảnh, mẫu biểu hoặc các tệp dữ liệu khác liên quan đến skill đó. Sau đó, trong SKILL.md, bạn hãy liên kết đến các tệp hỗ trợ này. Chẳng hạn, Claude sẽ chỉ đọc architecture.md khi có người hỏi về thiết kế hệ thống. Nếu họ chỉ hỏi nên thêm một component vào đâu, tệp đó sẽ không bao giờ được nạp vào. Cách này giống như việc đặt một mục lục trong context window thay vì nhét toàn bộ tài liệu vào đó. Hãy giữ SKILL.md dưới 500 dòng. Nếu vượt quá mức này, có lẽ bạn nên cân nhắc xem liệu có nên tách nội dung thành các phần riêng biệt hay không.

> **EN:** Scripts in your skill directory can run without loading their contents into context. The script executes and only the output consumes tokens. Tell Claude to run the script, not read it. This is very useful for environment validation, data transformations that need to be consistent, operations that are more reliable as tested code than generated code.

**VI:** Các script trong thư mục skill của bạn có thể chạy mà không cần nạp nội dung của chúng vào ngữ cảnh. Script sẽ được thực thi và chỉ phần đầu ra mới tiêu tốn token. Hãy yêu cầu Claude chạy script chứ không phải đọc nó. Cách làm này rất hữu ích cho việc kiểm tra tính hợp lệ của môi trường, chuyển đổi dữ liệu đòi hỏi tính nhất quán, hay những tác vụ vốn đáng tin cậy hơn khi chạy bằng mã đã được kiểm thử thay vì mã mới sinh ra.

> **EN:** Skills support metadata fields. Name and description, which are required. [Allowed tools pre-approves tools.] And model specifies which Claude model to use. Descriptions need specific actions and trigger phrases to match for reliability. For larger skills, use progressive disclosure. Keep your SKILL.md file under 500 lines and link to the supporting files that load only when needed. Scripts can execute without loading their contents, keeping context efficient.

**VI:** Các skill hỗ trợ các trường metadata. Name và description là hai trường bắt buộc. [Allowed tools phê duyệt trước các công cụ.] Và model chỉ định model Claude nào sẽ được sử dụng. Phần description cần có các hành động cụ thể và cụm từ kích hoạt để đảm bảo độ tin cậy khi khớp ngữ cảnh. Với các skill lớn hơn, hãy sử dụng progressive disclosure. Giữ tệp SKILL.md của bạn dưới 500 dòng và liên kết đến các tệp hỗ trợ để chúng chỉ được nạp khi cần. Các script có thể thực thi mà không cần nạp nội dung vào ngữ cảnh, giúp tối ưu hóa việc sử dụng ngữ cảnh.
