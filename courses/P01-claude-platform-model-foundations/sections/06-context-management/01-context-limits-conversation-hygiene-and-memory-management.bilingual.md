# 6.1 — Context Limits, Conversation Hygiene & Memory Management
**Tiêu đề (VI):** Giới hạn Ngữ cảnh, Vệ sinh Hội thoại & Quản lý Memory
- **Khóa học:** Claude Platform & Model Foundations · **Chương 6:** Context Management
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`01-context-limits-conversation-hygiene-and-memory-management.en.md`](./01-context-limits-conversation-hygiene-and-memory-management.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Context Management · · · 8 min*

**VI:** *Bài giảng · Quản lý Ngữ cảnh · · · 8 phút*

> **EN:**
> Model selection and capability configuration determine what Claude can do in a session. Context management determines how long it can do it well. Every Claude conversation has a finite working-memory budget, and that budget runs down as the conversation grows. Deliberate context management keeps sessions coherent through long or complex work.

**VI:** Lựa chọn model và cấu hình lớp năng lực quyết định Claude làm được gì trong một phiên. Quản lý ngữ cảnh quyết định Claude duy trì phong độ đó được bao lâu. Mỗi cuộc hội thoại với Claude đều có ngân sách bộ nhớ làm việc hữu hạn, và ngân sách này vơi dần khi cuộc trò chuyện dài ra. Quản lý ngữ cảnh có chủ đích giúp phiên làm việc giữ được sự mạch lạc xuyên suốt các công việc dài hoặc phức tạp.

## The context window in practical terms
## Context window (cửa sổ ngữ cảnh) nhìn từ góc độ thực tế

> **EN:**
> Every conversation has a working-memory limit. As messages and uploaded documents accumulate, Claude's context window fills. As it fills toward the limit, claude.ai automatically summarizes earlier messages to make room (on paid plans with Code Execution enabled), and the full history remains available for reference. In practical terms: a long session where you gave Claude detailed instructions in the first 10 minutes may produce responses 90 minutes later that don't follow those instructions, not because Claude is ignoring them, but because detail can compress when earlier context is summarized.

**VI:** Mỗi cuộc hội thoại đều có giới hạn bộ nhớ làm việc. Khi tin nhắn và tài liệu tải lên tích tụ dần, context window của Claude sẽ đầy lên. Khi tiệm cận giới hạn, claude.ai tự động tóm tắt các tin nhắn trước đó để giải phóng chỗ trống (trên các gói trả phí có bật Code Execution), trong khi toàn bộ lịch sử vẫn sẵn sàng để tra cứu. Trên thực tế: một phiên làm việc dài mà bạn đã đưa chỉ dẫn chi tiết trong 10 phút đầu có thể khiến câu trả lời ở phút thứ 90 không còn bám sát các chỉ dẫn đó nữa — không phải vì Claude phớt lờ chúng, mà vì chi tiết bị nén bớt khi ngữ cảnh cũ được tóm tắt lại.

> **EN:**
> Signs a conversation needs intervention:

**VI:** Dấu hiệu cho thấy cuộc trò chuyện cần được can thiệp:

> **EN:**
> - Claude stops following instructions it followed correctly earlier in the same session

**VI:** - Claude ngừng tuân theo các chỉ dẫn mà trước đó trong cùng phiên vẫn làm đúng

> **EN:**
> - Responses address only the most recent exchange without reference to earlier decisions or context

**VI:** - Câu trả lời chỉ bám vào lượt trao đổi gần nhất mà không nhắc đến các quyết định hay ngữ cảnh ban đầu

> **EN:**
> - Accuracy drops in ways that are consistent with missing early-session context

**VI:** - Độ chính xác suy giảm theo kiểu thiếu hụt ngữ cảnh từ đầu phiên

## Three responses when context degrades Restart. Start a new conversation. The Project's standing instructions and knowledge base carry forward automatically. The conversation thread does not. Restarting is the right call when the current session has drifted beyond recovery, or when you are beginning a genuinely new task within the same workstream. Summarize. Before starting a new conversation, ask Claude to produce a summary of the current state: decisions made, work in progress, and open questions. Paste that summary at the start of the new conversation as context. This preserves thread continuity without carrying a degraded context window into the next session. Persist. For information that should be available across all future sessions, save it to Memory or update the Project knowledge base. Saving the right information at the right moment is more efficient than re-entering it repeatedly. A well-maintained Project with current knowledge base entries reduces the impact of individual session context limits.
## Ba cách ứng phó khi ngữ cảnh bị suy giảm

**Khởi tạo lại (Restart).** Bắt đầu một cuộc trò chuyện mới. Các chỉ dẫn cố định và kho tri thức của Project vẫn tự động được giữ nguyên, chỉ có luồng hội thoại cũ là không mang theo. Khởi tạo lại là lựa chọn đúng khi phiên hiện tại đã trôi lệch quá xa khó cứu vãn, hoặc khi bạn bắt đầu một tác vụ mới thực sự tách biệt trong cùng luồng công việc.

**Tóm tắt chuyển tiếp (Summarize).** Trước khi mở cuộc trò chuyện mới, hãy yêu cầu Claude tạo một bản tóm tắt trạng thái hiện tại: các quyết định đã chốt, phần việc đang làm dở và các câu hỏi còn mở. Dán bản tóm tắt đó vào đầu cuộc trò chuyện mới làm ngữ cảnh nền. Cách này giữ được mạch công việc liên tục mà không mang theo một context window đã bị suy giảm chất lượng sang phiên kế tiếp.

**Lưu trữ lâu dài (Persist).** Với những thông tin cần dùng cho mọi phiên làm việc trong tương lai, hãy lưu vào Memory hoặc cập nhật vào kho tri thức của Project. Lưu đúng thông tin vào đúng thời điểm hiệu quả hơn nhiều so với việc lặp đi lặp lại thao tác nhập thủ công. Một Project được bảo trì tốt với kho tri thức cập nhật sẽ giảm thiểu đáng kể tác động từ giới hạn ngữ cảnh của từng phiên đơn lẻ.

## Memory curation
## Chăm sóc và chọn lọc Memory

> **EN:**
> Memory serves best when it stays current. A memory entry that was accurate three months ago and has not been reviewed since can be actively misleading. Treat Memory like a working file. Review it on a regular cadence, delete entries that have expired, and update facts that have changed. The accuracy of stored memories matters more than the volume.

**VI:** Memory phát huy tốt nhất khi luôn được giữ mới. Một mục ghi nhớ từng đúng ba tháng trước nhưng chưa từng được xem lại có thể gây hiểu nhầm nghiêm trọng. Hãy coi Memory như một tệp tài liệu đang làm việc: rà soát định kỳ, xóa các mục đã hết hạn và cập nhật các dữ kiện đã thay đổi. Độ chính xác của thông tin lưu trữ quan trọng hơn số lượng.

## Usage limits
## Giới hạn sử dụng (Usage limits)

> **EN:**
> Claude's usage limits operate on more than one time window: a short rolling session window, plus weekly limits on paid plans that apply across models (with a separate weekly pool for the highest model tier). The specific windows and allowances vary by plan and change over time; verify current limits in the Help Center at publish. Extended sessions on higher-tier models may reach a limit before the work is complete. For intensive tasks, planning ahead is more efficient than working around an interrupted session: break large tasks into segments, save interim progress to the knowledge base, and restart from a summary rather than extending a single session indefinitely.

**VI:** Giới hạn sử dụng của Claude vận hành trên nhiều khung thời gian: một cửa sổ phiên trượt ngắn hạn, cộng thêm giới hạn theo tuần trên các gói trả phí áp dụng xuyên suốt các model (với một hạn mức tuần riêng cho cấp model cao nhất). Các khung thời gian và định mức cụ thể thay đổi theo gói dịch vụ và theo thời gian; hãy kiểm tra hạn mức hiện hành trong Help Center tại thời điểm sử dụng. Các phiên làm việc kéo dài trên các model cấp cao có thể chạm ngưỡng giới hạn trước khi công việc hoàn tất. Với những tác vụ nặng, lên kế hoạch trước luôn hiệu quả hơn việc xoay xở khi phiên bị ngắt giữa chừng: chia tác vụ lớn thành từng chặng, lưu tiến độ trung gian vào kho tri thức và khởi động lại từ bản tóm tắt thay vì kéo dài vô tận một phiên duy nhất.
