# 3.1 — Scheduled tasks and headless
**Tiêu đề (VI):** Tác vụ định kỳ và chế độ headless
- **Khóa học:** Claude Code in Action · **Chương 3:** Automate Repeat Work
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486935
- **Bản tiếng Anh nguyên gốc:** [`01-scheduled-tasks-and-headless.en.md`](./01-scheduled-tasks-and-headless.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Once you trust Claude to do a task, the next move is to stop doing it by
> hand. If it's the same prompt on a recurring trigger, you shouldn't have to
> sit there and kick it off yourself every time. This lesson covers two ways
> to hand that work off: cloud scheduled tasks (formerly called routines),
> where you build nothing, and headless mode, where you get full control from
> your own scripts.

**VI:** Khi bạn đã tin tưởng giao cho Claude thực hiện một tác vụ, bước tiếp theo là ngừng làm việc đó thủ công. Nếu vẫn là cùng một prompt chạy theo trigger (tác nhân kích hoạt) lặp lại, bạn không nên phải ngồi canh và tự khởi chạy mỗi lần. Bài học này giới thiệu hai cách để bàn giao công việc đó: cloud scheduled tasks — tác vụ định kỳ trên đám mây (trước đây gọi là routines), nơi bạn không cần xây dựng hạ tầng gì cả, và headless mode (chế độ không giao diện), nơi bạn nắm toàn quyền kiểm soát từ các script của riêng mình.

> **EN:**
> Think of it as a spectrum. On one end you have cloud scheduled tasks that
> run on Anthropic's managed infrastructure. On the other end you have
> headless mode and the Agent SDK, which run Claude Code from your own code.
> Let's start with the end where you build the least.

**VI:** Hãy hình dung đây là một dải lựa chọn. Ở một đầu là cloud scheduled tasks chạy trên hạ tầng được quản lý của Anthropic. Ở đầu kia là headless mode và Agent SDK, giúp chạy Claude Code ngay từ mã nguồn của bạn. Hãy bắt đầu từ phía bạn phải xây dựng ít nhất.

## Scheduled tasks: a saved prompt that runs in the cloud
## Scheduled tasks: prompt được lưu sẵn và chạy trên đám mây

> **EN:**
> A cloud scheduled task is the most direct way to automate repeat work. There's no script and no server. It bundles three things: a prompt, the repository it works on, and any connectors it needs. Then it runs that bundle in the cloud whenever it's triggered.

**VI:** Cloud scheduled task là cách trực tiếp nhất để tự động hóa các công việc lặp đi lặp lại. Không cần script và cũng không cần server. Nó đóng gói ba thành phần: một prompt, repository mà nó thao tác, và mọi Connectors cần thiết. Sau đó, gói này sẽ chạy trên đám mây bất cứ khi nào được kích hoạt.

> **EN:**
> The key part is that the infrastructure is Anthropic's. There's no machine of yours staying on overnight, and there's no workflow file for you to maintain. You describe the job once and it just runs.

**VI:** Điểm mấu chốt là phần hạ tầng thuộc về Anthropic. Bạn không cần để máy của mình chạy qua đêm, cũng không có file workflow nào cần bảo trì. Bạn chỉ cần mô tả công việc một lần và nó sẽ tự động chạy.

> **EN:**
> A scheduled task doesn't need a schedule. It can fire on a few kinds of triggers:

**VI:** Một scheduled task không nhất thiết phải chạy theo lịch cố định. Nó có thể kích hoạt dựa trên một vài loại trigger:

> **EN:**
> - A cron schedule, like every morning at 9am.

**VI:** - Lịch cron, chẳng hạn 9 giờ sáng mỗi ngày.

> **EN:**
> - An HTTP POST to its API endpoint, so your own code can kick it off.

**VI:** - Một yêu cầu HTTP POST gửi đến API endpoint của nó, để mã nguồn của bạn có thể tự khởi chạy.

> **EN:**
> - A GitHub event, like a new pull request landing.

**VI:** - Một sự kiện GitHub, chẳng hạn khi có một pull request mới được tạo.

> **EN:**
> Anything that's the same prompt on a recurring trigger is a good fit. A morning dependency audit. A PR triager that fires when a new pull request comes in. A daily scan of your Sentry tickets to figure out what's most urgent.

**VI:** Bất kỳ tác vụ nào dùng cùng một prompt theo một trigger lặp lại đều rất phù hợp. Ví dụ: kiểm tra dependency mỗi sáng, phân loại PR khi có pull request mới gửi đến, hoặc quét các ticket Sentry hằng ngày để xác định vấn đề nào khẩn cấp nhất.

> **EN:**
> Here's the mental model for what a scheduled task ties together: a prompt, the repo, connectors, and a trigger.

**VI:** Dưới đây là mô hình tư duy về những gì một scheduled task gắn kết lại với nhau: một prompt, repo, Connectors và một trigger.

## Two ways to create one
## Hai cách để tạo

> **EN:**
> You can create a scheduled task from the web at `claude.ai/code/routines`. You give it a name, write the instructions describing what Claude should do in each session, pick a repository, and choose a trigger.

**VI:** Bạn có thể tạo scheduled task trên web tại `claude.ai/code/routines`. Bạn đặt tên cho tác vụ, viết hướng dẫn mô tả những gì Claude cần làm trong mỗi phiên, chọn repository và chọn trigger.

> **EN:**
> You can also create one from inside Claude Code without leaving your terminal. Just run the `/schedule` command and describe what you want in plain language, for example:

**VI:** Bạn cũng có thể tạo ngay bên trong Claude Code mà không cần rời khỏi terminal. Chỉ cần chạy lệnh `/schedule` và mô tả điều bạn muốn bằng ngôn ngữ tự nhiên, ví dụ:

> **EN:**
> `/schedule daily dependency audit at 9am`

**VI:** `/schedule daily dependency audit at 9am`

> **EN:**
> Same idea, either entry point. Pick whichever fits your flow.

**VI:** Cùng một cách hoạt động dù bạn bắt đầu từ đâu. Hãy chọn cách phù hợp với quy trình làm việc của bạn.

## Three things to know before you rely on cloud scheduled tasks
## Ba điều cần biết trước khi phụ thuộc vào cloud scheduled tasks

> **EN:**
> Before you lean on cloud scheduled tasks for anything important, keep these three limits in mind.

**VI:** Trước khi dựa vào cloud scheduled tasks cho bất kỳ công việc quan trọng nào, hãy lưu ý ba giới hạn sau.

> **EN:**
> - **Cloud scheduled tasks are a research preview.** Behavior and limits will keep moving, so don't be surprised if things change.

**VI:** - **Cloud scheduled tasks đang ở giai đoạn research preview (bản thử nghiệm nghiên cứu).** Hành vi và các giới hạn sẽ tiếp tục được điều chỉnh, vì vậy đừng ngạc nhiên nếu có sự thay đổi.

> **EN:**
> - **A recurring schedule runs at most hourly.** If you need something more frequent, a cloud scheduled task isn't the tool.

**VI:** - **Lịch định kỳ chạy tối đa mỗi giờ một lần.** Nếu bạn cần tần suất dày hơn, cloud scheduled task không phải là công cụ phù hợp.

> **EN:**
> - **Runs start from a fresh clone of your default branch and push to a `claude/` branch, unless your prompt names another branch.** When a GitHub pull request event triggers the run, the pull request's repository starts from the pull request's head commit instead, as long as it's the first repository in the scheduled task. To control which branches a run can push to, use branch protection rules or rulesets on GitHub. GitHub applies them to the GitHub access you connected, so a rule your access can bypass won't block the push.

**VI:** - **Các lượt chạy bắt đầu từ một bản clone mới của nhánh mặc định và push lên một nhánh `claude/`, trừ khi prompt của bạn chỉ định một nhánh khác.** Khi sự kiện pull request trên GitHub kích hoạt lượt chạy, repository của pull request đó sẽ bắt đầu từ head commit của pull request, miễn là đó là repository đầu tiên trong scheduled task. Để kiểm soát những nhánh nào lượt chạy được phép push lên, hãy sử dụng branch protection rules hoặc rulesets trên GitHub. GitHub áp dụng các quy tắc này cho quyền truy cập GitHub mà bạn đã kết nối, do đó một quy tắc mà quyền truy cập của bạn có thể bỏ qua sẽ không chặn được thao tác push.

## Headless mode: when you need your own environment
## Headless mode: khi bạn cần môi trường của riêng mình

> **EN:**
> Cloud scheduled tasks are great when the work can run on Anthropic's infrastructure. But sometimes the job needs your environment, or logic wrapped around the run. That's when you drop to headless mode, which the docs now call non-interactive mode.

**VI:** Cloud scheduled tasks rất tuyệt khi công việc có thể chạy trên hạ tầng của Anthropic. Nhưng đôi khi tác vụ cần môi trường của riêng bạn, hoặc cần logic bao bọc xung quanh lượt chạy. Đó là lúc bạn chuyển sang headless mode — mà tài liệu hiện gọi là non-interactive mode (chế độ không tương tác).

> **EN:**
> The core of headless mode is the `-p` flag (short for `--print`). It runs Claude Code as a one-shot command with no interactive UI. It reads standard in and writes standard out, so it pipes like any other shell tool:

**VI:** Cốt lõi của headless mode là cờ `-p` (viết tắt của `--print`). Cờ này chạy Claude Code như một lệnh thực thi một lần (one-shot) không có giao diện tương tác. Nó đọc từ standard in và ghi ra standard out, nên có thể pipe dữ liệu giống như bất kỳ công cụ shell nào khác:

> **EN:**
> `claude -p "summarize the changes in this diff"`

**VI:** `claude -p "summarize the changes in this diff"`

> **EN:**
> One thing worth knowing: on its own, `-p` loads the same context an interactive session would, including hooks, skills, plugins, MCP servers, and the CLAUDE.md file. To skip all of that, add `--bare`, covered below.

**VI:** Một điểm đáng lưu ý: khi dùng riêng lẻ, `-p` vẫn nạp cùng một ngữ cảnh như một phiên tương tác thông thường, bao gồm hooks, skills, plugins, MCP servers và file CLAUDE.md. Để bỏ qua tất cả những thứ đó, hãy thêm cờ `--bare` được trình bày bên dưới.

## Getting structured output back
## Nhận lại đầu ra có cấu trúc

> **EN:**
> Because headless mode pipes like any shell tool, you'll often want structured data back instead of prose. You can pair a JSON schema with the JSON output format, and Claude will constrain its output to match your schema.

**VI:** Vì headless mode có thể pipe như mọi công cụ shell khác, bạn sẽ thường muốn nhận lại dữ liệu có cấu trúc thay vì văn bản thuần túy. Bạn có thể kết hợp một JSON schema với định dạng đầu ra JSON, và Claude sẽ ràng buộc đầu ra của mình sao cho khớp với schema của bạn.

> **EN:**
> The object that matches your schema lands in the `structured_output` field of the JSON response. So you can pull it out with a `jq` command and pipe it into a database or another script:

**VI:** Đối tượng khớp với schema của bạn sẽ nằm trong trường `structured_output` của phản hồi JSON. Nhờ vậy, bạn có thể trích xuất nó bằng lệnh `jq` rồi pipe vào cơ sở dữ liệu hoặc một script khác:

```
claude -p "Extract the exported function names from src/core/style.js" \
  --output-format json \
  --json-schema '{"type":"object","properties":{"functions":{"type":"array","items":{"type":"string"}}},"required":["functions"]}' \
  | jq '.structured_output.functions'
```

> **EN:**
> That gives you a clean array you can hand to whatever comes next.

**VI:** Cách này mang lại cho bạn một mảng dữ liệu sạch để truyền sang bước xử lý tiếp theo.

## Multi-step automation with sessions
## Tự động hóa đa bước với sessions

> **EN:**
> For work that happens across multiple steps, you don't have to cram everything into one command. Capture the session's ID from the JSON output and resume it later:

**VI:** Với những công việc diễn ra qua nhiều bước, bạn không cần nhồi nhét mọi thứ vào một lệnh duy nhất. Hãy lấy ID của phiên (session ID) từ đầu ra JSON và tiếp tục nó sau đó:

> **EN:**
> `claude --resume "$(jq -r .session_id /tmp/plan.json)"`

**VI:** `claude --resume "$(jq -r .session_id /tmp/plan.json)"`

> **EN:**
> One script kicks off the work. Another resumes it later with full context. This is handy when the first pass produces a plan and a second pass carries it out.

**VI:** Một script khởi động công việc. Một script khác tiếp tục công việc đó sau với đầy đủ ngữ cảnh. Cách này rất hữu ích khi lượt chạy đầu tiên tạo ra một kế hoạch và lượt chạy thứ hai thực thi kế hoạch đó.

## Consistent runs for CI
## Chạy nhất quán cho CI

> **EN:**
> When CI needs the same setup on every machine, there's a mode built for that.

**VI:** Khi CI cần cùng một thiết lập giống nhau trên mọi máy, có một chế độ được thiết kế riêng cho việc đó.

> **EN:**
> The `--bare` flag skips auto-discovery of hooks, skills, plugins, MCP servers, and the CLAUDE.md file. You get Claude with the Bash, file read, and file edit tools, plus whatever you pass in with a flag like `--settings` or `--mcp-config`. So every machine starts from the same setup, and startup is faster. Bare mode doesn't use your subscription login, so set `ANTHROPIC_API_KEY` first.

**VI:** Cờ `--bare` bỏ qua việc tự động phát hiện hooks, skills, plugins, MCP servers và file CLAUDE.md. Bạn sẽ có Claude cùng các công cụ Bash, đọc file và chỉnh sửa file, cộng thêm bất kỳ cấu hình nào bạn truyền vào qua các cờ như `--settings` hoặc `--mcp-config`. Nhờ đó mọi máy đều khởi đầu từ cùng một thiết lập và thời gian khởi động cũng nhanh hơn. Chế độ bare không sử dụng thông tin đăng nhập gói thuê bao của bạn, vì vậy hãy thiết lập `ANTHROPIC_API_KEY` trước.

## The Agent SDK: Claude Code inside your own app
## Agent SDK: Claude Code ngay bên trong ứng dụng của bạn

> **EN:**
> The last step on the spectrum is the Agent SDK. This gets you a library that embeds Claude Code inside your own TypeScript or Python applications.

**VI:** Mức cuối cùng trên dải lựa chọn là Agent SDK. Công cụ này cung cấp cho bạn một thư viện để nhúng Claude Code vào bên trong các ứng dụng TypeScript hoặc Python của riêng bạn.

> **EN:**
> Both languages expose a `query` function and the same primitives as the CLI. You pass a prompt plus options, like:

**VI:** Cả hai ngôn ngữ đều cung cấp hàm `query` và các thành phần cơ bản (primitives) giống như trên CLI. Bạn truyền vào một prompt cùng các tùy chọn, chẳng hạn:

> **EN:**
> - `allowedTools` to control what Claude can do,

**VI:** - `allowedTools` để kiểm soát những gì Claude có thể làm,

> **EN:**
> - a system prompt,

**VI:** - một system prompt,

> **EN:**
> - and a permission mode.

**VI:** - và một chế độ phân quyền (permission mode).

> **EN:**
> Then you iterate over the messages Claude streams back and handle them however your app needs. It's the same engine as the CLI, just callable from inside your product.

**VI:** Sau đó, bạn duyệt qua các thông điệp mà Claude stream trả về và xử lý chúng theo cách ứng dụng của bạn cần. Đó vẫn là cùng một engine như CLI, chỉ khác là có thể gọi trực tiếp từ bên trong sản phẩm của bạn.

## Which one should you reach for?
## Bạn nên chọn công cụ nào?

> **EN:**
> Here's the quick decision guide:

**VI:** Dưới đây là hướng dẫn chọn nhanh:

> **EN:**
> - **Cloud scheduled tasks** are the default for repeat work. They run on Anthropic's infrastructure with nothing for you to host.

**VI:** - **Cloud scheduled tasks** là lựa chọn mặc định cho các công việc lặp lại. Chúng chạy trên hạ tầng của Anthropic và bạn không phải tự vận hành máy chủ nào.

> **EN:**
> - **Headless mode with `-p`** is for when the job needs your pipeline and you want to pipe data through a script.

**VI:** - **Headless mode với `-p`** dành cho trường hợp công việc cần chạy trong pipeline của bạn và bạn muốn pipe dữ liệu qua một script.

> **EN:**
> - **`--bare`** is for when CI needs the same setup on every machine.

**VI:** - **`--bare`** dành cho trường hợp CI cần thiết lập đồng nhất trên mọi máy.

> **EN:**
> - **The Agent SDK** is for when the work belongs inside your own product.

**VI:** - **Agent SDK** dành cho trường hợp tác vụ thuộc về bên trong chính sản phẩm của bạn.

> **EN:**
> Start with cloud scheduled tasks. Drop down the spectrum only when the job needs the extra control.

**VI:** Hãy bắt đầu với cloud scheduled tasks. Chỉ chuyển xuống các mức sâu hơn khi công việc thực sự cần thêm quyền kiểm soát.
