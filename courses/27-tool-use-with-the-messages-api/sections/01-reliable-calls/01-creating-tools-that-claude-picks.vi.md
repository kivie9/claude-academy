# 1.1 — Tạo các tool để Claude chọn đúng

- **Khóa học:** Tool use với Messages API · **Chương 1:** Các lượt gọi đáng tin cậy
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks
- **Bản tiếng Anh gốc:** [`01-creating-tools-that-claude-picks.en.md`](./01-creating-tools-that-claude-picks.en.md)

---

*Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các model mới hơn.*

Giả sử tool loop của bạn đã hoạt động, nhưng rồi một trong các tình huống sau xảy ra:

- Claude gọi nhầm tool.

- Claude thực hiện tới ba tool call chỉ để lấy một thông tin duy nhất.

- Claude truyền vào `0142` trong khi code của bạn cần `MEG-2026-0142`.

Claude không bao giờ nhận được hàm thực thi tool của bạn. Nó chỉ nhìn thấy phần định nghĩa bạn gửi lên và kết quả bạn trả về. **Vì vậy, khi Claude dùng sai tool, hãy kiểm tra phần định nghĩa trước tiên.**

Meridian có một trợ lý nội bộ để giải đáp thắc mắc của nhân viên về dự án, giấy phép và thanh toán. Việc viết lại các định nghĩa tool đã nâng điểm số từ 14 lên 26 trên 30 câu hỏi kiểm thử, ngay trên cùng một model.

## Những gì Claude thấy từ tool của bạn

**Định nghĩa tool (tool definition) là một khối JSON cho Claude biết sự tồn tại của một tool.** Bạn gửi nó trong danh sách `tools` của mỗi request.

Dưới đây là định nghĩa đã được viết lại cho tool tra cứu dự án của Meridian. Nó gồm bốn phần.

```json
{
  "name": "lookup_project_status",
  "description": "Returns current facts about a single Meridian …",
  "input_schema": {
    "type": "object",
    "properties": {
      "project_id": {
        "type": "string",
        "description": "Full Meridian job number in the format MEG-YYYY-NNNN, e.g. MEG-2026-0142."
      },
      "fields": {
        "type": "array",
        "items": {
          "type": "string",
          "enum": ["phase", "status", "lead", "hours", "deadline", "site", "client"]
        },
        "description": "Which fields to return. Omit to return everything."
      }
    },
    "required": ["project_id"]
  },
  "input_examples": [
    {"project_id": "MEG-2026-0142", "fields": ["phase", "status"]},
    {"project_id": "MEG-2025-0417", "fields": ["lead", "hours"]},
    {"project_id": "MEG-2024-0233"}
  ]
}
```

- `name` là tên dùng để Claude gọi tool.

- `description` là đoạn văn bản thuần do bạn viết để Claude đọc. Phần này được rút gọn ở đây và sẽ hiển thị đầy đủ ở mục tiếp theo.

- `input_schema` liệt kê các tham số của tool theo định dạng JSON Schema, mỗi tham số có tên, kiểu dữ liệu và mô tả riêng. `required` quy định những tham số nào bắt buộc phải truyền.

- `input_examples` là trường tùy chọn, giúp minh họa cho Claude biết đầu vào hợp lệ trông như thế nào, chẳng hạn như một mã công việc đầy đủ. Mỗi ví dụ phải hợp lệ theo `input_schema`, nếu không API sẽ trả về lỗi 400.

Claude quyết định có thực hiện tool call hay không bằng cách đọc yêu cầu của người dùng và phần mô tả của từng tool.

## Viết phần mô tả chi tiết

**Trong bốn phần, phần mô tả đóng vai trò quan trọng nhất.**

Hãy nhắm tới ít nhất ba đến bốn câu, hoặc nhiều hơn nếu tool phức tạp. Cần bao quát bốn nội dung:

- Tool làm gì

- Khi nào nên dùng và khi nào không nên dùng

- Ý nghĩa của từng tham số

- Những gì tool không trả về

Dưới đây là phần mô tả đầy đủ của Meridian:

