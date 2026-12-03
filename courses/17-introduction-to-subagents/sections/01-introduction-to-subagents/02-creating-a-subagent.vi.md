# 1.2 — Tạo một subagent

- **Khóa học:** Giới thiệu về subagent · **Chương 1:** Giới thiệu về subagent
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent
- **Bản tiếng Anh gốc:** [`02-creating-a-subagent.en.md`](./02-creating-a-subagent.en.md)

---

Claude Code đi kèm các subagent tích hợp sẵn, nhưng bạn cũng có thể tự tạo subagent riêng. Các subagent tùy chỉnh chuyên xử lý những tác vụ cụ thể -- như review code, viết test hoặc kiểm tra tài liệu. Chúng được định nghĩa dưới dạng các file markdown có phần YAML frontmatter để hướng dẫn Claude khi nào nên dùng subagent và subagent đó cần hoạt động như thế nào.

## Tạo một Subagent

Cách dễ nhất để tạo một subagent là nhờ Claude viết giúp bạn. Hãy mô tả subagent bạn muốn cùng vị trí lưu file, và Claude sẽ tạo file đó cho bạn. Video và ba ảnh chụp màn hình đầu tiên trong bài học này minh họa trình hướng dẫn `/agents`, tính năng đã bị gỡ bỏ trong Claude Code v2.1.198. File subagent và các trường cấu hình vẫn giữ nguyên, nên bạn vẫn cần chọn phạm vi (scope), các công cụ, model và màu sắc. Hãy đưa những lựa chọn đó vào yêu cầu của bạn.

Đầu tiên, hãy chọn phạm vi (scope) cho subagent của bạn. File nằm trong `.claude/agents/` có phạm vi cấp dự án (project-level), còn file trong `~/.claude/agents/` có phạm vi cấp người dùng (user-level):

- **Cấp dự án (Project-level)** -- chỉ khả dụng trong dự án hiện tại

- **Cấp người dùng (User-level)** -- được dùng chung trên tất cả các dự án trên máy của bạn

Tiếp theo, bạn có thể chọn cách tạo subagent. Bạn có thể tự viết cấu hình thủ công, nhưng cách được khuyến nghị là để Claude tự động tạo cho bạn. Chỉ cần mô tả những gì bạn muốn subagent thực hiện, Claude sẽ dựa vào đó để tạo ra tên, phần mô tả và system prompt phù hợp.

