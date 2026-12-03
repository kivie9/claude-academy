# 1.2 — Creating your first skill
**Tiêu đề (VI):** Tạo skill đầu tiên của bạn
- **Khóa học:** Introduction to agent skills · **Chương 1:** Introduction to agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/creating-your-first-skill
- **Bản tiếng Anh nguyên gốc:** [`02-creating-your-first-skill.en.md`](./02-creating-your-first-skill.en.md)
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
> - Create a skill from scratch with proper frontmatter structure

**VI:** - Tạo một skill từ đầu với cấu trúc frontmatter chuẩn xác

> **EN:**
> - Test and verify that a skill loads correctly in Claude Code

**VI:** - Kiểm thử và xác minh rằng skill được nạp đúng cách trong Claude Code

> **EN:**
> - Explain how Claude Code matches incoming requests to available skills

**VI:** - Giải thích cách Claude Code đối chiếu các yêu cầu đầu vào với những skill hiện có

> **EN:**
> - Describe the skill priority hierarchy (Enterprise, Personal, Project) and why plugin skills sit outside it

**VI:** - Mô tả hệ thống thứ tự ưu tiên của skill (Enterprise, Personal, Project) và lý do plugin skill nằm ngoài thứ tự này

## Creating your first skill
## Tạo skill đầu tiên của bạn

> **EN:**
> This video walks through building a skill from scratch — a personal PR
> description skill that works across all your projects. You'll see exactly
> how to structure the SKILL.md file, test it, and understand how Claude Code
> discovers and matches skills to your requests. The video also covers the
> priority hierarchy that determines which skill wins when names conflict.

**VI:** Video này hướng dẫn từng bước xây dựng một skill từ đầu — một skill cá nhân giúp viết mô tả PR hoạt động trên mọi dự án của bạn. Bạn sẽ thấy chính xác cách tổ chức cấu trúc file SKILL.md, kiểm thử nó, và hiểu cách Claude Code phát hiện cũng như đối chiếu các skill với yêu cầu của bạn. Video cũng đề cập đến thứ tự ưu tiên quyết định skill nào được áp dụng khi xảy ra trùng tên.

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - A skill is a **directory containing a `SKILL.md` file** with metadata (name, description) in frontmatter and instructions below

**VI:** - Một skill là một **thư mục chứa file `SKILL.md`** gồm metadata (name, description) ở phần frontmatter và các hướng dẫn ở bên dưới

> **EN:**
> - Claude loads **only skill names and descriptions at startup**, then matches incoming requests against those descriptions using semantic matching

**VI:** - Claude **chỉ nạp tên và mô tả của skill khi khởi động**, sau đó đối chiếu các yêu cầu gửi đến với những mô tả đó bằng phương pháp khớp ngữ nghĩa (semantic matching)

> **EN:**
> - On a match, a skill with only a name, description, and instructions **loads in full without asking you**. If a skill pre-approves tools or adds hooks, Claude Code may ask for your approval first

**VI:** - Khi có kết quả khớp, một skill chỉ gồm tên, mô tả và hướng dẫn sẽ được **nạp toàn bộ mà không cần hỏi bạn**. Nếu skill có cấp quyền trước cho các tool hoặc thêm hook, Claude Code có thể hỏi xin phép bạn trước

> **EN:**
> - Priority for name conflicts: **Enterprise → Personal → Project**. Plugin skills are namespaced, so they load alongside a skill with the same name

**VI:** - Thứ tự ưu tiên khi trùng tên: **Enterprise → Personal → Project**. Các plugin skill được phân tách theo namespace, nên chúng vẫn được nạp song song với skill trùng tên

> **EN:**
> - To update a skill, edit its `SKILL.md`. To remove one, delete its directory. Claude Code **picks up the change in the current session**, without a restart. If `~/.claude/skills` is new in this session, run `/reload-skills` after each change

**VI:** - Để cập nhật một skill, hãy chỉnh sửa file `SKILL.md` của nó. Để xóa skill, hãy xóa thư mục chứa nó. Claude Code **tự động nhận thay đổi ngay trong phiên làm việc hiện tại** mà không cần khởi động lại. Nếu `~/.claude/skills` mới được tạo trong phiên này, hãy chạy `/reload-skills` sau mỗi lần thay đổi

> **EN:**
> Let's walk through creating a skill from scratch, then look at how Claude Code actually loads and matches skills behind the scenes.

