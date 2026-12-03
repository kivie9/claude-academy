# 4.1 — Cắt giảm chi phí cho các workflow dùng nhiều tool

- **Khóa học:** Tool use với Messages API · **Chương 4:** Chi phí của các request dùng nhiều tool
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/cut-the-cost-of-tool-heavy-workflows
- **Bản tiếng Anh gốc:** [`01-cut-the-cost-of-tool-heavy-workflows.en.md`](./01-cut-the-cost-of-tool-heavy-workflows.en.md)

---

Cắt giảm chi phí cho các workflow dùng nhiều tool

Tóm tắt / Transcript

Agent của bạn hoạt động ổn định, nhưng khi lưu lượng truy cập tăng lên, hóa đơn chi phí lại trở thành vấn đề. Dưới đây là cách bạn có thể cắt giảm chi phí cho các workflow dùng nhiều tool. Để trả lời câu hỏi về tỷ lệ sử dụng nhân sự (utilization) theo cách thông thường, mô hình sẽ phải chạy hàng chục lượt (turn): gọi get_employee_hours cho một kỹ sư, nhận bảng chấm công (timesheet) đưa vào ngữ cảnh, rồi lại gọi tiếp, lặp đi lặp lại hết lần này đến lần khác. Mọi kết quả trung gian đều nằm trong context window (cửa sổ ngữ cảnh), và bạn phải trả phí cho toàn bộ lượng dữ liệu đó ở mọi lượt tiếp theo.

Mô hình phải đọc hàng kilobyte bảng chấm công chỉ để tạo ra một danh sách ngắn. Programmatic tool calling (gọi tool bằng mã lập trình) đảo ngược cách làm này. Claude viết một script Python bên trong sandbox thực thi mã (code execution sandbox), và script đó sẽ gọi các tool của bạn trong một vòng lặp. Các kết quả trung gian đi qua script chứ không đi vào context window. Nhờ vậy, chỉ có đầu ra cuối cùng mới đến được mô hình.

Cách thiết lập rất đơn giản: bạn dùng định nghĩa tool thông thường và thêm một trường là allowed_callers trỏ đến tool thực thi mã (code execution tool) theo định danh hiện hành trong tài liệu tham chiếu tool. Hãy đảm bảo bạn mô tả rõ cấu trúc JSON đầu ra của từng tool trong phần mô tả này, vì script của Claude sẽ dùng json.loads để đọc kết quả và chỉ có thể phân tích cú pháp khi biết trước cấu trúc dữ liệu.

Trước tiên, hãy chạy vòng lặp thông thường theo cách truyền thống: 40 kỹ sư, 40 lần tool call và 40 bảng chấm công tích tụ dần trong ngữ cảnh. Giờ hãy quan sát bộ đếm input token tăng vọt qua từng lượt khi cuộc hội thoại liên tục đọc lại toàn bộ nội dung trước đó.

Hãy nhìn xem: lượt chạy truyền thống đếm nhầm danh sách nhân sự, nhưng cả hai cách đều trả về đúng sáu cái tên như nhau. Còn khi thực hiện theo hướng lập trình (programmatically), Claude chỉ viết một script duy nhất. Script này lặp qua danh sách kỹ sư, gọi tool, lọc những người dưới ngưỡng quy định và chỉ in ra danh sách ngắn gọn đó ngay tại đây.

Script chạy trong sandbox và xử lý cả 40 kết quả, còn mô hình chỉ nhìn thấy sáu cái tên: một, hai, ba, bốn, năm, sáu. Trong khi đó, bộ đếm token hầu như không nhúc nhích. Lưu ý rằng khi một lệnh gọi theo chương trình tạm dừng để chờ kết quả tool từ bạn, hãy đính kèm container ID vào request tiếp theo và nhớ rằng lệnh gọi đang chờ sẽ hết hạn (timeout) sau vài phút.

Tuyệt vời. Chúng ta đã có số liệu chi phí token ngay tại đây, hãy mở ra xem. Bạn có thể thấy vòng lặp truyền thống tiêu tốn lượng input token nhiều hơn hẳn theo cấp số nhân so với cách gọi bằng mã lập trình. Mức tiết kiệm lớn đến vậy là do 40 lượt tra cứu này không phụ thuộc vào nhau. Khi mỗi lần gọi đều cần Claude suy luận dựa trên kết quả trước đó, programmatic calling sẽ phát huy ít tác dụng hơn nhiều.

