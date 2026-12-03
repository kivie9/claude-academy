# 2.3 — Put recurring work on a schedule
**Tiêu đề (VI):** Lên lịch cho công việc định kỳ
- **Khóa học:** Introduction to Claude Tag · **Chương 2:** Shape how Claude works in your channels
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/put-recurring-work-on-a-schedule
- **Bản tiếng Anh nguyên gốc:** [`03-put-recurring-work-on-a-schedule.en.md`](./03-put-recurring-work-on-a-schedule.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Some work should happen continuously, on a schedule you choose, without you having to ask each time. This may look like a weekly report built from your team's tools, or a daily check that posts only when something needs attention.

**VI:** Một số công việc cần diễn ra liên tục theo lịch trình bạn chọn mà không cần bạn phải yêu cầu mỗi lần. Đó có thể là báo cáo hằng tuần được tổng hợp từ các công cụ của nhóm, hoặc lượt kiểm tra hằng ngày chỉ đăng thông báo khi có vấn đề cần chú ý.

> **EN:**
> Claude can [run recurring work as routines](https://claude.com/docs/claude-tag/users/proactivity): tell it once what the work is and when to run it, and instead of waiting for a mention it runs on that schedule and posts the results in the channel.

**VI:** Claude có thể [chạy các công việc định kỳ dưới dạng routine](https://claude.com/docs/claude-tag/users/proactivity) (tác vụ tự động lặp lại): bạn chỉ cần hướng dẫn một lần về nội dung công việc và thời điểm thực hiện; thay vì chờ được nhắc tên, Claude sẽ tự động chạy theo đúng lịch và đăng kết quả vào kênh.

> **EN:**
> Types of [routines](https://claude.com/docs/claude-tag/users/proactivity):

**VI:** Các loại [routine](https://claude.com/docs/claude-tag/users/proactivity):

> **EN:**
> - **Weekly or daily reports:** A status digest, a summary of decisions made, a list of what's blocked or waiting.

**VI:** - **Báo cáo hằng tuần hoặc hằng ngày:** Bản tóm tắt trạng thái, tổng hợp các quyết định đã đưa ra, danh sách các đầu việc đang bị chặn hoặc đang chờ xử lý.

> **EN:**
> - **Continuous monitoring:** [Watch a channel](https://claude.com/docs/claude-tag/users/proactivity#watch-channels) or repository for specific changes. When Claude finds something, it posts an alert or summary here.

**VI:** - **Giám sát liên tục:** [Theo dõi một kênh](https://claude.com/docs/claude-tag/users/proactivity#watch-channels) hoặc repository để phát hiện các thay đổi cụ thể. Khi tìm thấy thông tin phù hợp, Claude sẽ đăng cảnh báo hoặc bản tóm tắt tại đây.

> **EN:**
> - **Regular checks:** Review what's pending, flag anything overdue or at risk, surface patterns that matter.

**VI:** - **Kiểm tra định kỳ:** Rà soát các đầu việc tồn đọng, gắn cờ những mục quá hạn hoặc có rủi ro, và chỉ ra các xu hướng đáng chú ý.

> **EN:**
> Instead of needing to tag Claude for the same task every week, you set it up once and it runs without you. Claude can keep watch in the channels and tools no one on the team has time to check.

**VI:** Thay vì phải tag Claude cho cùng một tác vụ mỗi tuần, bạn chỉ cần thiết lập một lần để công việc tự vận hành mà không cần bạn can thiệp. Claude có thể theo dõi giúp bạn ở những kênh và công cụ mà không ai trong nhóm có thời gian kiểm tra.

## How to set one up
## Cách thiết lập một routine

> **EN:**
> Write one message that says what Claude should read, what to look for, what to post, and when. A routine runs with the tools connected to the channel, so it can compare sources and post only what needs someone's attention:

**VI:** Hãy viết một tin nhắn nêu rõ Claude cần đọc gì, tìm kiếm điều gì, đăng nội dung nào và vào lúc nào. Routine hoạt động với các công cụ đã kết nối với kênh, nên có thể đối chiếu nhiều nguồn và chỉ đăng những gì cần có người xử lý:

> **EN:**
> @Claude every weekday at 9am, compare the onboarding tracker with what was said in this channel yesterday, and post only what needs attention: anything overdue, and anything the thread says has slipped that the tracker still shows on time. Name the owner, link the message, and suggest a next step. If nothing needs attention, post nothing.

**VI:** @Claude vào 9 giờ sáng các ngày trong tuần, hãy đối chiếu bảng theo dõi onboarding với những gì đã trao đổi trong kênh này ngày hôm qua, và chỉ đăng những mục cần chú ý: mọi việc quá hạn và bất kỳ việc nào được báo trễ trong thread nhưng trên bảng theo dõi vẫn hiển thị là đúng hạn. Nêu tên người phụ trách, gắn link tới tin nhắn liên quan và đề xuất bước tiếp theo. Nếu không có gì cần chú ý thì không đăng gì cả.

> **EN:**
> Copy prompt

**VI:** Sao chép prompt

> **EN:**
> On a quiet day this routine posts nothing, so a post from it always means there is something to look at.

**VI:** Vào những ngày không có biến động, routine này sẽ không đăng gì, nhờ vậy mỗi bài đăng từ nó luôn đồng nghĩa với việc có vấn đề cần xem xét.

> **EN:**
> When the first result arrives, tag Claude in that thread with what you want different, and ask it to apply the change to future runs. Treat that first post as a draft: a little shaping early keeps the routine useful and worth reading rather than one more message the channel scrolls past.

**VI:** Khi kết quả đầu tiên xuất hiện, hãy tag Claude ngay trong thread đó để nêu những điểm bạn muốn điều chỉnh và yêu cầu áp dụng thay đổi cho các lần chạy sau. Hãy xem bài đăng đầu tiên như một bản nháp: tinh chỉnh một chút từ sớm sẽ giúp routine luôn hữu ích và đáng đọc, thay vì trở thành một tin nhắn thừa bị mọi người lướt qua.

## Check or change what is scheduled
## Kiểm tra hoặc thay đổi lịch trình đã đặt

> **EN:**
> Routines belong to the channel. Each one posts there for everyone to see, and anyone in the channel can list or change them:

**VI:** Các routine thuộc về kênh. Mỗi routine sẽ đăng kết quả tại đó để mọi người cùng thấy, và bất kỳ ai trong kênh cũng có thể xem danh sách hoặc chỉnh sửa chúng:

> **EN:**
> - **List:** ask `@Claude what routines do you have set up in this channel?` or send [@Claude !scheduled](https://claude.com/docs/claude-tag/users/commands#list-the-routines-in-a-channel).

**VI:** - **Xem danh sách:** hỏi `@Claude what routines do you have set up in this channel?` hoặc gửi lệnh [@Claude !scheduled](https://claude.com/docs/claude-tag/users/commands#list-the-routines-in-a-channel).

> **EN:**
> - **Change or pause:** describe the change, such as "pause the Monday digest until I say I'm back."

**VI:** - **Thay đổi hoặc tạm dừng:** mô tả thay đổi bạn muốn, chẳng hạn như "tạm dừng bản tổng hợp thứ Hai cho đến khi tôi báo quay lại."

> **EN:**
> - **Stop:** name the routine, such as "stop the Friday status."

**VI:** - **Dừng hẳn:** nêu tên routine, chẳng hạn như "dừng báo cáo trạng thái thứ Sáu."

> **EN:**
> A routine [keeps running even if the person who set it up leaves](https://claude.com/docs/claude-tag/users/proactivity#manage-standing-work) the channel or the organization, and anyone still in the channel can pause or stop it.

**VI:** Một routine [vẫn tiếp tục chạy ngay cả khi người thiết lập rời khỏi](https://claude.com/docs/claude-tag/users/proactivity#manage-standing-work) kênh hoặc tổ chức, và bất kỳ ai còn trong kênh đều có thể tạm dừng hoặc dừng hẳn routine đó.

## Practice
## Thực hành

> **EN:**
> Set up a scheduled job

**VI:** Thiết lập một tác vụ theo lịch

> **EN:**
> Sam wrote this to set up a morning post for the team. Claude can fill gaps on its own, but a few things are worth spelling out so the job runs the team’s way rather than Claude’s best guess. Which of these does the message tell Claude, and which does it leave to Claude?

**VI:** Sam đã viết tin nhắn dưới đây để thiết lập bài đăng buổi sáng cho nhóm. Claude có thể tự suy luận những phần còn thiếu, nhưng một số chi tiết vẫn nên được nêu rõ để tác vụ chạy theo đúng cách của nhóm thay vì dựa vào phỏng đoán của Claude. Trong các yếu tố dưới đây, yếu tố nào đã được nêu trong tin nhắn và yếu tố nào đang để Claude tự quyết định?

> **EN:**
> SSam@Claude every weekday at 8am, check the ticket queue and the on-call schedule, and post who should pick up what’s overdue, with links.

**VI:** SSam@Claude vào 8 giờ sáng các ngày trong tuần, hãy kiểm tra hàng đợi ticket và lịch trực on-call, rồi đăng xem ai nên nhận xử lý các mục quá hạn, kèm theo link.

> **EN:**
> - Tell Claude when to run it Included Not included

**VI:** - Cho Claude biết khi nào cần chạy Đã bao gồm Chưa bao gồm

> **EN:**
> - Tell Claude where to look Included Not included

**VI:** - Cho Claude biết cần kiểm tra ở đâu Đã bao gồm Chưa bao gồm

> **EN:**
> - Tell Claude how to decide what counts Included Not included

**VI:** - Cho Claude biết cách xác định những mục được tính Đã bao gồm Chưa bao gồm

> **EN:**
> - Tell Claude what to post Included Not included

**VI:** - Cho Claude biết cần đăng nội dung gì Đã bao gồm Chưa bao gồm

> **EN:**
> - Tell Claude what to do in the edge cases Included Not included
> Check

**VI:** - Cho Claude biết cần làm gì trong các trường hợp ngoại lệ Đã bao gồm Chưa bao gồm
Kiểm tra

## Try it
## Thử thực hành

### Put one small task on a schedule
### Lên lịch cho một tác vụ nhỏ

> **EN:**
> In your workspace · 5 minutes

**VI:** Trong workspace của bạn · 5 phút

> **EN:**
> - Pick something small you ask for every week.

**VI:** - Chọn một việc nhỏ mà bạn vẫn thường yêu cầu hằng tuần.

> **EN:**
> - Send it in one message: what to read, what to post, when (day and time), the [format](https://claude.com/docs/claude-tag/users/good-habits#specify-the-output-format-for-anything-recurring), and what to do when there is nothing to report.

**VI:** - Gửi yêu cầu trong một tin nhắn duy nhất: cần đọc gì, cần đăng gì, vào lúc nào (ngày và giờ), [định dạng](https://claude.com/docs/claude-tag/users/good-habits#specify-the-output-format-for-anything-recurring) kết quả, và cần làm gì khi không có gì để báo cáo.

> **EN:**
> - Ask `@Claude what routines do you have set up in this channel?` to confirm.

**VI:** - Hỏi `@Claude what routines do you have set up in this channel?` để xác nhận.

> **EN:**
> - When the first post lands, tag Claude in its thread with one change.

**VI:** - Khi bài đăng đầu tiên xuất hiện, hãy tag Claude trong thread của bài đăng đó kèm một yêu cầu chỉnh sửa.

> **EN:**
> **Done when:** the routine list shows what you meant, and the first post's thread has your change.

**VI:** **Hoàn thành khi:** danh sách routine hiển thị đúng nội dung bạn muốn, và thread của bài đăng đầu tiên đã ghi nhận chỉnh sửa của bạn.

## Before you move on
## Trước khi chuyển sang phần tiếp theo

> **EN:**
> **Key takeaway:** work that recurs can run without anyone asking.

**VI:** **Điểm cốt lõi:** công việc lặp lại theo chu kỳ có thể tự chạy mà không cần ai nhắc.

> **EN:**
> **After practicing:** You will have one routine listed in a channel, with its first post adjusted from the thread.

**VI:** **Sau khi thực hành:** Bạn sẽ có một routine được liệt kê trong kênh, với bài đăng đầu tiên đã được tinh chỉnh ngay từ thread.
