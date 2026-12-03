# 3.1 — Tác vụ định kỳ và chế độ headless

- **Khóa học:** Claude Code thực chiến · **Chương 3:** Tự động hóa tác vụ lặp lại
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486935
- **Bản tiếng Anh gốc:** [`01-scheduled-tasks-and-headless.en.md`](./01-scheduled-tasks-and-headless.en.md)

---

Khi bạn đã tin tưởng giao cho Claude thực hiện một tác vụ, bước tiếp theo là ngừng làm việc đó thủ công. Nếu vẫn là cùng một prompt chạy theo trigger (tác nhân kích hoạt) lặp lại, bạn không nên phải ngồi canh và tự khởi chạy mỗi lần. Bài học này giới thiệu hai cách để bàn giao công việc đó: cloud scheduled tasks — tác vụ định kỳ trên đám mây (trước đây gọi là routines), nơi bạn không cần xây dựng hạ tầng gì cả, và headless mode (chế độ không giao diện), nơi bạn nắm toàn quyền kiểm soát từ các script của riêng mình.

Hãy hình dung đây là một dải lựa chọn. Ở một đầu là cloud scheduled tasks chạy trên hạ tầng được quản lý của Anthropic. Ở đầu kia là headless mode và Agent SDK, giúp chạy Claude Code ngay từ mã nguồn của bạn. Hãy bắt đầu từ phía bạn phải xây dựng ít nhất.

## Scheduled tasks: prompt được lưu sẵn và chạy trên đám mây

Cloud scheduled task là cách trực tiếp nhất để tự động hóa các công việc lặp đi lặp lại. Không cần script và cũng không cần server. Nó đóng gói ba thành phần: một prompt, repository mà nó thao tác, và mọi Connectors cần thiết. Sau đó, gói này sẽ chạy trên đám mây bất cứ khi nào được kích hoạt.

Điểm mấu chốt là phần hạ tầng thuộc về Anthropic. Bạn không cần để máy của mình chạy qua đêm, cũng không có file workflow nào cần bảo trì. Bạn chỉ cần mô tả công việc một lần và nó sẽ tự động chạy.

Một scheduled task không nhất thiết phải chạy theo lịch cố định. Nó có thể kích hoạt dựa trên một vài loại trigger:

- Lịch cron, chẳng hạn 9 giờ sáng mỗi ngày.

- Một yêu cầu HTTP POST gửi đến API endpoint của nó, để mã nguồn của bạn có thể tự khởi chạy.

- Một sự kiện GitHub, chẳng hạn khi có một pull request mới được tạo.

Bất kỳ tác vụ nào dùng cùng một prompt theo một trigger lặp lại đều rất phù hợp. Ví dụ: kiểm tra dependency mỗi sáng, phân loại PR khi có pull request mới gửi đến, hoặc quét các ticket Sentry hằng ngày để xác định vấn đề nào khẩn cấp nhất.

Dưới đây là mô hình tư duy về những gì một scheduled task gắn kết lại với nhau: một prompt, repo, Connectors và một trigger.

## Hai cách để tạo

Bạn có thể tạo scheduled task trên web tại `claude.ai/code/routines`. Bạn đặt tên cho tác vụ, viết hướng dẫn mô tả những gì Claude cần làm trong mỗi phiên, chọn repository và chọn trigger.

Bạn cũng có thể tạo ngay bên trong Claude Code mà không cần rời khỏi terminal. Chỉ cần chạy lệnh `/schedule` và mô tả điều bạn muốn bằng ngôn ngữ tự nhiên, ví dụ:

`/schedule daily dependency audit at 9am`

Cùng một cách hoạt động dù bạn bắt đầu từ đâu. Hãy chọn cách phù hợp với quy trình làm việc của bạn.

## Ba điều cần biết trước khi phụ thuộc vào cloud scheduled tasks

Trước khi dựa vào cloud scheduled tasks cho bất kỳ công việc quan trọng nào, hãy lưu ý ba giới hạn sau.

- **Cloud scheduled tasks đang ở giai đoạn research preview (bản thử nghiệm nghiên cứu).** Hành vi và các giới hạn sẽ tiếp tục được điều chỉnh, vì vậy đừng ngạc nhiên nếu có sự thay đổi.

- **Lịch định kỳ chạy tối đa mỗi giờ một lần.** Nếu bạn cần tần suất dày hơn, cloud scheduled task không phải là công cụ phù hợp.

- **Các lượt chạy bắt đầu từ một bản clone mới của nhánh mặc định và push lên một nhánh `claude/`, trừ khi prompt của bạn chỉ định một nhánh khác.** Khi sự kiện pull request trên GitHub kích hoạt lượt chạy, repository của pull request đó sẽ bắt đầu từ head commit của pull request, miễn là đó là repository đầu tiên trong scheduled task. Để kiểm soát những nhánh nào lượt chạy được phép push lên, hãy sử dụng branch protection rules hoặc rulesets trên GitHub. GitHub áp dụng các quy tắc này cho quyền truy cập GitHub mà bạn đã kết nối, do đó một quy tắc mà quyền truy cập của bạn có thể bỏ qua sẽ không chặn được thao tác push.

## Headless mode: khi bạn cần môi trường của riêng mình

