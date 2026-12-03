# 1.1 — What are skills?
**Tiêu đề (VI):** Skills là gì?
- **Khóa học:** Introduction to agent skills · **Chương 1:** Introduction to agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/what-are-skills
- **Bản tiếng Anh nguyên gốc:** [`01-what-are-skills.en.md`](./01-what-are-skills.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 9 minutes*

**VI:** *Thời gian ước tính: 9 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Define what Claude Code skills are and how they work

**VI:** - Định nghĩa khái niệm skill trong Claude Code và cách chúng hoạt động

> **EN:**
> - Explain where skills live (personal vs. project directories)

**VI:** - Giải thích nơi lưu trữ các skill (thư mục cá nhân so với thư mục dự án)

> **EN:**
> - Distinguish between skills, CLAUDE.md, and slash commands

**VI:** - Phân biệt giữa skills, CLAUDE.md và slash commands

> **EN:**
> - Identify scenarios where skills are the right customization tool

**VI:** - Nhận diện các tình huống mà skill là công cụ tùy chỉnh phù hợp

## What are skills?
## Skills là gì?

> **EN:**
> This video introduces skills — reusable markdown files that teach Claude
> Code how to handle specific tasks automatically. Instead of repeating
> instructions every time you ask Claude to review a PR or write a commit
> message, you write a skill once and Claude applies it whenever the task
> comes up. The video covers what skills are, where they live, and how they
> compare to other Claude Code customization options.

**VI:** Video này giới thiệu về skills — các tệp markdown có thể tái sử dụng giúp hướng dẫn Claude Code cách tự động xử lý những tác vụ cụ thể. Thay vì lặp đi lặp lại hướng dẫn mỗi khi bạn nhờ Claude review một PR hay viết commit message, bạn chỉ cần viết skill một lần và Claude sẽ tự áp dụng mỗi khi tác vụ đó xuất hiện. Video sẽ trình bày skills là gì, chúng được lưu ở đâu và khác gì so với các tùy chọn tùy chỉnh khác của Claude Code.

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - **Skills are folders of instructions** that Claude Code can discover and use to handle tasks more accurately. Each skill lives in a `SKILL.md` file with a name and description in its frontmatter

**VI:** - **Skills là các thư mục chứa hướng dẫn** mà Claude Code có thể tự phát hiện và sử dụng để xử lý tác vụ chính xác hơn. Mỗi skill nằm trong một tệp `SKILL.md` có tên và phần mô tả (description) trong frontmatter

> **EN:**
> - **Claude uses the description to match skills to requests.** When you ask Claude to do something, it compares your request against available skill descriptions and activates the ones that match

**VI:** - **Claude sử dụng phần mô tả để đối chiếu skill với yêu cầu.** Khi bạn yêu cầu Claude làm một việc gì đó, Claude sẽ so sánh yêu cầu của bạn với mô tả của các skill hiện có và kích hoạt những skill phù hợp

> **EN:**
> - **Personal skills** go in `~/.claude/skills` and follow you across all projects. **Project skills** go in `.claude/skills` inside a repository and are shared with anyone who clones it

**VI:** - **Personal skills** (skill cá nhân) được đặt trong `~/.claude/skills` và đi theo bạn qua mọi dự án. **Project skills** (skill dự án) được đặt trong `.claude/skills` bên trong một repository và được chia sẻ cho bất kỳ ai clone repository đó

> **EN:**
> - **Skills load on demand** — unlike CLAUDE.md (which loads into every conversation) or slash commands (which require explicit invocation), skills activate automatically when Claude recognizes the situation

**VI:** - **Skills được nạp theo nhu cầu** — khác với CLAUDE.md (luôn được nạp vào mọi cuộc hội thoại) hay slash commands (yêu cầu gọi tường minh), skills sẽ tự động kích hoạt khi Claude nhận diện đúng tình huống

> **EN:**
> - If you find yourself **explaining the same thing to Claude repeatedly**, that's a skill waiting to be written

**VI:** - Nếu bạn thấy mình đang **giải thích cùng một điều cho Claude lặp đi lặp lại**, đó chính là lúc nên viết một skill

> **EN:**
> Every time you explain your team's coding standards to Claude, you're repeating yourself. Every PR review, you re-describe how you want feedback structured. Every commit message, you remind Claude of your preferred format. Skills fix this.

**VI:** Mỗi lần giải thích chuẩn viết code của nhóm cho Claude là bạn đang lặp lại chính mình. Mỗi lần review PR, bạn lại mô tả lại cách muốn cấu trúc phản hồi. Mỗi lần viết commit message, bạn lại nhắc Claude về định dạng mình ưa thích. Skills giải quyết vấn đề này.

> **EN:**
> A skill is a markdown file that teaches Claude how to do something once. Claude then applies that knowledge automatically whenever it's relevant.

**VI:** Skill là một tệp markdown giúp hướng dẫn Claude cách thực hiện một việc chỉ một lần duy nhất. Sau đó, Claude sẽ tự động áp dụng kiến thức đó bất cứ khi nào phù hợp.

## What Skills Are
## Khái niệm Skills

> **EN:**
> Skills are folders of instructions and resources that Claude Code can discover and use to handle tasks more accurately. Each skill lives in a `SKILL.md` file with a name and description in its frontmatter.

**VI:** Skills là các thư mục chứa hướng dẫn và tài nguyên mà Claude Code có thể phát hiện và sử dụng để xử lý tác vụ chính xác hơn. Mỗi skill nằm trong một tệp `SKILL.md` với tên và mô tả được khai báo trong phần frontmatter.

![](https://academy.claude.com/assets/media/8be14e8288bb6b0427685c79cbc41ef6861f762f0270f3e02a9948a9a93153ed.png)

> **EN:**
> The description is how Claude decides whether to use the skill. When you ask Claude to review a PR, it matches your request against available skill descriptions and finds the relevant one. Claude reads your request, compares it to all available skill descriptions, and activates the ones that match.

**VI:** Phần mô tả chính là căn cứ để Claude quyết định có dùng skill đó hay không. Khi bạn yêu cầu Claude review một PR, Claude sẽ đối chiếu yêu cầu của bạn với các mô tả skill hiện có và tìm ra skill phù hợp. Claude đọc yêu cầu, so sánh với toàn bộ mô tả skill khả dụng rồi kích hoạt những skill khớp với ngữ cảnh.

> **EN:**
> Here's what a skill's frontmatter looks like:

**VI:** Dưới đây là cấu trúc phần frontmatter của một skill:

```yaml
---
name: pr-review
description: Reviews pull requests for code quality. Use when reviewing PRs or checking code changes.
---

```

> **EN:**
> Below the frontmatter, you write the actual instructions — your review checklist, formatting preferences, or whatever Claude needs to know for that task.

**VI:** Bên dưới phần frontmatter, bạn viết nội dung hướng dẫn cụ thể — chẳng hạn như checklist review, quy tắc định dạng mong muốn, hoặc bất kỳ thông tin nào Claude cần biết cho tác vụ đó.

## Where Skills Live
## Nơi lưu trữ Skills

> **EN:**
> You can store skills in different places depending on who needs them:

**VI:** Bạn có thể lưu trữ skills ở các vị trí khác nhau tùy theo đối tượng sử dụng:

> **EN:**
> - **Personal skills** go in `~/.claude/skills` (your home directory). These follow you across all your projects — your commit message style, your documentation format, how you like code explained.

**VI:** - **Personal skills** nằm trong `~/.claude/skills` (thư mục home của bạn). Những skill này đi theo bạn xuyên suốt mọi dự án — từ phong cách viết commit message, định dạng tài liệu đến cách bạn muốn Claude giải thích code.

> **EN:**
> - **Project skills** go in `.claude/skills` inside the root directory of your repository. Anyone who clones the repo gets these skills automatically. This is where team standards live, like your company's brand guidelines, preferred fonts, and colors for web design.

**VI:** - **Project skills** nằm trong `.claude/skills` tại thư mục gốc của repository. Bất kỳ ai clone repository về đều sẽ tự động nhận được các skill này. Đây là nơi lưu giữ các tiêu chuẩn chung của nhóm, chẳng hạn như bộ nhận diện thương hiệu của công ty, font chữ và bảng màu ưu tiên cho thiết kế web.

> **EN:**
> On Windows, personal skills live in `C:/Users//.claude/skills`.

**VI:** Trên Windows, personal skills được lưu tại `C:/Users//.claude/skills`.

> **EN:**
> Project skills get committed to version control alongside your code, so the whole team shares them.

**VI:** Project skills được commit lên hệ thống quản lý phiên bản cùng với mã nguồn của bạn, nhờ đó cả nhóm có thể dùng chung.

## Skills vs. CLAUDE.md vs. Slash Commands
## So sánh Skills, CLAUDE.md và Slash Commands

> **EN:**
> Claude Code has several ways to customize behavior. Skills are unique because they're automatic and task-specific. Here's how they compare:

**VI:** Claude Code có nhiều cách để tùy chỉnh hành vi. Skills nổi bật ở tính tự động và chuyên biệt theo từng tác vụ. Dưới đây là sự khác biệt giữa các tùy chọn:

> **EN:**
> - **CLAUDE.md** files load into every conversation. If you want Claude to always use TypeScript's strict mode, that goes in CLAUDE.md.

**VI:** - Các tệp **CLAUDE.md** được nạp vào mọi cuộc hội thoại. Nếu bạn muốn Claude luôn dùng strict mode của TypeScript, hãy đặt quy tắc đó trong CLAUDE.md.

> **EN:**
> - **Skills** load on demand when they match your request. Claude only loads the name and description initially, so they don't fill up your entire context window. Your PR review checklist doesn't need to be in context when you're debugging — it loads when you actually ask for a review.

**VI:** - **Skills** được nạp theo nhu cầu khi khớp với yêu cầu của bạn. Ban đầu Claude chỉ nạp phần tên và mô tả, nhờ vậy không làm đầy toàn bộ context window (cửa sổ ngữ cảnh) của bạn. Checklist review PR của bạn không cần phải nằm trong ngữ cảnh khi bạn đang debug — nó chỉ được nạp khi bạn thực sự yêu cầu review.

> **EN:**
> - **Slash commands** require you to explicitly type them. Skills don't. Claude applies them when it recognizes the situation.

**VI:** - **Slash commands** đòi hỏi bạn phải gõ lệnh tường minh, còn skills thì không. Claude sẽ tự áp dụng khi nhận diện được tình huống phù hợp.

> **EN:**
> When Claude matches a skill to your request, you'll see it load in the terminal:

**VI:** Khi Claude khớp một skill với yêu cầu của bạn, bạn sẽ thấy nó được nạp ngay trong terminal:

![](https://academy.claude.com/assets/media/40cd804fb58151c6a0b9c0bb739fa5e5a1da3246b2f27d33c3dd28fc51cf3344.png)

## When to Use Skills
## Khi nào nên dùng Skills

> **EN:**
> Skills work best for specialized knowledge that applies to specific tasks:

**VI:** Skills phát huy hiệu quả nhất với các kiến thức chuyên biệt áp dụng cho những tác vụ cụ thể:

> **EN:**
> - Code review standards your team follows

**VI:** - Các tiêu chuẩn review code mà nhóm bạn tuân thủ

> **EN:**
> - Commit message formats you prefer

**VI:** - Các định dạng commit message bạn ưa thích

> **EN:**
> - Brand guidelines for your organization

**VI:** - Quy chuẩn thương hiệu của tổ chức

> **EN:**
> - Documentation templates for specific types of docs

**VI:** - Mẫu tài liệu (template) cho từng loại tài liệu cụ thể

> **EN:**
> - Debugging checklists for particular frameworks

**VI:** - Checklist debug dành riêng cho từng framework cụ thể

> **EN:**
> The rule of thumb is simple: if you find yourself explaining the same thing to Claude repeatedly, that's a skill waiting to be written.

**VI:** Nguyên tắc chung rất đơn giản: nếu bạn thấy mình phải giải thích đi giải thích lại cùng một điều với Claude, đó chính là một skill đang chờ được viết.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Think about your most recent interactions with Claude Code. Which instructions did you find yourself repeating? How might a skill have saved you time?

**VI:** - Hãy nhớ lại những lần tương tác gần đây nhất của bạn với Claude Code. Có hướng dẫn nào bạn thấy mình phải lặp lại nhiều lần không? Một skill có thể giúp bạn tiết kiệm thời gian như thế nào?

> **EN:**
> - Consider your team's workflow. Which standards or processes would benefit most from being encoded as skills?

**VI:** - Hãy xem xét quy trình làm việc của nhóm bạn. Những tiêu chuẩn hoặc quy trình nào sẽ mang lại lợi ích lớn nhất nếu được đóng gói thành skills?

## What's next
## Bước tiếp theo

> **EN:**
> In the next lesson, you'll create your first skill from scratch and learn how Claude Code discovers, matches, and loads skills behind the scenes.

**VI:** Trong bài học tiếp theo, bạn sẽ tự tay tạo skill đầu tiên từ đầu và tìm hiểu cách Claude Code phát hiện, đối chiếu và nạp skills ở phía hậu trường.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: The video says slash commands require you to type them. Custom commands have been merged into skills, so Claude can run them on its own too. The words in brackets, at 2:17, correct what the video says.

**VI:** Đính chính: Trong video có nói rằng slash commands yêu cầu bạn phải tự gõ lệnh. Hiện nay các lệnh tùy chỉnh (custom commands) đã được hợp nhất vào skills, nên Claude cũng có thể tự chạy chúng. Phần nội dung trong ngoặc vuông ở mốc 2:17 là bản đính chính cho lời thoại trong video.

> **EN:** Every time you explain your team's coding standards to Claude, you're repeating yourself. Every PR review, you re-describe how you want feedback structured. Every commit message, you remind Claude of your preferred format. And skills fix this.

**VI:** Mỗi lần bạn giải thích chuẩn viết code của nhóm cho Claude là một lần bạn tự lặp lại chính mình. Mỗi lần review PR, bạn lại mô tả lại cách muốn cấu trúc phản hồi. Mỗi lần viết commit message, bạn lại nhắc Claude về định dạng mình ưa thích. Và skills ra đời để giải quyết điều này.

> **EN:** A skill is a markdown file that teaches Claude how to do something once, and Claude applies that knowledge automatically whenever it's relevant. Agent skills are folders of instructions, scripts, and resources that agents can discover and use to do things more accurately and efficiently.

**VI:** Skill là một tệp markdown giúp hướng dẫn Claude cách làm một việc chỉ một lần, và Claude sẽ tự động áp dụng kiến thức đó bất cứ khi nào phù hợp. Agent skills là các thư mục chứa hướng dẫn, script và tài nguyên mà các agent có thể tự phát hiện và sử dụng để thực hiện công việc chính xác và hiệu quả hơn.

> **EN:** With Claude Code, we have the SKILL.md file. The description is how Claude decides whether to use the skill. When you ask Claude to review this PR, it matches your request against available skill descriptions and finds this one. Claude reads your request, compares it to all available skill descriptions, and activates the ones that match.

**VI:** Với Claude Code, chúng ta có tệp SKILL.md. Phần mô tả là cơ sở để Claude quyết định có sử dụng skill hay không. Khi bạn yêu cầu Claude review PR này, Claude sẽ đối chiếu yêu cầu của bạn với mô tả của các skill hiện có và tìm thấy skill này. Claude đọc yêu cầu, so sánh với tất cả các mô tả skill khả dụng, rồi kích hoạt những skill phù hợp.

> **EN:** You can store skills in a few places depending on who needs them. Personal skills go in the home directory .claude/skills, and follow you across all your projects. These are your preferences, your commit message style, your documentation format, how you like code explained. Project skills go in the .claude/skills inside of the root directory of your repository. Anyone who clones the repository gets these skills automatically. This is where team standards live, like your company's brand guidelines, preferred fonts, and colors that you use for web design.

**VI:** Bạn có thể lưu trữ skills ở một vài vị trí khác nhau tùy thuộc vào ai là người cần dùng. Personal skills nằm trong thư mục home .claude/skills và đi theo bạn qua tất cả các dự án. Đây là các thiết lập cá nhân như phong cách viết commit message, định dạng tài liệu hay cách bạn muốn được giải thích code. Project skills nằm trong thư mục .claude/skills bên trong thư mục gốc của repository. Bất kỳ ai clone repository này đều sẽ tự động nhận được chúng. Đây là nơi chứa các tiêu chuẩn của nhóm, như bộ quy chuẩn thương hiệu của công ty, font chữ ưu tiên và màu sắc dùng cho thiết kế web.

> **EN:** Claude Code has several ways to customize behavior. Skills are unique because they're automatic and task specific. CLAUDE.md files load into every conversation. If you want Claude to always use TypeScript strict mode, that goes in your CLAUDE.md file. Skills, on the other hand, load on demand when they match your request. It only loads in the name and description, so it doesn't fill up your entire context window. Your PR review checklist doesn't need to be in the context when you're debugging. It loads when you actually ask for a review.

**VI:** Claude Code có nhiều cách để tùy chỉnh hành vi. Skills có điểm riêng biệt vì chúng tự động và chuyên biệt theo từng tác vụ. Các tệp CLAUDE.md được nạp vào mọi cuộc hội thoại. Nếu bạn muốn Claude luôn dùng strict mode của TypeScript, nội dung đó sẽ nằm trong tệp CLAUDE.md. Ngược lại, skills được nạp theo nhu cầu khi khớp với yêu cầu của bạn. Ban đầu hệ thống chỉ nạp phần tên và mô tả, nên không làm đầy toàn bộ context window của bạn. Checklist review PR không cần phải nằm trong ngữ cảnh khi bạn đang debug — nó chỉ được nạp khi bạn thực sự yêu cầu review.

> **EN:** [You can type /name to run a skill or a custom command, and Claude can also run either one] when it recognizes the situation. Skills work best for specialized knowledge that applies to specific tasks. Code review standards your team follows, commit message formats that you prefer, brand guidelines of your organization. If you find yourself explaining the same thing to Claude repeatedly, well, that's a skill waiting to be written.

**VI:** [Bạn có thể gõ /name để chạy một skill hoặc một custom command, và Claude cũng có thể tự chạy bất kỳ loại nào trong hai loại đó] khi nhận diện được tình huống phù hợp. Skills hoạt động hiệu quả nhất với các kiến thức chuyên biệt áp dụng cho từng tác vụ cụ thể: tiêu chuẩn review code của nhóm bạn, định dạng commit message bạn ưa thích, hay quy chuẩn thương hiệu của tổ chức. Nếu bạn thấy mình lặp đi lặp lại việc giải thích cùng một điều với Claude, thì đó chính là một skill đang chờ được viết.
