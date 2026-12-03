# 3.3 — Code review
**Tiêu đề (VI):** Đánh giá code
- **Khóa học:** Claude Code 101 · **Chương 3:** Daily workflows
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/code-review
- **Bản tiếng Anh nguyên gốc:** [`03-code-review.en.md`](./03-code-review.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Read more Nothing shows up in /diff?
> /diff and /code-review read from git, the version-control tool most projects use. So your project needs to be in a git repository. This course doesn't teach git itself.
> If your project isn't in git yet, ask Claude to set it up and make a first commit before your next task. For the change in front of you, ask for a review in plain words.
> If you use another version control system, read the change in your own tool. Then ask Claude in plain words to review the files it touched. /rewind still works because Claude tracks its own edits.
> Read more Want a lighter or a deeper review?
> Add an effort level to the command. /code-review low reports only the findings it's most sure of, so you see fewer false alarms. /code-review high casts a wider net, so it may include findings it's less sure of. Later reviews reuse the last level you typed.
> Read more Is this the same as Claude Code Review?
> No. Claude Code Review is a separate product for teams. An Owner of your Claude organization turns it on for a GitHub repository, and it posts findings on pull requests. Nothing in this lesson needs it.

**Bản dịch ghi chú cập nhật (VI):** Xem thêm: Không thấy gì hiển thị trong /diff?
/diff và /code-review đọc dữ liệu từ git — công cụ quản lý phiên bản được hầu hết các dự án sử dụng. Vì vậy, dự án của bạn cần nằm trong một git repository. Khóa học này không dạy về git.
Nếu dự án của bạn chưa dùng git, hãy nhờ Claude thiết lập git và tạo commit đầu tiên trước tác vụ tiếp theo. Với những thay đổi hiện có trước mắt, hãy yêu cầu review bằng ngôn ngữ tự nhiên.
Nếu bạn sử dụng một hệ thống quản lý phiên bản khác, hãy tự xem các thay đổi bằng công cụ của hệ thống đó. Sau đó, hãy yêu cầu Claude bằng ngôn ngữ tự nhiên review các file mà Claude đã chỉnh sửa. Lệnh /rewind vẫn hoạt động bình thường vì Claude tự theo dõi các chỉnh sửa của chính mình.

Xem thêm: Muốn review nhẹ nhàng hơn hay kỹ lưỡng hơn?
Hãy thêm mức độ nỗ lực (effort level) vào câu lệnh. /code-review low chỉ báo cáo những phát hiện có độ chắc chắn cao nhất, giúp bạn ít gặp phải các cảnh báo nhầm hơn. /code-review high sẽ quét rộng hơn, nên có thể bao gồm cả những phát hiện ít chắc chắn hơn. Các lần review sau sẽ dùng lại mức độ cuối cùng mà bạn đã nhập.

Xem thêm: Tính năng này có giống với Claude Code Review không?
Không. Claude Code Review là một sản phẩm riêng biệt dành cho đội nhóm. Chủ sở hữu (Owner) của tổ chức Claude sẽ bật tính năng này cho một GitHub repository, và nó sẽ tự động đăng các phát hiện lên pull request. Bài học này không yêu cầu bạn phải dùng tính năng đó.

## Nội dung bài học (Song ngữ EN / VI)

### Code Review
### Đánh giá code (Code Review)

> **EN:**
> When you give Claude Code a task to complete in your codebase, Claude will often report back in a succinct way. Underneath the description of what Claude changed, there can be a variety of files that were changed (from small to major changes). Oftentimes, the session that wrote the code changes themselves (and explained them) is not the highest-quality judge of those changes. It's a good practice to give every change a look yourself before you keep it, and then have Claude review it again from a clean context, without this session's history.

**VI:** Khi bạn giao cho Claude Code một tác vụ trong codebase, Claude thường sẽ báo cáo lại kết quả một cách ngắn gọn. Bên dưới phần mô tả những gì Claude đã sửa, có thể có rất nhiều file đã bị thay đổi (từ các chỉnh sửa nhỏ đến các thay đổi lớn). Thông thường, chính phiên làm việc (session) đã viết ra các đoạn code đó (và giải thích về chúng) lại không phải là người đánh giá khách quan và chất lượng nhất. Một thói quen tốt là bạn nên tự xem qua mọi thay đổi trước khi giữ lại, sau đó để Claude review lại một lần nữa từ một ngữ cảnh (context) sạch, không chứa lịch sử của phiên làm việc hiện tại.

## Review the actual changes
## Xem xét các thay đổi thực tế

> **EN:**
> A diff is the before-and-after of a change: the lines removed and the lines added, file by file. The `/diff` command opens an interactive viewer of your uncommitted changes in that form, and it can also show what each of Claude's turns changed. Use the up and down arrows to move between files and `Enter` to open one.

**VI:** Diff là bản so sánh trước và sau của một thay đổi: hiển thị từng dòng bị xóa và từng dòng được thêm vào theo từng file. Lệnh `/diff` mở ra trình xem tương tác cho các thay đổi chưa được commit của bạn dưới dạng đó, đồng thời cũng có thể hiển thị những gì từng lượt phản hồi của Claude đã thay đổi. Dùng phím mũi tên lên và xuống để di chuyển giữa các file và nhấn `Enter` để mở xem.

> **EN:**
> `/diff`

**VI:** `/diff`

> **EN:**
> Nothing shows up in /diff?

**VI:** Không thấy gì hiển thị trong /diff?

> **EN:**
> `/diff` and `/code-review` read git's record of what changed, so your project needs to be in a git repository. Git is the version-control tool most projects already use, and the Commit step in the Explore → Plan → Code → Commit lesson relies on it. This course doesn't teach git itself. If your project isn't in git yet, ask Claude to set it up and make a first commit before your next task. From that point on, every change shows up in both commands. For the change in front of you right now, ask for a review in plain words (below). On a different version control system, `/diff` and `/code-review` won't see your changes, but the rest still applies: read the change in your own tool, ask Claude in plain words to review the files Claude touched, and `/rewind` still works because Claude tracks its own edits.

**VI:** `/diff` và `/code-review` đọc dữ liệu ghi nhận thay đổi từ git, vì vậy dự án của bạn cần nằm trong một git repository. Git là công cụ quản lý phiên bản mà hầu hết các dự án đều đang sử dụng, và bước Commit trong bài học Explore → Plan → Code → Commit cũng dựa vào nó. Khóa học này không dạy về git. Nếu dự án của bạn chưa dùng git, hãy nhờ Claude thiết lập git và tạo commit đầu tiên trước khi bắt đầu tác vụ tiếp theo. Từ thời điểm đó trở đi, mọi thay đổi sẽ hiển thị trong cả hai lệnh. Với thay đổi đang có trước mắt ngay lúc này, hãy yêu cầu review bằng ngôn ngữ tự nhiên (như bên dưới). Nếu dùng một hệ thống quản lý phiên bản khác, `/diff` và `/code-review` sẽ không nhìn thấy các thay đổi của bạn, nhưng phần còn lại vẫn áp dụng được: hãy xem thay đổi bằng công cụ của bạn, yêu cầu Claude bằng ngôn ngữ tự nhiên review các file mà Claude đã chạm tới, và `/rewind` vẫn hoạt động vì Claude tự theo dõi các chỉnh sửa của chính mình.

> **EN:**
> The most important things that deserve a second look every time are:

**VI:** Những điểm quan trọng nhất luôn cần kiểm tra kỹ lại mỗi lần là:

> **EN:**
> - **Changes you didn't ask for.** A config value that was edited while Claude was in the file or a rewritten helper method that you didn't mention.

**VI:** - **Những thay đổi bạn không hề yêu cầu.** Một giá trị cấu hình bị chỉnh sửa khi Claude mở file đó, hoặc một hàm hỗ trợ (helper method) bị viết lại dù bạn không đề cập tới.

> **EN:**
> - **Tests that got weaker.** If the project you're working in contains tests, identify any that were skipped, deleted, or loosened until they passed.

**VI:** - **Các bài test bị làm yếu đi.** Nếu dự án bạn đang làm có chứa các bài test, hãy rà soát xem có bài test nào bị bỏ qua (skip), bị xóa, hoặc bị nới lỏng điều kiện kiểm tra chỉ để chạy qua hay không.

> **EN:**
> - **New packages and hard-coded values.** A dependency that was added for only one function, a URL or a key written straight into the code.

**VI:** - **Các package mới và giá trị hard-code.** Một thư viện phụ thuộc (dependency) được cài thêm chỉ để phục vụ cho một hàm duy nhất, hoặc một URL hay khóa (key) bị viết cứng trực tiếp vào trong code.

> **EN:**
> If the whole change is wrong, run `/rewind` (or press `Esc` twice on an empty prompt), pick the prompt that produced it, and choose **Restore code and conversation**. One limit worth knowing: files changed by shell commands Claude ran, such as a package install, aren't rolled back.

**VI:** Nếu toàn bộ thay đổi đều sai, hãy chạy `/rewind` (hoặc nhấn `Esc` hai lần khi ô nhập prompt đang trống), chọn prompt đã tạo ra thay đổi đó, rồi chọn **Restore code and conversation**. Có một giới hạn bạn nên biết: những file bị thay đổi bởi các lệnh shell mà Claude đã chạy, chẳng hạn như lệnh cài đặt package, sẽ không được hoàn tác.

> **EN:**
> The exercise below uses a small signup-form task: Claude's summary on top, the eight files Claude touched underneath.

**VI:** Bài tập dưới đây sử dụng một tác vụ nhỏ về biểu mẫu đăng ký (signup form): phần tóm tắt của Claude nằm ở trên, tám file mà Claude đã chỉnh sửa nằm ở bên dưới.

> **EN:**
> Compare Claude's summary with the diff

**VI:** So sánh tóm tắt của Claude với diff

> **EN:**
> 0 of 3 found

**VI:** Đã tìm thấy 0/3

> **EN:**
> Claude completed the task and provided the summary response. Everything in it is true. Now compare it with the files that changed.

**VI:** Claude đã hoàn thành tác vụ và cung cấp phần tóm tắt phản hồi. Mọi thông tin trong đó đều chính xác. Bây giờ hãy so sánh nó với các file đã thay đổi.

> **EN:**
> - 1Read Claude's summary

**VI:** - 1. Đọc tóm tắt của Claude

> **EN:**
> - 2Expand each file diff to see what changed in it

**VI:** - 2. Mở rộng diff của từng file để xem những gì đã thay đổi

> **EN:**
> - 3Flag the three files that probably deserve a second look

**VI:** - 3. Đánh dấu (Flag) ba file có khả năng cần kiểm tra kỹ lại

> **EN:**
> Claude's summary

**VI:** Tóm tắt của Claude

> **EN:**
> >Add input validation to the signup form: check the email format and require passwords of at least 8 characters, with inline error messages.

**VI:** >Thêm kiểm tra đầu vào (input validation) cho biểu mẫu đăng ký: kiểm tra định dạng email và yêu cầu mật khẩu dài tối thiểu 8 ký tự, kèm thông báo lỗi hiển thị ngay bên dưới trường nhập.

> **EN:**
> Added input validation to the signup form.

**VI:** Đã thêm kiểm tra đầu vào cho biểu mẫu đăng ký.

> **EN:**
> - -Email format and password length are checked before submit

**VI:** - -Định dạng email và độ dài mật khẩu được kiểm tra trước khi gửi (submit)

> **EN:**
> - -Inline error messages appear under each field

**VI:** - -Thông báo lỗi hiển thị trực tiếp bên dưới mỗi trường

> **EN:**
> - -All tests pass

**VI:** - -Tất cả các bài test đều vượt qua (pass)

> **EN:**
> File changes: 8 files

**VI:** Thay đổi trên file: 8 file

> **EN:**
> src/components/SignupForm.tsx+34−6Flag

**VI:** src/components/SignupForm.tsx+34−6Đánh dấu

> **EN:**
> src/lib/validate.tsnew file+14Flag

**VI:** src/lib/validate.tsfile mới+14Đánh dấu

> **EN:**
> src/lib/validate.test.tsnew file+31Flag

**VI:** src/lib/validate.test.tsfile mới+31Đánh dấu

> **EN:**
> src/components/SignupForm.test.tsx+2−8Flag

**VI:** src/components/SignupForm.test.tsx+2−8Đánh dấu

> **EN:**
> src/styles/form.css+9Flag

**VI:** src/styles/form.css+9Đánh dấu

> **EN:**
> package.json+1Flag

**VI:** package.json+1Đánh dấu

> **EN:**
> package-lock.json+14Flag

**VI:** package-lock.json+14Đánh dấu

> **EN:**
> src/config.ts+2−1Flag

**VI:** src/config.ts+2−1Đánh dấu

## Ask for a second opinion
## Nhờ một góc nhìn đánh giá thứ hai

> **EN:**
> The Explore → Plan → Code → Commit lesson said to have a second reviewer on a change before you commit it. A long session carries everything it has read and decided. That's the context you learned to manage in the previous lesson, and it's exactly the history you don't want in a reviewer. `/code-review` is that second reviewer: it reviews the change in a clean context, with none of your session's history, and reports what it finds. It edits nothing unless you ask it to.

**VI:** Bài học Explore → Plan → Code → Commit đã nhắc rằng bạn nên có người review thứ hai kiểm tra các thay đổi trước khi commit. Một phiên làm việc dài mang theo toàn bộ mọi thứ nó đã đọc và quyết định. Đó chính là context mà bạn đã học cách quản lý ở bài trước — và cũng chính là lịch sử bạn không muốn người review mang theo. `/code-review` đóng vai trò người review thứ hai đó: nó kiểm tra thay đổi trong một ngữ cảnh sạch, hoàn toàn không có lịch sử của phiên làm việc hiện tại, rồi báo cáo lại những gì tìm được. Nó không chỉnh sửa bất cứ thứ gì trừ khi bạn yêu cầu.

> **EN:**
> `/code-review`

**VI:** `/code-review`

> **EN:**
> The review runs in the background, anywhere from seconds to a few minutes, and counts against your usage like any other task, so save it for changes that deserve a second look. The findings arrive in your conversation when it finishes. You can also ask in plain words, and Claude can start the same review from the request. If Claude answers inline instead of starting a review, run the command yourself.

**VI:** Quá trình review chạy ở chế độ nền, kéo dài từ vài giây đến vài phút và được tính vào hạn mức sử dụng của bạn như mọi tác vụ khác, vì vậy hãy dành nó cho những thay đổi thực sự cần kiểm tra kỹ lại. Các phát hiện sẽ được gửi vào cuộc hội thoại khi hoàn tất. Bạn cũng có thể yêu cầu bằng ngôn ngữ tự nhiên, và Claude có thể kích hoạt cùng quy trình review đó từ yêu cầu của bạn. Nếu Claude trả lời trực tiếp ngay trong luồng chat thay vì chạy phiên review, hãy tự chạy lệnh đó.

> **EN:**
> Review the changes you just made. Report problems; don't fix anything yet.

**VI:** Hãy review những thay đổi bạn vừa thực hiện. Báo cáo các vấn đề tìm thấy; khoan sửa gì vội.

> **EN:**
> Want a lighter or a deeper review?

**VI:** Muốn review nhẹ nhàng hơn hay kỹ lưỡng hơn?

> **EN:**
> Add an effort level to the command. `/code-review low` reports only the findings it's most confident about, so you see fewer false alarms. `/code-review high` casts a wider net and may include findings it's less sure of. The level you type is remembered for later reviews until you type a different one.

**VI:** Hãy thêm mức độ nỗ lực (effort level) vào câu lệnh. `/code-review low` chỉ báo cáo những phát hiện có độ tin cậy cao nhất, giúp bạn thấy ít cảnh báo nhầm hơn. `/code-review high` sẽ quét rộng hơn và có thể bao gồm cả những phát hiện ít chắc chắn hơn. Mức độ bạn nhập sẽ được ghi nhớ cho các lần review sau cho đến khi bạn nhập một mức khác.

> **EN:**
> For the signup-form change, the review came back with four findings:

**VI:** Với thay đổi trên biểu mẫu đăng ký, phiên review trả về bốn phát hiện sau:

> **EN:**
> >/code-review

**VI:** >/code-review

> **EN:**
> Reviewed 8 changed files. 4 findings:

**VI:** Đã review 8 file thay đổi. 4 phát hiện:

> **EN:**
> - 1.src/components/SignupForm.test.tsx:18[correctness]

**VI:** - 1.src/components/SignupForm.test.tsx:18[tính đúng đắn]

> **EN:**
> A test was skipped and an assertion weakened; a form that submits empty values would still pass.

**VI:** Một bài test đã bị bỏ qua (skip) và một điều kiện kiểm tra (assertion) bị làm yếu đi; biểu mẫu gửi dữ liệu rỗng vẫn sẽ vượt qua bài test.

> **EN:**
> - 2.src/lib/validate.ts:4[correctness]

**VI:** - 2.src/lib/validate.ts:4[tính đúng đắn]

> **EN:**
> isValidEmail doesn't trim leading or trailing spaces, so an address pasted with a stray space is rejected.

**VI:** isValidEmail không cắt khoảng trắng ở đầu hoặc cuối chuỗi, nên một địa chỉ email được dán kèm khoảng trắng thừa sẽ bị từ chối.

> **EN:**
> - 3.src/config.ts:1[correctness]

**VI:** - 3.src/config.ts:1[tính đúng đắn]

> **EN:**
> API_URL is hard-coded to localhost:3000; a production build would send signups to a development address.

**VI:** API_URL đang bị viết cứng (hard-code) thành localhost:3000; bản build production sẽ gửi các lượt đăng ký về địa chỉ môi trường phát triển.

> **EN:**
> - 4.src/styles/form.css:1[style]

**VI:** - 4.src/styles/form.css:1[style]

> **EN:**
> Error text uses a hex color instead of the project's --color-danger variable.

**VI:** Chữ thông báo lỗi đang dùng mã màu hex thay vì biến --color-danger của dự án.

## Decide what to do with each finding
## Quyết định hướng xử lý cho từng phát hiện

> **EN:**
> Sort each finding into one of three piles:

**VI:** Hãy phân loại mỗi phát hiện vào một trong ba nhóm sau:

> **EN:**
> - **Fix now.** This is a real problem, it matters, and it must be fixed.

**VI:** - **Sửa ngay.** Đây là một vấn đề thực sự, có ảnh hưởng quan trọng và bắt buộc phải sửa.

> **EN:**
> - **Ask why.** This is the pile for findings you can't quite verify or that seem off. It's possible for reviewers that are reading code changes cold to also miss things.

**VI:** - **Hỏi tại sao.** Đây là nhóm dành cho những phát hiện bạn chưa thể xác minh chắc chắn hoặc thấy có vẻ sai sai. Người review khi đọc các thay đổi code từ đầu (không có ngữ cảnh trước đó) đôi khi cũng có thể bỏ sót chi tiết.

> **EN:**
> - **Leave it.** This is a real problem but small or inconsequential. These can often be batched into a group of fixes that you'll cover in one future session.

**VI:** - **Để sau.** Đây là vấn đề có thật nhưng nhỏ hoặc không gây ảnh hưởng đáng kể. Bạn thường có thể gom những lỗi này lại để xử lý cùng lúc trong một phiên làm việc sau.

> **EN:**
> To ask why, quote the finding back to Claude and ask Claude to check again. For the second finding above, you would type:

**VI:** Để hỏi tại sao, hãy trích dẫn lại phát hiện đó cho Claude và yêu cầu Claude kiểm tra lại. Với phát hiện thứ hai ở trên, bạn có thể nhập:

> **EN:**
> You reported that isValidEmail doesn't trim spaces, but line 4 calls trim(). Check again and tell me whether the finding stands.

**VI:** Bạn báo cáo rằng isValidEmail không cắt khoảng trắng, nhưng dòng 4 có gọi trim(). Hãy kiểm tra lại và cho tôi biết phát hiện này có còn đúng không.

> **EN:**
> Whenever you ask for a fix, it's good to ask for evidence with it:

**VI:** Bất cứ khi nào bạn yêu cầu sửa lỗi, bạn cũng nên yêu cầu kèm theo bằng chứng kiểm chứng:

> **EN:**
> Fix the first finding: don't skip the empty-email test and restore the original assertion. Then run the tests and show me the output.

**VI:** Hãy sửa phát hiện đầu tiên: đừng bỏ qua bài test kiểm tra email rỗng và hãy khôi phục lại điều kiện kiểm tra ban đầu. Sau đó chạy các bài test và cho tôi xem kết quả đầu ra.

> **EN:**
> If a fix eventually grows into a large change of its own, run the review again.

**VI:** Nếu một bản sửa lỗi dần phình to thành một thay đổi lớn, hãy chạy lại lệnh review một lần nữa.

## When it pays off to review things more closely
## Khi nào nên đầu tư review kỹ hơn

> **EN:**
> A simple, one-line change often needs a quick glance at the diff and nothing else. You should use a human review and a Claude review when a change is bigger than you could hold in your head, when it touches something sensitive or does something destructive, and before you hand the work to a teammate.

**VI:** Một thay đổi đơn giản chỉ một dòng thường chỉ cần liếc nhanh qua diff là đủ. Bạn nên kết hợp cả bạn tự review lẫn nhờ Claude review khi thay đổi quá lớn đến mức bạn không thể nắm hết trong đầu, khi nó đụng chạm đến phần nhạy cảm hoặc thực hiện thao tác mang tính phá hủy dữ liệu, và trước khi bạn bàn giao công việc cho đồng đội.

> **EN:**
> Is this the same as Claude Code Review?

**VI:** Tính năng này có giống với Claude Code Review không?

> **EN:**
> No. [Claude Code Review](https://code.claude.com/docs/en/code-review) is a separate product for teams: an Owner of your Claude organization turns it on for a GitHub repository, and it posts its findings on pull requests. Nothing in this lesson needs it.

**VI:** Không. [Claude Code Review](https://code.claude.com/docs/en/code-review) là một sản phẩm riêng biệt dành cho đội nhóm: Chủ sở hữu (Owner) của tổ chức Claude sẽ bật tính năng này cho một GitHub repository, và nó sẽ đăng các phát hiện lên pull request. Bài học này không yêu cầu bạn phải dùng tính năng đó.

## Try it: sort the four findings
## Thực hành: phân loại bốn phát hiện

> **EN:**
> Which pile does each of these findings belong in?

**VI:** Mỗi phát hiện dưới đây thuộc về nhóm nào?

> **EN:**
> 1src/components/SignupForm.test.tsx:18correctness

**VI:** 1src/components/SignupForm.test.tsx:18tính đúng đắn

> **EN:**
> A test was skipped and an assertion weakened; a form that submits empty values would still pass.

**VI:** Một bài test đã bị bỏ qua (skip) và một điều kiện kiểm tra (assertion) bị làm yếu đi; biểu mẫu gửi dữ liệu rỗng vẫn sẽ vượt qua bài test.

> **EN:**
> Hide code

**VI:** Ẩn code

> **EN:**
> −it("blocks submit when the email is empty", async () => {

**VI:** −it("blocks submit when the email is empty", async () => {

> **EN:**
> +it.skip("blocks submit when the email is empty", async () => {

**VI:** +it.skip("blocks submit when the email is empty", async () => {

> **EN:**
> …

**VI:** …

> **EN:**
> −  expect(onSubmit).toHaveBeenCalledWith({ email: "sam@example.com", password: "correct-horse-battery" });

**VI:** −  expect(onSubmit).toHaveBeenCalledWith({ email: "sam@example.com", password: "correct-horse-battery" });

> **EN:**
> +  expect(onSubmit).toHaveBeenCalled();

**VI:** +  expect(onSubmit).toHaveBeenCalled();

> **EN:**
> Fix nowAsk whyLeave it

**VI:** Sửa ngayHỏi tại saoĐể sau

> **EN:**
> 2src/lib/validate.ts:4correctness

**VI:** 2src/lib/validate.ts:4tính đúng đắn

> **EN:**
> isValidEmail doesn't trim leading or trailing spaces, so an address pasted with a stray space is rejected.

**VI:** isValidEmail không cắt khoảng trắng ở đầu hoặc cuối chuỗi, nên một địa chỉ email được dán kèm khoảng trắng thừa sẽ bị từ chối.

> **EN:**
> Hide code

**VI:** Ẩn code

> **EN:**
> 3export function isValidEmail(value: string) {

**VI:** 3export function isValidEmail(value: string) {

> **EN:**
> 4  return isEmail(value.trim());

**VI:** 4  return isEmail(value.trim());

> **EN:**
> 5}

**VI:** 5}

> **EN:**
> Fix nowAsk whyLeave it

**VI:** Sửa ngayHỏi tại saoĐể sau

> **EN:**
> 3src/config.ts:1correctness

**VI:** 3src/config.ts:1tính đúng đắn

> **EN:**
> API_URL is hard-coded to localhost:3000; a production build would send signups to a development address.

**VI:** API_URL đang bị viết cứng (hard-code) thành localhost:3000; bản build production sẽ gửi các lượt đăng ký về địa chỉ môi trường phát triển.

> **EN:**
> Hide code

**VI:** Ẩn code

> **EN:**
> −export const API_URL = import.meta.env.VITE_API_URL;

**VI:** −export const API_URL = import.meta.env.VITE_API_URL;

> **EN:**
> +export const API_URL = "http://localhost:3000"; // local testing

**VI:** +export const API_URL = "http://localhost:3000"; // local testing

> **EN:**
> Fix nowAsk whyLeave it

**VI:** Sửa ngayHỏi tại saoĐể sau

> **EN:**
> 4src/styles/form.css:1style

**VI:** 4src/styles/form.css:1style

> **EN:**
> Error text uses a hex color instead of the project's --color-danger variable.

**VI:** Chữ thông báo lỗi đang dùng mã màu hex thay vì biến --color-danger của dự án.

> **EN:**
> Hide code

**VI:** Ẩn code

> **EN:**
> 1.field-error { color: #c0392b; font-size: 0.875rem; margin-top: 4px; }

**VI:** 1.field-error { color: #c0392b; font-size: 0.875rem; margin-top: 4px; }

> **EN:**
> Fix nowAsk whyLeave it

**VI:** Sửa ngayHỏi tại saoĐể sau

## Recap
## Tóm tắt

> **EN:**
> - Read the actual diff of the file changes before you trust the summary alone. Run `/diff` and look for changes you didn't ask for, weaker tests, and new packages or hard-coded values.

**VI:** - Đọc phần diff thực tế của các thay đổi trên file trước khi chỉ tin vào bản tóm tắt. Chạy `/diff` để kiểm tra những thay đổi ngoài yêu cầu, các test bị làm yếu đi, cũng như các package mới hoặc giá trị hard-code.

> **EN:**
> - Get a second opinion from a clean context with `/code-review` (or ask in plain words and let Claude start it). The reviewer reports, and Claude doesn't edit unless you ask.

**VI:** - Tham khảo ý kiến đánh giá thứ hai từ một context sạch với `/code-review` (hoặc yêu cầu bằng ngôn ngữ tự nhiên để Claude tự khởi chạy). Trình review sẽ báo cáo kết quả, và Claude sẽ không chỉnh sửa gì trừ khi bạn yêu cầu.

> **EN:**
> - Treat each finding as fix now, ask why, or leave it, and ask for evidence with every fix.

**VI:** - Xử lý từng phát hiện theo hướng: sửa ngay, hỏi lý do, hoặc giữ nguyên, và yêu cầu bằng chứng cho mỗi lần sửa.

> **EN:**
> When the reviewer flags the same issue a few times, it might be a good idea to write a rule for Claude to read at the start of every session. That file is `CLAUDE.md`, and it's next.

**VI:** Khi trình review lặp lại cùng một vấn đề vài lần, bạn nên viết một quy tắc để Claude đọc vào đầu mỗi phiên làm việc. File đó là `CLAUDE.md`, và chúng ta sẽ tìm hiểu ngay sau đây.
