# 3.2 — GitHub Actions và Code Review

- **Khóa học:** Claude Code thực chiến · **Chương 3:** Tự động hóa tác vụ lặp lại
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486936
- **Bản tiếng Anh gốc:** [`02-github-actions-and-code-review.en.md`](./02-github-actions-and-code-review.en.md)

---

Nơi lý tưởng nhất để giao các công việc lặp đi lặp lại chính là pull request. Đây là nơi diễn ra quá trình review, nơi các thay đổi được đưa vào, và cũng là nơi tập trung rất nhiều việc lặt vặt tốn thời gian của bạn. Có hai cách để đưa Claude vào làm việc tại đây, và chúng giải quyết những bài toán khác nhau. Một là dịch vụ được quản lý sẵn mà bạn chỉ cần bật lên. Cách còn lại là một GitHub Action do chính bạn tự thiết lập. Hãy cùng đi qua cả hai cách để xác định khi nào nên dùng giải pháp nào.

## Hướng đi được quản lý sẵn: Code Review

Lựa chọn đơn giản nhất là Code Review. Đây là một dịch vụ do Anthropic vận hành giúp review các pull request của bạn thông qua ứng dụng Claude GitHub. Bạn không cần phải tự xây dựng hay triển khai hạ tầng gì cả. Chỉ cần bật lên, dịch vụ sẽ bắt đầu đăng các phát hiện dưới dạng bình luận trực tiếp ngay trên những dòng code cần chú ý.

Owner (chủ sở hữu) của tổ chức Claude sẽ bật tính năng này trong phần cài đặt quản trị của Claude Code. Bạn sẽ thấy mục Code review với nút gạt Allow code review để bắt đầu thiết lập.

Từ đó, Owner sẽ cài đặt ứng dụng Claude GitHub, chọn những repo cần theo dõi và quyết định thời điểm công cụ chạy. Nếu Owner này không đồng thời là owner của tổ chức GitHub, một owner của tổ chức GitHub sẽ phải cài đặt và liên kết ứng dụng trước. Bạn có một vài lựa chọn về thời điểm kích hoạt:

- Chạy một lần khi PR được mở

- Chạy mỗi lần có push mới lên PR

- Chỉ chạy khi có người bình luận `@claude review`

Khi đã bật, mọi thứ đều chạy trên hạ tầng của Anthropic. Một nhóm các agent review sẽ phân tích phần diff trong bối cảnh toàn bộ codebase của bạn, chứ không chỉ xem xét riêng lẻ các dòng vừa thay đổi. Sau đó, hệ thống đăng các phát hiện dưới dạng bình luận trực tiếp trên từng dòng cụ thể, gắn nhãn theo mức độ nghiêm trọng, kèm theo bảng tóm tắt trong check run.

Dưới đây là hình ảnh một phát hiện như vậy. Nó xuất hiện như một bình luận từ Claude ngay trên dòng code, kèm giải thích rõ ràng và gợi ý cách sửa.

Điểm hay là tính năng này tự loại bỏ trùng lặp và xếp hạng các phát hiện. Vì vậy, thay vì phải đọc hàng loạt lỗi vặt, bạn chỉ cần tập trung vào một số vấn đề thực sự đáng lưu tâm.

## Những gì Code Review làm và không làm

Có một vài giới hạn bạn cần lưu ý:

- Công cụ không bao giờ tự approve hay chặn PR. Quyền phán quyết cuối cùng vẫn thuộc về con người. Claude chỉ đánh dấu vấn đề; bạn là người quyết định.

- Công cụ không tự push bản sửa lỗi. Dịch vụ này chỉ đăng các phát hiện.

- Tính năng này khả dụng trên các gói Team và Enterprise.

Vì dịch vụ chỉ đăng các phát hiện, việc xử lý tiếp theo là ở bạn: sửa code và push lên. Để kiểm tra bản sửa của mình trước khi push, hãy chạy `/code-review` ngay từ terminal của bạn. Lệnh này sẽ tự chạy một lượt review trên phần diff của bạn, và cờ `--fix` sẽ áp dụng trực tiếp các đề xuất từ lượt review đó vào working tree của bạn.

## Hướng tự triển khai: GitHub Action

Code Review đảm nhiệm việc review. Khi công việc vượt ra ngoài phạm vi review, bạn sẽ cần đến GitHub Action. Giải pháp này dành cho các luồng CI tùy chỉnh: triển khai thay đổi từ một bình luận, chạy báo cáo định kỳ, hay bất kỳ tác vụ nào bạn thường viết workflow để xử lý. Nó chạy agent dựa trên bình luận ở PR, tác vụ định kỳ (scheduled job), và bất kỳ sự kiện GitHub nào.

