# 3.2 — GitHub Actions and Code Review
**Tiêu đề (VI):** GitHub Actions và Code Review
- **Khóa học:** Claude Code in Action · **Chương 3:** Automate Repeat Work
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486936
- **Bản tiếng Anh nguyên gốc:** [`02-github-actions-and-code-review.en.md`](./02-github-actions-and-code-review.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The best place to hand off repetitive work is the pull request. It's where
> review happens, where changes land, and where a lot of your busywork lives.
> There are two ways to put Claude to work here, and they solve different
> problems. One is a managed service you turn on. The other is a GitHub
> Action you wire up yourself. Let's walk through both and figure out when to
> reach for each.

**VI:** Nơi lý tưởng nhất để giao các công việc lặp đi lặp lại chính là pull request. Đây là nơi diễn ra quá trình review, nơi các thay đổi được đưa vào, và cũng là nơi tập trung rất nhiều việc lặt vặt tốn thời gian của bạn. Có hai cách để đưa Claude vào làm việc tại đây, và chúng giải quyết những bài toán khác nhau. Một là dịch vụ được quản lý sẵn mà bạn chỉ cần bật lên. Cách còn lại là một GitHub Action do chính bạn tự thiết lập. Hãy cùng đi qua cả hai cách để xác định khi nào nên dùng giải pháp nào.

## The managed path: Code Review
## Hướng đi được quản lý sẵn: Code Review

> **EN:**
> The simplest option is Code Review. It's an Anthropic-hosted service that reviews your pull requests through the Claude GitHub app. There's nothing for you to build or host. You turn it on, and it starts posting findings as inline comments right on the lines that matter.

**VI:** Lựa chọn đơn giản nhất là Code Review. Đây là một dịch vụ do Anthropic vận hành giúp review các pull request của bạn thông qua ứng dụng Claude GitHub. Bạn không cần phải tự xây dựng hay triển khai hạ tầng gì cả. Chỉ cần bật lên, dịch vụ sẽ bắt đầu đăng các phát hiện dưới dạng bình luận trực tiếp ngay trên những dòng code cần chú ý.

> **EN:**
> An Owner of your Claude organization enables it from the Claude Code admin settings. You'll find a Code review section with an Allow code review switch that starts the setup.

**VI:** Owner (chủ sở hữu) của tổ chức Claude sẽ bật tính năng này trong phần cài đặt quản trị của Claude Code. Bạn sẽ thấy mục Code review với nút gạt Allow code review để bắt đầu thiết lập.

> **EN:**
> From there the Owner installs the Claude GitHub app, picks which repos it watches, and decides when it runs. If the Owner isn't also an owner of the GitHub organization, one has to install and link the app first. You have a few choices for timing:

**VI:** Từ đó, Owner sẽ cài đặt ứng dụng Claude GitHub, chọn những repo cần theo dõi và quyết định thời điểm công cụ chạy. Nếu Owner này không đồng thời là owner của tổ chức GitHub, một owner của tổ chức GitHub sẽ phải cài đặt và liên kết ứng dụng trước. Bạn có một vài lựa chọn về thời điểm kích hoạt:

> **EN:**
> - Once when a PR opens

**VI:** - Chạy một lần khi PR được mở

> **EN:**
> - On every push to the PR

**VI:** - Chạy mỗi lần có push mới lên PR

> **EN:**
> - Only when someone comments `@claude review`

**VI:** - Chỉ chạy khi có người bình luận `@claude review`

> **EN:**
> Once it's on, everything runs on Anthropic's infrastructure. A set of review agents analyzes the diff against your full codebase, not just the changed lines in isolation. Then it posts findings as inline comments on the specific lines, tagged by severity, with a summary table in the check run.

**VI:** Khi đã bật, mọi thứ đều chạy trên hạ tầng của Anthropic. Một nhóm các agent review sẽ phân tích phần diff trong bối cảnh toàn bộ codebase của bạn, chứ không chỉ xem xét riêng lẻ các dòng vừa thay đổi. Sau đó, hệ thống đăng các phát hiện dưới dạng bình luận trực tiếp trên từng dòng cụ thể, gắn nhãn theo mức độ nghiêm trọng, kèm theo bảng tóm tắt trong check run.

> **EN:**
> Here's what one of those findings looks like. It lands as a comment from Claude, right on the line, with a clear explanation and a suggested fix.

**VI:** Dưới đây là hình ảnh một phát hiện như vậy. Nó xuất hiện như một bình luận từ Claude ngay trên dòng code, kèm giải thích rõ ràng và gợi ý cách sửa.

> **EN:**
> The nice part is it deduplicates and ranks the findings. So instead of a wall of nitpicks, you read a handful of real issues worth your attention.

**VI:** Điểm hay là tính năng này tự loại bỏ trùng lặp và xếp hạng các phát hiện. Vì vậy, thay vì phải đọc hàng loạt lỗi vặt, bạn chỉ cần tập trung vào một số vấn đề thực sự đáng lưu tâm.

## What Code Review will and won't do
## Những gì Code Review làm và không làm

> **EN:**
> A couple of things to keep in mind about the boundaries here:

**VI:** Có một vài giới hạn bạn cần lưu ý:

> **EN:**
> - It never approves or blocks the PR. The judgment call stays with a human. Claude flags things; you decide.

**VI:** - Công cụ không bao giờ tự approve hay chặn PR. Quyền phán quyết cuối cùng vẫn thuộc về con người. Claude chỉ đánh dấu vấn đề; bạn là người quyết định.

> **EN:**
> - It doesn't push fixes. The service posts findings only.

**VI:** - Công cụ không tự push bản sửa lỗi. Dịch vụ này chỉ đăng các phát hiện.

> **EN:**
> - It's available on Team and Enterprise plans.

**VI:** - Tính năng này khả dụng trên các gói Team và Enterprise.

> **EN:**
> Since the service only posts findings, acting on one is your move: fix the code and push. To check your fix before you push, run `/code-review` from your own terminal. It runs its own review of your diff, and its `--fix` flag applies that review's findings to your working tree.

**VI:** Vì dịch vụ chỉ đăng các phát hiện, việc xử lý tiếp theo là ở bạn: sửa code và push lên. Để kiểm tra bản sửa của mình trước khi push, hãy chạy `/code-review` ngay từ terminal của bạn. Lệnh này sẽ tự chạy một lượt review trên phần diff của bạn, và cờ `--fix` sẽ áp dụng trực tiếp các đề xuất từ lượt review đó vào working tree của bạn.

## The do-it-yourself path: the GitHub Action
## Hướng tự triển khai: GitHub Action

> **EN:**
> Code Review handles review. When the job goes beyond review, you reach for the GitHub Action. This is for custom CI: implementing changes from a comment, running scheduled reports, anything you'd normally write a workflow for. It runs the agent on PR comments, scheduled jobs, and any GitHub event.

**VI:** Code Review đảm nhiệm việc review. Khi công việc vượt ra ngoài phạm vi review, bạn sẽ cần đến GitHub Action. Giải pháp này dành cho các luồng CI tùy chỉnh: triển khai thay đổi từ một bình luận, chạy báo cáo định kỳ, hay bất kỳ tác vụ nào bạn thường viết workflow để xử lý. Nó chạy agent dựa trên bình luận ở PR, tác vụ định kỳ (scheduled job), và bất kỳ sự kiện GitHub nào.

> **EN:**
> Setup starts inside Claude Code. Run the `/install-github-app` command. You'll need repo admin to do this. The slash command walks you through installing the GitHub app and setting the Anthropic API key secret on the repo.

**VI:** Việc thiết lập bắt đầu ngay trong Claude Code. Hãy chạy lệnh `/install-github-app`. Bạn cần có quyền admin trên repository để thực hiện bước này. Lệnh slash này sẽ hướng dẫn bạn cài đặt ứng dụng GitHub và thiết lập secret chứa Anthropic API key cho repository.

> **EN:**
> The action itself is `anthropics/claude-code-action@v1`. Here are the inputs you'll actually use:

**VI:** Bản thân action là `anthropics/claude-code-action@v1`. Dưới đây là các tham số đầu vào mà bạn sẽ thực sự sử dụng:

> **EN:**
> - `anthropic_api_key` — required when the run calls the Claude API, unless you authenticate with `claude_code_oauth_token` (from a Claude subscription) or with workload identity federation (set up through a Claude Console service account, so no stored secret). Not used with the cloud providers below.

**VI:** - `anthropic_api_key` — bắt buộc khi lượt chạy gọi tới Claude API, trừ khi bạn xác thực bằng `claude_code_oauth_token` (từ gói đăng ký Claude) hoặc bằng workload identity federation (thiết lập qua service account trên Claude Console nên không cần lưu trữ secret). Không dùng tham số này với các nhà cung cấp cloud bên dưới.

> **EN:**
> - `github_token` — optional. Leave it out and the action authenticates as the Claude GitHub app you installed at setup. Pass a token only to override that.

**VI:** - `github_token` — tùy chọn. Nếu bỏ trống, action sẽ xác thực với tư cách ứng dụng Claude GitHub mà bạn đã cài đặt lúc thiết lập. Chỉ truyền token vào nếu bạn muốn ghi đè cơ chế đó.

> **EN:**
> - `trigger_phrase` — what the action listens for in comments. Defaults to `@claude`.

**VI:** - `trigger_phrase` — cụm từ mà action lắng nghe trong các bình luận. Mặc định là `@claude`.

> **EN:**
> - `use_bedrock` / `use_vertex` / `use_foundry` — route the run through Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry instead of the Claude API, signing in with your cloud account rather than an API key.

**VI:** - `use_bedrock` / `use_vertex` / `use_foundry` — điều hướng lượt chạy qua Amazon Bedrock, Google Cloud's Agent Platform hoặc Microsoft Foundry thay cho Claude API, sử dụng tài khoản cloud của bạn để đăng nhập thay vì dùng API key.

> **EN:**
> - `prompt` — the instruction for an automated run. Set it and Claude runs on the event without waiting for a mention. Leave it out and the action waits for the trigger phrase.

**VI:** - `prompt` — chỉ dẫn cho một lượt chạy tự động. Khi được thiết lập, Claude sẽ chạy ngay khi có sự kiện mà không cần chờ lệnh gọi tên. Nếu bỏ trống, action sẽ chờ cụm từ kích hoạt (`trigger_phrase`).

> **EN:**
> - `claude_args` — a string of CLI arguments passed straight through to Claude Code.

**VI:** - `claude_args` — chuỗi các tham số CLI được truyền thẳng vào Claude Code.

## A workflow that responds to @claude
## Workflow phản hồi khi được gọi @claude

> **EN:**
> Drop a workflow into `.github/workflows/claude.yaml` and it listens for `@claude` on PR comments and issue comments. Under the job's `permissions`, grant `id-token: write` so the action can sign in as the Claude GitHub app. The core step looks like this:

**VI:** Đặt một workflow vào `.github/workflows/claude.yaml`, nó sẽ lắng nghe `@claude` trong bình luận của PR và issue. Trong phần `permissions` của job, hãy cấp quyền `id-token: write` để action có thể đăng nhập dưới danh nghĩa ứng dụng Claude GitHub. Step cốt lõi sẽ trông như sau:

```
- uses: anthropics/claude-code-action@v1
  with:
    anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
    trigger_phrase: "@claude"
    claude_args: "--max-turns 5 --model claude-sonnet-5"
```

> **EN:**
> Now someone writes `@claude implement the spec in the linked Linear issue` on a pull request, and the action picks it up. Claude pushes commits and posts comments describing what it did.

**VI:** Giờ đây, chỉ cần ai đó viết `@claude implement the spec in the linked Linear issue` trên một pull request, action sẽ tiếp nhận yêu cầu. Claude sẽ push các commit và đăng bình luận mô tả những gì nó đã làm.

## A workflow that runs on a schedule
## Workflow chạy theo lịch định kỳ

> **EN:**
> The same action works for a daily rollup. A cron trigger fires at, say, 9:00 UTC, the action runs your `prompt`, and you read the rollup in that run's log. A scheduled run doesn't post a comment on its own. You can also add a `workflow_dispatch` trigger so you can kick it off manually from the Actions tab.

**VI:** Chính action này cũng dùng được cho báo cáo tổng hợp hằng ngày. Một cron trigger kích hoạt vào chẳng hạn 9:00 UTC, action sẽ chạy `prompt` của bạn, và bạn đọc bản tổng hợp trong log của lượt chạy đó. Một lượt chạy theo lịch sẽ không tự động đăng bình luận. Bạn cũng có thể thêm trigger `workflow_dispatch` để kích hoạt thủ công từ tab Actions.

> **EN:**
> When the action runs, you can watch it work through the steps in the Actions tab, just like any other GitHub workflow.

**VI:** Khi action chạy, bạn có thể theo dõi từng bước thực thi trong tab Actions, tương tự như bất kỳ GitHub workflow nào khác.

## Tuning the run with claude_args
## Tinh chỉnh lượt chạy với claude_args

> **EN:**
> The `claude_args` line is where the fine-tuning happens. A few knobs worth knowing:

**VI:** Dòng `claude_args` là nơi diễn ra mọi tinh chỉnh. Sau đây là một vài tùy chọn đáng chú ý:

> **EN:**
> - `--max-turns 5` puts a hard cap on the agent loop, so it can't run forever.

**VI:** - `--max-turns 5` đặt giới hạn cứng cho vòng lặp agent (agent loop), giúp nó không chạy vô tận.

> **EN:**
> - Permission mode. For an unattended job you'll want it to not stop and ask, since there's no one there to answer.

**VI:** - Permission mode. Với một tác vụ chạy tự động không có người giám sát, bạn sẽ muốn nó không dừng lại để hỏi xác nhận, vì chẳng có ai ở đó để trả lời.

> **EN:**
> - Allowed tools. Give the job exactly what it needs and nothing more. For a report, that means read-only.

**VI:** - Allowed tools. Chỉ cấp cho tác vụ đúng những công cụ nó cần và không hơn. Với một tác vụ tạo báo cáo, điều đó có nghĩa là chỉ cấp quyền đọc (read-only).

## Which one should you use?
## Bạn nên dùng giải pháp nào?

> **EN:**
> Here's the short version:

**VI:** Tóm tắt ngắn gọn như sau:

> **EN:**
> - For PR reviews, take the managed path. Enable Code Review, let the GitHub app post inline findings, then fix the code and push.

**VI:** - Để review PR, hãy chọn hướng được quản lý sẵn. Bật Code Review, để ứng dụng GitHub đăng các phát hiện trực tiếp trên dòng code, sau đó bạn sửa code và push lên.

> **EN:**
> - Reach for the action when the job is more than review. Use `/install-github-app` for setup, one workflow for `@claude` mentions, one for cron, and all the tuning lives in `claude_args`.

**VI:** - Hãy dùng GitHub Action khi công việc không chỉ dừng lại ở review. Dùng `/install-github-app` để thiết lập, tạo một workflow cho các lượt gọi `@claude`, một workflow cho cron, và đặt toàn bộ phần tinh chỉnh trong `claude_args`.

> **EN:**
> Start with the managed service. Move to the action the moment you need Claude to actually do something in CI, not just comment on it.

**VI:** Hãy bắt đầu với dịch vụ được quản lý sẵn. Chỉ chuyển sang dùng action ngay khi bạn cần Claude thực sự làm việc trong CI, chứ không chỉ dừng lại ở việc bình luận.
