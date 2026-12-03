# 4.5 — Hooks

- **Khóa học:** Claude Code 101 · **Chương 4:** Tùy biến Claude Code
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/hooks
- **Bản tiếng Anh gốc:** [`05-hooks.en.md`](./05-hooks.en.md)

---

### Hooks

Hooks cho phép bạn chạy các câu lệnh tại những thời điểm cụ thể trong vòng đời của Claude Code.
Điểm khác biệt cốt lõi giữa hooks và mọi thứ khác được đề cập trong khóa học này
là hooks mang tính **deterministic** (tất định) — chúng luôn chạy.

## Tại sao nên dùng Hooks

Bạn có thể dặn Claude trong file CLAUDE.md rằng hãy chạy Prettier sau mỗi lần chỉnh sửa file. Phần lớn thời gian nó sẽ làm vậy, nhưng đôi khi thì không. Một hook sẽ đảm bảo việc đó diễn ra mọi lúc, không có ngoại lệ.

Các trường hợp sử dụng phổ biến bao gồm:

- Tự động format sau khi chỉnh sửa file

- Ghi log mọi câu lệnh đã thực thi để đáp ứng yêu cầu tuân thủ

- Chặn các thao tác nguy hiểm như chỉnh sửa file trên môi trường production

- Tự gửi thông báo cho bạn khi Claude hoàn thành một tác vụ

## Cách hoạt động

Hooks được cấu hình trong file `settings.json` của bạn. Bạn chọn một sự kiện (event), tùy chọn thiết lập matcher để xác định công cụ nào được áp dụng, và cung cấp câu lệnh cần chạy. Một số sự kiện phổ biến nhất gồm:

- **PreToolUse** — chạy trước một tool call

- **PostToolUse** — chạy sau khi một tool call hoàn tất

- **UserPromptSubmit** — chạy khi bạn gửi một prompt, trước khi Claude xử lý nó

- **Stop** — chạy khi Claude trả lời xong

- **Notification** — chạy khi Claude gửi một thông báo

