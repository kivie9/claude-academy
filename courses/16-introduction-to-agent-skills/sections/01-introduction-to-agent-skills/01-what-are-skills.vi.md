# 1.1 — Skills là gì?

- **Khóa học:** Giới thiệu về agent skills · **Chương 1:** Giới thiệu về agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/what-are-skills
- **Bản tiếng Anh gốc:** [`01-what-are-skills.en.md`](./01-what-are-skills.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 9 phút*

Sau bài học này, bạn sẽ có thể:

- Định nghĩa khái niệm skill trong Claude Code và cách chúng hoạt động

- Giải thích nơi lưu trữ các skill (thư mục cá nhân so với thư mục dự án)

- Phân biệt giữa skills, CLAUDE.md và slash commands

- Nhận diện các tình huống mà skill là công cụ tùy chỉnh phù hợp

## Skills là gì?

Video này giới thiệu về skills — các tệp markdown có thể tái sử dụng giúp hướng dẫn Claude Code cách tự động xử lý những tác vụ cụ thể. Thay vì lặp đi lặp lại hướng dẫn mỗi khi bạn nhờ Claude review một PR hay viết commit message, bạn chỉ cần viết skill một lần và Claude sẽ tự áp dụng mỗi khi tác vụ đó xuất hiện. Video sẽ trình bày skills là gì, chúng được lưu ở đâu và khác gì so với các tùy chọn tùy chỉnh khác của Claude Code.

## Điểm chính cần nhớ

- **Skills là các thư mục chứa hướng dẫn** mà Claude Code có thể tự phát hiện và sử dụng để xử lý tác vụ chính xác hơn. Mỗi skill nằm trong một tệp `SKILL.md` có tên và phần mô tả (description) trong frontmatter

- **Claude sử dụng phần mô tả để đối chiếu skill với yêu cầu.** Khi bạn yêu cầu Claude làm một việc gì đó, Claude sẽ so sánh yêu cầu của bạn với mô tả của các skill hiện có và kích hoạt những skill phù hợp

- **Personal skills** (skill cá nhân) được đặt trong `~/.claude/skills` và đi theo bạn qua mọi dự án. **Project skills** (skill dự án) được đặt trong `.claude/skills` bên trong một repository và được chia sẻ cho bất kỳ ai clone repository đó

- **Skills được nạp theo nhu cầu** — khác với CLAUDE.md (luôn được nạp vào mọi cuộc hội thoại) hay slash commands (yêu cầu gọi tường minh), skills sẽ tự động kích hoạt khi Claude nhận diện đúng tình huống

- Nếu bạn thấy mình đang **giải thích cùng một điều cho Claude lặp đi lặp lại**, đó chính là lúc nên viết một skill

Mỗi lần giải thích chuẩn viết code của nhóm cho Claude là bạn đang lặp lại chính mình. Mỗi lần review PR, bạn lại mô tả lại cách muốn cấu trúc phản hồi. Mỗi lần viết commit message, bạn lại nhắc Claude về định dạng mình ưa thích. Skills giải quyết vấn đề này.

Skill là một tệp markdown giúp hướng dẫn Claude cách thực hiện một việc chỉ một lần duy nhất. Sau đó, Claude sẽ tự động áp dụng kiến thức đó bất cứ khi nào phù hợp.

## Khái niệm Skills

Skills là các thư mục chứa hướng dẫn và tài nguyên mà Claude Code có thể phát hiện và sử dụng để xử lý tác vụ chính xác hơn. Mỗi skill nằm trong một tệp `SKILL.md` với tên và mô tả được khai báo trong phần frontmatter.

![](https://academy.claude.com/assets/media/8be14e8288bb6b0427685c79cbc41ef6861f762f0270f3e02a9948a9a93153ed.png)

Phần mô tả chính là căn cứ để Claude quyết định có dùng skill đó hay không. Khi bạn yêu cầu Claude review một PR, Claude sẽ đối chiếu yêu cầu của bạn với các mô tả skill hiện có và tìm ra skill phù hợp. Claude đọc yêu cầu, so sánh với toàn bộ mô tả skill khả dụng rồi kích hoạt những skill khớp với ngữ cảnh.

Dưới đây là cấu trúc phần frontmatter của một skill:

```yaml
---
name: pr-review
description: Reviews pull requests for code quality. Use when reviewing PRs or checking code changes.
---

```

Bên dưới phần frontmatter, bạn viết nội dung hướng dẫn cụ thể — chẳng hạn như checklist review, quy tắc định dạng mong muốn, hoặc bất kỳ thông tin nào Claude cần biết cho tác vụ đó.

## Nơi lưu trữ Skills

Bạn có thể lưu trữ skills ở các vị trí khác nhau tùy theo đối tượng sử dụng:

- **Personal skills** nằm trong `~/.claude/skills` (thư mục home của bạn). Những skill này đi theo bạn xuyên suốt mọi dự án — từ phong cách viết commit message, định dạng tài liệu đến cách bạn muốn Claude giải thích code.

- **Project skills** nằm trong `.claude/skills` tại thư mục gốc của repository. Bất kỳ ai clone repository về đều sẽ tự động nhận được các skill này. Đây là nơi lưu giữ các tiêu chuẩn chung của nhóm, chẳng hạn như bộ nhận diện thương hiệu của công ty, font chữ và bảng màu ưu tiên cho thiết kế web.

Trên Windows, personal skills được lưu tại `C:/Users//.claude/skills`.

Project skills được commit lên hệ thống quản lý phiên bản cùng với mã nguồn của bạn, nhờ đó cả nhóm có thể dùng chung.

## So sánh Skills, CLAUDE.md và Slash Commands

Claude Code có nhiều cách để tùy chỉnh hành vi. Skills nổi bật ở tính tự động và chuyên biệt theo từng tác vụ. Dưới đây là sự khác biệt giữa các tùy chọn:

- Các tệp **CLAUDE.md** được nạp vào mọi cuộc hội thoại. Nếu bạn muốn Claude luôn dùng strict mode của TypeScript, hãy đặt quy tắc đó trong CLAUDE.md.

- **Skills** được nạp theo nhu cầu khi khớp với yêu cầu của bạn. Ban đầu Claude chỉ nạp phần tên và mô tả, nhờ vậy không làm đầy toàn bộ context window (cửa sổ ngữ cảnh) của bạn. Checklist review PR của bạn không cần phải nằm trong ngữ cảnh khi bạn đang debug — nó chỉ được nạp khi bạn thực sự yêu cầu review.

- **Slash commands** đòi hỏi bạn phải gõ lệnh tường minh, còn skills thì không. Claude sẽ tự áp dụng khi nhận diện được tình huống phù hợp.

Khi Claude khớp một skill với yêu cầu của bạn, bạn sẽ thấy nó được nạp ngay trong terminal:

![](https://academy.claude.com/assets/media/40cd804fb58151c6a0b9c0bb739fa5e5a1da3246b2f27d33c3dd28fc51cf3344.png)

## Khi nào nên dùng Skills

Skills phát huy hiệu quả nhất với các kiến thức chuyên biệt áp dụng cho những tác vụ cụ thể:

- Các tiêu chuẩn review code mà nhóm bạn tuân thủ

- Các định dạng commit message bạn ưa thích

- Quy chuẩn thương hiệu của tổ chức

- Mẫu tài liệu (template) cho từng loại tài liệu cụ thể

- Checklist debug dành riêng cho từng framework cụ thể

Nguyên tắc chung rất đơn giản: nếu bạn thấy mình phải giải thích đi giải thích lại cùng một điều với Claude, đó chính là một skill đang chờ được viết.

## Chiêm nghiệm sau bài học

- Hãy nhớ lại những lần tương tác gần đây nhất của bạn với Claude Code. Có hướng dẫn nào bạn thấy mình phải lặp lại nhiều lần không? Một skill có thể giúp bạn tiết kiệm thời gian như thế nào?

- Hãy xem xét quy trình làm việc của nhóm bạn. Những tiêu chuẩn hoặc quy trình nào sẽ mang lại lợi ích lớn nhất nếu được đóng gói thành skills?

## Bước tiếp theo

Trong bài học tiếp theo, bạn sẽ tự tay tạo skill đầu tiên từ đầu và tìm hiểu cách Claude Code phát hiện, đối chiếu và nạp skills ở phía hậu trường.

---

## Phụ đề / Lời giảng Video

Đính chính: Trong video có nói rằng slash commands yêu cầu bạn phải tự gõ lệnh. Hiện nay các lệnh tùy chỉnh (custom commands) đã được hợp nhất vào skills, nên Claude cũng có thể tự chạy chúng. Phần nội dung trong ngoặc vuông ở mốc 2:17 là bản đính chính cho lời thoại trong video.

Mỗi lần bạn giải thích chuẩn viết code của nhóm cho Claude là một lần bạn tự lặp lại chính mình. Mỗi lần review PR, bạn lại mô tả lại cách muốn cấu trúc phản hồi. Mỗi lần viết commit message, bạn lại nhắc Claude về định dạng mình ưa thích. Và skills ra đời để giải quyết điều này.

Skill là một tệp markdown giúp hướng dẫn Claude cách làm một việc chỉ một lần, và Claude sẽ tự động áp dụng kiến thức đó bất cứ khi nào phù hợp. Agent skills là các thư mục chứa hướng dẫn, script và tài nguyên mà các agent có thể tự phát hiện và sử dụng để thực hiện công việc chính xác và hiệu quả hơn.

Với Claude Code, chúng ta có tệp SKILL.md. Phần mô tả là cơ sở để Claude quyết định có sử dụng skill hay không. Khi bạn yêu cầu Claude review PR này, Claude sẽ đối chiếu yêu cầu của bạn với mô tả của các skill hiện có và tìm thấy skill này. Claude đọc yêu cầu, so sánh với tất cả các mô tả skill khả dụng, rồi kích hoạt những skill phù hợp.

Bạn có thể lưu trữ skills ở một vài vị trí khác nhau tùy thuộc vào ai là người cần dùng. Personal skills nằm trong thư mục home .claude/skills và đi theo bạn qua tất cả các dự án. Đây là các thiết lập cá nhân như phong cách viết commit message, định dạng tài liệu hay cách bạn muốn được giải thích code. Project skills nằm trong thư mục .claude/skills bên trong thư mục gốc của repository. Bất kỳ ai clone repository này đều sẽ tự động nhận được chúng. Đây là nơi chứa các tiêu chuẩn của nhóm, như bộ quy chuẩn thương hiệu của công ty, font chữ ưu tiên và màu sắc dùng cho thiết kế web.

Claude Code có nhiều cách để tùy chỉnh hành vi. Skills có điểm riêng biệt vì chúng tự động và chuyên biệt theo từng tác vụ. Các tệp CLAUDE.md được nạp vào mọi cuộc hội thoại. Nếu bạn muốn Claude luôn dùng strict mode của TypeScript, nội dung đó sẽ nằm trong tệp CLAUDE.md. Ngược lại, skills được nạp theo nhu cầu khi khớp với yêu cầu của bạn. Ban đầu hệ thống chỉ nạp phần tên và mô tả, nên không làm đầy toàn bộ context window của bạn. Checklist review PR không cần phải nằm trong ngữ cảnh khi bạn đang debug — nó chỉ được nạp khi bạn thực sự yêu cầu review.

[Bạn có thể gõ /name để chạy một skill hoặc một custom command, và Claude cũng có thể tự chạy bất kỳ loại nào trong hai loại đó] khi nhận diện được tình huống phù hợp. Skills hoạt động hiệu quả nhất với các kiến thức chuyên biệt áp dụng cho từng tác vụ cụ thể: tiêu chuẩn review code của nhóm bạn, định dạng commit message bạn ưa thích, hay quy chuẩn thương hiệu của tổ chức. Nếu bạn thấy mình lặp đi lặp lại việc giải thích cùng một điều với Claude, thì đó chính là một skill đang chờ được viết.