```text
Returns current facts about a single Meridian project: phase,
schedule status, project lead, hours budgeted and consumed,
deadline, site city, and client. Use this only when the user asks
about a specific project by name or job number; if only a partial
number is given (e.g. 'the 0142 job'), normalize it to the full
MEG-YYYY-NNNN format before calling. Pass the fields parame

sts the tool's parameters in JSON Schema, each with a name, a type, and its own description. `required` says which ones must be given.

- `input_examples` is optional. It shows Claude what a good input looks like, such as a full job number. Each example must be valid against `input_schema`, or the API returns a 400 error.

Claude decides whether to make a tool call by reading the user's request and each tool's description.

## Write a detailed description

**Of the four parts, the description does the most.**

Aim for at least three to four sentences, more if the tool is complex. Cover four things:

- What the tool does

- When to use it, and when not to

- What each parameter means

- What it doesn't return

Here is Meridian's full description:

```text

Trả về thông tin hiện tại về một dự án cụ thể của Meridian: giai đoạn,
tình trạng tiến độ, trưởng dự án, số giờ dự toán và đã sử dụng,
hạn chót, thành phố triển khai và khách hàng. Chỉ sử dụng tool này khi người dùng hỏi
về một dự án cụ thể theo tên hoặc mã công việc; nếu chỉ có một phần
mã số (ví dụ: 'công việc 0142'), hãy chuẩn hóa về định dạng đầy đủ
MEG-YYYY-NNNN trước khi gọi. Truyền tham số fields để
chỉ lấy các trường mà câu hỏi cần thay vì toàn bộ
bản ghi. Tool này không trả về thông tin giấy phép hoặc hóa đơn.
Hãy dùng get_permit_status hoặc get_billing_summary cho các thông tin đó.

