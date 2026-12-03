# 2.1 — A CLAUDE.md That Follows
**Tiêu đề (VI):** Viết CLAUDE.md để Claude tuân thủ
- **Khóa học:** Claude Code in Action · **Chương 2:** Configure Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486929
- **Bản tiếng Anh nguyên gốc:** [`01-a-claude-md-that-follows.en.md`](./01-a-claude-md-that-follows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Here's a trap that catches almost everyone: your CLAUDE.md file keeps
> growing. You hit a problem, you add a rule. You hit another, you add another
> rule. Before long you've got one giant file, and Claude starts ignoring
> parts of it. That's not a bug in Claude. It's how the file works.

**VI:** Đây là cái bẫy mà hầu như ai cũng mắc phải: file CLAUDE.md của bạn cứ ngày một phình to. Gặp một vấn đề, bạn thêm một quy tắc. Gặp vấn đề khác, bạn lại thêm quy tắc nữa. Chẳng mấy chốc bạn có một file khổng lồ, và Claude bắt đầu bỏ qua một phần trong đó. Đây không phải lỗi của Claude, mà là cách cơ chế file này hoạt động.

> **EN:**
> The key thing to understand is that CLAUDE.md is not enforced configuration.
> It's guidance. Every line competes with every other line for Claude's
> attention. The longer the file gets, the more it competes with itself, and
> the less reliably Claude follows any single rule. So the goal isn't to write
> down everything. The goal is to keep the file tight. The leaner the file,
> the more of it Claude actually follows.

**VI:** Điều cốt lõi cần hiểu là CLAUDE.md không phải cấu hình bắt buộc thực thi, mà là tài liệu hướng dẫn. Mỗi dòng đều cạnh tranh sự chú ý của Claude với tất cả các dòng còn lại. File càng dài, nội dung càng tự cạnh tranh lẫn nhau, và độ tin cậy khi Claude tuân theo từng quy tắc riêng lẻ càng giảm. Vì vậy, mục tiêu không phải là viết ra mọi thứ, mà là giữ cho file thật gọn nhẹ. File càng tinh gọn, Claude càng tuân thủ được nhiều hơn.

## First, ask if CLAUDE.md is even the right tool
## Trước tiên, hãy tự hỏi CLAUDE.md có phải công cụ phù hợp không

> **EN:**
> Before you write a rule, ask whether it belongs in CLAUDE.md at all. Some rules are guidance, and some rules are hard lines that must never be crossed. Those are two different jobs.

**VI:** Trước khi viết một quy tắc, hãy cân nhắc xem nó có thực sự thuộc về CLAUDE.md hay không. Có những quy tắc mang tính định hướng, nhưng cũng có những giới hạn cứng tuyệt đối không được vượt qua. Đó là hai vai trò hoàn toàn khác nhau.

> **EN:**
> Take a rule like "never push to main." If you put that in CLAUDE.md, you're hoping Claude reads it and respects it. Most of the time it will. But "most of the time" isn't good enough for something that dangerous. A hard rule like that belongs in a pre-tool-use hook instead.

**VI:** Chẳng hạn như quy tắc "không bao giờ push lên main". Nếu đưa nó vào CLAUDE.md, bạn chỉ đang kỳ vọng Claude đọc và tôn trọng nó. Phần lớn thời gian Claude sẽ làm vậy. Nhưng "phần lớn thời gian" là chưa đủ an toàn cho một thao tác rủi ro cao như thế. Một quy tắc cứng như vậy nên được đặt trong pre-tool-use hook.

> **EN:**
> The difference matters. A hook is code that runs before Claude takes an action, and it can actually block the action. So even if Claude does try to push to main, the hook stops it. That's real enforcement, not a polite request. Move your hard rules to hooks and let CLAUDE.md handle the softer conventions.

**VI:** Sự khác biệt này rất quan trọng. Hook là đoạn mã chạy trước khi Claude thực hiện một hành động và có thể trực tiếp chặn hành động đó. Nhờ vậy, ngay cả khi Claude cố gắng push lên main, hook vẫn sẽ ngăn lại. Đó mới là cơ chế thực thi thực sự, chứ không phải một lời nhắc nhở lịch sự. Hãy chuyển các quy tắc cứng sang hook và để CLAUDE.md đảm nhiệm những quy ước linh hoạt hơn.

## The four locations
## Bốn vị trí lưu trữ

> **EN:**
> CLAUDE.md isn't just one file sitting in your project. There are four places it can live, and Claude loads all of them together at launch. Nothing gets dropped, and they stack.

**VI:** CLAUDE.md không chỉ là một file duy nhất nằm trong dự án của bạn. Có bốn vị trí mà file này có thể tồn tại, và Claude sẽ nạp tất cả chúng cùng lúc khi khởi chạy. Không có file nào bị bỏ sót, và chúng được xếp chồng lên nhau.

> **EN:**
> Here's what each one is for:

**VI:** Dưới đây là mục đích của từng vị trí:

> **EN:**
> - **Managed policy** — the org-level file your platform team controls. You can't exclude it, so org policy is always in play.

**VI:** - **Managed policy** — file cấp tổ chức do đội ngũ platform của bạn quản lý. Bạn không thể loại trừ nó, nên chính sách của tổ chức luôn được áp dụng.

> **EN:**
> - **User** — your personal preferences that follow you across every project on your machine.

**VI:** - **User** — các tùy chọn cá nhân của bạn, được áp dụng xuyên suốt mọi dự án trên máy tính.

> **EN:**
> - **Project** — the file shared with your team, checked into the repo.

**VI:** - **Project** — file dùng chung với cả nhóm, được lưu trong repository.

> **EN:**
> - **Local** — ignored by git. Your personal notes for this one repository only.

**VI:** - **Local** — được git bỏ qua. Đây là ghi chú cá nhân của riêng bạn, chỉ dành cho repository này.

> **EN:**
> That last one, local, is easy to overlook but really handy. Say you're refactoring off in your own branch and you want Claude to hold some architectural decisions in mind while you work. That doesn't belong in the shared project file where it'd affect your whole team. It goes in local, where it's just yours for this repo.

**VI:** Vị trí cuối cùng, local, rất dễ bị bỏ qua nhưng lại cực kỳ hữu ích. Giả sử bạn đang refactor trên một branch riêng và muốn Claude ghi nhớ một số quyết định kiến trúc trong lúc làm việc. Những ghi chú đó không nên nằm trong file project dùng chung vì sẽ ảnh hưởng tới cả nhóm. Thay vào đó, hãy đặt chúng ở local — nơi chỉ dành riêng cho bạn trong repository này.

## Split up a big file with imports
## Chia nhỏ file lớn bằng cú pháp import

> **EN:**
> When your project file starts getting long, you can break it into pieces using the path-to-file import syntax. Instead of one wall of text, you point to other files:

**VI:** Khi file project bắt đầu dài ra, bạn có thể tách nhỏ nó bằng cú pháp import theo đường dẫn file. Thay vì dồn tất cả vào một khối văn bản khổng lồ, bạn chỉ cần trỏ tới các file khác:

```
@.claude/conventions/code-style.md
@.claude/conventions/testing.md
@.claude/conventions/workflow.md
```

> **EN:**
> This is great for organizing. But know exactly what it buys you, because it's easy to get the wrong idea. When Claude launches, it expands those imported files inline, right where you referenced them. So imports help you keep things tidy, but everything still loads up front. They do not reduce the amount of context Claude has to read. Use imports to organize, not to shrink the load.

**VI:** Cách này rất tuyệt để sắp xếp cấu trúc, nhưng bạn cần hiểu rõ tác dụng thực sự của nó để tránh hiểu nhầm. Khi Claude khởi chạy, nó sẽ mở rộng nội dung các file được import ngay tại vị trí bạn tham chiếu. Vì vậy, import giúp bạn giữ mọi thứ gọn gàng, nhưng toàn bộ nội dung vẫn được nạp ngay từ đầu. Chúng không làm giảm lượng context mà Claude phải đọc. Hãy dùng import để tổ chức nội dung, chứ không phải để giảm tải.

## Phrasing is what makes rules stick
## Cách diễn đạt quyết định mức độ tuân thủ

> **EN:**
> Once you've decided a rule belongs in CLAUDE.md, whether Claude actually obeys it comes down to how you phrase it. Most rules fail because they're vague. Here's how to fix that.

**VI:** Một khi đã xác định quy tắc nào đó thuộc về CLAUDE.md, việc Claude có thực sự làm theo hay không phụ thuộc vào cách bạn diễn đạt. Phần lớn quy tắc thất bại vì quá mơ hồ. Dưới đây là cách khắc phục.

### Be specific and checkable
### Cụ thể và kiểm chứng được

> **EN:**
> Don't write "follow best practices." Do you even know exactly what that means? If you can't check whether it was followed, neither can Claude. Compare these two:

**VI:** Đừng viết "hãy tuân theo best practices". Chính bạn liệu có biết chính xác điều đó nghĩa là gì không? Nếu bạn không thể kiểm tra xem quy tắc đã được tuân thủ chưa, thì Claude cũng vậy. Hãy so sánh hai cách viết sau:

> **EN:**
> - Vague: *"Follow best practices for API routes."*

**VI:** - Mơ hồ: *"Tuân theo best practices cho các API route."*

> **EN:**
> - Specific: *"Put new API routes in `src/api/handlers`, one per file."*

**VI:** - Cụ thể: *"Đặt các API route mới vào `src/api/handlers`, mỗi file một route."*

> **EN:**
> The second one is explicit. You can look at the result and immediately tell if it was done right. That's the bar every rule should clear.

**VI:** Cách viết thứ hai rất rõ ràng. Bạn có thể nhìn vào kết quả và biết ngay nó có được làm đúng hay không. Đó là tiêu chuẩn mà mọi quy tắc cần đạt được.

### Name the replacement, don't just ban something
### Chỉ rõ phương án thay thế, đừng chỉ cấm đoán

> **EN:**
> When you tell Claude not to do something, say what to do instead. Otherwise you've left the door open.

**VI:** Khi yêu cầu Claude không làm một việc gì đó, hãy nêu rõ cần làm gì để thay thế. Nếu không, bạn đang để ngỏ mọi khả năng.

> **EN:**
> - Leaves it open: *"Don't use default exports."* Okay, but then what?

**VI:** - Còn bỏ ngỏ: *"Không dùng default exports."* Được rồi, vậy thì dùng gì thay thế?

> **EN:**
> - Closes it: *"Use named exports, not default exports."*

**VI:** - Chặt chẽ: *"Dùng named exports, không dùng default exports."*

> **EN:**
> The second version names the replacement, so there's nothing left to misinterpret.

**VI:** Phiên bản thứ hai nêu đích danh phương án thay thế, nên không còn chỗ cho sự hiểu nhầm.

### Emphasis is a budget
### Nhấn mạnh cũng có giới hạn

> **EN:**
> Words like "IMPORTANT" and "YOU MUST" do raise a rule's priority. But only relative to everything quieter around it. If every rule shouts, then nothing stands out and the emphasis means nothing. So treat emphasis like a budget. Spend it on the two or three rules that really hurt when they get broken, and let the rest sit at normal volume.

**VI:** Những từ như "IMPORTANT" hay "YOU MUST" thực sự giúp tăng mức độ ưu tiên cho một quy tắc. Nhưng tác dụng này chỉ có ý nghĩa tương đối so với các phần bình thường xung quanh. Nếu quy tắc nào cũng nhấn mạnh gay gắt, sẽ chẳng còn gì nổi bật và sự nhấn mạnh trở nên vô nghĩa. Vì vậy, hãy xem việc nhấn mạnh như một khoản ngân sách: chỉ dùng cho hai hoặc ba quy tắc gây hậu quả nặng nề nhất nếu bị vi phạm, và giữ phần còn lại ở giọng điệu bình thường.

## Keep the file under revision
## Liên tục rà soát và cập nhật file

> **EN:**
> Your CLAUDE.md file is never finished. Treat it like living code that keeps getting edited.

**VI:** File CLAUDE.md của bạn không bao giờ ở trạng thái hoàn chỉnh vĩnh viễn. Hãy coi nó như mã nguồn sống, liên tục được chỉnh sửa và hoàn thiện.

> **EN:**
> When Claude does the wrong thing, don't just sigh and fix it by hand. Treat it as a bug report against your CLAUDE.md file. You can even tell Claude directly: "add that to the CLAUDE.md file," and it'll write the rule for you. That way the file gets better every time something goes wrong.

**VI:** Khi Claude làm sai, đừng chỉ thở dài rồi tự sửa tay. Hãy xem đó là một báo cáo lỗi đối với file CLAUDE.md của bạn. Thậm chí bạn có thể bảo trực tiếp Claude: "thêm điều đó vào file CLAUDE.md", và nó sẽ tự viết quy tắc cho bạn. Nhờ vậy, file này sẽ ngày càng hoàn thiện hơn sau mỗi lần gặp sự cố.

## The bottom line
## Tóm lại

> **EN:**
> Treat your CLAUDE.md like production code. If you can't justify a line, delete it. To keep the file lean and followable:

**VI:** Hãy đối xử với CLAUDE.md như production code. Nếu bạn không thể lý giải sự cần thiết của một dòng, hãy xóa nó đi. Để giữ cho file luôn tinh gọn và dễ tuân thủ:

> **EN:**
> - Move hard rules to hooks, where they're actually enforced.

**VI:** - Chuyển các quy tắc cứng sang hook — nơi chúng thực sự được cưỡng chế thực thi.

> **EN:**
> - Organize long files with imports (just remember they don't reduce context).

**VI:** - Tổ chức các file dài bằng cú pháp import (nhưng nhớ rằng chúng không giúp giảm context).

> **EN:**
> - Make every rule specific and checkable, and name the replacement.

**VI:** - Viết mọi quy tắc thật cụ thể, kiểm chứng được và nêu rõ phương án thay thế.

> **EN:**
> - Spend your emphasis budget on the few rules that matter most.

**VI:** - Chỉ dành sự nhấn mạnh cho một vài quy tắc quan trọng nhất.

> **EN:**
> - Keep revising the file whenever Claude gets something wrong.

**VI:** - Liên tục cập nhật file mỗi khi Claude làm chưa đúng.

> **EN:**
> The whole idea is simple. The leaner the file, the more of it Claude follows.

**VI:** Tư tưởng cốt lõi rất đơn giản: file càng tinh gọn, Claude càng tuân thủ được nhiều hơn.