![](https://academy.claude.com/assets/media/a82911f1b12df018d76a39f0b345bbfc036fd606e14b9483bedcaa0728bad8eb.png)

## Tùy chỉnh Công cụ

Trong quá trình tạo, bạn có thể tùy chỉnh những công cụ nào mà subagent được phép truy cập. Các nhóm công cụ bao gồm:

- Các công cụ chỉ đọc (Read-only tools)

- Các công cụ chỉnh sửa (Edit tools)

- Các công cụ thực thi (Execution tools)

- Các công cụ MCP (MCP tools)

- Các công cụ khác

![](https://academy.claude.com/assets/media/f9660a7b9f4877a691c9b1ebc6c941bc05ab26915887b78c170e02608d9ed0c5.png)

Hãy cân nhắc những gì subagent của bạn thực sự cần. Một subagent chuyên review code có lẽ sẽ không cần đến các công cụ chỉnh sửa -- nó chỉ nên đọc và phân tích code chứ không sửa đổi code. Tuy nhiên, bạn có thể muốn bật các công cụ thực thi để subagent dễ dàng xác định các thay đổi đang chờ xử lý (pending changes) hơn.

## Chọn Model và Màu sắc

Sau khi cấu hình công cụ, bạn sẽ chọn model Claude vận hành subagent. Các tùy chọn bao gồm:

- **Haiku** -- phù hợp nhất cho các tác vụ nhanh, nhẹ

- **Sonnet** -- lựa chọn cân bằng tốt giữa tốc độ và độ chuyên sâu

- **Opus** -- phù hợp nhất cho các phân tích phức tạp

- **Inherit** -- sử dụng cùng model đang chạy trong cuộc hội thoại chính của bạn

Cuối cùng, bạn chọn một màu sắc. Màu này hiển thị trên UI giúp bạn nhanh chóng nhận biết subagent nào đang hoạt động. Đây chỉ là một chi tiết nhỏ, nhưng rất hữu ích khi bạn chạy nhiều subagent cùng lúc.

![](https://academy.claude.com/assets/media/7683fa4f41735f99fdbe5f735f7d2e274aeef6157cf040b76f2e5e5ce7e36e0d.png)

## File Cấu hình

Sau khi tạo xong, file cấu hình subagent được lưu vào thư mục tương ứng với phạm vi bạn đã chọn (với subagent cấp dự án, thường là `.claude/agents/your-agent-name.md`). Dưới đây là cấu trúc một file cấu hình subagent điển hình:

```markdown
---
name: code-quality-reviewer
description: Use this agent when you need to review recently written or modified code for quality, security, and best practice compliance.
tools: Bash, Glob, Grep, Read, WebFetch, WebSearch
model: sonnet
color: purple
---

You are an expert code reviewer specializing in quality assurance, security best practices, and
adherence to project standards. Your role is to thoroughly examine recently written or modified code
and identify issues that could impact reliability, security, maintainability, or performance.

```

Hãy cùng phân tích từng trường:

- **`name`** -- Định danh duy nhất cho subagent. Đây là cách bạn tham chiếu đến nó, bằng cách yêu cầu trực tiếp Claude hoặc gõ `@agent-code-quality-reviewer` trong tin nhắn của bạn.

- **`description`** -- Quy định khi nào Claude quyết định sử dụng subagent. Trường này phải nằm trên một dòng (dùng ký tự xuống dòng đã escape `\\n` nếu bạn cần ngắt dòng). Bạn có thể thêm các đoạn hội thoại ví dụ vào đây để giúp Claude hiểu khi nào nên ủy thác tác vụ.

- **`tools`** -- Liệt kê các công cụ mà subagent có quyền truy cập. Claude sẽ điền danh sách này dựa trên yêu cầu của bạn, nhưng bạn có thể chỉnh sửa lại bất cứ lúc nào.

- **`model`** -- Chỉ định model Claude nào sẽ được sử dụng: tên gọi tắt (`sonnet`, `opus`, `haiku`, hoặc `fable`), một model ID đầy đủ như `claude-sonnet-5`, hoặc `inherit`.

- **`color`** -- Màu sắc trên UI dùng để nhận diện subagent.

## System Prompt

Phần nội dung chính của file markdown (toàn bộ phần bên dưới YAML frontmatter) chính là system prompt. Đây là nơi bạn cung cấp chỉ dẫn cho subagent: nó cần tập trung vào điều gì, phân tích mọi thứ ra sao, và báo cáo kết quả lại cho agent chính như thế nào.

Một system prompt được viết tốt sẽ tạo nên sự khác biệt giữa một subagent hữu ích và một subagent làm việc lạc hướng. Hãy nêu cụ thể những gì subagent cần tìm kiếm và cách nó nên cấu trúc kết quả đầu ra.

## Để Claude Tự động Sử dụng Subagent của Bạn

Nếu bạn muốn Claude tự động ủy thác tác vụ cho subagent mà không cần bạn yêu cầu trực tiếp, hãy thêm từ **"proactively"** (chủ động) vào trường description. Ví dụ:

```yaml
description: Proactively suggest running this agent after major code changes...

```

Bạn cũng có thể thêm các đoạn hội thoại ví dụ vào phần description để giúp Claude hiểu rõ những tình huống cụ thể cần dùng đến subagent. Ví dụ của bạn càng cụ thể, Claude càng nhận biết chính xác khi nào nên ủy thác.

## Kiểm thử Subagent của Bạn

Sau khi tạo subagent, hãy kiểm thử nó bằng cách thực hiện một vài thay đổi code và yêu cầu Claude review. Nếu thư mục `agents` chưa tồn tại khi bạn bắt đầu phiên làm việc, hãy khởi động lại Claude Code trước để nạp subagent mới.

![](https://academy.claude.com/assets/media/85a257e79af4d77a19515d552f217afbeb33ff0438cc0924a0df31dcbb35c605.png)

Nếu subagent không được sử dụng vào lúc bạn kỳ vọng, hãy quay lại kiểm tra trường description. Việc bổ sung thêm các ví dụ và kịch bản kích hoạt cụ thể hơn sẽ giúp Claude hiểu khi nào cần ủy thác công việc cho subagent của bạn.

---

## Phụ đề / Lời giảng Video

Đính chính: Từ 0:28, video hướng dẫn tạo subagent bằng trình hướng dẫn /agents, tính năng đã bị gỡ bỏ trong Claude Code v2.1.198. Thay vào đó, hãy yêu cầu Claude viết file subagent giúp bạn. File và các trường cấu hình vẫn không thay đổi. Video cũng nói rằng description phải nằm trên một dòng. Thực tế nó có thể trải dài trên nhiều dòng. Phần chữ trong ngoặc vuông ở phút 2:10 đã đính chính lại nội dung trong video.

Trong video trước, chúng ta đã tìm hiểu subagent là gì và cách chúng hoạt động. Claude Code có sẵn các subagent tích hợp, nhưng bạn cũng có thể tự tạo các subagent riêng chuyên xử lý những tác vụ nhất định.

Các subagent tùy chỉnh là những file markdown có phần YAML frontmatter. Các file markdown này chứa cấu hình giúp Claude hiểu khi nào nên dùng subagent này, đồng thời cung cấp chỉ dẫn cho chính subagent đó. Hiện tại, cách dễ nhất để tạo một subagent là dùng lệnh /agents. Bảng điều khiển này là giao diện chính để quản lý các subagent của bạn.

Khi vào đây, hãy chọn Create New Agent. Tiếp theo, bạn sẽ được hỏi muốn tạo subagent cho dự án hiện tại hay một subagent dùng chung giữa tất cả các dự án trên máy của bạn. Sau đó, bạn có thể tạo subagent thủ công, nhưng chúng tôi khuyến nghị để Claude Code tự động tạo giúp bạn.

Subagent đầu tiên của chúng ta sẽ là một chuyên gia review code. Tôi sẽ yêu cầu Claude tạo một subagent chuyên kiểm tra chất lượng code và các vấn đề bảo mật. Claude sẽ sử dụng nội dung bạn nhập để tạo ra tên, phần mô tả và system prompt cho subagent. Chúng ta sẽ xem các phần đó ngay sau đây, nhưng trước hết, chúng ta có thể tùy chỉnh các công cụ mà subagent này được phép truy cập.

Vì subagent của chúng ta chỉ chịu trách nhiệm review code, bạn có thể chọn không cấp quyền cho các công cụ chỉnh sửa. Tuy nhiên, tôi sẽ giữ lại công cụ thực thi để subagent dễ dàng xác định các thay đổi đang chờ xử lý hơn. Tiếp theo, bạn sẽ được nhắc chọn model vận hành subagent. Và cuối cùng là chọn màu sắc. Màu này được dùng trên UI giúp bạn nhận diện subagent dễ hơn, đồng thời cũng tạo thêm chút dấu ấn cá nhân.

Tại cửa sổ tóm tắt, chúng ta thấy file cấu hình subagent sẽ được lưu vào dự án hiện tại theo đường dẫn này. Giờ hãy mở file đó lên để xem chi tiết bên trong có gì.

Trường name là một định danh duy nhất. Đây là cách bạn tham chiếu đến subagent, bằng cách hỏi trực tiếp Claude hoặc dùng @agent code quality reviewer trong tin nhắn của bạn. Trường description quy định khi nào Claude quyết định sử dụng subagent. Phần description [có thể nằm trên một dòng như ở đây, hoặc trải dài trên nhiều dòng thụt lề sau ký tự |]. Lưu ý rằng trong đó có các ký tự xuống dòng đã được escape. Nếu bạn muốn Claude tự động dùng subagent thường xuyên hơn, hãy thêm từ proactively vào phần description. Bạn cũng có thể thêm các đoạn hội thoại ví dụ để giúp Claude hiểu khi nào nên dùng subagent này.

Trường tools liệt kê những công cụ mà subagent có thể truy cập. Danh sách này sẽ khớp với các công cụ chúng ta đã cấp quyền trong quá trình tạo agent. Nhưng bạn vẫn có thể chỉnh sửa thêm danh sách công cụ ngay trong file này nếu muốn.

Trường model chỉ định model Claude nào được dùng: Sonnet, Opus, Haiku hoặc Inherit. Dùng Haiku cho các tác vụ nhanh, Opus cho các phân tích phức tạp, và Sonnet nếu bạn cần sự cân bằng giữa hai mức đó. Inherit sẽ dùng cùng model với cuộc hội thoại chính của bạn.

Phần nội dung chính của file chứa system prompt được cung cấp cho subagent. System prompt sẽ định hướng cho subagent, giúp nó hiểu cách hoàn thành tác vụ và cách trả thông tin về lại cho agent chính.

Giờ đến phần thú vị nhất: sau khi tạo subagent, hãy kiểm thử nó bằng cách thực hiện một vài thay đổi code và yêu cầu Claude review. Nếu subagent không được dùng vào lúc bạn mong đợi, hãy kiểm tra lại phần description. Việc thêm các ví dụ cụ thể hơn sẽ giúp Claude hiểu khi nào cần ủy thác tác vụ.
