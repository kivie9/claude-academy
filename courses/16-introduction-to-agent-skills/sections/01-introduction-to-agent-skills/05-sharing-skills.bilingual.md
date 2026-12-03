# 1.5 — Sharing skills
**Tiêu đề (VI):** Chia sẻ skill
- **Khóa học:** Introduction to agent skills · **Chương 1:** Introduction to agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/sharing-skills
- **Bản tiếng Anh nguyên gốc:** [`05-sharing-skills.en.md`](./05-sharing-skills.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 13 minutes*

**VI:** *Thời lượng ước tính: 13 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Share skills with your team by committing them to a Git repository

**VI:** - Chia sẻ skill với nhóm của bạn bằng cách commit chúng vào một Git repository

> **EN:**
> - Distribute skills across projects through plugins and marketplaces

**VI:** - Phân phối skill giữa các dự án thông qua plugin và marketplace

> **EN:**
> - Deploy skills organization-wide using enterprise managed settings

**VI:** - Triển khai skill trên toàn tổ chức bằng enterprise managed settings (thiết lập quản trị doanh nghiệp)

> **EN:**
> - Configure custom subagents to use specific skills

**VI:** - Cấu hình custom subagent để sử dụng các skill cụ thể

## Sharing skills
## Chia sẻ skill

> **EN:**
> Skills become much more valuable when they're shared across a team or
> organization. This video covers the three main distribution methods —
> repository commits, plugins, and enterprise managed settings — and explains
> how to configure custom subagents to use skills. You'll learn which
> approach fits which scenario and how to handle an important gotcha:
> subagents don't inherit skills automatically.

**VI:** Các skill trở nên giá trị hơn nhiều khi được chia sẻ trong một nhóm hoặc tổ chức. Video này trình bày ba phương thức phân phối chính — commit vào repository, plugin và enterprise managed settings — đồng thời giải thích cách cấu hình custom subagent để sử dụng skill. Bạn sẽ nắm được phương pháp nào phù hợp với từng kịch bản và cách xử lý một điểm cần lưu ý quan trọng: subagent không tự động kế thừa skill.

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - **Project skills** in `.claude/skills` are shared automatically through Git — anyone who clones the repo gets them

**VI:** - **Project skill** trong `.claude/skills` được chia sẻ tự động qua Git — bất kỳ ai clone repo về đều có sẵn chúng

> **EN:**
> - **Plugins** let you distribute skills across repositories via marketplaces for broader community use

**VI:** - **Plugin** cho phép bạn phân phối skill giữa nhiều repository thông qua các marketplace để cộng đồng sử dụng rộng rãi hơn

> **EN:**
> - **Enterprise managed settings** deploy skills organization-wide with the highest priority, ideal for mandatory standards and compliance

**VI:** - **Enterprise managed settings** triển khai skill trên toàn tổ chức với mức độ ưu tiên cao nhất, lý tưởng cho các tiêu chuẩn bắt buộc và yêu cầu tuân thủ

> **EN:**
> - **Subagents don't see the skills you've already invoked**. If they have the Skill tool, they can still find and invoke skills

**VI:** - **Subagent không thấy được những skill mà bạn đã gọi trước đó**. Nếu được cấp công cụ Skill, chúng vẫn có thể tìm và gọi skill

> **EN:**
> - Built-in agents (like Explore and Plan) **don't preload skills**. Only custom subagents can list skills to load at startup, in their `skills` field

**VI:** - Các agent tích hợp sẵn (như Explore và Plan) **không tải trước skill**. Chỉ những custom subagent mới có thể liệt kê các skill cần tải khi khởi chạy trong trường `skills` của chúng

> **EN:**
> Skills become much more valuable when they're shared. A PR review skill that only you use is helpful, but that same skill shared across your entire team standardizes code review and creates a consistent experience across your organization. Let's look at the different ways you can distribute skills.

**VI:** Các skill trở nên giá trị hơn nhiều khi được chia sẻ. Một skill review PR mà chỉ mình bạn dùng đã rất hữu ích, nhưng cùng skill đó khi được chia sẻ cho cả nhóm sẽ chuẩn hóa quy trình review code và tạo ra trải nghiệm nhất quán trên toàn tổ chức. Hãy cùng xem các cách khác nhau để phân phối skill.

## Committing Skills to Your Repository
## Commit skill vào repository của bạn

> **EN:**
> The simplest sharing method is committing skills directly to your repository. Place them in `.claude/skills`, and anyone who clones the repo gets those skills automatically — no extra installation needed.

**VI:** Phương pháp chia sẻ đơn giản nhất là commit trực tiếp skill vào repository của bạn. Đặt chúng vào `.claude/skills`, và bất kỳ ai clone repo về sẽ tự động có những skill đó — không cần cài đặt thêm gì.

> **EN:**
> When you push updates, everyone gets them on the next pull. This approach works well for:

**VI:** Khi bạn push các bản cập nhật, mọi người sẽ nhận được chúng ở lần pull tiếp theo. Cách tiếp cận này rất phù hợp cho:

> **EN:**
> - Team coding standards

**VI:** - Tiêu chuẩn viết code của nhóm

> **EN:**
> - Project-specific workflows

**VI:** - Các quy trình làm việc đặc thù của dự án

> **EN:**
> - Skills that reference your codebase structure

**VI:** - Các skill tham chiếu đến cấu trúc codebase của bạn

> **EN:**
> The `.claude` directory contains your agents, hooks, skills, and settings — all version-controlled and shared with the team through normal Git workflows.

**VI:** Thư mục `.claude` chứa các agent, hook, skill và thiết lập của bạn — tất cả đều được quản lý phiên bản và chia sẻ với nhóm thông qua quy trình làm việc Git thông thường.

## Distributing Skills Through Plugins
## Phân phối skill thông qua plugin

> **EN:**
> Plugins are a way to extend Claude Code with custom functionality designed to be shared across teams and projects. In your plugin project, create a `skills` directory that follows a similar file structure to the `.claude` directory — each skill gets its own folder with a `SKILL.md` file inside.

**VI:** Plugin là cách để mở rộng Claude Code với các chức năng tùy chỉnh được thiết kế nhằm chia sẻ giữa nhiều nhóm và dự án. Trong dự án plugin của bạn, hãy tạo một thư mục `skills` tuân theo cấu trúc file tương tự thư mục `.claude` — mỗi skill có thư mục riêng với một file `SKILL.md` bên trong.

> **EN:**
> After you distribute your plugin to a marketplace, other users can discover and install it into Claude Code for themselves.

**VI:** Sau khi bạn phân phối plugin lên một marketplace, những người dùng khác có thể tìm thấy và cài đặt plugin đó vào Claude Code để tự sử dụng.

![](https://academy.claude.com/assets/media/de5659fdb86772a1528fe14df72a785694c848f4e93e5047ff4ce0f448fe874f.png)

> **EN:**
> This approach is best when your skills aren't too project-specific and can be useful to community members beyond your immediate team.

**VI:** Cách tiếp cận này phù hợp nhất khi skill của bạn không quá đặc thù cho một dự án và có thể hữu ích cho các thành viên cộng đồng ngoài nhóm trực tiếp của bạn.

## Enterprise Deployment Through Managed Settings
## Triển khai cấp doanh nghiệp thông qua Managed Settings

> **EN:**
> Administrators can deploy skills organization-wide through managed settings. Each skill goes in `.claude/skills/` inside the managed settings directory on each machine, for example, `/etc/claude-code/.claude/skills/` on Linux. Enterprise skills take the highest priority: they override personal and project skills with the same name.

**VI:** Quản trị viên có thể triển khai skill trên toàn tổ chức thông qua managed settings. Mỗi skill được đặt trong `.claude/skills/` bên trong thư mục managed settings trên từng máy, ví dụ `/etc/claude-code/.claude/skills/` trên Linux. Enterprise skill có mức độ ưu tiên cao nhất: chúng ghi đè lên các personal skill và project skill có cùng tên.

![](https://academy.claude.com/assets/media/2373313fe9e584333d54a9b2fced74895f23601919dfee21fc676e9f61ab2d74.png)

> **EN:**
> Managed settings also control plugins. For example, `strictKnownMarketplaces` limits which marketplaces people can add and install plugins from. The screenshot above includes an `npm` entry, which matches nothing, so this example uses a `url` entry instead:

**VI:** Managed settings cũng kiểm soát cả plugin. Ví dụ, `strictKnownMarketplaces` giới hạn những marketplace mà mọi người có thể thêm và cài đặt plugin. Ảnh chụp màn hình ở trên có một mục `npm`, mục này không khớp với nguồn nào cả, nên ví dụ này dùng mục `url` để thay thế:

```json
"strictKnownMarketplaces": [
  {
    "source": "github",
    "repo": "acme-corp/approved-plugins"
  },
  {
    "source": "url",
    "url": "https://plugins.example.com/marketplace.json"
  }
]

```

> **EN:**
> Enterprise deployment is the right choice for mandatory standards, security requirements, compliance workflows, and coding practices that *must* be consistent across the organization. The keyword here is "must."

**VI:** Triển khai cấp doanh nghiệp là lựa chọn đúng đắn cho các tiêu chuẩn bắt buộc, yêu cầu bảo mật, quy trình tuân thủ và các quy tắc viết code *buộc phải* nhất quán trên toàn tổ chức. Từ khóa ở đây là "buộc phải."

## Skills and Subagents
## Skill và Subagent

> **EN:**
> Here's something that surprises people: a subagent doesn't see the skills you've already invoked. When you delegate a task to a subagent, it starts with a fresh, clean context, unless it's a [fork](https://code.claude.com/docs/en/sub-agents#fork-the-current-conversation), which starts with a copy of your conversation. A subagent that starts fresh can still find and invoke skills through the Skill tool, as long as it has that tool.

**VI:** Có một điều khiến nhiều người bất ngờ: subagent không nhìn thấy các skill mà bạn đã gọi trước đó. Khi bạn giao một tác vụ cho subagent, nó sẽ bắt đầu với một ngữ cảnh mới hoàn toàn, trừ khi đó là một [fork](https://code.claude.com/docs/en/sub-agents#fork-the-current-conversation) — vốn khởi đầu bằng một bản sao cuộc hội thoại của bạn. Một subagent khởi đầu mới vẫn có thể tìm và gọi skill thông qua công cụ Skill, miễn là nó có công cụ đó.

> **EN:**
> There are important distinctions to understand:

**VI:** Có những điểm khác biệt quan trọng bạn cần nắm:

> **EN:**
> - **Built-in agents** (like Explore and Plan) don't preload skills

**VI:** - **Built-in agent** (như Explore và Plan) không tải trước skill

> **EN:**
> - **Custom subagents** you define can preload the skills you list in their `skills` field. If you give one a `tools` list, keep `Skill` in it so the subagent can still invoke unlisted skills

**VI:** - **Custom subagent** do bạn định nghĩa có thể tải trước các skill bạn liệt kê trong trường `skills` của chúng. Nếu bạn cấu hình danh sách `tools` cho một subagent, hãy giữ `Skill` trong danh sách đó để subagent vẫn có thể gọi các skill không được liệt kê

> **EN:**
> - Preloaded skills are loaded in full when the subagent starts, not on demand like in the main conversation

**VI:** - Các skill được tải trước sẽ được nạp toàn bộ ngay khi subagent khởi chạy, chứ không nạp theo nhu cầu như trong cuộc hội thoại chính

> **EN:**
> To create a custom subagent with skills, add an agent markdown file in `.claude/agents`. You can write the file yourself or ask Claude to create it for you. If `.claude/agents` didn't exist when your session started, restart Claude Code to load the new subagent. The screenshot below shows the `/agents` wizard, which was removed in Claude Code v2.1.198.

**VI:** Để tạo một custom subagent có sử dụng skill, hãy thêm một file markdown của agent vào `.claude/agents`. Bạn có thể tự viết file đó hoặc yêu cầu Claude tạo giúp bạn. Nếu `.claude/agents` chưa tồn tại khi phiên làm việc của bạn bắt đầu, hãy khởi động lại Claude Code để nạp subagent mới. Ảnh chụp màn hình dưới đây minh họa trình hướng dẫn `/agents`, tính năng này đã bị loại bỏ trong Claude Code v2.1.198.

![](https://academy.claude.com/assets/media/dc6b8b0e1a6076788a757058dc8e5af5ef8de682b5e2102d7ff72e6c774d845e.png)

> **EN:**
> The agent file's `skills` field lists which skills to load. Here's what the frontmatter looks like:

**VI:** Trường `skills` trong file agent liệt kê những skill cần tải. Dưới đây là phần frontmatter trông như thế nào:

```yaml
---
name: frontend-security-accessibility-reviewer
description: "Use this agent when you need to review frontend code for accessibility..."
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch, Skill...
model: sonnet
color: blue
skills: accessibility-audit, performance-check
---

```

> **EN:**
> When you delegate to this subagent, it has both skills loaded and applies them to every review. First make sure the skills exist in your `.claude/skills` directory, then either create a new subagent or add the `skills` field to an existing agent's markdown file.

**VI:** Khi bạn giao việc cho subagent này, cả hai skill đều đã được tải sẵn và được áp dụng cho mọi lượt review. Trước tiên hãy đảm bảo các skill đó tồn tại trong thư mục `.claude/skills`, sau đó tạo một subagent mới hoặc thêm trường `skills` vào file markdown của một agent hiện có.

> **EN:**
> This pattern works really well when:

**VI:** Mẫu thiết kế này hoạt động rất hiệu quả khi:

> **EN:**
> - You want isolated task delegation with specific expertise

**VI:** - Bạn muốn giao tác vụ một cách cô lập với chuyên môn cụ thể

> **EN:**
> - Different subagents need different skills (frontend reviewer vs. backend reviewer)

**VI:** - Các subagent khác nhau cần những skill khác nhau (ví dụ: reviewer frontend so với reviewer backend)

> **EN:**
> - You want to enforce standards in delegated work without relying on prompts

**VI:** - Bạn muốn áp đặt các tiêu chuẩn trong công việc được giao mà không phải phụ thuộc vào prompt

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - Which sharing method (repository, plugin, enterprise) makes the most sense for the skills you've been thinking about building?

**VI:** - Phương thức chia sẻ nào (repository, plugin, hay doanh nghiệp) phù hợp nhất với các skill bạn đang dự định xây dựng?

> **EN:**
> - Do you have workflows where custom subagents with specific skills would improve consistency in delegated work?

**VI:** - Bạn có quy trình làm việc nào mà việc sử dụng custom subagent kèm các skill chuyên biệt sẽ giúp tăng tính nhất quán cho công việc được giao không?

## What's next
## Bước tiếp theo

> **EN:**
> In the final lesson, you'll learn how to troubleshoot common skill issues — from skills that don't trigger, to priority conflicts, to runtime errors — with a practical checklist you can reference anytime.

**VI:** Trong bài học cuối cùng, bạn sẽ học cách khắc phục những sự cố thường gặp với skill — từ việc skill không được kích hoạt, xung đột mức độ ưu tiên, cho đến lỗi khi chạy (runtime error) — cùng một danh sách kiểm tra thực tế để bạn tra cứu bất cứ lúc nào.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: The video says built-in subagents can't use skills, and that custom subagents can use only the skills you list. A subagent that has the Skill tool can find and invoke skills. The words in brackets, at 1:56 and 2:04, correct what the video says.

**VI:** Đính chính: Trong video có nói rằng các built-in subagent không thể dùng skill, và custom subagent chỉ có thể dùng những skill bạn liệt kê. Thực tế, một subagent có công cụ Skill vẫn có thể tìm và gọi skill. Những phần chữ trong ngoặc vuông ở mốc 1:56 và 2:04 dùng để đính chính nội dung trong video.

> **EN:** Skills become more valuable when shared. A PR review skill that only you use is helpful. The same skill shared across your team standardizes code review and provides a consistent experience amongst your organization, which is much better. Here are ways you can share your skills.

**VI:** Các skill trở nên giá trị hơn khi được chia sẻ. Một skill review PR mà chỉ mình bạn dùng đã rất hữu ích. Nhưng cùng skill đó được chia sẻ cho cả nhóm sẽ chuẩn hóa quy trình review code và mang lại trải nghiệm nhất quán trong toàn tổ chức — điều đó tốt hơn rất nhiều. Dưới đây là các cách bạn có thể chia sẻ skill của mình.

> **EN:** Now, the simplest sharing method is committing skills to your repository. Place them in .claude/skills. Anyone who clones a repository gets these skills automatically. No extra installation. It's just what you're doing already. When you push updates, everyone gets them on the next pull. This works well for team coding standards, project-specific workflows, skills that reference your codebase structure.

**VI:** Cách chia sẻ đơn giản nhất là commit các skill vào repository của bạn. Hãy đặt chúng trong .claude/skills. Bất kỳ ai clone repository về đều sẽ tự động có sẵn các skill này. Không cần cài đặt thêm gì cả. Đó chỉ là thao tác bạn vẫn làm hằng ngày thôi. Khi bạn push bản cập nhật, mọi người sẽ nhận được chúng ở lần pull tiếp theo. Cách này hoạt động tốt cho các tiêu chuẩn viết code của nhóm, quy trình đặc thù của dự án, hay các skill tham chiếu đến cấu trúc codebase của bạn.

> **EN:** Another way you can distribute your skills is through plugins. Think of plugins as ways to extend Claude Code with custom functionality, but designed to be shared across teams and projects. In your plugin project, create a directory called skills. This will then follow a similar file structure to the .claude directory in our project with the name of the skill with a SKILL.md file. And after you distribute your plugin to a marketplace, other users can download it into Claude Code for themselves to use. This is best if your skills have functionality that isn't too project-specific and can be used by community members.

**VI:** Một cách khác để phân phối skill là thông qua plugin. Hãy hình dung plugin là cách mở rộng Claude Code với các chức năng tùy chỉnh, nhưng được thiết kế để chia sẻ giữa nhiều nhóm và dự án. Trong dự án plugin của bạn, hãy tạo một thư mục tên là skills. Thư mục này sẽ tuân theo cấu trúc file tương tự thư mục .claude trong dự án của chúng ta, gồm thư mục mang tên skill và bên trong có file SKILL.md. Sau khi bạn phân phối plugin lên một marketplace, những người dùng khác có thể tải nó về Claude Code để tự sử dụng. Cách này phù hợp nhất nếu skill của bạn có chức năng không quá đặc thù cho một dự án riêng lẻ và các thành viên trong cộng đồng đều có thể dùng được.

> **EN:** Administrators can deploy skills organization-wide through managed settings. Enterprise skills take highest priority. Like we discussed before, they override personal project and plugin skills with the same name. This is for mandatory standards, security requirements, compliance workflows, coding practices that must be consistent across the organization. Keyword must.

**VI:** Quản trị viên có thể triển khai skill trên toàn tổ chức thông qua managed settings. Các enterprise skill có mức độ ưu tiên cao nhất. Như chúng ta đã trao đổi trước đó, chúng sẽ ghi đè lên các personal skill, project skill và plugin skill trùng tên. Cách này dành cho các tiêu chuẩn bắt buộc, yêu cầu bảo mật, quy trình tuân thủ và các quy tắc viết code phải nhất quán trên toàn tổ chức. Từ khóa ở đây là "phải".

> **EN:** Here's something that surprises people. [Subagents don't see the skills you've already invoked.] Yeah. When you delegate a task to a subagent, it starts with a fresh, clean context. [Built-in agents like Explore and Plan don't preload skills, but a subagent that has the Skill tool can still find and invoke them. Only custom subagents you define can preload skills, and only the ones you list.]

**VI:** Có một điều khiến nhiều người bất ngờ. [Subagent không thấy được những skill mà bạn đã gọi trước đó.] Đúng vậy. Khi bạn giao một tác vụ cho subagent, nó sẽ bắt đầu với một ngữ cảnh mới hoàn toàn. [Các agent tích hợp sẵn như Explore và Plan không tải trước skill, nhưng một subagent có công cụ Skill vẫn có thể tìm và gọi chúng. Chỉ những custom subagent do bạn định nghĩa mới có thể tải trước skill, và chỉ tải những skill mà bạn liệt kê.]

> **EN:** To create a custom subagent with skills, add an agent.md file in .claude/agents. The skills field lists which skills to load. These skills are loaded when the subagent starts, not on demand like in the main conversation. So take that into consideration. First ensure these skills exist. Okay, it exists. Then create the subagent using the Claude Code subagent creator. If you have a subagent that you want to add these skills to already, just go to the existing agent.md file. Then after that, create the skills field and add your skills. When you delegate to the subagent, it has both skills loaded and applies them to every single review.

**VI:** Để tạo một subagent tùy chỉnh sử dụng skill, hãy thêm file agent.md vào .claude/agents. Trường skills liệt kê những skill cần tải. Các skill này được tải ngay khi subagent khởi chạy, chứ không tải theo nhu cầu như trong cuộc hội thoại chính, nên bạn hãy lưu ý điều đó. Trước tiên, hãy đảm bảo các skill này đã tồn tại. Được rồi, nó đã tồn tại. Tiếp theo, tạo subagent bằng trình tạo subagent của Claude Code. Nếu bạn đã có sẵn một subagent muốn bổ sung các skill này, chỉ cần mở file agent.md hiện có. Sau đó, tạo trường skills và thêm các skill của bạn vào. Khi bạn giao việc cho subagent, nó sẽ tải sẵn cả hai skill và áp dụng chúng cho mọi lần review.

> **EN:** Now, this pattern works really well when you want isolated task delegation with specific expertise. Different subagents need different skills, front-end reviewer versus back-end reviewer. You want to enforce standards in delegated work without relying on prompts. Only list skills that are always relevant to the subagent's purpose.

**VI:** Mô hình này hoạt động rất hiệu quả khi bạn muốn giao tác vụ độc lập với chuyên môn cụ thể. Các subagent khác nhau cần các skill khác nhau, chẳng hạn như front-end reviewer so với back-end reviewer. Bạn muốn áp dụng chặt chẽ các tiêu chuẩn trong công việc được giao mà không phải phụ thuộc vào prompt. Chỉ liệt kê những skill luôn liên quan đến mục đích của subagent.

> **EN:** Share skills through project directories for team access, plugins for cross-repository distribution, or enterprise deployment for organization-wide standards. Subagents don't inherit skills automatically, so list them explicitly in the subagent's skills field. Built-in agents can't access skills. Only custom subagents can in your .claude/agents. Skills load when the subagent starts, so only list skills that are always relevant to its purpose.

**VI:** Hãy chia sẻ skill thông qua thư mục dự án để cả nhóm cùng truy cập, qua plugin để phân phối liên repository, hoặc qua triển khai cấp doanh nghiệp cho các tiêu chuẩn trên toàn tổ chức. Subagent không tự động kế thừa skill, vì vậy hãy liệt kê chúng một cách tường minh trong trường skills của subagent. Các agent tích hợp sẵn không thể truy cập skill; chỉ các subagent tùy chỉnh trong .claude/agents của bạn mới làm được điều này. Skill được tải khi subagent khởi chạy, do đó chỉ liệt kê những skill luôn liên quan đến mục đích của nó.