```

![Meridian's tool description, with each stretch tinted by which of the four things it covers.](/assets/media/e0b09ed3565b678a0ab4bdd0209c8799d35dbc966ad9d2e7a752198942b98c4a.png)

*Meridian's description covers all four things a good description needs.*

Saying when to use the tool, and when not to, helps Claude avoid calling the wrong one. Meridian's description limits the tool to questions about one project. For permits and billing, it names the tools to use.

## Combine overlapping tools into one

A good description can't help much when several tools do nearly the same job.

Meridian's first set had six thin tools, each with a one-line description. Four of them returned one project fact each. Those four overlapped, so Claude had to guess which ones a question needed.

**The fix is to combine the four into one tool, `lookup_project_status`, with a `fields` parameter that says which facts to return.** The other two, for permits and billing, do different jobs, so they stay. Six tools become three.

## Measure the change with an eval

**An eval is a fixed set of test questions with known right answers, run against Claude and scored.** It shows whether the new definitions are better.

Meridian's eval checks whether Claude calls the right tools. It has 30 questions an employee would ask, each labeled with the right tool calls. Meridian ran the 30 questions twice on `claude-sonnet-5`, once with each set of tools.

| Set of tools | Number of tools | Score |
| --- | --- | --- |
| Thin | 6 | 14/30 (47%) |
| Consolidated | 3 | 26/30 (87%) |

## Fix only the part at fault

**To fix one failure, find the part of the definition that's at fault, change only that part, and rerun your eval.**

| What Claude does wrong | Part to change | What to do |
| --- | --- | --- |
| Calls the wrong tool, or more tools than the question needs | The description | Say what each tool does and when to use it. Combine tools that overlap. |
| Passes a value of the wrong type or format | The schema and the examples | Give the format in the parameter's own `description`. Add `input_examples`. |

[Troubleshooting tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use#claude-calls-the-wrong-tool) lists more symptoms and fixes.

## Key takeaways

- Write descriptions of at least three to four sentences, and say when not to use the tool.

- Combine overlapping tools into one tool with parameters.

- Measure changes with an eval.

- To fix one failure, change only the part at fault.

---

## Phụ đề / Lời giảng Video

Nguyên nhân phổ biến nhất khiến "Claude dùng sai tool của tôi" nằm ở phần mô tả. Video này sẽ hướng dẫn bạn cách viết các định nghĩa tool để Claude chọn chính xác và cách chứng minh hiệu quả bằng một bài đánh giá (evaluation) trước và sau khi chỉnh sửa.

Claude chọn tool bằng cách đọc phần mô tả của bạn, nên một dòng mô tả ngắn ngủn cũng chỉ mang lại một lý do sơ sài để nó quyết định dùng tool đó. Hãy viết tối thiểu khoảng 3-4 câu: tool trả về gì, khi nào nên dùng, khi nào không nên dùng và các trường hợp biên có thể gặp. Mô tả chỉ có một câu sẽ làm giảm độ chính xác khi chọn tool trong các bài eval. Bây giờ hãy xem định nghĩa này: nó nêu rõ dữ liệu trả về là gì, chỉ định điều kiện kích hoạt — "chỉ khi người dùng hỏi về một dự án cụ thể theo tên hoặc mã công việc" — đưa ra định dạng mã công việc và nói rõ những gì tool không trả về.

Câu cuối cùng đó giúp ngăn Claude gọi nhầm tool cho các câu hỏi về hóa đơn chẳng hạn. Năm tool quá nhỏ lẻ sẽ cạnh tranh lẫn nhau. Một tool lookup_project_status duy nhất đi kèm tham số fields sẽ hiệu quả hơn nhiều so với việc tách thành get_project_phase, get_project_hours, get_project_lead và các tool tương tự. Tài liệu hướng dẫn cũng khuyến nghị dùng tham số action thay vì tách mỗi động từ thành một tool riêng. Khi số lượng tool tăng lên, việc đặt namespace sẽ rất hữu ích, ví dụ như github_list_prs hay slack_send_message. Còn nếu vượt quá ngưỡng mà namespace có thể quản lý — chẳng hạn hơn 50 tool khiến phần định nghĩa chiếm dụng hết context window — thì tool tìm kiếm tool (tool search tool) sẽ nạp định nghĩa theo nhu cầu. Với các đầu vào lồng nhau hoặc nhạy cảm về định dạng, hãy thêm input_examples. API sẽ kiểm tra tính hợp lệ của chúng theo schema của bạn và phần này chỉ tốn khoảng 20 đến 200 token.

Ở đây tôi có một bài eval chọn tool gồm 30 trường hợp: 30 câu hỏi mà nhân viên thường đặt ra, mỗi câu được gắn nhãn với tool đáng lẽ phải được gọi. Lần chạy đầu tiên này sử dụng bộ tool dàn trải và nhỏ lẻ — gồm sáu tool mô tả một dòng, mỗi tool phụ trách một trường dữ liệu.

Và bạn có thể thấy ở đây độ chính xác khi chọn tool khá kém, các lỗi chọn sai tập trung ở những chỗ hai tool nhỏ lẻ có phạm vi chồng chéo nhau. Vẫn 30 câu hỏi đó, vẫn cùng một model. Thay đổi duy nhất chỉ là các định nghĩa tool.

Bây giờ là phiên bản đã được gộp gọn với phần mô tả đầy đủ hơn, chạy trên chính 30 trường hợp lúc nãy. Chúng ta có thể thấy độ chính xác tăng lên rất nhiều. Và các lỗi do chồng chéo biến mất vì thực tế không còn sự chồng chéo nào để mà nhầm lẫn nữa.

Chúng ta vẫn còn một yếu tố nữa có thể tinh chỉnh. Thông báo lỗi của bạn cũng chính là prompt. "Error 404" không cung cấp cho Claude thông tin gì hữu ích cả. Ngược lại, "Không tìm thấy mã công việc, hãy kiểm tra lại định dạng" chỉ rõ cho Claude biết cần sửa gì, và nó thường tự sửa đúng ngay ở lần gọi tiếp theo.

Hãy viết phần mô tả dài ba đến bốn câu nêu rõ tool trả về gì, khi nào nên dùng và khi nào không nên dùng. Gộp các tool nhỏ lẻ thành một tool dùng tham số. Thêm input_examples cho các định dạng phức tạp và trả về thông báo lỗi hướng dẫn Claude cách sửa lệnh gọi. Định nghĩa tool của bạn chính là prompt, vì vậy hãy viết nó với tư duy viết prompt.
