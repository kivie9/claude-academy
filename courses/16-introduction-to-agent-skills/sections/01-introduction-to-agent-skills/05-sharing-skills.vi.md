# 1.5 — Chia sẻ skill

- **Khóa học:** Giới thiệu về agent skills · **Chương 1:** Giới thiệu về agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/sharing-skills
- **Bản tiếng Anh gốc:** [`05-sharing-skills.en.md`](./05-sharing-skills.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 13 phút*

Sau bài học này, bạn sẽ có thể:

- Chia sẻ skill với nhóm của bạn bằng cách commit chúng vào một Git repository

- Phân phối skill giữa các dự án thông qua plugin và marketplace

- Triển khai skill trên toàn tổ chức bằng enterprise managed settings (thiết lập quản trị doanh nghiệp)

- Cấu hình custom subagent để sử dụng các skill cụ thể

## Chia sẻ skill

Các skill trở nên giá trị hơn nhiều khi được chia sẻ trong một nhóm hoặc tổ chức. Video này trình bày ba phương thức phân phối chính — commit vào repository, plugin và enterprise managed settings — đồng thời giải thích cách cấu hình custom subagent để sử dụng skill. Bạn sẽ nắm được phương pháp nào phù hợp với từng kịch bản và cách xử lý một điểm cần lưu ý quan trọng: subagent không tự động kế thừa skill.

## Điểm chính cần nhớ

- **Project skill** trong `.claude/skills` được chia sẻ tự động qua Git — bất kỳ ai clone repo về đều có sẵn chúng

- **Plugin** cho phép bạn phân phối skill giữa nhiều repository thông qua các marketplace để cộng đồng sử dụng rộng rãi hơn

- **Enterprise managed settings** triển khai skill trên toàn tổ chức với mức độ ưu tiên cao nhất, lý tưởng cho các tiêu chuẩn bắt buộc và yêu cầu tuân thủ

- **Subagent không thấy được những skill mà bạn đã gọi trước đó**. Nếu được cấp công cụ Skill, chúng vẫn có thể tìm và gọi skill

- Các agent tích hợp sẵn (như Explore và Plan) **không tải trước skill**. Chỉ những custom subagent mới có thể liệt kê các skill cần tải khi khởi chạy trong trường `skills` của chúng

Các skill trở nên giá trị hơn nhiều khi được chia sẻ. Một skill review PR mà chỉ mình bạn dùng đã rất hữu ích, nhưng cùng skill đó khi được chia sẻ cho cả nhóm sẽ chuẩn hóa quy trình review code và tạo ra trải nghiệm nhất quán trên toàn tổ chức. Hãy cùng xem các cách khác nhau để phân phối skill.

## Commit skill vào repository của bạn

Phương pháp chia sẻ đơn giản nhất là commit trực tiếp skill vào repository của bạn. Đặt chúng vào `.claude/skills`, và bất kỳ ai clone repo về sẽ tự động có những skill đó — không cần cài đặt thêm gì.

Khi bạn push các bản cập nhật, mọi người sẽ nhận được chúng ở lần pull tiếp theo. Cách tiếp cận này rất phù hợp cho:

- Tiêu chuẩn viết code của nhóm

- Các quy trình làm việc đặc thù của dự án

- Các skill tham chiếu đến cấu trúc codebase của bạn

Thư mục `.claude` chứa các agent, hook, skill và thiết lập của bạn — tất cả đều được quản lý phiên bản và chia sẻ với nhóm thông qua quy trình làm việc Git thông thường.

## Phân phối skill thông qua plugin

Plugin là cách để mở rộng Claude Code với các chức năng tùy chỉnh được thiết kế nhằm chia sẻ giữa nhiều nhóm và dự án. Trong dự án plugin của bạn, hãy tạo một thư mục `skills` tuân theo cấu trúc file tương tự thư mục `.claude` — mỗi skill có thư mục riêng với một file `SKILL.md` bên trong.

Sau khi bạn phân phối plugin lên một marketplace, những người dùng khác có thể tìm thấy và cài đặt plugin đó vào Claude Code để tự sử dụng.

![](https://academy.claude.com/assets/media/de5659fdb86772a1528fe14df72a785694c848f4e93e5047ff4ce0f448fe874f.png)

Cách tiếp cận này phù hợp nhất khi skill của bạn không quá đặc thù cho một dự án và có thể hữu ích cho các thành viên cộng đồng ngoài nhóm trực tiếp của bạn.

## Triển khai cấp doanh nghiệp thông qua Managed Settings

Quản trị viên có thể triển khai skill trên toàn tổ chức thông qua managed settings. Mỗi skill được đặt trong `.claude/skills/` bên trong thư mục managed settings trên từng máy, ví dụ `/etc/claude-code/.claude/skills/` trên Linux. Enterprise skill có mức độ ưu tiên cao nhất: chúng ghi đè lên các personal skill và project skill có cùng tên.

![](https://academy.claude.com/assets/media/2373313fe9e584333d54a9b2fced74895f23601919dfee21fc676e9f61ab2d74.png)

Managed settings cũng kiểm soát cả plugin. Ví dụ, `strictKnownMarketplaces` giới hạn những marketplace mà mọi người có thể thêm và cài đặt plugin. Ảnh chụp màn hình ở trên có một mục `npm`, mục này không khớp với nguồn nào cả, nên ví dụ này dùng mục `url` để thay thế:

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

Triển khai cấp doanh nghiệp là lựa chọn đúng đắn cho các tiêu chuẩn bắt buộc, yêu cầu bảo mật, quy trình tuân thủ và các quy tắc viết code *buộc phải* nhất quán trên toàn tổ chức. Từ khóa ở đây là "buộc phải."

## Skill và Subagent

Có một điều khiến nhiều người bất ngờ: subagent không nhìn thấy các skill mà bạn đã gọi trước đó. Khi bạn giao một tác vụ cho subagent, nó sẽ bắt đầu với một ngữ cảnh mới hoàn toàn, trừ khi đó là một [fork](https://code.claude.com/docs/en/sub-agents#fork-the-current-conversation) — vốn khởi đầu bằng một bản sao cuộc hội thoại của bạn. Một subagent khởi đầu mới vẫn có thể tìm và gọi skill thông qua công cụ Skill, miễn là nó có công cụ đó.

Có những điểm khác biệt quan trọng bạn cần nắm:

- **Built-in agent** (như Explore và Plan) không tải trước skill

- **Custom subagent** do bạn định nghĩa có thể tải trước các skill bạn liệt kê trong trường `skills` của chúng. Nếu bạn cấu hình danh sách `tools` cho một subagent, hãy giữ `Skill` trong danh sách đó để subagent vẫn có thể gọi các skill không được liệt kê

- Các skill được tải trước sẽ được nạp toàn bộ ngay khi subagent khởi chạy, chứ không nạp theo nhu cầu như trong cuộc hội thoại chính

Để tạo một custom subagent có sử dụng skill, hãy thêm một file markdown của agent vào `.claude/agents`. Bạn có thể tự viết file đó hoặc yêu cầu Claude tạo giúp bạn. Nếu `.claude/agents` chưa tồn tại khi phiên làm việc của bạn bắt đầu, hãy khởi động lại Claude Code để nạp subagent mới. Ảnh chụp màn hình dưới đây minh họa trình hướng dẫn `/agents`, tính năng này đã bị loại bỏ trong Claude Code v2.1.198.

![](https://academy.claude.com/assets/media/dc6b8b0e1a6076788a757058dc8e5af5ef8de682b5e2102d7ff72e6c774d845e.png)

Trường `skills` trong file agent liệt kê những skill cần tải. Dưới đây là phần frontmatter trông như thế nào:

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

Khi bạn giao việc cho subagent này, cả hai skill đều đã được tải sẵn và được áp dụng cho mọi lượt review. Trước tiên hãy đảm bảo các skill đó tồn tại trong thư mục `.claude/skills`, sau đó tạo một subagent mới hoặc thêm trường `skills` vào file markdown của một agent hiện có.

Mẫu thiết kế này hoạt động rất hiệu quả khi:

- Bạn muốn giao tác vụ một cách cô lập với chuyên môn cụ thể

- Các subagent khác nhau cần những skill khác nhau (ví dụ: reviewer frontend so với reviewer backend)

- Bạn muốn áp đặt các tiêu chuẩn trong công việc được giao mà không phải phụ thuộc vào prompt

## Chiêm nghiệm sau bài học

- Phương thức chia sẻ nào (repository, plugin, hay doanh nghiệp) phù hợp nhất với các skill bạn đang dự định xây dựng?

- Bạn có quy trình làm việc nào mà việc sử dụng custom subagent kèm các skill chuyên biệt sẽ giúp tăng tính nhất quán cho công việc được giao không?

## Bước tiếp theo

Trong bài học cuối cùng, bạn sẽ học cách khắc phục những sự cố thường gặp với skill — từ việc skill không được kích hoạt, xung đột mức độ ưu tiên, cho đến lỗi khi chạy (runtime error) — cùng một danh sách kiểm tra thực tế để bạn tra cứu bất cứ lúc nào.

---

## Phụ đề / Lời giảng Video

Đính chính: Trong video có nói rằng các built-in subagent không thể dùng skill, và custom subagent chỉ có thể dùng những skill bạn liệt kê. Thực tế, một subagent có công cụ Skill vẫn có thể tìm và gọi skill. Những phần chữ trong ngoặc vuông ở mốc 1:56 và 2:04 dùng để đính chính nội dung trong video.

Các skill trở nên giá trị hơn khi được chia sẻ. Một skill review PR mà chỉ mình bạn dùng đã rất hữu ích. Nhưng cùng skill đó được chia sẻ cho cả nhóm sẽ chuẩn hóa quy trình review code và mang lại trải nghiệm nhất quán trong toàn tổ chức — điều đó tốt hơn rất nhiều. Dưới đây là các cách bạn có thể chia sẻ skill của mình.

Cách chia sẻ đơn giản nhất là commit các skill vào repository của bạn. Hãy đặt chúng trong .claude/skills. Bất kỳ ai clone repository về đều sẽ tự động có sẵn các skill này. Không cần cài đặt thêm gì cả. Đó chỉ là thao tác bạn vẫn làm hằng ngày thôi. Khi bạn push bản cập nhật, mọi người sẽ nhận được chúng ở lần pull tiếp theo. Cách này hoạt động tốt cho các tiêu chuẩn viết code của nhóm, quy trình đặc thù của dự án, hay các skill tham chiếu đến cấu trúc codebase của bạn.

Một cách khác để phân phối skill là thông qua plugin. Hãy hình dung plugin là cách mở rộng Claude Code với các chức năng tùy chỉnh, nhưng được thiết kế để chia sẻ giữa nhiều nhóm và dự án. Trong dự án plugin của bạn, hãy tạo một thư mục tên là skills. Thư mục này sẽ tuân theo cấu trúc file tương tự thư mục .claude trong dự án của chúng ta, gồm thư mục mang tên skill và bên trong có file SKILL.md. Sau khi bạn phân phối plugin lên một marketplace, những người dùng khác có thể tải nó về Claude Code để tự sử dụng. Cách này phù hợp nhất nếu skill của bạn có chức năng không quá đặc thù cho một dự án riêng lẻ và các thành viên trong cộng đồng đều có thể dùng được.

Quản trị viên có thể triển khai skill trên toàn tổ chức thông qua managed settings. Các enterprise skill có mức độ ưu tiên cao nhất. Như chúng ta đã trao đổi trước đó, chúng sẽ ghi đè lên các personal skill, project skill và plugin skill trùng tên. Cách này dành cho các tiêu chuẩn bắt buộc, yêu cầu bảo mật, quy trình tuân thủ và các quy tắc viết code phải nhất quán trên toàn tổ chức. Từ khóa ở đây là "phải".

Có một điều khiến nhiều người bất ngờ. [Subagent không thấy được những skill mà bạn đã gọi trước đó.] Đúng vậy. Khi bạn giao một tác vụ cho subagent, nó sẽ bắt đầu với một ngữ cảnh mới hoàn toàn. [Các agent tích hợp sẵn như Explore và Plan không tải trước skill, nhưng một subagent có công cụ Skill vẫn có thể tìm và gọi chúng. Chỉ những custom subagent do bạn định nghĩa mới có thể tải trước skill, và chỉ tải những skill mà bạn liệt kê.]

Để tạo một subagent tùy chỉnh sử dụng skill, hãy thêm file agent.md vào .claude/agents. Trường skills liệt kê những skill cần tải. Các skill này được tải ngay khi subagent khởi chạy, chứ không tải theo nhu cầu như trong cuộc hội thoại chính, nên bạn hãy lưu ý điều đó. Trước tiên, hãy đảm bảo các skill này đã tồn tại. Được rồi, nó đã tồn tại. Tiếp theo, tạo subagent bằng trình tạo subagent của Claude Code. Nếu bạn đã có sẵn một subagent muốn bổ sung các skill này, chỉ cần mở file agent.md hiện có. Sau đó, tạo trường skills và thêm các skill của bạn vào. Khi bạn giao việc cho subagent, nó sẽ tải sẵn cả hai skill và áp dụng chúng cho mọi lần review.

Mô hình này hoạt động rất hiệu quả khi bạn muốn giao tác vụ độc lập với chuyên môn cụ thể. Các subagent khác nhau cần các skill khác nhau, chẳng hạn như front-end reviewer so với back-end reviewer. Bạn muốn áp dụng chặt chẽ các tiêu chuẩn trong công việc được giao mà không phải phụ thuộc vào prompt. Chỉ liệt kê những skill luôn liên quan đến mục đích của subagent.

Hãy chia sẻ skill thông qua thư mục dự án để cả nhóm cùng truy cập, qua plugin để phân phối liên repository, hoặc qua triển khai cấp doanh nghiệp cho các tiêu chuẩn trên toàn tổ chức. Subagent không tự động kế thừa skill, vì vậy hãy liệt kê chúng một cách tường minh trong trường skills của subagent. Các agent tích hợp sẵn không thể truy cập skill; chỉ các subagent tùy chỉnh trong .claude/agents của bạn mới làm được điều này. Skill được tải khi subagent khởi chạy, do đó chỉ liệt kê những skill luôn liên quan đến mục đích của nó.
