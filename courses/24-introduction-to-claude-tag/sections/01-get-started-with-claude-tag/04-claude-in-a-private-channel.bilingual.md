# 1.4 — Claude in a private channel
**Tiêu đề (VI):** Claude trong kênh riêng tư
- **Khóa học:** Introduction to Claude Tag · **Chương 1:** Get started with Claude Tag
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/claude-in-a-private-channel
- **Bản tiếng Anh nguyên gốc:** [`04-claude-in-a-private-channel.en.md`](./04-claude-in-a-private-channel.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Some of your work includes information only specific people should see, like people matters, finance, legal work, or a customer escalation with confidential detail. You already keep that in a private channel, and Claude keeps the same boundary.

**VI:** Một số công việc của bạn chứa thông tin chỉ những người cụ thể mới được phép xem, chẳng hạn như vấn đề nhân sự, tài chính, pháp lý hoặc các ca hỗ trợ khách hàng nâng cao có chi tiết bảo mật. Bạn vốn đã giữ các thông tin đó trong kênh riêng tư, và Claude cũng tuân thủ đúng ranh giới đó.

## What you can do in a private channel
## Bạn có thể làm gì trong kênh riêng tư

> **EN:**
> If you want that same team help on work only a specific group should see, ask Claude in that group's private channel.

**VI:** Nếu bạn muốn nhận được sự hỗ trợ nhóm tương tự cho những công việc chỉ một nhóm người cụ thể được xem, hãy hỏi Claude ngay trong kênh riêng tư của nhóm đó.

> **EN:**
> - **The same channel work, for members only:** everything [lesson 3](/courses/introduction-to-claude-tag/claude-in-a-public-channel) describes works here for the channel's members: threads anyone in the group can correct or continue, this channel's history and connected tools, untagged replies and routines.

**VI:** - **Các tính năng kênh tương tự, nhưng chỉ dành cho thành viên:** mọi thứ được mô tả ở [bài học 3](/courses/introduction-to-claude-tag/claude-in-a-public-channel) đều hoạt động tại đây cho các thành viên của kênh: các thread mà bất kỳ ai trong nhóm cũng có thể chỉnh sửa hoặc tiếp tục, lịch sử và các công cụ được kết nối của kênh này, các phản hồi không cần gắn thẻ và các routine.

> **EN:**
> - **Tools connected for members only:** a tool can be connected to this channel alone, the same way tools are connected to a public channel. In a private finance channel, for example, your billing system may be connected: only the channel's members can have Claude use it, and Claude can do only what the account created for it is allowed to do, which is kept to [the least access the work needs](/tutorials/claude-tag-admin-guide#identity-model).

**VI:** - **Công cụ được kết nối chỉ dành cho thành viên:** bạn có thể kết nối một công cụ chỉ cho riêng kênh này, tương tự như cách kết nối công cụ vào kênh công khai. Ví dụ, trong kênh tài chính riêng tư, hệ thống thanh toán của bạn có thể được kết nối vào đó: chỉ thành viên của kênh mới có thể yêu cầu Claude sử dụng công cụ này, và Claude chỉ làm được những gì tài khoản tạo riêng cho nó được phép làm — vốn luôn được giới hạn ở [mức quyền truy cập tối thiểu mà công việc cần](/tutorials/claude-tag-admin-guide#identity-model).

> **EN:**
> - **What the workspace has already taught Claude:** the channel benefits from the workspace notes Claude has saved in public channels, without adding to them.

**VI:** - **Những gì workspace đã dạy cho Claude:** kênh này vẫn tận dụng được các ghi chú cấp workspace mà Claude đã lưu từ các kênh công khai, nhưng sẽ không ghi thêm vào đó.

## Protecting your privacy and data
## Bảo vệ quyền riêng tư và dữ liệu của bạn

### The channel's boundary is Claude's boundary
### Ranh giới của kênh cũng là ranh giới của Claude

> **EN:**
> A private channel's boundary applies to Claude the way it applies to people.

**VI:** Ranh giới của một kênh riêng tư được áp dụng cho Claude hệt như cách nó áp dụng cho con người.

> **EN:**
> - **Only members can have Claude read or act here:** from any other channel or DM, Claude behaves [as if this channel, its tools, and its memory do not exist](https://claude.com/docs/claude-tag/concepts/security-and-data), and its replies here are visible only to the channel's members.

**VI:** - **Chỉ thành viên mới có thể yêu cầu Claude đọc hoặc thao tác tại đây:** từ bất kỳ kênh nào khác hoặc tin nhắn trực tiếp (DM), Claude hoạt động [như thể kênh này, các công cụ và bộ nhớ của nó không hề tồn tại](https://claude.com/docs/claude-tag/concepts/security-and-data), và các câu trả lời của Claude tại đây chỉ hiển thị với thành viên của kênh.

> **EN:**
> - **What Claude learns here is saved to this channel only:** Claude saves it to this channel's notes and [never to workspace notes](https://claude.com/docs/claude-tag/users/memory), so confidential context cannot surface in someone else's channel.

**VI:** - **Những gì Claude học được tại đây chỉ được lưu cho riêng kênh này:** Claude lưu thông tin vào ghi chú của kênh này và [không bao giờ lưu vào ghi chú cấp workspace](https://claude.com/docs/claude-tag/users/memory), nhờ vậy ngữ cảnh bảo mật không thể vô tình xuất hiện ở kênh của người khác.

> **EN:**
> - **Tools connected here are for members only, with the access they were given:** whatever that account can read is available to every member through Claude, so the member list is the access list. Keep it tight.

**VI:** - **Các công cụ được kết nối tại đây chỉ dành cho thành viên, với đúng quyền hạn đã cấp:** bất kỳ dữ liệu nào tài khoản đó đọc được đều có thể được mọi thành viên truy cập thông qua Claude, nên danh sách thành viên cũng chính là danh sách cấp quyền. Hãy quản lý danh sách này thật chặt chẽ.

> **EN:**
> - **Every action is attributable:** Claude acts under its own account in the team's connected tools, so the tool's own log shows what Claude did and when. [How agent identity works](https://claude.com/docs/claude-tag/concepts/agent-identity) has the detail.

**VI:** - **Mọi hành động đều có thể truy vết:** Claude thao tác bằng tài khoản riêng của mình trong các công cụ được kết nối của nhóm, do đó log của chính công cụ đó sẽ ghi lại việc Claude đã làm gì và vào lúc nào. Xem chi tiết tại [Cách hoạt động của danh tính agent](https://claude.com/docs/claude-tag/concepts/agent-identity).

> **EN:**
> - **Guests and shared channels are handled by your admin:** whether Claude answers in a channel with guests, or one shared with another company, is an admin setting ([guest channels](https://claude.com/docs/claude-tag/admins/restrict-access#restrict-guest-channels)). Where it does answer, Claude keeps to that channel and does not search the rest of the workspace from there.

**VI:** - **Khách mời và kênh dùng chung do quản trị viên kiểm soát:** việc Claude có được phép trả lời trong kênh có khách mời (guest) hoặc kênh dùng chung với công ty khác hay không là tùy thuộc vào thiết lập của quản trị viên ([kênh có khách mời](https://claude.com/docs/claude-tag/admins/restrict-access#restrict-guest-channels)). Ở những nơi được phép trả lời, Claude chỉ giới hạn phạm vi trong kênh đó và không tìm kiếm phần còn lại của workspace từ đó.

## Try it
## Thực hành

### Run one sensitive task in its private channel
### Chạy một tác vụ nhạy cảm trong kênh riêng tư tương ứng

> **EN:**
> In a private channel you are in · 10 minutes

**VI:** Trong một kênh riêng tư bạn đang tham gia · 10 phút

> **EN:**
> - Pick a recurring task that belongs in a private channel, and add Claude there with `/invite @Claude` if it is not already a member.

**VI:** - Chọn một tác vụ lặp lại thuộc về kênh riêng tư, và thêm Claude vào đó bằng lệnh `/invite @Claude` nếu Claude chưa phải là thành viên.

> **EN:**
> - Ask `@Claude what can you access from this channel?`

**VI:** - Hỏi `@Claude what can you access from this channel?`

> **EN:**
> - Run the task.

**VI:** - Chạy tác vụ đó.

> **EN:**
> **Done when:** the reply is visible only in that channel and uses only what that channel holds.

**VI:** **Hoàn thành khi:** câu trả lời chỉ hiển thị trong kênh đó và chỉ sử dụng những thông tin mà kênh đó nắm giữ.

## Before you move on
## Trước khi chuyển sang phần tiếp theo

> **EN:**
> **Key takeaway:** a private channel's boundary is Claude's boundary; the same work, kept to its members.

**VI:** **Điểm cốt lõi:** ranh giới của kênh riêng tư chính là ranh giới của Claude; cùng một cách làm việc, nhưng được giữ kín cho riêng các thành viên.

> **EN:**
> **After practicing:** You will have run one sensitive task in a private channel, visible only to its members.

**VI:** **Sau khi thực hành:** Bạn đã chạy thử một tác vụ nhạy cảm trong kênh riêng tư và đảm bảo kết quả chỉ hiển thị với các thành viên của kênh đó.
