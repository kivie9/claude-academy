# 3.1 — The explore → plan → code → commit workflow
**Tiêu đề (VI):** Quy trình explore → plan → code → commit
- **Khóa học:** Claude Code 101 · **Chương 3:** Daily workflows
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/the-explore-plan-code-commit-workflow
- **Bản tiếng Anh nguyên gốc:** [`01-the-explore-plan-code-commit-workflow.en.md`](./01-the-explore-plan-code-commit-workflow.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Quick tip: If you find Claude keeps running into the same issues, ask it to save the solution to its CLAUDE.md file.

**Bản dịch ghi chú cập nhật (VI):** Mẹo nhỏ: Nếu bạn thấy Claude liên tục gặp lại cùng một lỗi, hãy yêu cầu Claude lưu cách xử lý vào file CLAUDE.md.

## Nội dung bài học (Song ngữ EN / VI)

### The Explore → Plan → Code → Commit Workflow
### Quy trình Explore → Plan → Code → Commit

> **EN:**
> If you take one thing away from this course, let it be this workflow:
> **Explore, Plan, Code, and Commit**. Without it, most people jump straight
> to asking Claude to write code — which means more course-correcting later
> on.

**VI:** Nếu có một điều bạn nên ghi nhớ nhất từ khóa học này, đó chính là quy trình:
**Explore, Plan, Code và Commit**. Nếu bỏ qua quy trình này, phần lớn mọi người sẽ yêu cầu Claude viết code ngay lập tức — dẫn đến việc phải điều chỉnh và sửa hướng đi nhiều hơn về sau.

## Explore and Plan
## Explore và Plan

> **EN:**
> The fastest way to handle these first two steps is with **Plan Mode**. In plan mode, Claude can't edit files. It reads files and runs shell commands to explore, gathering information about how it will tackle the implementation.

**VI:** Cách nhanh nhất để thực hiện hai bước đầu tiên này là dùng **Plan Mode**. Ở chế độ Plan mode, Claude không thể chỉnh sửa file. Nó chỉ đọc file và chạy các lệnh shell để khám phá, thu thập thông tin cho phương án triển khai.

> **EN:**
> To enter plan mode, press `Shift + Tab` until the status bar shows `plan mode on`. Then write a prompt like:

**VI:** Để vào Plan mode, bạn nhấn `Shift + Tab` cho đến khi thanh trạng thái hiển thị `plan mode on`. Sau đó, hãy viết một prompt như sau:

![Claude Code status bar showing plan mode on with shift+tab to cycle](https://academy.claude.com/assets/media/9305469e9745ad6ecb6feda6473590ffc03af937f35719fe8b3810086191ebf9.jpg)

> **EN:**
> I need to add WebP conversion to our image upload pipeline. Figure out where in the pipeline it should happen, whether we need new dependencies, and how to approach it.

**VI:** Tôi cần thêm tính năng chuyển đổi sang định dạng WebP vào pipeline tải ảnh lên của chúng ta. Hãy tìm hiểu xem bước này nên diễn ra ở đâu trong pipeline, chúng ta có cần thêm dependency mới nào không và nên tiếp cận triển khai như thế nào.

> **EN:**
> [Open in Claude Code](claude://code/new?q=I%20need%20to%20add%20WebP%20conversion%20to%20our%20image%20upload%20pipeline.%20Figure%20out%20where%20in%20the%20pipeline%20it%20should%20happen%2C%20whether%20we%20need%20new%20dependencies%2C%20and%20how%20to%20approach%20it.)

**VI:** [Mở trong Claude Code](claude://code/new?q=I%20need%20to%20add%20WebP%20conversion%20to%20our%20image%20upload%20pipeline.%20Figure%20out%20where%20in%20the%20pipeline%20it%20should%20happen%2C%20whether%20we%20need%20new%20dependencies%2C%20and%20how%20to%20approach%20it.)

> **EN:**
> Claude will read relevant files, run some web searches, and give you a plan of action. Review it and decide if it meets your criteria. If not, ask it to revise specific areas.

**VI:** Claude sẽ đọc các file liên quan, thực hiện một vài lượt tìm kiếm trên web và đưa ra cho bạn một kế hoạch hành động. Hãy xem xét kỹ và đánh giá xem kế hoạch đó có đáp ứng tiêu chí của bạn không. Nếu chưa, hãy yêu cầu Claude chỉnh sửa lại những phần cụ thể.

![Claude Code presenting the plan with options to approve, revise areas, or ask questions](https://academy.claude.com/assets/media/8c9aa778ca4deab716094a243d80ef4788460504f215bc3e6f279adc36cab8ae.jpg)

> **EN:**
> This is the best place to course-correct because it's before any code is written. You can also run the explore subagent without being in plan mode if you just want a general summary of your codebase without intending to make changes afterward.

**VI:** Đây là thời điểm tốt nhất để điều chỉnh hướng đi vì chưa có dòng code nào được viết ra. Bạn cũng có thể chạy subagent explore mà không cần vào Plan mode nếu chỉ muốn xem tóm tắt tổng quan về codebase của mình và chưa có ý định thực hiện thay đổi sau đó.

## Code
## Code

> **EN:**
> Once the plan looks good, select "approve" to accept it and let Claude work through the list items. Your permission mode determines how Claude proceeds: it can ask you at each step, auto-accept file edits, or run in auto mode with a background safety check screening most actions.

**VI:** Khi kế hoạch đã ổn, hãy chọn "approve" để chấp nhận và để Claude thực hiện lần lượt các đầu việc trong danh sách. Chế độ cấp quyền (permission mode) của bạn sẽ quyết định cách Claude tiến hành: nó có thể hỏi ý kiến bạn ở từng bước, tự động chấp nhận các chỉnh sửa file (Auto-accept), hoặc chạy ở chế độ Auto mode với một lớp kiểm tra an toàn chạy nền để sàng lọc phần lớn hành động.

> **EN:**
> Claude will do its best to troubleshoot before considering the plan "finished," but at times you'll need to step in. This is the benefit of working with Plan Mode — after execution, you also have the context of how you got to the results, which helps guide Claude's next decisions.

**VI:** Claude sẽ cố gắng hết sức để xử lý sự cố trước khi coi kế hoạch là "hoàn tất", nhưng đôi khi bạn vẫn cần can thiệp. Đây chính là lợi ích của việc làm việc với Plan Mode — sau khi thực thi, bạn cũng nắm được ngữ cảnh về cách Claude đi đến kết quả đó, giúp định hướng cho các quyết định tiếp theo của Claude.

> **EN:**
> A few tips to make the coding phase smoother:

**VI:** Một vài mẹo giúp giai đoạn viết code diễn ra mượt mà hơn:

> **EN:**
> - **Define a success criteria.** For Claude to be confident in its results, it needs to be clear on what "correct" looks like. Make this explicit when writing your plan.

**VI:** - **Xác định tiêu chí thành công.** Để Claude tự tin với kết quả của mình, nó cần hiểu rõ thế nào là "đúng". Hãy nêu rõ điều này ngay khi bạn xây dựng kế hoạch.

> **EN:**
> - **Add tools.** Tools that help Claude complete its goals remove a lot of back and forth. For example, if you're building web UIs, install the Claude in Chrome extension so Claude Code can control a browser tab and test the UI directly.

**VI:** - **Bổ sung công cụ.** Những công cụ hỗ trợ Claude hoàn thành mục tiêu sẽ giảm bớt rất nhiều công sức trao đổi qua lại. Ví dụ, nếu bạn đang xây dựng giao diện web (web UI), hãy cài đặt tiện ích mở rộng Claude in Chrome để Claude Code có thể điều khiển tab trình duyệt và kiểm thử trực tiếp giao diện.

![The Claude in Chrome extension page in the Chrome Web Store](https://academy.claude.com/assets/media/bf3b9eb343e3a61fbd3b6a12ad8f99f1ca989cc945977f386cc92771c4c516ff.jpg)

> **EN:**
> - **Include a test suite.** Give Claude a test suite it can continuously validate against. Claude can even write tests for you. Before handing this off, make sure the tests are a reliable source of truth to avoid false positives.

**VI:** - **Kèm theo bộ kiểm thử (test suite).** Hãy cung cấp cho Claude một bộ test để nó có thể liên tục đối chiếu và xác thực. Claude thậm chí có thể tự viết test giúp bạn. Trước khi giao việc này cho Claude, hãy đảm bảo các bài test là nguồn chuẩn xác đáng tin cậy để tránh kết quả dương tính giả (false positives).

> **EN:**
> **Quick tip:** If you find Claude keeps running into the same issues, ask it to save the solution to its CLAUDE.md file.

**VI:** **Mẹo nhỏ:** Nếu bạn thấy Claude liên tục gặp lại cùng một lỗi, hãy yêu cầu nó lưu cách xử lý vào file CLAUDE.md.

## Commit
## Commit

> **EN:**
> Once you've tested the changes yourself and are happy with the results, it's time to push your code. Before you commit, run a **subagent code reviewer** to look at your work. A subagent gets a fresh pair of eyes on the codebase — it doesn't carry the bias the main agent might have from the session.

**VI:** Sau khi bạn đã tự kiểm thử các thay đổi và hài lòng với kết quả, đã đến lúc push code của bạn. Trước khi commit, hãy chạy một **subagent code reviewer** để rà soát lại công việc. Một subagent sẽ nhìn nhận codebase với góc nhìn mới mẻ — không bị ảnh hưởng bởi định kiến mà agent chính có thể mang theo từ phiên làm việc.

![A code-reviewer subagent running in Claude Code, reading files and reviewing recent changes](https://academy.claude.com/assets/media/71eb4af72cb615f1a63b92a46be9b1a37518b35ea2592b1a12e0b8525b929ad5.jpg)

> **EN:**
> Then get Claude to generate a commit message in your style. Rinse and repeat.

**VI:** Sau đó, hãy để Claude tạo một commit message theo đúng phong cách của bạn. Cứ lặp lại quy trình này cho các lần tiếp theo.

## Recap
## Tóm tắt

> **EN:**
> To be effective with Claude Code, follow the Explore, Plan, Code, and Commit workflow:

**VI:** Để làm việc hiệu quả với Claude Code, hãy tuân thủ quy trình Explore, Plan, Code và Commit:

> **EN:**
> - **Explore** gives Claude the relevant context it needs for your project.

**VI:** - **Explore** cung cấp cho Claude ngữ cảnh liên quan mà nó cần cho dự án của bạn.

> **EN:**
> - **Plan** creates a plan of action that Claude uses to measure success.

**VI:** - **Plan** tạo ra một kế hoạch hành động để Claude dựa vào đó đánh giá mức độ thành công.

> **EN:**
> - **Code** is the back and forth between you and Claude before settling on the final outcome.

**VI:** - **Code** là quá trình phối hợp qua lại giữa bạn và Claude trước khi chốt lại kết quả cuối cùng.

> **EN:**
> - **Commit** helps you review and push your code so you can start on your next feature.

**VI:** - **Commit** giúp bạn rà soát và push code để sẵn sàng bắt tay vào tính năng tiếp theo.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** Correction: The video says to select approve. No option has that name. The words in brackets, at 1:12 and 1:18, correct what the video says.

**VI:** Đính chính: Trong video có nói chọn "approve", nhưng thực tế không có tùy chọn nào tên như vậy. Phần chữ nằm trong dấu ngoặc vuông ở mốc 1:12 và 1:18 dùng để đính chính lại nội dung trong video.

> **EN:** If you take one thing away from Claude Code, let it be this workflow. Explore, plan, code, and commit. Without this, most people jump straight to asking Claude to write code, which means more course correcting later on.

**VI:** Nếu có một điều bạn nên ghi nhớ nhất về Claude Code, hãy nhớ quy trình này: Explore, plan, code và commit. Nếu thiếu bước này, hầu hết mọi người sẽ nhảy thẳng vào việc yêu cầu Claude viết code, dẫn đến việc phải sửa sai và điều chỉnh hướng đi nhiều hơn về sau.

> **EN:** The fastest way to handle step one and two is with plan mode. With plan mode, Claude can't edit files. It just reads files to gather research on how to tackle its implementation. To enter plan mode, hit shift and tab until you see the plan mode under the text input. I need to add WebP conversion to our image upload pipeline. Figure out where in the pipeline it should happen, whether we need new dependencies and how to approach it. And Claude will read relevant files, do some web searches and give you a plan of action. Make sure you review it and determine if it meets your criteria. Otherwise, you can ask it to add on or revise some areas. Perfect. And this right here is the best place to course correct because it's before any code is written. You can also use Explore without being in plan mode by just asking Claude to explore your code base.

**VI:** Cách nhanh nhất để xử lý bước một và bước hai là dùng Plan mode. Với Plan mode, Claude không thể chỉnh sửa file. Nó chỉ đọc file để nghiên cứu cách thức triển khai. Để vào Plan mode, bạn nhấn Shift và Tab cho đến khi thấy chữ plan mode ngay bên dưới ô nhập văn bản. "Tôi cần thêm tính năng chuyển đổi WebP vào pipeline tải ảnh lên của chúng ta. Hãy tìm hiểu xem bước này nên diễn ra ở đâu trong pipeline, chúng ta có cần thêm dependency mới nào không và nên tiếp cận như thế nào." Và Claude sẽ đọc các file liên quan, tìm kiếm trên web rồi đưa cho bạn một kế hoạch hành động. Hãy nhớ xem xét lại và xác định xem kế hoạch đó có đáp ứng tiêu chí của bạn không. Nếu chưa, bạn có thể yêu cầu Claude bổ sung hoặc chỉnh sửa một số phần. Tuyệt vời. Và ngay tại đây chính là lúc tốt nhất để điều chỉnh hướng đi vì chưa có dòng code nào được viết ra. Bạn cũng có thể dùng tính năng Explore mà không cần vào Plan mode, chỉ bằng cách yêu cầu Claude khám phá codebase của bạn.

> **EN:** Now, once the plan looks good, you can select [one of the "Yes" options] to accept the plan and let Claude tackle all the list items it provided. [The option you pick has Claude ask before each edit, or run in auto mode, or auto-accept file edits if auto mode isn't available to you.] Claude will do its best to troubleshoot your codebase before considering the plan finished, but at times you'll need to course correct. This is the benefit of working with plan mode, because after the plan is finished, we also have the context of how it got to the results to help it guide its next decision.

**VI:** Bây giờ, khi kế hoạch đã ổn, bạn có thể chọn [một trong các tùy chọn "Yes"] để chấp nhận kế hoạch và để Claude xử lý toàn bộ các đầu việc đã liệt kê. [Tùy chọn bạn chọn sẽ thiết lập để Claude hỏi trước mỗi lần chỉnh sửa, hoặc chạy ở chế độ Auto mode, hoặc Auto-accept các chỉnh sửa file nếu bạn chưa có Auto mode.] Claude sẽ cố gắng hết sức để xử lý sự cố trong codebase của bạn trước khi coi kế hoạch là hoàn tất, nhưng đôi lúc bạn vẫn sẽ cần điều chỉnh lại hướng đi. Đây là lợi ích của việc dùng Plan mode, bởi sau khi hoàn thành kế hoạch, chúng ta cũng có đầy đủ ngữ cảnh về quá trình đi đến kết quả để tiếp tục định hướng cho quyết định tiếp theo của Claude.

> **EN:** In order for Claude to be confident in its results, it has to be clear on what it deems correct. When writing your plan, make this explicit. Adding tools that will help Claude complete its goals will remove a lot of back and forth. For example, if you're building web UIs, make sure you have the Claude in Chrome extension so that Claude Code can control a tab and test out the UI before deeming it finished. In your project, include a test suite that Claude can continuously validate on. Claude can even write tests for you. Before passing this off to Claude, make sure that the tests are a source of truth for you and your team to avoid any false positives. Quick tip, if you find Claude keeps running into these same issues, ask Claude to save the solution to its CLAUDE.md file.

**VI:** Để Claude có thể tự tin vào kết quả của mình, nó phải biết rõ thế nào là đúng. Khi viết kế hoạch, hãy nêu rõ điều này. Việc bổ sung các công cụ giúp Claude hoàn thành mục tiêu sẽ giảm bớt rất nhiều công sức trao đổi qua lại. Ví dụ, nếu bạn đang xây dựng web UI, hãy đảm bảo bạn đã cài tiện ích mở rộng Claude in Chrome để Claude Code có thể điều khiển một tab và kiểm thử giao diện trước khi đánh dấu hoàn thành. Trong dự án của bạn, hãy đưa vào một bộ kiểm thử (test suite) để Claude có thể liên tục xác thực. Claude thậm chí có thể tự viết test giúp bạn. Trước khi giao việc này cho Claude, hãy đảm bảo các bài test là nguồn chuẩn xác đáng tin cậy cho bạn và đội ngũ nhằm tránh các kết quả dương tính giả. Một mẹo nhỏ: nếu bạn thấy Claude cứ liên tục vướng vào cùng những lỗi tương tự, hãy yêu cầu Claude lưu cách giải quyết vào file CLAUDE.md của mình.

> **EN:** Now, once you have tested for yourself and are happy with the results, it's time to push your code. A tip before you commit, run a subagent code reviewer to look at your code. Then you get Claude to generate a commit message for you in your style. Rinse and repeat.

**VI:** Giờ thì sau khi bạn đã tự kiểm thử và hài lòng với kết quả, đã đến lúc push code. Một mẹo nhỏ trước khi commit là hãy chạy một subagent code reviewer để kiểm tra lại code của bạn. Sau đó, bạn nhờ Claude tạo một commit message theo phong cách của bạn. Cứ tiếp tục lặp lại quy trình như vậy.

> **EN:** If you want to be effective with Claude Code, follow the explore, plan, code, and commit workflow. Exploration will give the relevant context Claude needs for your project. Plan will create a plan of action that Claude will use to determine if they are successful. Code is the back and forth that you and Claude do before settling on the final outcomes of the plan. Commit helps you review and push your code so you can start on your next feature.

**VI:** Nếu bạn muốn làm việc hiệu quả với Claude Code, hãy tuân theo quy trình explore, plan, code và commit. Bước khám phá (Explore) sẽ cung cấp ngữ cảnh liên quan mà Claude cần cho dự án của bạn. Bước lập kế hoạch (Plan) sẽ tạo ra một kế hoạch hành động để Claude dựa vào đó đánh giá xem mình đã hoàn thành tốt hay chưa. Bước viết code (Code) là quá trình phối hợp qua lại giữa bạn và Claude trước khi chốt lại kết quả cuối cùng của kế hoạch. Bước commit (Commit) giúp bạn rà soát và push code để có thể bắt đầu triển khai tính năng tiếp theo.
