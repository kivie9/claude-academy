# 1.2 — Tạo skill đầu tiên của bạn

- **Khóa học:** Giới thiệu về agent skills · **Chương 1:** Giới thiệu về agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/creating-your-first-skill
- **Bản tiếng Anh gốc:** [`02-creating-your-first-skill.en.md`](./02-creating-your-first-skill.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 11 phút*

Sau bài học này, bạn sẽ có thể:

- Tạo một skill từ đầu với cấu trúc frontmatter chuẩn xác

- Kiểm thử và xác minh rằng skill được nạp đúng cách trong Claude Code

- Giải thích cách Claude Code đối chiếu các yêu cầu đầu vào với những skill hiện có

- Mô tả hệ thống thứ tự ưu tiên của skill (Enterprise, Personal, Project) và lý do plugin skill nằm ngoài thứ tự này

## Tạo skill đầu tiên của bạn

Video này hướng dẫn từng bước xây dựng một skill từ đầu — một skill cá nhân giúp viết mô tả PR hoạt động trên mọi dự án của bạn. Bạn sẽ thấy chính xác cách tổ chức cấu trúc file SKILL.md, kiểm thử nó, và hiểu cách Claude Code phát hiện cũng như đối chiếu các skill với yêu cầu của bạn. Video cũng đề cập đến thứ tự ưu tiên quyết định skill nào được áp dụng khi xảy ra trùng tên.

## Điểm chính cần nhớ

- Một skill là một **thư mục chứa file `SKILL.md`** gồm metadata (name, description) ở phần frontmatter và các hướng dẫn ở bên dưới

- Claude **chỉ nạp tên và mô tả của skill khi khởi động**, sau đó đối chiếu các yêu cầu gửi đến với những mô tả đó bằng phương pháp khớp ngữ nghĩa (semantic matching)

- Khi có kết quả khớp, một skill chỉ gồm tên, mô tả và hướng dẫn sẽ được **nạp toàn bộ mà không cần hỏi bạn**. Nếu skill có cấp quyền trước cho các tool hoặc thêm hook, Claude Code có thể hỏi xin phép bạn trước

- Thứ tự ưu tiên khi trùng tên: **Enterprise → Personal → Project**. Các plugin skill được phân tách theo namespace, nên chúng vẫn được nạp song song với skill trùng tên

- Để cập nhật một skill, hãy chỉnh sửa file `SKILL.md` của nó. Để xóa skill, hãy xóa thư mục chứa nó. Claude Code **tự động nhận thay đổi ngay trong phiên làm việc hiện tại** mà không cần khởi động lại. Nếu `~/.claude/skills` mới được tạo trong phiên này, hãy chạy `/reload-skills` sau mỗi lần thay đổi

Hãy cùng đi qua từng bước tạo một skill từ đầu, sau đó tìm hiểu cách Claude Code thực sự nạp và đối chiếu các skill ở phía hậu trường.

## Tạo một Skill

Chúng ta sẽ xây dựng một personal skill hướng dẫn Claude cách viết mô tả PR theo một định dạng nhất quán. Vì là personal skill, nó nằm trong thư mục home của bạn và hoạt động trên tất cả các dự án.

Trước tiên, hãy tạo một thư mục cho skill của bạn bên trong thư mục skills. Tên thư mục nên khớp với tên skill:

`mkdir -p ~/.claude/skills/pr-description`

Sau đó tạo file `SKILL.md` bên trong thư mục đó. File này gồm hai phần được ngăn cách bởi các dấu gạch ngang của frontmatter:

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

Trường **name** dùng để định danh skill của bạn. Trường **description** cho Claude biết khi nào cần dùng skill này — đây chính là tiêu chí để đối chiếu. Toàn bộ nội dung sau nhóm dấu gạch ngang thứ hai là phần hướng dẫn mà Claude sẽ tuân theo khi skill được kích hoạt.

![](https://academy.claude.com/assets/media/23910a9d33eb5eb92d7e4c7852549dc9df48dfc6eb7338eb1850cf2c49e0ff55.png)

## Kiểm thử Skill của bạn

Claude Code theo dõi các thư mục skills của bạn, vì vậy một skill mới sẽ khả dụng ngay trong phiên hiện tại mà không cần khởi động lại. Nếu `~/.claude/skills` chưa tồn tại lúc phiên làm việc bắt đầu, Claude Code chưa theo dõi thư mục này; khi đó hãy chạy `/reload-skills` ngay bây giờ và chạy lại sau mỗi lần thay đổi tiếp theo. Bạn có thể xác minh skill đã sẵn sàng hay chưa bằng cách kiểm tra danh sách các skill hiện có.

![](https://academy.claude.com/assets/media/d0528266edd1bb7977cdc3b270c851e43b1242dc0c8b83b45bb153181412358d.png)

Bạn sẽ thấy skill của mình xuất hiện trong danh sách. Để kiểm thử, hãy thực hiện vài thay đổi trên một branch rồi nhập yêu cầu kiểu như "write a PR description for my changes." Claude sẽ thông báo đang sử dụng skill mô tả PR, kiểm tra phần diff của bạn và viết mô tả theo đúng mẫu — luôn giữ nguyên một định dạng mỗi lần chạy.

## Cách thức đối chiếu Skill

Khi Claude Code khởi động, nó quét một số vị trí để tìm skill nhưng chỉ nạp **tên và mô tả (name và description)**, chứ không nạp toàn bộ nội dung. Đây là một chi tiết quan trọng.

Khi bạn gửi một yêu cầu, Claude sẽ so sánh tin nhắn của bạn với phần mô tả của tất cả các skill hiện có. Ví dụ, câu "explain what this function does" (giải thích hàm này làm gì) sẽ khớp với một skill có mô tả là "explain code with visual diagrams" (giải thích code bằng sơ đồ trực quan) vì ý định giữa chúng trùng khớp với nhau.

Khi tìm thấy kết quả khớp, Claude sẽ đọc toàn bộ file `SKILL.md` và làm theo các hướng dẫn bên trong. Một skill chỉ có name, description và hướng dẫn (như `pr-description`) sẽ được nạp mà không cần hỏi bạn. Nếu một skill cấp quyền trước cho các tool hoặc thêm hook, Claude Code có thể yêu cầu bạn phê duyệt trước, tùy thuộc vào permission mode (chế độ phân quyền) của bạn. Video ở trên và hình ảnh bên dưới minh họa bước phê duyệt trước đây, vốn đã được Claude Code v2.1.19 gỡ bỏ đối với những skill như `pr-description`.

![](https://academy.claude.com/assets/media/96c5355edb53bd0b8a74489bea21a53ba1738adb785e1be23192b19e9cf92553.png)

## Thứ tự ưu tiên của Skill

Nếu bạn clone một repository có chứa skill trùng tên với một trong các personal skill của bạn, skill nào sẽ được ưu tiên? Có một thứ tự ưu tiên rõ ràng như sau:

- **Enterprise** — thiết lập do tổ chức quản lý (managed settings), mức ưu tiên cao nhất

- **Personal** — thư mục home của bạn (`~/.claude/skills`)

- **Project** — thư mục `.claude/skills` bên trong một repository

Cơ chế này cho phép tổ chức áp đặt các tiêu chuẩn thông qua enterprise skill trong khi vẫn cho phép từng cá nhân tùy chỉnh. Nếu công ty bạn có sẵn một enterprise skill tên là "code-review" và bạn tạo một personal skill trùng tên "code-review", phiên bản enterprise sẽ được ưu tiên. Các skill từ những plugin đã cài đặt nằm ngoài thứ tự này. Chúng được gắn namespace dưới dạng `/plugin-name:skill-name`, vì vậy một plugin skill và một skill khác cùng tên vẫn có thể được nạp đồng thời.

Để tránh xung đột, hãy đặt tên mang tính mô tả rõ ràng. Thay vì chỉ đặt là "review", hãy dùng những cái tên cụ thể như "frontend-review" hoặc "backend-review".

## Cập nhật và xóa Skill

Để cập nhật một skill, hãy chỉnh sửa file `SKILL.md` của nó. Để xóa một skill, hãy xóa thư mục của nó. Claude Code sẽ nhận thay đổi ngay trong phiên làm việc hiện tại nên bạn không cần khởi động lại. Nếu trước đó trong phiên này bạn đã chạy `/reload-skills` do `~/.claude/skills` mới được tạo, hãy chạy lại lệnh này sau mỗi lần thay đổi.

## Chiêm nghiệm sau bài học

- Có tác vụ nào trong quy trình làm việc hằng ngày mà bạn có thể biến thành một skill ngay bây giờ không? Phần mô tả của nó sẽ như thế nào?

- Hệ thống thứ tự ưu tiên có thể ảnh hưởng thế nào đến chiến lược quản lý skill của nhóm bạn? Bạn sẽ ưu tiên dùng personal skill hay project-level skill nhiều hơn?

## Bước tiếp theo

Trong bài học tiếp theo, bạn sẽ tìm hiểu về các tùy chọn cấu hình nâng cao bao gồm các trường metadata, cấp quyền trước cho tool bằng `allowed-tools`, và cách tổ chức các skill lớn hơn bằng kỹ thuật progressive disclosure (tiết lộ lũy tiến) cùng cấu trúc nhiều file.

---

## Phụ đề / Lời giảng Video

Vậy hãy cùng tạo một skill. Skill này sẽ hướng dẫn Claude cách chúng ta muốn nó giải thích code bằng sơ đồ trực quan và các phép so sánh tương đồng. Sau đó, chúng ta sẽ xem điều gì diễn ra bên dưới khi Claude sử dụng skill đó.

Trước tiên, hãy tạo một thư mục cho skill của bạn. Chúng ta sẽ tạo một personal skill để có thể dùng trên nhiều dự án, nên nó sẽ nằm trong thư mục home của bạn. Lưu ý rằng chúng ta sẽ tạo một thư mục mang tên skill ở bên trong thư mục skills.

Bây giờ hãy tạo skill. Trường name dùng để định danh skill của bạn. Trường description cho Claude biết khi nào cần sử dụng nó — đây chính là tiêu chí đối chiếu. Và toàn bộ nội dung sau nhóm dấu gạch ngang thứ hai là phần hướng dẫn để Claude làm theo.

Claude Code nạp các skill khi khởi động, vì vậy hãy khởi động lại phiên làm việc của bạn. Sau đó xác minh rằng skill đã khả dụng. Bạn sẽ thấy PR description nằm trong danh sách. Giờ hãy kiểm thử nó. Tạo một vài thay đổi trên một branch rồi nói: write a PR description for my changes. Khi đó Claude sẽ hiển thị rằng nó đang sử dụng skill PR description. Tiếp theo, nó sẽ kiểm tra diff của bạn và viết mô tả theo đúng mẫu. Lần nào cũng giữ nguyên một định dạng như vậy.

Khi Claude Code khởi động, nó quét bốn vị trí để tìm skill: các đường dẫn Enterprise, thư mục Claude skills cá nhân của bạn, thư mục Claude skills của dự án và các plugin đã cài đặt. Nó chỉ nạp tên và mô tả của từng skill, chứ không nạp toàn bộ nội dung. Chi tiết này sẽ rất quan trọng ở phần sau. Khi bạn gửi một yêu cầu, Claude sẽ so sánh yêu cầu đó với mô tả của các skill bạn có. Câu "Explain what this function does" khớp với một skill được mô tả là "explain code with visual diagrams", vì ý định của chúng trùng nhau. Sau đó, nó sẽ hỏi bạn xác nhận để nạp skill lên. Bước xác nhận này giúp bạn nắm rõ ngữ cảnh mà Claude đang sử dụng. Sau khi bạn xác nhận, Claude sẽ đọc toàn bộ file và thực hiện theo các hướng dẫn trong đó.

Giờ hãy giả sử bạn clone một Git repository và gặp tình huống trùng tên skill. Vậy skill nào sẽ được ưu tiên? Dưới đây là danh sách thứ tự ưu tiên. Cao nhất là Enterprise, nằm trong phần thiết lập do tổ chức quản lý. Thứ hai là personal, nằm trong cấu hình thư mục gốc của bạn như chúng ta đang làm lúc này. Thứ ba là project, tức là thư mục .claude nằm bên trong repository của bạn. Và thấp nhất là plugins, nơi lưu trữ các plugin bạn tải từ bên ngoài. Cơ chế này giúp các tổ chức áp đặt tiêu chuẩn chung nhưng vẫn cho phép cá nhân tùy chỉnh thông qua các skill đặt tên khác nhau. Nếu công ty bạn có một enterprise skill dùng để code review, và bạn tự tạo một personal skill cũng để code review, thì phiên bản enterprise sẽ được ưu tiên. Để tránh xung đột, hãy đặt tên mang tính mô tả cụ thể. Thay vì đặt là review, hãy dùng frontend PR review hoặc security review.

Để cập nhật một skill, hãy chỉnh sửa file SKILL.md của nó. Rất đơn giản. Để xóa skill, hãy xóa thư mục của nó. Khởi động lại Claude Code sau khi thay đổi để các cập nhật có hiệu lực.

Tạo một skill đồng nghĩa với việc tạo một thư mục có file SKILL.md chứa metadata và các hướng dẫn. Khi khởi động, Claude sẽ nạp tên và mô tả của các skill, đối chiếu yêu cầu đầu vào với những mô tả đó, rồi hỏi xác nhận trước khi nạp toàn bộ nội dung. Các quy tắc ưu tiên sẽ xử lý trường hợp trùng tên. Enterprise ghi đè personal. Personal ghi đè project. Project ghi đè plugins. Để cập nhật một skill, hãy chỉnh sửa file SKILL.md và khởi động lại Claude Code để thay đổi có hiệu lực.