Đây chỉ là một vài sự kiện mà bạn có thể gắn hook vào — Claude Code còn hỗ trợ nhiều sự kiện khác nữa. Xem [tài liệu tham khảo về hooks](https://code.claude.com/docs/en/hooks) để biết danh sách đầy đủ.

Bạn cấu hình chúng bằng cách chỉnh sửa trực tiếp `settings.json`. Câu lệnh `/hooks` bên trong Claude Code sẽ mở ra danh sách chỉ đọc (read-only) gồm các hooks bạn đã cấu hình, giúp bạn kiểm tra xem hook mới đã xuất hiện hay chưa.

![The settings.json file inside the .claude directory with hooks configuration](https://academy.claude.com/assets/media/de2ac2dab9f24bb445af53ec3f2dbb17f4399fb472247165532f814f350126d5.jpg)

## Một ví dụ thực tế

Hook phổ biến nhất: tự động format sau khi chỉnh sửa. Thiết lập một **PostToolUse** hook với matcher là `"Edit|Write"` để nó kích hoạt sau khi Claude dùng công cụ Edit hoặc Write. Câu lệnh sẽ kiểm tra phần mở rộng của file và chạy trình format phù hợp: Prettier cho TypeScript, gofmt cho Go, hay bất kỳ công cụ nào dự án của bạn sử dụng.

## Chặn thao tác với PreToolUse

PreToolUse hooks có thể **chặn các tool call** trước khi chúng thực thi. Hook của bạn nhận tên công cụ và dữ liệu đầu vào dưới dạng JSON qua stdin. Mã thoát (exit code) sẽ quyết định hành vi tiếp theo:

- **Exit code 0** — tiếp tục bình thường.

- **Exit code 2** — chặn hành động. Thông báo stderr sẽ được gửi ngược lại cho Claude làm phản hồi để nó biết lý do bị chặn và có thể điều chỉnh.

- **Bất kỳ exit code nào khác** — lỗi không gây chặn (non-blocking), được hiển thị cho bạn xem nhưng không dừng thao tác nào cả.

Đây là cách bạn áp đặt các quy tắc cứng. Chặn ghi vào thư mục cấu hình production. Chặn các lệnh bash có chứa `rm -rf`. Chặn commit trực tiếp lên nhánh main. Bất cứ điều gì đội ngũ của bạn cần phải được *đảm bảo chắc chắn*, chứ không chỉ là gợi ý.

![A settings.json file showing PreToolUse and PostToolUse hooks with matchers and commands](https://academy.claude.com/assets/media/6749d1e1eb639dbc9d9532162c45f182aa63b60e4c6fc633e1d32f7780324234.jpg)

## Chia sẻ Hooks với đội ngũ của bạn

Các hooks được cấu hình trong `.claude/settings.json` nằm ở cấp độ dự án và có thể được đưa vào repo của bạn. Điều này đồng nghĩa cả đội ngũ của bạn sẽ tự động nhận được cùng một bộ hooks. Hãy dùng biến môi trường `CLAUDE_PROJECT_DIR` trong câu lệnh để tham chiếu đến các script lưu trong dự án, giúp chúng hoạt động bất kể thư mục làm việc hiện tại của Claude là gì.

## Tóm tắt

Hooks mang lại cho bạn khả năng kiểm soát mang tính tất định đối với hành vi của Claude Code. Dùng PostToolUse để tự động format và ghi log. Dùng PreToolUse để chặn các thao tác nguy hiểm. Cấu hình chúng trong `settings.json`, xem lại bằng `/hooks`, và đưa chúng vào repo để cả đội ngũ của bạn cùng sử dụng.

Nếu một việc gì đó cần xảy ra mọi lúc không sai sót, đừng đưa nó vào prompt. Hãy đưa nó vào một hook.

---

## Phụ đề / Lời giảng Video

Đính chính: Trong video có nói rằng một hook sẽ chạy sau mỗi lần chỉnh sửa file mà không có ngoại lệ. Thực tế, hook chạy bất cứ khi nào sự kiện tương ứng xảy ra, và các chỉnh sửa thực hiện bằng lệnh shell như sed sẽ không kích hoạt edit hook. Phần chữ trong ngoặc vuông tại mốc 0:30 là để đính chính lại nội dung video.

Hooks cho phép bạn chạy các câu lệnh tại những thời điểm khác nhau trong vòng đời của Claude Code. Điểm khác biệt cốt lõi giữa hooks và mọi thứ khác chúng ta đã học là hooks mang tính tất định (deterministic). Chúng luôn chạy. Nói dễ hiểu thì thế này: bạn có thể dặn Claude trong file CLAUDE.md rằng hãy chạy Prettier sau mỗi lần chỉnh sửa file, và phần lớn thời gian nó sẽ làm vậy, nhưng đôi khi thì không. Cách đó không hoàn hảo. Nhưng một hook sẽ khiến việc đó diễn ra [bất cứ khi nào sự kiện mà nó được thiết lập xảy ra].

Các trường hợp sử dụng có thể bao gồm tự động format sau khi chỉnh sửa file, ghi log mọi câu lệnh đã thực thi để đáp ứng yêu cầu tuân thủ, chặn các thao tác nguy hiểm như chỉnh sửa file production, và tự gửi thông báo cho bạn khi Claude hoàn thành một tác vụ.

Hooks được cấu hình trong file settings.json của bạn. Bạn chọn một sự kiện, tùy chọn thiết lập matcher để xác định công cụ nào được áp dụng, và cung cấp câu lệnh cần chạy. User prompt submit chạy khi bạn gửi một prompt trước khi Claude xử lý nó. Pre-tool use chạy trước một tool call. Post-tool use chạy sau khi một tool call hoàn tất. Notification chạy khi Claude gửi thông báo. Và stop chạy khi Claude trả lời xong.

Hook phổ biến nhất: tự động format sau khi chỉnh sửa. Bạn thiết lập một post-tool use hook với matcher là edit hoặc multi-edit, đúng không? Nhờ vậy nó sẽ kích hoạt bất cứ khi nào Claude sửa đổi một file. Câu lệnh sẽ kiểm tra phần mở rộng của file và chạy trình format phù hợp. Đó có thể là Prettier cho TypeScript, go format cho Go, Ruff cho Python, hay bất kỳ công cụ nào dự án của bạn sử dụng.

Pre-tool use hooks có thể chặn các tool call trước khi chúng thực thi. Cụ thể, hook của bạn nhận tên công cụ và dữ liệu đầu vào dưới dạng JSON qua STDIN. Nếu nó thoát với mã 2, hành động sẽ bị chặn và thông báo STDERR sẽ được gửi ngược lại cho Claude làm phản hồi, giúp Claude biết lý do bị chặn và có thể điều chỉnh. Exit code 0 nghĩa là tiếp tục, exit code 2 nghĩa là chặn. Đây là cách bạn áp đặt các quy tắc cứng. Chặn ghi vào thư mục cấu hình production, chặn các lệnh bash chứa rm -rf, chặn commit lên main, bất cứ điều gì đội ngũ của bạn cần được đảm bảo chắc chắn chứ không chỉ là gợi ý.

Các hooks được cấu hình trong .claude/settings.json nằm ở cấp độ dự án và có thể được đưa vào repo của bạn. Điều này có nghĩa là cả đội ngũ của bạn sẽ tự động có được cùng một bộ hooks. Hãy sử dụng biến môi trường CLAUDE_PROJECT_DIR trong các câu lệnh để tham chiếu tới những script lưu trong dự án, giúp chúng hoạt động bất kể thư mục làm việc hiện tại của Claude là gì.

Hooks mang lại cho bạn khả năng kiểm soát mang tính tất định đối với hành vi của Claude Code. Dùng post-tool use để tự động format và ghi log. Dùng pre-tool use để chặn các thao tác nguy hiểm. Cấu hình chúng trong /hooks hoặc trong settings.json rồi đưa vào repository để cả đội ngũ của bạn cùng sử dụng. Nếu một việc gì đó cần xảy ra mọi lúc không sai sót, đừng đưa nó vào prompt. Hãy đưa nó vào một hook.
