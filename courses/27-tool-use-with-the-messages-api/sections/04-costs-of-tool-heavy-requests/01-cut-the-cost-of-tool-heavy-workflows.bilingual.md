# 4.1 — Cut the cost of tool-heavy workflows
**Tiêu đề (VI):** Cắt giảm chi phí cho các workflow dùng nhiều tool
- **Khóa học:** Tool use with the Messages API · **Chương 4:** Costs of tool-heavy requests
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/cut-the-cost-of-tool-heavy-workflows
- **Bản tiếng Anh nguyên gốc:** [`01-cut-the-cost-of-tool-heavy-workflows.en.md`](./01-cut-the-cost-of-tool-heavy-workflows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Cut the cost of tool-heavy workflows

**VI:** Cắt giảm chi phí cho các workflow dùng nhiều tool

> **EN:**
> SummaryTranscript

**VI:** Tóm tắt / Transcript

> **EN:**
> Your agent works, then traffic arrives and the bill becomes the bug. Here's how you can cut the cost of tool-heavy workflows. Answering the utilization question the normal way means dozens of model turns. Call get_employee_hours for one engineer, get a timesheet back into context, call again, again, again, again, again. Every intermediate result lands in the context window, and you pay for all of it on every subsequent turn.

**VI:** Agent của bạn hoạt động ổn định, nhưng khi lưu lượng truy cập tăng lên, hóa đơn chi phí lại trở thành vấn đề. Dưới đây là cách bạn có thể cắt giảm chi phí cho các workflow dùng nhiều tool. Để trả lời câu hỏi về tỷ lệ sử dụng nhân sự (utilization) theo cách thông thường, mô hình sẽ phải chạy hàng chục lượt (turn): gọi get_employee_hours cho một kỹ sư, nhận bảng chấm công (timesheet) đưa vào ngữ cảnh, rồi lại gọi tiếp, lặp đi lặp lại hết lần này đến lần khác. Mọi kết quả trung gian đều nằm trong context window (cửa sổ ngữ cảnh), và bạn phải trả phí cho toàn bộ lượng dữ liệu đó ở mọi lượt tiếp theo.

> **EN:**
> The model reads kilobytes of timesheets to produce one short list. Programmatic tool calling flips it. Claude writes a Python script inside the code execution sandbox, and that script calls your tools in a loop. The intermediate results flow through the script, not the context window. So only the final output reaches the model.

**VI:** Mô hình phải đọc hàng kilobyte bảng chấm công chỉ để tạo ra một danh sách ngắn. Programmatic tool calling (gọi tool bằng mã lập trình) đảo ngược cách làm này. Claude viết một script Python bên trong sandbox thực thi mã (code execution sandbox), và script đó sẽ gọi các tool của bạn trong một vòng lặp. Các kết quả trung gian đi qua script chứ không đi vào context window. Nhờ vậy, chỉ có đầu ra cuối cùng mới đến được mô hình.

> **EN:**
> The setup is your normal tool definition plus one field: allowed_callers, which points at the code execution tool. Current identifier in the tool reference. Make sure that you document each tool's output JSON shape in this description, because Claude's script is going to json.loads your result, and it can only parse what it knows the shape of.

**VI:** Cách thiết lập rất đơn giản: bạn dùng định nghĩa tool thông thường và thêm một trường là allowed_callers trỏ đến tool thực thi mã (code execution tool) theo định danh hiện hành trong tài liệu tham chiếu tool. Hãy đảm bảo bạn mô tả rõ cấu trúc JSON đầu ra của từng tool trong phần mô tả này, vì script của Claude sẽ dùng json.loads để đọc kết quả và chỉ có thể phân tích cú pháp khi biết trước cấu trúc dữ liệu.

> **EN:**
> So let's run this normal loop first, the classic way. 40 engineers, 40 tool calls, and 40 timesheets accumulating in context. Now watch the input token counter climb. On every turn as the conversation rereads itself.

**VI:** Trước tiên, hãy chạy vòng lặp thông thường theo cách truyền thống: 40 kỹ sư, 40 lần tool call và 40 bảng chấm công tích tụ dần trong ngữ cảnh. Giờ hãy quan sát bộ đếm input token tăng vọt qua từng lượt khi cuộc hội thoại liên tục đọc lại toàn bộ nội dung trước đó.

> **EN:**
> Yeah, look at that. The classic run miscounts the roster, but both runs land on the same six names. Now, programmatically, Claude writes one script. It loops over the engineers. It calls a tool. It filters below the threshold and prints just that short list right here.

**VI:** Hãy nhìn xem: lượt chạy truyền thống đếm nhầm danh sách nhân sự, nhưng cả hai cách đều trả về đúng sáu cái tên như nhau. Còn khi thực hiện theo hướng lập trình (programmatically), Claude chỉ viết một script duy nhất. Script này lặp qua danh sách kỹ sư, gọi tool, lọc những người dưới ngưỡng quy định và chỉ in ra danh sách ngắn gọn đó ngay tại đây.

> **EN:**
> The script runs in the sandbox and 40 results flow through it. And the model sees six names. One, two, three, four, five, six. But the token counter barely moves. Now, while a programmatic call is paused waiting on one of your tool results, include the container ID on the follow-up request and know that a pending call times out after a few minutes.

**VI:** Script chạy trong sandbox và xử lý cả 40 kết quả, còn mô hình chỉ nhìn thấy sáu cái tên: một, hai, ba, bốn, năm, sáu. Trong khi đó, bộ đếm token hầu như không nhúc nhích. Lưu ý rằng khi một lệnh gọi theo chương trình tạm dừng để chờ kết quả tool từ bạn, hãy đính kèm container ID vào request tiếp theo và nhớ rằng lệnh gọi đang chờ sẽ hết hạn (timeout) sau vài phút.

> **EN:**
> Cool. So we got this token cost right here. Let's go ahead and open it. And you can see right here that our classic loop takes way more input tokens by an order of magnitude versus the programmatic one. The saving is this big because the 40 lookups don't depend on each other. When each call needs Claude to reason over the last result, programmatic calling helps a lot less.

**VI:** Tuyệt vời. Chúng ta đã có số liệu chi phí token ngay tại đây, hãy mở ra xem. Bạn có thể thấy vòng lặp truyền thống tiêu tốn lượng input token nhiều hơn hẳn theo cấp số nhân so với cách gọi bằng mã lập trình. Mức tiết kiệm lớn đến vậy là do 40 lượt tra cứu này không phụ thuộc vào nhau. Khi mỗi lần gọi đều cần Claude suy luận dựa trên kết quả trước đó, programmatic calling sẽ phát huy ít tác dụng hơn nhiều.

> **EN:**
> Now prompt caching can work on your tools. Your tool definitions are re-sent on every request and a 14-tool agent re-pays for them every single time. So put cache_control on the last tool in the list and the whole tools prefix caches. One thing though is that the cache invalidates through the tools, system, messages prefix in that order. So rewriting any tool definition busts the hit. So we have one line of code here. Watch the before-and-after input cost across eight real queries.

**VI:** Tiếp theo, bạn có thể áp dụng prompt caching cho các tool của mình. Các định nghĩa tool được gửi lại trong mọi request, và một agent có 14 tool sẽ phải trả phí lại cho chúng ở mỗi lần gọi. Vì vậy, hãy đặt cache_control vào tool cuối cùng trong danh sách để toàn bộ phần tiền tố (prefix) của tools được cache. Tuy nhiên, cần lưu ý là bộ nhớ đệm sẽ bị mất hiệu lực theo thứ tự tiền tố tools, system, messages; do đó, việc sửa lại bất kỳ định nghĩa tool nào cũng sẽ làm mất cache hit. Chúng ta có một dòng code ở đây. Hãy quan sát chi phí đầu vào trước và sau khi áp dụng qua tám truy vấn thực tế.

> **EN:**
> Programmatic tool calling routes intermediate results through a sandbox script, so the model only sees the final answer. Document your output shapes, carry the container ID while paused, and cache your tool definitions with one cache_control line.

**VI:** Programmatic tool calling điều hướng các kết quả trung gian qua một script trong sandbox để mô hình chỉ nhận câu trả lời cuối cùng. Hãy mô tả rõ cấu trúc đầu ra, truyền kèm container ID khi tạm dừng và cache các định nghĩa tool chỉ với một dòng cache_control.

> **EN:**
> The bill was the bug, but these two knobs are the patch.

**VI:** Hóa đơn chi phí chính là lỗi cần sửa, và hai tùy chỉnh này chính là bản vá.

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các mô hình mới hơn.*

> **EN:**
> **An agent that uses tools sends everything again on every request, so its cost grows with each tool call.** Each request carries the tool definitions, the system prompt, the question, and every tool result so far. Those are its input tokens, and each one is billed.

**VI:** **Một agent sử dụng tool sẽ gửi lại toàn bộ dữ liệu trong mỗi request, vì vậy chi phí tăng lên theo từng lần tool call.** Mỗi request đều mang theo các định nghĩa tool, system prompt, câu hỏi và mọi kết quả tool tính đến thời điểm đó. Tất cả đều là input token và mỗi token đều bị tính phí.

> **EN:**
> Programmatic tool calling and prompt caching both cut that cost.

**VI:** Cả programmatic tool calling và prompt caching đều giúp cắt giảm chi phí này.

> **EN:**
> Meridian is a fictional engineering consultancy with 40 engineers. Its agent got one question: Which engineers were under 70% utilization in June 2026? The agent had two tools. `list_employees` returns the roster, and `get_employee_hours` returns one engineer's timesheet.

**VI:** Meridian là một công ty tư vấn kỹ thuật giả định với 40 kỹ sư. Agent của công ty nhận một câu hỏi: Những kỹ sư nào có tỷ lệ sử dụng thời gian (utilization) dưới 70% trong tháng 6 năm 2026? Agent này có hai tool: `list_employees` trả về danh sách nhân sự, và `get_employee_hours` trả về bảng chấm công của một kỹ sư.

> **EN:**
> Answering that question took the agent 42 requests and 1,124,799 input tokens. The whole run cost $2.29 in tokens.

**VI:** Để trả lời câu hỏi đó, agent đã tốn 42 request và 1,124,799 input token. Toàn bộ lượt chạy tốn $2.29 tiền token.

## Measure the input tokens in each request
## Đo lường input token trong mỗi request

> **EN:**
> **Print `usage.input_tokens` each time a response comes back, because those counts show you where the cost is.**

**VI:** **Hãy in ra `usage.input_tokens` mỗi khi nhận được phản hồi, vì những con số này cho thấy chi phí đang phát sinh ở đâu.**

```python
resp = client.messages.create(...)
print(resp.usage.input_tokens, "input tokens")
```

> **EN:**
> Meridian's agent runs a classic loop, where each response asks for one tool call. Here are two of its counts.

**VI:** Agent của Meridian chạy theo một vòng lặp truyền thống, trong đó mỗi phản hồi yêu cầu một tool call. Dưới đây là hai trong số các số đo của nó.

> **EN:**
> | Request | What it carries | Input tokens |
> | --- | --- | --- |
> | Request 1 | Tool definitions, system prompt, and question | 606 |
> | Request 37 | The same, plus 36 earlier tool results | 47,905 |

**VI:** | Request | Dữ liệu mang theo | Input token |
| --- | --- | --- |
| Request 1 | Định nghĩa tool, system prompt và câu hỏi | 606 |
| Request 37 | Như trên, cộng thêm 36 kết quả tool trước đó | 47,905 |

> **EN:**
> Request 1 carries only what every request sends. Later requests add tool calls and their results. Compare the two counts to see which part grew.

**VI:** Request 1 chỉ mang theo những dữ liệu cố định mà mọi request đều gửi. Các request sau đó cộng dồn thêm các tool call và kết quả trả về. Hãy so sánh hai con số để thấy phần nào đã phình to ra.

## Keep tool results out of what Claude reads
## Giữ kết quả tool nằm ngoài dữ liệu Claude đọc

> **EN:**
> With [programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling#how-programmatic-tool-calling-works), Claude writes a script that calls your tools, and the code execution tool runs it in a container. **Only what the script prints reaches Claude.** Meridian's 40 timesheets stay with the script, and Claude gets its short printout.

**VI:** Với [programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling#how-programmatic-tool-calling-works), Claude viết một script để gọi các tool của bạn, và code execution tool sẽ chạy script đó trong một container. **Chỉ những gì script in ra mới đến được với Claude.** 40 bảng chấm công của Meridian nằm lại trong script, còn Claude chỉ nhận được kết quả in ngắn gọn.

> **EN:**
> **Check your tools and your model first.** As of October 2026, programmatic tool calling [doesn't support tools marked strict: true](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling#feature-incompatibilities). It also doesn't support `disable_parallel_tool_use`, the `tool_choice` setting that limits Claude to one tool call in each response. `tool_choice` can't force Claude to call a tool from the script.

**VI:** **Hãy kiểm tra các tool và mô hình của bạn trước.** Tính đến tháng 10 năm 2026, programmatic tool calling [không hỗ trợ các tool được đánh dấu strict: true](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling#feature-incompatibilities). Tính năng này cũng không hỗ trợ `disable_parallel_tool_use` (tùy chọn `tool_choice` giới hạn Claude chỉ thực hiện một tool call trong mỗi phản hồi). `tool_choice` cũng không thể ép Claude gọi một tool từ bên trong script.

> **EN:**
> Claude Haiku 4.5 doesn't support the feature. The feature runs on the Claude API, Claude Platform on AWS, and Microsoft Foundry deployments hosted on Anthropic.

**VI:** Claude Haiku 4.5 không hỗ trợ tính năng này. Tính năng hoạt động trên Claude API, Claude Platform trên AWS và các bản triển khai Microsoft Foundry được lưu trữ trên Anthropic.

> **EN:**
> Turning on programmatic tool calling takes four changes.

**VI:** Để bật programmatic tool calling, bạn cần thực hiện bốn thay đổi.

> **EN:**
> - **Add the code execution tool to your `tools` list.**

**VI:** - **Thêm code execution tool vào danh sách `tools` của bạn.**

> **EN:**
> - **Mark the tools the script may call.** Give each one an `allowed_callers` field that names the code execution tool at [version code_execution_20260120 or later](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference).

**VI:** - **Đánh dấu những tool mà script được phép gọi.** Gán cho mỗi tool một trường `allowed_callers` chỉ định tên của code execution tool từ [phiên bản code_execution_20260120 trở lên](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference).

> **EN:**
> - **Send the container's ID back.** Read it from each response that stops for a tool call, and send it with the request that returns your tool results.

**VI:** - **Gửi lại ID của container.** Đọc ID này từ mỗi phản hồi bị dừng lại để chờ tool call, sau đó gửi kèm nó trong request trả về kết quả tool của bạn.

> **EN:**
> - **Describe each tool's result.** Say in the description what shape it takes, because the script has to parse it. Here's Meridian's description for `get_employee_hours`.

**VI:** - **Mô tả kết quả của từng tool.** Ghi rõ cấu trúc dữ liệu trả về trong phần mô tả, vì script cần phải phân tích cú pháp (parse) kết quả đó. Dưới đây là mô tả của Meridian cho `get_employee_hours`.

> **EN:**
> `Returns one engineer's hours for the month as JSON: {"name": str, "billable_hours": float, "utilization": float 0-1}`

**VI:** `Returns one engineer's hours for the month as JSON: {"name": str, "billable_hours": float, "utilization": float 0-1}`

> **EN:**
> Here's Meridian's loop after these changes.

**VI:** Dưới đây là vòng lặp của Meridian sau khi thực hiện các thay đổi này.

```python
CODE_EXECUTION = "code_execution_20260120"
TOOLS = [
    {"type": CODE_EXECUTION, "name": "code_execution"},
    {**LIST_EMPLOYEES, "allowed_callers": [CODE_EXECUTION]},
    {**GET_EMPLOYEE_HOURS, "allowed_callers": [CODE_EXECUTION]},
]

messages = [{"role": "user", "content": QUESTION}]
container = None
while True:
    resp = client.messages.create(
        model="claude-sonnet-5", max_tokens=4096,
        tools=TOOLS, messages=messages, container=container,
    )
    print(resp.usage.input_tokens, "input tokens")
    if resp.stop_reason not in ("tool_use", "pause_turn"):
        break
    container = resp.container.id
    messages.append({"role": "assistant", "content": resp.content})
    if resp.stop_reason == "tool_use":
        messages.append({"role": "user", "content": run_tools(resp)})
print("".join(b.text for b in resp.content if b.type == "text"))
```

> **EN:**
> - `LIST_EMPLOYEES` and `GET_EMPLOYEE_HOURS` are Meridian's tool definitions.

**VI:** - `LIST_EMPLOYEES` và `GET_EMPLOYEE_HOURS` là các định nghĩa tool của Meridian.

> **EN:**
> - Your own `run_tools` runs each tool call and returns the results.

**VI:** - Hàm `run_tools` của riêng bạn thực thi từng tool call và trả về kết quả.

> **EN:**
> - On `pause_turn`, the loop sends the response back and continues.

**VI:** - Khi gặp `pause_turn`, vòng lặp gửi lại phản hồi đó và tiếp tục chạy.

> **EN:**
> When the script calls a tool, the response's `stop_reason` is `"tool_use"`. Your code runs the tool, and the result goes to the script, not to Claude. The script can run tools in parallel, so one response can hold more than one tool call.

**VI:** Khi script gọi một tool, `stop_reason` của phản hồi sẽ là `"tool_use"`. Mã của bạn chạy tool đó và kết quả được chuyển về cho script, chứ không gửi cho Claude. Script có thể chạy song song nhiều tool, vì vậy một phản hồi có thể chứa nhiều hơn một tool call.

> **EN:**
> Here's the same question answered both ways.

**VI:** Dưới đây là kết quả khi trả lời cùng một câu hỏi theo cả hai cách.

> **EN:**
> | Run | Requests | Tool calls | Input tokens | Token cost |
> | --- | --- | --- | --- | --- |
> | Classic loop | 42 | 41 | 1,124,799 | $2.29 |
> | Programmatic tool calling | 3 | 41 | 28,486 | $0.0667 |

**VI:** | Lượt chạy | Số request | Số tool call | Input token | Chi phí token |
| --- | --- | --- | --- | --- |
| Vòng lặp truyền thống | 42 | 41 | 1,124,799 | $2.29 |
| Programmatic tool calling | 3 | 41 | 28,486 | $0.0667 |

> **EN:**
> *Both runs used the same question, the same tools, and `claude-sonnet-5`. Costs use [prices as of September 2026](https://claude.com/pricing), and code execution time is billed separately from tokens.*

**VI:** *Cả hai lượt chạy đều sử dụng cùng một câu hỏi, cùng các tool và mô hình `claude-sonnet-5`. Chi phí được tính theo [bảng giá tháng 9 năm 2026](https://claude.com/pricing), và thời gian thực thi mã (code execution) được tính phí riêng biệt với token.*

> **EN:**
> Programmatic tool calling fits lookups that don't depend on each other. It helps little when Claude has to reason over each result before it makes the next tool call.

**VI:** Programmatic tool calling phù hợp với các thao tác tra cứu độc lập, không phụ thuộc lẫn nhau. Nó không giúp ích nhiều khi Claude cần suy luận dựa trên từng kết quả trước khi thực hiện tool call tiếp theo.

## Cache tool definitions that repeat
## Cache các định nghĩa tool lặp lại

> **EN:**
> With prompt caching, the API stores the prefix of your request, the part up to a cache pointyou mark. Reading that prefix again costs far less.

**VI:** Với prompt caching, API sẽ lưu trữ phần tiền tố (prefix) trong request của bạn — tức là phần dữ liệu tính đến điểm đánh dấu cache (cache point) mà bạn thiết lập. Việc đọc lại phần tiền tố đó có chi phí thấp hơn nhiều.

> **EN:**
> A second Meridian agent has 14 tools, and their definitions come to 3,305 tokens that every request sends again.

**VI:** Một agent thứ hai của Meridian có 14 tool, và các định nghĩa của chúng chiếm tới 3,305 token được gửi lại trong mọi request.

> **EN:**
> **Mark the cache point by putting `cache_control` on the last tool, and the whole list is cached.** That takes one line:

**VI:** **Đánh dấu điểm cache bằng cách đặt `cache_control` vào tool cuối cùng để toàn bộ danh sách được cache.** Việc này chỉ cần một dòng mã:

```python
TOOLS[-1]["cache_control"] = {"type": "ephemeral"}
```

> **EN:**
> On Claude Sonnet 5, reading the prefix costs [a tenth of the normal input price](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing). Writing it costs 1.25 times the normal input price.

**VI:** Trên Claude Sonnet 5, chi phí đọc phần tiền tố chỉ bằng [một phần mười giá đầu vào thông thường](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing). Chi phí ghi cache bằng 1.25 lần giá đầu vào thông thường.

> **EN:**
> The cached prefix lasts five minutes by default, and each use renews it. For requests further apart, add `"ttl": "1h"` to `cache_control` to keep it for an hour. Writing a one-hour cache costs [twice the normal input price](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing).

**VI:** Theo mặc định, phần tiền tố được cache tồn tại trong năm phút và mỗi lần sử dụng sẽ gia hạn thêm thời gian này. Đối với các request cách xa nhau hơn, hãy thêm `"ttl": "1h"` vào `cache_control` để giữ cache trong một giờ. Chi phí ghi cache một giờ bằng [gấp đôi giá đầu vào thông thường](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing).

> **EN:**
> Meridian ran the same eight questions with the cache and without it. Its total input cost fell from $0.0554 to $0.0154.

**VI:** Meridian đã chạy cùng tám câu hỏi đó khi bật và không bật cache. Tổng chi phí input của họ giảm từ $0.0554 xuống còn $0.0154.

> **EN:**
> With [automatic caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#automatic-caching), you put one `cache_control` field at the top level of the request, and the API places the cache point for you.

**VI:** Với [automatic caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#automatic-caching) (lưu cache tự động), bạn chỉ cần đặt một trường `cache_control` ở cấp cao nhất của request, và API sẽ tự đặt điểm cache cho bạn.

> **EN:**
> Watch for three things once caching is on:

**VI:** Hãy lưu ý ba điều sau khi đã bật caching:

> **EN:**
> - Change any tool definition and you lose the whole cache.

**VI:** - Chỉ cần thay đổi bất kỳ định nghĩa tool nào, bạn sẽ mất toàn bộ cache.

> **EN:**
> - On Sonnet 5, a cached prefix has to be at least 1,024 tokens. When it's shorter, nothing is cached and no error says so.

**VI:** - Trên Sonnet 5, phần prefix được cache phải có ít nhất 1,024 token. Nếu ngắn hơn mức này, sẽ không có gì được cache và cũng không có thông báo lỗi nào.

> **EN:**
> - With caching on, `input_tokens` leaves out the cached prefix, so a request's true total is `input_tokens`, `cache_read_input_tokens`, and `cache_creation_input_tokens` added together.

**VI:** - Khi bật caching, `input_tokens` không bao gồm phần prefix đã cache, vì vậy tổng số thực tế của một request là tổng của `input_tokens`, `cache_read_input_tokens` và `cache_creation_input_tokens` cộng lại.

## Combine the features where they fit
## Kết hợp các tính năng ở nơi phù hợp

> **EN:**
> Add them in this order.

**VI:** Hãy thêm chúng theo thứ tự sau.

> **EN:**
> - **Start with caching.** It takes one line.

**VI:** - **Bắt đầu với caching.** Chỉ cần một dòng.

> **EN:**
> - **Test programmatic tool calling.** Run some of your usual traffic with and without `allowed_callers`, then compare each run's billed input tokens.

**VI:** - **Thử nghiệm programmatic tool calling.** Chạy một phần lưu lượng thông thường của bạn có và không có `allowed_callers`, sau đó so sánh lượng input token bị tính phí của mỗi lần chạy.

> **EN:**
> For each of the two Meridian requests below, find the part that holds most of the input tokens, then pick the feature that cuts it.

**VI:** Với mỗi request của Meridian dưới đây, hãy tìm phần chiếm nhiều input token nhất, sau đó chọn tính năng giúp cắt giảm phần đó.

> **EN:**
> The numbers come from Meridian's recorded runs in September 2026. Nothing on this page calls Claude.

**VI:** Các số liệu này lấy từ những lần chạy được ghi lại của Meridian vào tháng 9 năm 2026. Không có nội dung nào trên trang này gọi tới Claude.

> **EN:**
> The bars on each card split a Meridian agent's input tokens by where they come from. Read the bars, then answer the question under them.

**VI:** Các thanh trên mỗi thẻ chia nhỏ lượng input token của một agent thuộc Meridian theo nguồn gốc của chúng. Hãy đọc các thanh đó rồi trả lời câu hỏi bên dưới.

> **EN:**
> The classic loop, request 37 of 42

**VI:** Vòng lặp truyền thống, request 37 trên 42

> **EN:**
> 47,905 input tokens

**VI:** 47,905 input token

> **EN:**
> In the classic loop each response asks for one tool call, and every timesheet is sent again with every later request. The tool calls don't depend on each other.

**VI:** Trong vòng lặp truyền thống, mỗi phản hồi yêu cầu một tool call và mọi bảng chấm công lại được gửi kèm trong tất cả các request sau đó. Các tool call này không phụ thuộc vào nhau.

> **EN:**
> - Sent with every request: tool definitions, system prompt, and question 606 (1%)

**VI:** - Gửi kèm mọi request: định nghĩa tool, system prompt và câu hỏi 606 (1%)

> **EN:**
> - Added by earlier requests 47,299 (99%)
> Request 1 held only what every request sends, and that came to 606 tokens.

**VI:** - Tích lũy từ các request trước đó 47,299 (99%)
Request 1 chỉ chứa những gì mọi request đều gửi, và con số đó là 606 token.

> **EN:**
> Which feature saves the most on this request's input tokens?

**VI:** Tính năng nào tiết kiệm nhiều input token nhất cho request này?

> **EN:**
> Programmatic tool callingPrompt cachingNeither

**VI:** Programmatic tool callingPrompt cachingKhông tính năng nào

> **EN:**
> A Meridian agent with 14 tools, an average request

**VI:** Một agent của Meridian với 14 tool, một request trung bình

> **EN:**
> 3,461 input tokens

**VI:** 3,461 input token

> **EN:**
> All 14 tool definitions go out with every request.

**VI:** Toàn bộ 14 định nghĩa tool đều được gửi đi trong mọi request.

> **EN:**
> - Tool definitions 3,305 (95%)

**VI:** - Định nghĩa tool 3,305 (95%)

> **EN:**
> - System prompt and question 156 (5%)
> The tool definitions come to 3,305 tokens.

**VI:** - System prompt và câu hỏi 156 (5%)
Các định nghĩa tool chiếm tới 3,305 token.

> **EN:**
> Which feature saves the most on this request's input tokens?

**VI:** Tính năng nào tiết kiệm nhiều input token nhất cho request này?

> **EN:**
> Programmatic tool callingPrompt cachingNeither

**VI:** Programmatic tool callingPrompt cachingKhông tính năng nào

> **EN:**
> Clear picks

**VI:** Xóa lựa chọn

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - Every request sends everything again, so you pay for old tool results over and over.

**VI:** - Mọi request đều gửi lại toàn bộ dữ liệu, nên bạn phải trả phí lặp đi lặp lại cho các kết quả tool cũ.

> **EN:**
> - Print `usage.input_tokens` each time a response comes back, so you know which part of the request costs the most.

**VI:** - In ra `usage.input_tokens` mỗi lần nhận được phản hồi, để bạn biết phần nào của request tốn kém nhất.

> **EN:**
> - Start with caching. Add `cache_control` to the last tool in your list.

**VI:** - Bắt đầu với caching. Thêm `cache_control` vào tool cuối cùng trong danh sách của bạn.

> **EN:**
> - When your tool calls don't depend on each other, set up programmatic tool calling with the code execution tool and `allowed_callers`. Send the container's ID with every later request.

**VI:** - Khi các tool call của bạn không phụ thuộc lẫn nhau, hãy thiết lập programmatic tool calling cùng code execution tool và `allowed_callers`. Gửi kèm ID của container trong mọi request sau đó.