Tiếp theo, bạn có thể áp dụng prompt caching cho các tool của mình. Các định nghĩa tool được gửi lại trong mọi request, và một agent có 14 tool sẽ phải trả phí lại cho chúng ở mỗi lần gọi. Vì vậy, hãy đặt cache_control vào tool cuối cùng trong danh sách để toàn bộ phần tiền tố (prefix) của tools được cache. Tuy nhiên, cần lưu ý là bộ nhớ đệm sẽ bị mất hiệu lực theo thứ tự tiền tố tools, system, messages; do đó, việc sửa lại bất kỳ định nghĩa tool nào cũng sẽ làm mất cache hit. Chúng ta có một dòng code ở đây. Hãy quan sát chi phí đầu vào trước và sau khi áp dụng qua tám truy vấn thực tế.

Programmatic tool calling điều hướng các kết quả trung gian qua một script trong sandbox để mô hình chỉ nhận câu trả lời cuối cùng. Hãy mô tả rõ cấu trúc đầu ra, truyền kèm container ID khi tạm dừng và cache các định nghĩa tool chỉ với một dòng cache_control.

Hóa đơn chi phí chính là lỗi cần sửa, và hai tùy chỉnh này chính là bản vá.

*Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các mô hình mới hơn.*

**Một agent sử dụng tool sẽ gửi lại toàn bộ dữ liệu trong mỗi request, vì vậy chi phí tăng lên theo từng lần tool call.** Mỗi request đều mang theo các định nghĩa tool, system prompt, câu hỏi và mọi kết quả tool tính đến thời điểm đó. Tất cả đều là input token và mỗi token đều bị tính phí.

Cả programmatic tool calling và prompt caching đều giúp cắt giảm chi phí này.

Meridian là một công ty tư vấn kỹ thuật giả định với 40 kỹ sư. Agent của công ty nhận một câu hỏi: Những kỹ sư nào có tỷ lệ sử dụng thời gian (utilization) dưới 70% trong tháng 6 năm 2026? Agent này có hai tool: `list_employees` trả về danh sách nhân sự, và `get_employee_hours` trả về bảng chấm công của một kỹ sư.

Để trả lời câu hỏi đó, agent đã tốn 42 request và 1,124,799 input token. Toàn bộ lượt chạy tốn $2.29 tiền token.

## Đo lường input token trong mỗi request

**Hãy in ra `usage.input_tokens` mỗi khi nhận được phản hồi, vì những con số này cho thấy chi phí đang phát sinh ở đâu.**

```python
resp = client.messages.create(...)
print(resp.usage.input_tokens, "input tokens")
```

Agent của Meridian chạy theo một vòng lặp truyền thống, trong đó mỗi phản hồi yêu cầu một tool call. Dưới đây là hai trong số các số đo của nó.

| Request | Dữ liệu mang theo | Input token |
| --- | --- | --- |
| Request 1 | Định nghĩa tool, system prompt và câu hỏi | 606 |
| Request 37 | Như trên, cộng thêm 36 kết quả tool trước đó | 47,905 |

Request 1 chỉ mang theo những dữ liệu cố định mà mọi request đều gửi. Các request sau đó cộng dồn thêm các tool call và kết quả trả về. Hãy so sánh hai con số để thấy phần nào đã phình to ra.

## Giữ kết quả tool nằm ngoài dữ liệu Claude đọc