Cloud scheduled tasks rất tuyệt khi công việc có thể chạy trên hạ tầng của Anthropic. Nhưng đôi khi tác vụ cần môi trường của riêng bạn, hoặc cần logic bao bọc xung quanh lượt chạy. Đó là lúc bạn chuyển sang headless mode — mà tài liệu hiện gọi là non-interactive mode (chế độ không tương tác).

Cốt lõi của headless mode là cờ `-p` (viết tắt của `--print`). Cờ này chạy Claude Code như một lệnh thực thi một lần (one-shot) không có giao diện tương tác. Nó đọc từ standard in và ghi ra standard out, nên có thể pipe dữ liệu giống như bất kỳ công cụ shell nào khác:

`claude -p "summarize the changes in this diff"`

Một điểm đáng lưu ý: khi dùng riêng lẻ, `-p` vẫn nạp cùng một ngữ cảnh như một phiên tương tác thông thường, bao gồm hooks, skills, plugins, MCP servers và file CLAUDE.md. Để bỏ qua tất cả những thứ đó, hãy thêm cờ `--bare` được trình bày bên dưới.

## Nhận lại đầu ra có cấu trúc

Vì headless mode có thể pipe như mọi công cụ shell khác, bạn sẽ thường muốn nhận lại dữ liệu có cấu trúc thay vì văn bản thuần túy. Bạn có thể kết hợp một JSON schema với định dạng đầu ra JSON, và Claude sẽ ràng buộc đầu ra của mình sao cho khớp với schema của bạn.

Đối tượng khớp với schema của bạn sẽ nằm trong trường `structured_output` của phản hồi JSON. Nhờ vậy, bạn có thể trích xuất nó bằng lệnh `jq` rồi pipe vào cơ sở dữ liệu hoặc một script khác:

```
claude -p "Extract the exported function names from src/core/style.js" \
  --output-format json \
  --json-schema '{"type":"object","properties":{"functions":{"type":"array","items":{"type":"string"}}},"required":["functions"]}' \
  | jq '.structured_output.functions'
```

Cách này mang lại cho bạn một mảng dữ liệu sạch để truyền sang bước xử lý tiếp theo.

## Tự động hóa đa bước với sessions

Với những công việc diễn ra qua nhiều bước, bạn không cần nhồi nhét mọi thứ vào một lệnh duy nhất. Hãy lấy ID của phiên (session ID) từ đầu ra JSON và tiếp tục nó sau đó:

`claude --resume "$(jq -r .session_id /tmp/plan.json)"`

Một script khởi động công việc. Một script khác tiếp tục công việc đó sau với đầy đủ ngữ cảnh. Cách này rất hữu ích khi lượt chạy đầu tiên tạo ra một kế hoạch và lượt chạy thứ hai thực thi kế hoạch đó.

## Chạy nhất quán cho CI

Khi CI cần cùng một thiết lập giống nhau trên mọi máy, có một chế độ được thiết kế riêng cho việc đó.

Cờ `--bare` bỏ qua việc tự động phát hiện hooks, skills, plugins, MCP servers và file CLAUDE.md. Bạn sẽ có Claude cùng các công cụ Bash, đọc file và chỉnh sửa file, cộng thêm bất kỳ cấu hình nào bạn truyền vào qua các cờ như `--settings` hoặc `--mcp-config`. Nhờ đó mọi máy đều khởi đầu từ cùng một thiết lập và thời gian khởi động cũng nhanh hơn. Chế độ bare không sử dụng thông tin đăng nhập gói thuê bao của bạn, vì vậy hãy thiết lập `ANTHROPIC_API_KEY` trước.

## Agent SDK: Claude Code ngay bên trong ứng dụng của bạn

Mức cuối cùng trên dải lựa chọn là Agent SDK. Công cụ này cung cấp cho bạn một thư viện để nhúng Claude Code vào bên trong các ứng dụng TypeScript hoặc Python của riêng bạn.

Cả hai ngôn ngữ đều cung cấp hàm `query` và các thành phần cơ bản (primitives) giống như trên CLI. Bạn truyền vào một prompt cùng các tùy chọn, chẳng hạn:

- `allowedTools` để kiểm soát những gì Claude có thể làm,

- một system prompt,

- và một chế độ phân quyền (permission mode).

Sau đó, bạn duyệt qua các thông điệp mà Claude stream trả về và xử lý chúng theo cách ứng dụng của bạn cần. Đó vẫn là cùng một engine như CLI, chỉ khác là có thể gọi trực tiếp từ bên trong sản phẩm của bạn.

## Bạn nên chọn công cụ nào?

Dưới đây là hướng dẫn chọn nhanh:

- **Cloud scheduled tasks** là lựa chọn mặc định cho các công việc lặp lại. Chúng chạy trên hạ tầng của Anthropic và bạn không phải tự vận hành máy chủ nào.

- **Headless mode với `-p`** dành cho trường hợp công việc cần chạy trong pipeline của bạn và bạn muốn pipe dữ liệu qua một script.

- **`--bare`** dành cho trường hợp CI cần thiết lập đồng nhất trên mọi máy.

- **Agent SDK** dành cho trường hợp tác vụ thuộc về bên trong chính sản phẩm của bạn.

Hãy bắt đầu với cloud scheduled tasks. Chỉ chuyển xuống các mức sâu hơn khi công việc thực sự cần thêm quyền kiểm soát.