**VI:** Hãy cùng đi qua từng bước tạo một skill từ đầu, sau đó tìm hiểu cách Claude Code thực sự nạp và đối chiếu các skill ở phía hậu trường.

## Creating a Skill
## Tạo một Skill

> **EN:**
> We'll build a personal skill that teaches Claude how to write PR descriptions in a consistent format. Since it's a personal skill, it lives in your home directory and works across all your projects.

**VI:** Chúng ta sẽ xây dựng một personal skill hướng dẫn Claude cách viết mô tả PR theo một định dạng nhất quán. Vì là personal skill, nó nằm trong thư mục home của bạn và hoạt động trên tất cả các dự án.

> **EN:**
> First, create a directory for your skill inside the skills folder. The directory name should match your skill name:

**VI:** Trước tiên, hãy tạo một thư mục cho skill của bạn bên trong thư mục skills. Tên thư mục nên khớp với tên skill:

> **EN:**
> `mkdir -p ~/.claude/skills/pr-description`

**VI:** `mkdir -p ~/.claude/skills/pr-description`

> **EN:**
> Then create a `SKILL.md` file inside that directory. The file has two parts separated by frontmatter dashes:

**VI:** Sau đó tạo file `SKILL.md` bên trong thư mục đó. File này gồm hai phần được ngăn cách bởi các dấu gạch ngang của frontmatter:

```markdown
---
name: pr-description
description: Writes pull request descriptions. Use when creating a PR, writing a PR, or when the user asks to summarize changes for a pull request.
---

When writing a PR description:

1. Run `git diff main...HEAD` to see all changes on this branch
2. Write a description following this format:

## What
One sentence explaining what this PR does.

## Why
Brief context on why this change is needed

## Changes
- Bullet points of specific changes made
- Group related changes together
- Mention any files deleted or renamed

```

> **EN:**
> The **name** identifies your skill. The **description** tells Claude when to use it — this is the matching criteria. Everything after the second set of dashes is the instructions Claude follows when the skill is activated.

**VI:** Trường **name** dùng để định danh skill của bạn. Trường **description** cho Claude biết khi nào cần dùng skill này — đây chính là tiêu chí để đối chiếu. Toàn bộ nội dung sau nhóm dấu gạch ngang thứ hai là phần hướng dẫn mà Claude sẽ tuân theo khi skill được kích hoạt.