Với [programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling#how-programmatic-tool-calling-works), Claude viết một script để gọi các tool của bạn, và code execution tool sẽ chạy script đó trong một container. **Chỉ những gì script in ra mới đến được với Claude.** 40 bảng chấm công của Meridian nằm lại trong script, còn Claude chỉ nhận được kết quả in ngắn gọn.

**Hãy kiểm tra các tool và mô hình của bạn trước.** Tính đến tháng 10 năm 2026, programmatic tool calling [không hỗ trợ các tool được đánh dấu strict: true](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling#feature-incompatibilities). Tính năng này cũng không hỗ trợ `disable_parallel_tool_use` (tùy chọn `tool_choice` giới hạn Claude chỉ thực hiện một tool call trong mỗi phản hồi). `tool_choice` cũng không thể ép Claude gọi một tool từ bên trong script.

Claude Haiku 4.5 không hỗ trợ tính năng này. Tính năng hoạt động trên Claude API, Claude Platform trên AWS và các bản triển khai Microsoft Foundry được lưu trữ trên Anthropic.

Để bật programmatic tool calling, bạn cần thực hiện bốn thay đổi.

- **Thêm code execution tool vào danh sách `tools` của bạn.**

- **Đánh dấu những tool mà script được phép gọi.** Gán cho mỗi tool một trường `allowed_callers` chỉ định tên của code execution tool từ [phiên bản code_execution_20260120 trở lên](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference).

- **Gửi lại ID của container.** Đọc ID này từ mỗi phản hồi bị dừng lại để chờ tool call, sau đó gửi kèm nó trong request trả về kết quả tool của bạn.

- **Mô tả kết quả của từng tool.** Ghi rõ cấu trúc dữ liệu trả về trong phần mô tả, vì script cần phải phân tích cú pháp (parse) kết quả đó. Dưới đây là mô tả của Meridian cho `get_employee_hours`.

`Returns one engineer's hours for the month as JSON: {"name": str, "billable_hours": float, "utilization": float 0-1}`

Dưới đây là vòng lặp của Meridian sau khi thực hiện các thay đổi này.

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

- `LIST_EMPLOYEES` và `GET_EMPLOYEE_HOURS` là các định nghĩa tool của Meridian.

- Hàm `run_tools` của riêng bạn thực thi từng tool call và trả về kết quả.

- Khi gặp `pause_turn`, vòng lặp gửi lại phản hồi đó và tiếp tục chạy.

Khi script gọi một tool, `stop_reason` của phản hồi sẽ là `"tool_use"`. Mã của bạn chạy tool đó và kết quả được chuyển về cho script, chứ không gửi cho Claude. Script có thể chạy song song nhiều tool, vì vậy một phản hồi có thể chứa nhiều hơn một tool call.

Dưới đây là kết quả khi trả lời cùng một câu hỏi theo cả hai cách.

| Lượt chạy | Số request | Số tool call | Input token | Chi phí token |
| --- | --- | --- | --- | --- |
| Vòng lặp truyền thống | 42 | 41 | 1,124,799 | $2.29 |
| Programmatic tool calling | 3 | 41 | 28,486 | $0.0667 |

*Cả hai lượt chạy đều sử dụng cùng một câu hỏi, cùng các tool và mô hình `claude-sonnet-5`. Chi phí được tính theo [bảng giá tháng 9 năm 2026](https://claude.com/pricing), và thời gian thực thi mã (code execution) được tính phí riêng biệt với token.*

Programmatic tool calling phù hợp với các thao tác tra cứu độc lập, không phụ thuộc lẫn nhau. Nó không giúp ích nhiều khi Claude cần suy luận dựa trên từng kết quả trước khi thực hiện tool call tiếp theo.

## Cache các định nghĩa tool lặp lại

Với prompt caching, API sẽ lưu trữ phần tiền tố (prefix) trong request của bạn — tức là phần dữ liệu tính đến điểm đánh dấu cache (cache point) mà bạn thiết lập. Việc đọc lại phần tiền tố đó có chi phí thấp hơn nhiều.

Một agent thứ hai của Meridian có 14 tool, và các định nghĩa của chúng chiếm tới 3,305 token được gửi lại trong mọi request.

**Đánh dấu điểm cache bằng cách đặt `cache_control` vào tool cuối cùng để toàn bộ danh sách được cache.** Việc này chỉ cần một dòng mã:

```python
TOOLS[-1]["cache_control"] = {"type": "ephemeral"}
```

Trên Claude Sonnet 5, chi phí đọc phần tiền tố chỉ bằng [một phần mười giá đầu vào thông thường](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing). Chi phí ghi cache bằng 1.25 lần giá đầu vào thông thường.

Theo mặc định, phần tiền tố được cache tồn tại trong năm phút và mỗi lần sử dụng sẽ gia hạn thêm thời gian này. Đối với các request cách xa nhau hơn, hãy thêm `"ttl": "1h"` vào `cache_control` để giữ cache trong một giờ. Chi phí ghi cache một giờ bằng [gấp đôi giá đầu vào thông thường](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing).

Meridian đã chạy cùng tám câu hỏi đó khi bật và không bật cache. Tổng chi phí input của họ giảm từ $0.0554 xuống còn $0.0154.

Với [automatic caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#automatic-caching) (lưu cache tự động), bạn chỉ cần đặt một trường `cache_control` ở cấp cao nhất của request, và API sẽ tự đặt điểm cache cho bạn.

Hãy lưu ý ba điều sau khi đã bật caching:

- Chỉ cần thay đổi bất kỳ định nghĩa tool nào, bạn sẽ mất toàn bộ cache.

- Trên Sonnet 5, phần prefix được cache phải có ít nhất 1,024 token. Nếu ngắn hơn mức này, sẽ không có gì được cache và cũng không có thông báo lỗi nào.

- Khi bật caching, `input_tokens` không bao gồm phần prefix đã cache, vì vậy tổng số thực tế của một request là tổng của `input_tokens`, `cache_read_input_tokens` và `cache_creation_input_tokens` cộng lại.

## Kết hợp các tính năng ở nơi phù hợp

Hãy thêm chúng theo thứ tự sau.

- **Bắt đầu với caching.** Chỉ cần một dòng.

- **Thử nghiệm programmatic tool calling.** Chạy một phần lưu lượng thông thường của bạn có và không có `allowed_callers`, sau đó so sánh lượng input token bị tính phí của mỗi lần chạy.

Với mỗi request của Meridian dưới đây, hãy tìm phần chiếm nhiều input token nhất, sau đó chọn tính năng giúp cắt giảm phần đó.

Các số liệu này lấy từ những lần chạy được ghi lại của Meridian vào tháng 9 năm 2026. Không có nội dung nào trên trang này gọi tới Claude.

Các thanh trên mỗi thẻ chia nhỏ lượng input token của một agent thuộc Meridian theo nguồn gốc của chúng. Hãy đọc các thanh đó rồi trả lời câu hỏi bên dưới.

Vòng lặp truyền thống, request 37 trên 42

47,905 input token

Trong vòng lặp truyền thống, mỗi phản hồi yêu cầu một tool call và mọi bảng chấm công lại được gửi kèm trong tất cả các request sau đó. Các tool call này không phụ thuộc vào nhau.

- Gửi kèm mọi request: định nghĩa tool, system prompt và câu hỏi 606 (1%)

- Tích lũy từ các request trước đó 47,299 (99%)
Request 1 chỉ chứa những gì mọi request đều gửi, và con số đó là 606 token.

Tính năng nào tiết kiệm nhiều input token nhất cho request này?

Programmatic tool callingPrompt cachingKhông tính năng nào

Một agent của Meridian với 14 tool, một request trung bình

3,461 input token

Toàn bộ 14 định nghĩa tool đều được gửi đi trong mọi request.

- Định nghĩa tool 3,305 (95%)

- System prompt và câu hỏi 156 (5%)
Các định nghĩa tool chiếm tới 3,305 token.

Tính năng nào tiết kiệm nhiều input token nhất cho request này?

Programmatic tool callingPrompt cachingKhông tính năng nào

Xóa lựa chọn

## Điểm chính cần nhớ

- Mọi request đều gửi lại toàn bộ dữ liệu, nên bạn phải trả phí lặp đi lặp lại cho các kết quả tool cũ.

- In ra `usage.input_tokens` mỗi lần nhận được phản hồi, để bạn biết phần nào của request tốn kém nhất.

- Bắt đầu với caching. Thêm `cache_control` vào tool cuối cùng trong danh sách của bạn.

- Khi các tool call của bạn không phụ thuộc lẫn nhau, hãy thiết lập programmatic tool calling cùng code execution tool và `allowed_callers`. Gửi kèm ID của container trong mọi request sau đó.
