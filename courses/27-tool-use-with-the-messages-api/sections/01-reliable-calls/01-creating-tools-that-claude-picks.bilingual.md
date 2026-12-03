# 1.1 — Creating tools that Claude picks
**Tiêu đề (VI):** Tạo các tool để Claude chọn đúng
- **Khóa học:** Tool use with the Messages API · **Chương 1:** Reliable calls
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks
- **Bản tiếng Anh nguyên gốc:** [`01-creating-tools-that-claude-picks.en.md`](./01-creating-tools-that-claude-picks.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các model mới hơn.*

> **EN:**
> Say your tool loop works, and then one of these happens:

**VI:** Giả sử tool loop của bạn đã hoạt động, nhưng rồi một trong các tình huống sau xảy ra:

> **EN:**
> - Claude calls the wrong tool.

**VI:** - Claude gọi nhầm tool.

> **EN:**
> - It makes three tool calls for one fact.

**VI:** - Claude thực hiện tới ba tool call chỉ để lấy một thông tin duy nhất.

> **EN:**
> - It passes `0142` where your code wants `MEG-2026-0142`.

**VI:** - Claude truyền vào `0142` trong khi code của bạn cần `MEG-2026-0142`.

> **EN:**
> Claude never receives the function that runs your tool. It sees only the definition you send and the results you return. **So when Claude misuses a tool, look at the definition first.**

**VI:** Claude không bao giờ nhận được hàm thực thi tool của bạn. Nó chỉ nhìn thấy phần định nghĩa bạn gửi lên và kết quả bạn trả về. **Vì vậy, khi Claude dùng sai tool, hãy kiểm tra phần định nghĩa trước tiên.**

> **EN:**
> Meridian has an internal assistant for employees' questions about projects, permits, and billing. Rewriting its tool definitions raised its score from 14 to 26 of 30 test questions, on the same model.

**VI:** Meridian có một trợ lý nội bộ để giải đáp thắc mắc của nhân viên về dự án, giấy phép và thanh toán. Việc viết lại các định nghĩa tool đã nâng điểm số từ 14 lên 26 trên 30 câu hỏi kiểm thử, ngay trên cùng một model.

## What Claude sees of your tool
## Những gì Claude thấy từ tool của bạn

> **EN:**
> **A tool definition is a block of JSON that tells Claude a tool exists.** You send it in the `tools` list of each request.

**VI:** **Định nghĩa tool (tool definition) là một khối JSON cho Claude biết sự tồn tại của một tool.** Bạn gửi nó trong danh sách `tools` của mỗi request.

> **EN:**
> Here is the rewritten definition of Meridian's project tool. It has four parts.

**VI:** Dưới đây là định nghĩa đã được viết lại cho tool tra cứu dự án của Meridian. Nó gồm bốn phần.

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

> **EN:**
> - `name` is what Claude calls the tool by.

**VI:** - `name` là tên dùng để Claude gọi tool.

> **EN:**
> - `description` is plain text that you write and Claude reads. It's cut short here and shown in full in the next section.

**VI:** - `description` là đoạn văn bản thuần do bạn viết để Claude đọc. Phần này được rút gọn ở đây và sẽ hiển thị đầy đủ ở mục tiếp theo.

> **EN:**
> - `input_schema` lists the tool's parameters in JSON Schema, each with a name, a type, and its own description. `required` says which ones must be given.

**VI:** - `input_schema` liệt kê các tham số của tool theo định dạng JSON Schema, mỗi tham số có tên, kiểu dữ liệu và mô tả riêng. `required` quy định những tham số nào bắt buộc phải truyền.

> **EN:**
> - `input_examples` is optional. It shows Claude what a good input looks like, such as a full job number. Each example must be valid against `input_schema`, or the API returns a 400 error.

**VI:** - `input_examples` là trường tùy chọn, giúp minh họa cho Claude biết đầu vào hợp lệ trông như thế nào, chẳng hạn như một mã công việc đầy đủ. Mỗi ví dụ phải hợp lệ theo `input_schema`, nếu không API sẽ trả về lỗi 400.

> **EN:**
> Claude decides whether to make a tool call by reading the user's request and each tool's description.

**VI:** Claude quyết định có thực hiện tool call hay không bằng cách đọc yêu cầu của người dùng và phần mô tả của từng tool.

## Write a detailed description
## Viết phần mô tả chi tiết

> **EN:**
> **Of the four parts, the description does the most.**

**VI:** **Trong bốn phần, phần mô tả đóng vai trò quan trọng nhất.**

> **EN:**
> Aim for at least three to four sentences, more if the tool is complex. Cover four things:

**VI:** Hãy nhắm tới ít nhất ba đến bốn câu, hoặc nhiều hơn nếu tool phức tạp. Cần bao quát bốn nội dung:

> **EN:**
> - What the tool does

**VI:** - Tool làm gì

> **EN:**
> - When to use it, and when not to

**VI:** - Khi nào nên dùng và khi nào không nên dùng

> **EN:**
> - What each parameter means

**VI:** - Ý nghĩa của từng tham số

> **EN:**
> - What it doesn't return

**VI:** - Những gì tool không trả về

> **EN:**
> Here is Meridian's full description:

**VI:** Dưới đây là phần mô tả đầy đủ của Meridian:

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

> **EN:**
> Returns current facts about a single Meridian project: phase,
> schedule status, project lead, hours budgeted and consumed,
> deadline, site city, and client. Use this only when the user asks
> about a specific project by name or job number; if only a partial
> number is given (e.g. 'the 0142 job'), normalize it to the full
> MEG-YYYY-NNNN format before calling. Pass the fields parameter to
> fetch just the fields the question needs instead of the whole
> record. This tool does not return permit or invoicing information.
> Use get_permit_status or get_billing_summary for those.

**VI:** Trả về thông tin hiện tại về một dự án cụ thể của Meridian: giai đoạn,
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

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN:** The most common reason "Claude misused my tool" is the description. This video shows you how to write tool definitions that Claude selects correctly and how to prove it with a before-and-after evaluation.

**VI:** Nguyên nhân phổ biến nhất khiến "Claude dùng sai tool của tôi" nằm ở phần mô tả. Video này sẽ hướng dẫn bạn cách viết các định nghĩa tool để Claude chọn chính xác và cách chứng minh hiệu quả bằng một bài đánh giá (evaluation) trước và sau khi chỉnh sửa.

> **EN:** Claude picks tools by reading your descriptions, so a one-line description is a one-line argument for using it. Write about 3-4 sentences at the minimum, what the tool returns, when to use it, when not to, and what the edge cases might look like. Single-sentence descriptions degrade selections in evaluations. So let's look at this definition. It says what comes back. It names the trigger: "only when the user asks about a specific project by name or job number." It gives the job number format and says what the tool does not return.

**VI:** Claude chọn tool bằng cách đọc phần mô tả của bạn, nên một dòng mô tả ngắn ngủn cũng chỉ mang lại một lý do sơ sài để nó quyết định dùng tool đó. Hãy viết tối thiểu khoảng 3-4 câu: tool trả về gì, khi nào nên dùng, khi nào không nên dùng và các trường hợp biên có thể gặp. Mô tả chỉ có một câu sẽ làm giảm độ chính xác khi chọn tool trong các bài eval. Bây giờ hãy xem định nghĩa này: nó nêu rõ dữ liệu trả về là gì, chỉ định điều kiện kích hoạt — "chỉ khi người dùng hỏi về một dự án cụ thể theo tên hoặc mã công việc" — đưa ra định dạng mã công việc và nói rõ những gì tool không trả về.

> **EN:** That last sentence keeps Claude from calling it for invoice questions, for example. Five thin tools compete with each other. One lookup_project_status with a fields parameter beats get_project_phase, get_project_hours, get_project_lead, and whatever siblings they might have. And the docs recommend an action parameter over splitting each verb into its own tool. Namespaces help once the surface grows. So github_list_prs, slack_send_message. Past what namespacing can manage, say 50-plus tools whose definitions eat the context window, the tool search tool loads definitions on demand. For nested or format-sensitive inputs, add input_examples. The API validates them against your schema and they cost about 20 to 200 tokens.

**VI:** Câu cuối cùng đó giúp ngăn Claude gọi nhầm tool cho các câu hỏi về hóa đơn chẳng hạn. Năm tool quá nhỏ lẻ sẽ cạnh tranh lẫn nhau. Một tool lookup_project_status duy nhất đi kèm tham số fields sẽ hiệu quả hơn nhiều so với việc tách thành get_project_phase, get_project_hours, get_project_lead và các tool tương tự. Tài liệu hướng dẫn cũng khuyến nghị dùng tham số action thay vì tách mỗi động từ thành một tool riêng. Khi số lượng tool tăng lên, việc đặt namespace sẽ rất hữu ích, ví dụ như github_list_prs hay slack_send_message. Còn nếu vượt quá ngưỡng mà namespace có thể quản lý — chẳng hạn hơn 50 tool khiến phần định nghĩa chiếm dụng hết context window — thì tool tìm kiếm tool (tool search tool) sẽ nạp định nghĩa theo nhu cầu. Với các đầu vào lồng nhau hoặc nhạy cảm về định dạng, hãy thêm input_examples. API sẽ kiểm tra tính hợp lệ của chúng theo schema của bạn và phần này chỉ tốn khoảng 20 đến 200 token.

> **EN:** So I got a 30-case selection evaluation: 30 questions an employee would ask, each labeled with the tool that should fire. So our first run here uses the tall, thin tool surface. The thin surface is six one-line tools, one per field.

**VI:** Ở đây tôi có một bài eval chọn tool gồm 30 trường hợp: 30 câu hỏi mà nhân viên thường đặt ra, mỗi câu được gắn nhãn với tool đáng lẽ phải được gọi. Lần chạy đầu tiên này sử dụng bộ tool dàn trải và nhỏ lẻ — gồm sáu tool mô tả một dòng, mỗi tool phụ trách một trường dữ liệu.

> **EN:** And you can see here that the selection accuracy is pretty mediocre and the misses cluster where two thin tools overlap. Same 30 questions, same model. The only change is the tool definitions.

**VI:** Và bạn có thể thấy ở đây độ chính xác khi chọn tool khá kém, các lỗi chọn sai tập trung ở những chỗ hai tool nhỏ lẻ có phạm vi chồng chéo nhau. Vẫn 30 câu hỏi đó, vẫn cùng một model. Thay đổi duy nhất chỉ là các định nghĩa tool.

> **EN:** Now the consolidated version with the fuller descriptions with the same 30 cases that we just ran before. And we can see that our accuracy is climbing a lot. And the overlap misses disappear because there's not really any overlap left to miss.

**VI:** Bây giờ là phiên bản đã được gộp gọn với phần mô tả đầy đủ hơn, chạy trên chính 30 trường hợp lúc nãy. Chúng ta có thể thấy độ chính xác tăng lên rất nhiều. Và các lỗi do chồng chéo biến mất vì thực tế không còn sự chồng chéo nào để mà nhầm lẫn nữa.

> **EN:** We have one more knob that we can tune. Your error messages are prompts too. "Error 404" teaches Claude nothing. "Job number not found, verify format" teaches it exactly what to fix, and it usually self-corrects on the next call.

**VI:** Chúng ta vẫn còn một yếu tố nữa có thể tinh chỉnh. Thông báo lỗi của bạn cũng chính là prompt. "Error 404" không cung cấp cho Claude thông tin gì hữu ích cả. Ngược lại, "Không tìm thấy mã công việc, hãy kiểm tra lại định dạng" chỉ rõ cho Claude biết cần sửa gì, và nó thường tự sửa đúng ngay ở lần gọi tiếp theo.

> **EN:** Write descriptions of three to four sentences that say what the tool returns, when to use it, and when not to. Consolidate thin tools into one with parameters. Add input_examples for tricky formats and return errors that tell Claude how to fix the call. Your tool definitions are prompts, so write them like it.

**VI:** Hãy viết phần mô tả dài ba đến bốn câu nêu rõ tool trả về gì, khi nào nên dùng và khi nào không nên dùng. Gộp các tool nhỏ lẻ thành một tool dùng tham số. Thêm input_examples cho các định dạng phức tạp và trả về thông báo lỗi hướng dẫn Claude cách sửa lệnh gọi. Định nghĩa tool của bạn chính là prompt, vì vậy hãy viết nó với tư duy viết prompt.