![](https://academy.claude.com/assets/media/23910a9d33eb5eb92d7e4c7852549dc9df48dfc6eb7338eb1850cf2c49e0ff55.png)

## Testing Your Skill
## Kiểm thử Skill của bạn

> **EN:**
> Claude Code watches your skills directories, so a new skill is available in the current session without a restart. If `~/.claude/skills` didn't exist when the session started, Claude Code isn't watching it yet, so run `/reload-skills` now, and again after each later change. You can verify your skill is available by checking the available skills list.

**VI:** Claude Code theo dõi các thư mục skills của bạn, vì vậy một skill mới sẽ khả dụng ngay trong phiên hiện tại mà không cần khởi động lại. Nếu `~/.claude/skills` chưa tồn tại lúc phiên làm việc bắt đầu, Claude Code chưa theo dõi thư mục này; khi đó hãy chạy `/reload-skills` ngay bây giờ và chạy lại sau mỗi lần thay đổi tiếp theo. Bạn có thể xác minh skill đã sẵn sàng hay chưa bằng cách kiểm tra danh sách các skill hiện có.

![](https://academy.claude.com/assets/media/d0528266edd1bb7977cdc3b270c851e43b1242dc0c8b83b45bb153181412358d.png)

> **EN:**
> You should see your skill listed. To test it, make some changes on a branch and say something like "write a PR description for my changes." Claude will indicate it's using the PR description skill, check your diff, and write a description following your template — same format every time.

**VI:** Bạn sẽ thấy skill của mình xuất hiện trong danh sách. Để kiểm thử, hãy thực hiện vài thay đổi trên một branch rồi nhập yêu cầu kiểu như "write a PR description for my changes." Claude sẽ thông báo đang sử dụng skill mô tả PR, kiểm tra phần diff của bạn và viết mô tả theo đúng mẫu — luôn giữ nguyên một định dạng mỗi lần chạy.

## How Skill Matching Works
## Cách thức đối chiếu Skill

> **EN:**
> When Claude Code starts, it scans several locations for skills but only loads the **name and description**, not the full content. This is an important detail.

**VI:** Khi Claude Code khởi động, nó quét một số vị trí để tìm skill nhưng chỉ nạp **tên và mô tả (name và description)**, chứ không nạp toàn bộ nội dung. Đây là một chi tiết quan trọng.

> **EN:**
> When you send a request, Claude compares your message against the descriptions of all available skills. For example, "explain what this function does" would match a skill described as "explain code with visual diagrams" because the intent overlaps.

**VI:** Khi bạn gửi một yêu cầu, Claude sẽ so sánh tin nhắn của bạn với phần mô tả của tất cả các skill hiện có. Ví dụ, câu "explain what this function does" (giải thích hàm này làm gì) sẽ khớp với một skill có mô tả là "explain code with visual diagrams" (giải thích code bằng sơ đồ trực quan) vì ý định giữa chúng trùng khớp với nhau.

> **EN:**
> Once a match is found, Claude reads the complete `SKILL.md` file and follows its instructions. A skill with only a name, description, and instructions (like `pr-description`) loads without asking you. If a skill pre-approves tools or adds hooks, Claude Code may ask you to approve it first, depending on your permission mode. The video above and the image below show the approval step that Claude Code v2.1.19 removed for skills like `pr-description`.

**VI:** Khi tìm thấy kết quả khớp, Claude sẽ đọc toàn bộ file `SKILL.md` và làm theo các hướng dẫn bên trong. Một skill chỉ có name, description và hướng dẫn (như `pr-description`) sẽ được nạp mà không cần hỏi bạn. Nếu một skill cấp quyền trước cho các tool hoặc thêm hook, Claude Code có thể yêu cầu bạn phê duyệt trước, tùy thuộc vào permission mode (chế độ phân quyền) của bạn. Video ở trên và hình ảnh bên dưới minh họa bước phê duyệt trước đây, vốn đã được Claude Code v2.1.19 gỡ bỏ đối với những skill như `pr-description`.

![](https://academy.claude.com/assets/media/96c5355edb53bd0b8a74489bea21a53ba1738adb785e1be23192b19e9cf92553.png)

## Skill Priority
## Thứ tự ưu tiên của Skill

> **EN:**
> If you clone a repository that has a skill with the same name as one of your personal skills, which one wins? There's a clear priority order:

**VI:** Nếu bạn clone một repository có chứa skill trùng tên với một trong các personal skill của bạn, skill nào sẽ được ưu tiên? Có một thứ tự ưu tiên rõ ràng như sau:

> **EN:**
> - **Enterprise** — managed settings, highest priority

**VI:** - **Enterprise** — thiết lập do tổ chức quản lý (managed settings), mức ưu tiên cao nhất

> **EN:**
> - **Personal** — your home directory (`~/.claude/skills`)

**VI:** - **Personal** — thư mục home của bạn (`~/.claude/skills`)

> **EN:**
> - **Project** — the `.claude/skills` directory inside a repository

**VI:** - **Project** — thư mục `.claude/skills` bên trong một repository

> **EN:**
> This lets organizations enforce standards through enterprise skills while still allowing individual customization. If your company has an enterprise "code-review" skill and you create a personal "code-review" skill with the same name, the enterprise version takes precedence. Skills from installed plugins sit outside this order. They're namespaced as `/plugin-name:skill-name`, so a plugin skill and another skill with the same name both load.

**VI:** Cơ chế này cho phép tổ chức áp đặt các tiêu chuẩn thông qua enterprise skill trong khi vẫn cho phép từng cá nhân tùy chỉnh. Nếu công ty bạn có sẵn một enterprise skill tên là "code-review" và bạn tạo một personal skill trùng tên "code-review", phiên bản enterprise sẽ được ưu tiên. Các skill từ những plugin đã cài đặt nằm ngoài thứ tự này. Chúng được gắn namespace dưới dạng `/plugin-name:skill-name`, vì vậy một plugin skill và một skill khác cùng tên vẫn có thể được nạp đồng thời.

> **EN:**
> To avoid conflicts, use descriptive names. Instead of just "review," use something like "frontend-review" or "backend-review."

**VI:** Để tránh xung đột, hãy đặt tên mang tính mô tả rõ ràng. Thay vì chỉ đặt là "review", hãy dùng những cái tên cụ thể như "frontend-review" hoặc "backend-review".

## Updating and Removing Skills
## Cập nhật và xóa Skill

> **EN:**
> To update a skill, edit its `SKILL.md` file. To remove one, delete its directory. Claude Code picks up the change in the current session, so you don't need to restart. If you ran `/reload-skills` earlier in this session because `~/.claude/skills` was new, run it again after each change.

**VI:** Để cập nhật một skill, hãy chỉnh sửa file `SKILL.md` của nó. Để xóa một skill, hãy xóa thư mục của nó. Claude Code sẽ nhận thay đổi ngay trong phiên làm việc hiện tại nên bạn không cần khởi động lại. Nếu trước đó trong phiên này bạn đã chạy `/reload-skills` do `~/.claude/skills` mới được tạo, hãy chạy lại lệnh này sau mỗi lần thay đổi.

## Lesson reflection
## Chiêm nghiệm sau bài học

> **EN:**
> - What's one task in your daily workflow that you could turn into a skill right now? What would the description look like?

**VI:** - Có tác vụ nào trong quy trình làm việc hằng ngày mà bạn có thể biến thành một skill ngay bây giờ không? Phần mô tả của nó sẽ như thế nào?

> **EN:**
> - How might the priority hierarchy affect your team's skill management strategy? Would you rely more on personal or project-level skills?

**VI:** - Hệ thống thứ tự ưu tiên có thể ảnh hưởng thế nào đến chiến lược quản lý skill của nhóm bạn? Bạn sẽ ưu tiên dùng personal skill hay project-level skill nhiều hơn?

## What's next
## Bước tiếp theo

> **EN:**
> In the next lesson, you'll learn about advanced configuration options including metadata fields, pre-approving tools with `allowed-tools`, and how to structure larger skills using progressive disclosure and multi-file organization.

**VI:** Trong bài học tiếp theo, bạn sẽ tìm hiểu về các tùy chọn cấu hình nâng cao bao gồm các trường metadata, cấp quyền trước cho tool bằng `allowed-tools`, và cách tổ chức các skill lớn hơn bằng kỹ thuật progressive disclosure (tiết lộ lũy tiến) cùng cấu trúc nhiều file.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** So let's create a skill. This skill will teach Claude how we would like it to explain code using visual diagrams and analogies. Then we'll look at what happens under the hood when Claude uses it.

**VI:** Vậy hãy cùng tạo một skill. Skill này sẽ hướng dẫn Claude cách chúng ta muốn nó giải thích code bằng sơ đồ trực quan và các phép so sánh tương đồng. Sau đó, chúng ta sẽ xem điều gì diễn ra bên dưới khi Claude sử dụng skill đó.

> **EN:** First, let's create a directory for your skill. We're going to be making a personal skill so it'll live in many projects. So it will go in your home directory. Take into consideration that we're creating a directory with the skill name inside of the skills directory.

**VI:** Trước tiên, hãy tạo một thư mục cho skill của bạn. Chúng ta sẽ tạo một personal skill để có thể dùng trên nhiều dự án, nên nó sẽ nằm trong thư mục home của bạn. Lưu ý rằng chúng ta sẽ tạo một thư mục mang tên skill ở bên trong thư mục skills.

> **EN:** Now create the skill. The name identifies your skill. The description tells Claude when to use it. This is the matching criteria. And then everything after the second dashes is the instructions that Claude follows.

**VI:** Bây giờ hãy tạo skill. Trường name dùng để định danh skill của bạn. Trường description cho Claude biết khi nào cần sử dụng nó — đây chính là tiêu chí đối chiếu. Và toàn bộ nội dung sau nhóm dấu gạch ngang thứ hai là phần hướng dẫn để Claude làm theo.

> **EN:** Claude Code loads skills at startup, so restart your session. Then verify it's available. You should see PR description in the list. Now test it. Make some changes on a branch and say, write a PR description for my changes. Claude will then show you that it's using the PR description skill. After that, it'll check your diff and write a description following your template. Same format every single time.

**VI:** Claude Code nạp các skill khi khởi động, vì vậy hãy khởi động lại phiên làm việc của bạn. Sau đó xác minh rằng skill đã khả dụng. Bạn sẽ thấy PR description nằm trong danh sách. Giờ hãy kiểm thử nó. Tạo một vài thay đổi trên một branch rồi nói: write a PR description for my changes. Khi đó Claude sẽ hiển thị rằng nó đang sử dụng skill PR description. Tiếp theo, nó sẽ kiểm tra diff của bạn và viết mô tả theo đúng mẫu. Lần nào cũng giữ nguyên một định dạng như vậy.

> **EN:** When Claude Code starts, it scans four locations for skills. Enterprise paths, your personal Claude skills, the project's Claude skills, and installed plugins. It loads only the name and description of each skill, not the full content. This is important later. When you send a request, Claude compares it to the descriptions of your skills. Explain what this function does matches a skill described as explain code with visual diagrams, because the intent overlaps. It will then ask you to confirm loading up the skill. This confirmation step keeps you aware of what context Claude is using. After you confirm, Claude reads the complete file and follows its instructions.

**VI:** Khi Claude Code khởi động, nó quét bốn vị trí để tìm skill: các đường dẫn Enterprise, thư mục Claude skills cá nhân của bạn, thư mục Claude skills của dự án và các plugin đã cài đặt. Nó chỉ nạp tên và mô tả của từng skill, chứ không nạp toàn bộ nội dung. Chi tiết này sẽ rất quan trọng ở phần sau. Khi bạn gửi một yêu cầu, Claude sẽ so sánh yêu cầu đó với mô tả của các skill bạn có. Câu "Explain what this function does" khớp với một skill được mô tả là "explain code with visual diagrams", vì ý định của chúng trùng nhau. Sau đó, nó sẽ hỏi bạn xác nhận để nạp skill lên. Bước xác nhận này giúp bạn nắm rõ ngữ cảnh mà Claude đang sử dụng. Sau khi bạn xác nhận, Claude sẽ đọc toàn bộ file và thực hiện theo các hướng dẫn trong đó.

> **EN:** Now let's say you clone a Git repository and have an overlapping skill name. Well, which one wins? Here's the priority list. The highest is Enterprise, which lives in the managed settings. Two is the personal, which lives in your root directory configuration like we're doing right now. Three is the project, which is the .claude directory inside of your repository. And the lowest is the plugins, where you store your plugins that you got online. This lets organizations enforce standards while allowing individual customization through differently named skills. If your company has an enterprise code review skill, and you create a personal code review skill, the enterprise version of that takes precedence. To avoid conflicts, use descriptive names. Instead of review, use frontend PR review or security review.

**VI:** Giờ hãy giả sử bạn clone một Git repository và gặp tình huống trùng tên skill. Vậy skill nào sẽ được ưu tiên? Dưới đây là danh sách thứ tự ưu tiên. Cao nhất là Enterprise, nằm trong phần thiết lập do tổ chức quản lý. Thứ hai là personal, nằm trong cấu hình thư mục gốc của bạn như chúng ta đang làm lúc này. Thứ ba là project, tức là thư mục .claude nằm bên trong repository của bạn. Và thấp nhất là plugins, nơi lưu trữ các plugin bạn tải từ bên ngoài. Cơ chế này giúp các tổ chức áp đặt tiêu chuẩn chung nhưng vẫn cho phép cá nhân tùy chỉnh thông qua các skill đặt tên khác nhau. Nếu công ty bạn có một enterprise skill dùng để code review, và bạn tự tạo một personal skill cũng để code review, thì phiên bản enterprise sẽ được ưu tiên. Để tránh xung đột, hãy đặt tên mang tính mô tả cụ thể. Thay vì đặt là review, hãy dùng frontend PR review hoặc security review.

> **EN:** To update a skill, edit its SKILL.md file. Simple. To remove one, delete its directory. Restart Claude Code after changes for them to take effect.

**VI:** Để cập nhật một skill, hãy chỉnh sửa file SKILL.md của nó. Rất đơn giản. Để xóa skill, hãy xóa thư mục của nó. Khởi động lại Claude Code sau khi thay đổi để các cập nhật có hiệu lực.

> **EN:** Creating a skill means making a directory with a SKILL.md file containing metadata and instructions. Claude loads skill names and descriptions at startup, matches incoming requests against those descriptions, and asks for confirmation before loading the full content. Priority rules handle name conflicts. Enterprise overrides personal. Personal overrides project. Project overrides plugins. Edit the SKILL.md file to update a skill and restart Claude Code for changes to take effect.

**VI:** Tạo một skill đồng nghĩa với việc tạo một thư mục có file SKILL.md chứa metadata và các hướng dẫn. Khi khởi động, Claude sẽ nạp tên và mô tả của các skill, đối chiếu yêu cầu đầu vào với những mô tả đó, rồi hỏi xác nhận trước khi nạp toàn bộ nội dung. Các quy tắc ưu tiên sẽ xử lý trường hợp trùng tên. Enterprise ghi đè personal. Personal ghi đè project. Project ghi đè plugins. Để cập nhật một skill, hãy chỉnh sửa file SKILL.md và khởi động lại Claude Code để thay đổi có hiệu lực.