Việc thiết lập bắt đầu ngay trong Claude Code. Hãy chạy lệnh `/install-github-app`. Bạn cần có quyền admin trên repository để thực hiện bước này. Lệnh slash này sẽ hướng dẫn bạn cài đặt ứng dụng GitHub và thiết lập secret chứa Anthropic API key cho repository.

Bản thân action là `anthropics/claude-code-action@v1`. Dưới đây là các tham số đầu vào mà bạn sẽ thực sự sử dụng:

- `anthropic_api_key` — bắt buộc khi lượt chạy gọi tới Claude API, trừ khi bạn xác thực bằng `claude_code_oauth_token` (từ gói đăng ký Claude) hoặc bằng workload identity federation (thiết lập qua service account trên Claude Console nên không cần lưu trữ secret). Không dùng tham số này với các nhà cung cấp cloud bên dưới.

- `github_token` — tùy chọn. Nếu bỏ trống, action sẽ xác thực với tư cách ứng dụng Claude GitHub mà bạn đã cài đặt lúc thiết lập. Chỉ truyền token vào nếu bạn muốn ghi đè cơ chế đó.

- `trigger_phrase` — cụm từ mà action lắng nghe trong các bình luận. Mặc định là `@claude`.

- `use_bedrock` / `use_vertex` / `use_foundry` — điều hướng lượt chạy qua Amazon Bedrock, Google Cloud's Agent Platform hoặc Microsoft Foundry thay cho Claude API, sử dụng tài khoản cloud của bạn để đăng nhập thay vì dùng API key.

- `prompt` — chỉ dẫn cho một lượt chạy tự động. Khi được thiết lập, Claude sẽ chạy ngay khi có sự kiện mà không cần chờ lệnh gọi tên. Nếu bỏ trống, action sẽ chờ cụm từ kích hoạt (`trigger_phrase`).

- `claude_args` — chuỗi các tham số CLI được truyền thẳng vào Claude Code.

## Workflow phản hồi khi được gọi @claude

Đặt một workflow vào `.github/workflows/claude.yaml`, nó sẽ lắng nghe `@claude` trong bình luận của PR và issue. Trong phần `permissions` của job, hãy cấp quyền `id-token: write` để action có thể đăng nhập dưới danh nghĩa ứng dụng Claude GitHub. Step cốt lõi sẽ trông như sau:

```
- uses: anthropics/claude-code-action@v1
  with:
    anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
    trigger_phrase: "@claude"
    claude_args: "--max-turns 5 --model claude-sonnet-5"
```

Giờ đây, chỉ cần ai đó viết `@claude implement the spec in the linked Linear issue` trên một pull request, action sẽ tiếp nhận yêu cầu. Claude sẽ push các commit và đăng bình luận mô tả những gì nó đã làm.

## Workflow chạy theo lịch định kỳ

Chính action này cũng dùng được cho báo cáo tổng hợp hằng ngày. Một cron trigger kích hoạt vào chẳng hạn 9:00 UTC, action sẽ chạy `prompt` của bạn, và bạn đọc bản tổng hợp trong log của lượt chạy đó. Một lượt chạy theo lịch sẽ không tự động đăng bình luận. Bạn cũng có thể thêm trigger `workflow_dispatch` để kích hoạt thủ công từ tab Actions.

Khi action chạy, bạn có thể theo dõi từng bước thực thi trong tab Actions, tương tự như bất kỳ GitHub workflow nào khác.

## Tinh chỉnh lượt chạy với claude_args

Dòng `claude_args` là nơi diễn ra mọi tinh chỉnh. Sau đây là một vài tùy chọn đáng chú ý:

- `--max-turns 5` đặt giới hạn cứng cho vòng lặp agent (agent loop), giúp nó không chạy vô tận.

- Permission mode. Với một tác vụ chạy tự động không có người giám sát, bạn sẽ muốn nó không dừng lại để hỏi xác nhận, vì chẳng có ai ở đó để trả lời.

- Allowed tools. Chỉ cấp cho tác vụ đúng những công cụ nó cần và không hơn. Với một tác vụ tạo báo cáo, điều đó có nghĩa là chỉ cấp quyền đọc (read-only).

## Bạn nên dùng giải pháp nào?

Tóm tắt ngắn gọn như sau:

- Để review PR, hãy chọn hướng được quản lý sẵn. Bật Code Review, để ứng dụng GitHub đăng các phát hiện trực tiếp trên dòng code, sau đó bạn sửa code và push lên.

- Hãy dùng GitHub Action khi công việc không chỉ dừng lại ở review. Dùng `/install-github-app` để thiết lập, tạo một workflow cho các lượt gọi `@claude`, một workflow cho cron, và đặt toàn bộ phần tinh chỉnh trong `claude_args`.

Hãy bắt đầu với dịch vụ được quản lý sẵn. Chỉ chuyển sang dùng action ngay khi bạn cần Claude thực sự làm việc trong CI, chứ không chỉ dừng lại ở việc bình luận.
