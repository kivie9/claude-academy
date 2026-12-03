# 2.1 — Parallel tool calling: Cut the latency
**Tiêu đề (VI):** Gọi tool song song: Giảm độ trễ
- **Khóa học:** Tool use with the Messages API · **Chương 2:** Parallel and streamed tool calls
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/parallel-tool-calling
- **Bản tiếng Anh nguyên gốc:** [`01-parallel-tool-calling-cut-the-latency.en.md`](./01-parallel-tool-calling-cut-the-latency.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Parallel tool calling: Cut the latency

**VI:** Gọi tool song song: Giảm độ trễ

> **EN:**
> SummaryTranscript

**VI:** Tóm tắtBản chép lời

> **EN:**
> Most agents accidentally switch off their biggest latency win. When tools don't depend on each other, how can we just run them all at the same time? Say our agent checks whether a job site is ready: project status, weather, and permit state. Three lookups that don't depend on one another.

**VI:** Hầu hết các agent vô tình tắt mất yếu tố giúp giảm độ trễ lớn nhất của mình. Khi các tool không phụ thuộc lẫn nhau, làm sao chúng ta có thể chạy tất cả chúng cùng một lúc? Giả sử agent của chúng ta kiểm tra xem một công trường đã sẵn sàng chưa: trạng thái dự án, thời tiết và tình trạng giấy phép. Đó là ba lượt tra cứu không phụ thuộc vào nhau.

> **EN:**
> Claude 4 and later can emit multiple tool_use blocks in a single turn by default. Three independent lookups become one model turn with three tool calls, and your handler runs them concurrently. But a couple things that people get wrong here. First, the off switch. disable_parallel_tool_use lives inside tool_choice, not at the top level. So passing it at the top level just errors out. Second, and this one quietly ruins agents, return all the tool results in a single user message. If you split them across messages, well, Claude learns from the conversation shape that tools come back one at a time, and it starts serializing calls that could have run together.

**VI:** Mặc định, Claude 4 trở lên có thể xuất ra nhiều block tool_use trong một lượt phản hồi. Ba lượt tra cứu độc lập trở thành một lượt gọi model với ba tool call, và handler của bạn sẽ chạy chúng đồng thời. Nhưng có vài điểm mọi người hay làm sai ở đây. Thứ nhất là công tắc tắt tính năng này: disable_parallel_tool_use nằm bên trong tool_choice, không phải ở cấp cao nhất (top level). Vì vậy nếu bạn truyền nó ở cấp cao nhất thì sẽ bị lỗi ngay. Thứ hai — và lỗi này âm thầm phá hỏng các agent — hãy trả về toàn bộ kết quả tool trong một tin nhắn user duy nhất. Nếu bạn tách chúng ra nhiều tin nhắn, Claude sẽ học từ cấu trúc hội thoại rằng các tool được trả về từng cái một, và nó sẽ bắt đầu tuần tự hóa những lời gọi đáng lẽ có thể chạy cùng nhau.

> **EN:**
> A system prompt nudge helps too. Something along the lines of: "For maximum efficiency, whenever you need multiple independent operations, invoke all relevant tools simultaneously." Okay, so why don't we race it? 3.4 seconds. 7.3 seconds. 11.8. We have the same site-readiness questions.

**VI:** Một gợi ý nhẹ trong system prompt cũng giúp ích. Đại loại như: "Để đạt hiệu quả tối đa, bất cứ khi nào cần thực hiện nhiều tác vụ độc lập, hãy gọi tất cả các tool liên quan cùng lúc." Được rồi, vậy sao chúng ta không thử chạy đua xem sao? 3,4 giây. 7,3 giây. 11,8 giây. Chúng ta có cùng các câu hỏi kiểm tra mức độ sẵn sàng của công trường.

> **EN:**
> All right, there we go. So that's sequential where Claude calls project status. Wait, calls weather. Wait, calls permit. Wait. And you can see right here, we got like 20 seconds there.

**VI:** Được rồi, xong. Đó là cách chạy tuần tự, khi Claude gọi trạng thái dự án, chờ; gọi thời tiết, chờ; rồi gọi giấy phép, chờ. Và bạn có thể thấy ngay đây, chúng ta mất khoảng 20 giây.

> **EN:**
> It has to do one round trip per call. Then we have parallel. Let's see how fast that takes. Okay. So turn one is doing all three right here. And there you go. 10 seconds. So we halved our time right here.

**VI:** Nó phải thực hiện một vòng gửi-nhận (round trip) cho mỗi lượt gọi. Tiếp theo là chạy song song. Hãy xem mất bao lâu nhé. Rồi, ở lượt đầu tiên nó đang làm cả ba việc cùng lúc đây. Và xong rồi, 10 giây. Vậy là chúng ta đã giảm một nửa thời gian.

> **EN:**
> So you can see here that we have three tool_use blocks that are happening right here. They're all happening at the exact same time. And all three results go back to the one message.

**VI:** Như bạn thấy ở đây, chúng ta có ba block tool_use đang diễn ra ngay tại đây. Tất cả đều thực hiện cùng một lúc. Và cả ba kết quả đều được gửi lại trong cùng một tin nhắn.

> **EN:**
> If you don't need any custom batching logic or anything like that, well, you can use the Tool Runner over here instead, which will handle this entire tool use loop for you.

**VI:** Nếu bạn không cần logic batching tùy chỉnh hay thứ gì tương tự, bạn có thể dùng Tool Runner ở đây thay thế; nó sẽ tự động xử lý toàn bộ vòng lặp tool use này cho bạn.

> **EN:**
> Dependent side effects should run in sequence. And that's your call to make in your loop, not the model's. If step two only makes sense after step one succeeds, well, run them in order. And if you skip a call because an earlier one failed, well, still return a tool_result for it with is_error: true. Because Claude needs to know that the call just didn't happen.

**VI:** Các tác vụ có tác dụng phụ (side effect) phụ thuộc lẫn nhau nên chạy tuần tự. Và đó là quyết định của bạn trong vòng lặp, không phải của model. Nếu bước hai chỉ có ý nghĩa sau khi bước một thành công, hãy chạy chúng theo đúng thứ tự. Và nếu bạn bỏ qua một lời gọi vì lời gọi trước đó thất bại, hãy vẫn trả về một tool_result cho nó với is_error: true, vì Claude cần biết rằng lời gọi đó đã không được thực hiện.

> **EN:**
> Claude can call multiple tools per turn, and your job is to not accidentally train it out of the habit. Keep disable_parallel_tool_use inside tool_choice. Return all results in one message. Run dependent side effects sequentially by choice. And reach for the Tool Runner when you don't need a custom loop. One parameter, one message-shape rule, and a query that used to wait on three calls in a row now only waits on the slowest one.

**VI:** Claude có thể gọi nhiều tool trong mỗi lượt, và nhiệm vụ của bạn là đừng vô tình tập cho nó bỏ thói quen đó. Giữ disable_parallel_tool_use bên trong tool_choice. Trả về tất cả kết quả trong một tin nhắn. Chủ động chạy tuần tự các tác vụ có tác dụng phụ phụ thuộc nhau. Và dùng Tool Runner khi bạn không cần một vòng lặp tùy chỉnh. Chỉ một tham số, một quy tắc về cấu trúc tin nhắn, và một truy vấn trước đây phải chờ ba lời gọi liên tiếp giờ đây chỉ phải chờ lời gọi chậm nhất.

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các model mới hơn.*

> **EN:**
> Running tool calls one at a time makes your user wait for each one in turn.

**VI:** Việc chạy từng tool call một khiến người dùng của bạn phải chờ lần lượt từng cái.

> **EN:**
> When the tools that Claude wants don't depend on each other, it can ask for them all in one response. **Claude does this by default, so your loop has to handle every tool call and send a result back for each one.**

**VI:** Khi các tool mà Claude cần không phụ thuộc lẫn nhau, nó có thể yêu cầu tất cả trong cùng một phản hồi. **Claude làm điều này theo mặc định, vì vậy vòng lặp của bạn phải xử lý mọi tool call và gửi lại kết quả cho từng cái.**

## Three tool calls in one response
## Ba tool call trong một phản hồi

> **EN:**
> **Parallel tool use means one response holds several `tool_use` blocks.**

**VI:** **Parallel tool use (gọi tool song song) nghĩa là một phản hồi chứa nhiều block `tool_use`.**

> **EN:**
> Meridian has a Python script that checks whether a job site is ready for fieldwork. The site check needs three lookups that don't depend on each other: the project's status, the weather at the site, and the state of the permit.

**VI:** Meridian có một script Python dùng để kiểm tra xem công trường đã sẵn sàng cho công việc thực địa hay chưa. Việc kiểm tra công trường cần ba lượt tra cứu không phụ thuộc lẫn nhau: trạng thái dự án, thời tiết tại công trường và tình trạng giấy phép.

> **EN:**
> Here is Claude's response to Meridian's site check, with one `tool_use` block for each tool it wants.

**VI:** Dưới đây là phản hồi của Claude cho yêu cầu kiểm tra công trường của Meridian, gồm một block `tool_use` cho mỗi tool mà nó muốn gọi.

```json
{
  "role": "assistant",
  "stop_reason": "tool_use",
  "content": [
    {"type": "tool_use", "id": "toolu_01", "name": "get_project_status",
     "input": {"job_number": "MEG-2026-0142"}},
    {"type": "tool_use", "id": "toolu_02", "name": "get_site_weather",
     "input": {"site": "Riverside"}},
    {"type": "tool_use", "id": "toolu_03", "name": "get_permit_state",
     "input": {"permit_id": "P-88213"}}
  ]
}
```

> **EN:**
> The response's `stop_reason` is `tool_use`, and each tool call has its own `id`.

**VI:** Giá trị `stop_reason` của phản hồi là `tool_use`, và mỗi tool call có một `id` riêng.

## Run every tool call
## Chạy mọi tool call

> **EN:**
> A loop written for one tool call reads only the first `tool_use` block. It sends back one result, two tool calls never get theirs, and the API rejects the request. **So collect every `tool_use` block in the response.**

**VI:** Một vòng lặp được viết cho một tool call duy nhất chỉ đọc block `tool_use` đầu tiên. Nó chỉ gửi lại một kết quả, hai tool call còn lại không bao giờ nhận được kết quả, và API sẽ từ chối request đó. **Vì vậy, hãy thu thập mọi block `tool_use` trong phản hồi.**

```python
calls = [b for b in resp.content if b.type == "tool_use"]
```

> **EN:**
> Next, run those tool calls at the same time. Each lookup spends most of its time waiting on another system. Give each one its own thread, and the three waits overlap instead of adding up.

**VI:** Tiếp theo, hãy chạy các tool call đó cùng một lúc. Mỗi lượt tra cứu dành phần lớn thời gian để chờ một hệ thống khác. Khi cấp cho mỗi lượt một thread riêng, ba khoảng thời gian chờ sẽ diễn ra đồng thời thay vì cộng dồn vào nhau.

```python
with ThreadPoolExecutor() as pool:
    results = list(pool.map(run_tool, calls))
```

> **EN:**
> `run_tool` runs one tool call and returns its result, and the next two sections build it.

**VI:** `run_tool` thực thi một tool call và trả về kết quả của nó; hai phần tiếp theo sẽ xây dựng hàm này.

> **EN:**
> Running tool calls at the same time is usually safe when they only read data and don't depend on each other, like Meridian's lookups. When tools change data, or must go in a set order, it might be better to run them one after another.

**VI:** Việc chạy đồng thời các tool call thường an toàn khi chúng chỉ đọc dữ liệu và không phụ thuộc lẫn nhau, giống như các lượt tra cứu của Meridian. Khi các tool làm thay đổi dữ liệu hoặc phải chạy theo một thứ tự cố định, tốt hơn hết là chạy chúng lần lượt từng cái một.

## Send every result back in one message
## Gửi lại mọi kết quả trong một tin nhắn

> **EN:**
> Once the three tool calls have run, Claude is waiting for their results. Each result goes back in a `tool_result` block, and its `tool_use_id` holds the `id` of the tool call it answers.

**VI:** Sau khi ba tool call đã chạy xong, Claude sẽ chờ kết quả của chúng. Mỗi kết quả được trả về trong một block `tool_result`, với trường `tool_use_id` chứa `id` của tool call mà nó phản hồi.

```python
result = {"type": "tool_result", "tool_use_id": call.id}
```

> **EN:**
> **Every `tool_use` block gets one `tool_result`, and they all go in the next user message.**

**VI:** **Mỗi block `tool_use` tương ứng với một `tool_result`, và tất cả chúng được đặt trong tin nhắn user tiếp theo.**

```python
messages.append({"role": "assistant", "content": resp.content})
messages.append({"role": "user", "content": results})
```

![A band at the top shows Claude's one response with three tool calls: toolu_01 get_project_status, toolu_02 get_site_weather, and toolu_03 get_permit_state. Below, the left panel, marked with a check, shows one user message holding all three tool results. The right panel, marked with a cross, shows three user messages holding one result each.](/assets/media/9ffcb87244d16acc0b59bf6580a6cc9995ad6a916d17cb1f92187d1d0c94ea28.png)

> **EN:**
> *One user message with all three results keeps Claude calling tools in parallel.*

**VI:** *Một tin nhắn user chứa cả ba kết quả giúp Claude tiếp tục gọi các tool song song.*

> **EN:**
> If your loop sends each result in its own message instead, the conversation reads as if Claude had asked for one tool at a time. That is a common reason Claude makes fewer parallel tool calls.

**VI:** Ngược lại, nếu vòng lặp của bạn gửi từng kết quả trong các tin nhắn riêng lẻ, cuộc hội thoại sẽ trông như thể Claude chỉ yêu cầu từng tool một. Đó là một nguyên nhân phổ biến khiến Claude ít gọi tool song song hơn.

## Return an error result for a bad tool call
## Trả về kết quả lỗi cho tool call thất bại

> **EN:**
> Running three tool calls at once means one can fail while the other two succeed. If your code raises an exception and nothing catches it, your loop stops, and the two good results are lost with it.

**VI:** Chạy ba tool call cùng lúc đồng nghĩa với việc một cái có thể thất bại trong khi hai cái còn lại thành công. Nếu code của bạn ném ra exception mà không có gì bắt lại, vòng lặp sẽ dừng hẳn và hai kết quả thành công kia cũng mất theo.

> **EN:**
> **So send the failure back as a result.** It's an ordinary `tool_result` with the error message as its `content`, plus `is_error: true`. The message should say what went wrong and what Claude should try next.

**VI:** **Vì vậy, hãy gửi lỗi đó về dưới dạng một kết quả.** Đó là một `tool_result` bình thường với thông báo lỗi nằm trong `content`, kèm theo `is_error: true`. Thông báo nên nêu rõ điều gì đã xảy ra và Claude nên thử gì tiếp theo.

```python
try:
    result["content"] = HANDLERS[call.name](**call.input)
except Exception as exc:
    result["content"] = f"{call.name} failed: {exc}"
    result["is_error"] = True
```

> **EN:**
> `HANDLERS` is a dict from tool names to the Python functions that do each tool's work. Each function returns a string, because a `tool_result`'s `content` is a string or a list of content blocks.

**VI:** `HANDLERS` là một dict ánh xạ từ tên tool sang các hàm Python thực hiện công việc của từng tool. Mỗi hàm trả về một chuỗi (string), vì `content` của `tool_result` phải là một chuỗi hoặc một danh sách các content block.

## Put the loop together
## Ghép hoàn chỉnh vòng lặp

> **EN:**
> The snippets above fit into Meridian's loop below. The script has already set up `client`, `tools`, `prompt`, and `HANDLERS`.

**VI:** Các đoạn code trên được lắp ghép vào vòng lặp của Meridian bên dưới. Script đã thiết lập sẵn `client`, `tools`, `prompt` và `HANDLERS`.

> **EN:**
> Select the line of the program that does this job.

**VI:** Hãy chọn dòng code trong chương trình thực hiện nhiệm vụ này.

> **EN:**
> Job 1 of 5

**VI:** Nhiệm vụ 1 / 5

> **EN:**
> Claude asks for all three lookups in one response, and you want the loop to pick up every tool call in it.

**VI:** Claude yêu cầu cả ba lượt tra cứu trong một phản hồi, và bạn muốn vòng lặp lấy ra mọi tool call có trong đó.

> **EN:**
> from concurrent.futures import ThreadPoolExecutor

**VI:** from concurrent.futures import ThreadPoolExecutor

> **EN:**
> def run_tool(call):    result = {"type": "tool_result", "tool_use_id": call.id}    try:        result["content"] = HANDLERS[call.name](**call.input)    except Exception as exc:        result["content"] = f"{call.name} failed: {exc}"        result["is_error"] = True    return result

**VI:** def run_tool(call):    result = {"type": "tool_result", "tool_use_id": call.id}    try:        result["content"] = HANDLERS[call.name](**call.input)    except Exception as exc:        result["content"] = f"{call.name} failed: {exc}"        result["is_error"] = True    return result

> **EN:**
> messages = [{"role": "user", "content": prompt}]while True:    resp = client.messages.create(        model="claude-sonnet-5", max_tokens=1024,        tools=tools, messages=messages,    )    if resp.stop_reason != "tool_use":        break    calls = [b for b in resp.content if b.type == "tool_use"]    with ThreadPoolExecutor() as pool:        results = list(pool.map(run_tool, calls))    messages.append({"role": "assistant", "content": resp.content})    messages.append({"role": "user", "content": results})

**VI:** messages = [{"role": "user", "content": prompt}]while True:    resp = client.messages.create(        model="claude-sonnet-5", max_tokens=1024,        tools=tools, messages=messages,    )    if resp.stop_reason != "tool_use":        break    calls = [b for b in resp.content if b.type == "tool_use"]    with ThreadPoolExecutor() as pool:        results = list(pool.map(run_tool, calls))    messages.append({"role": "assistant", "content": resp.content})    messages.append({"role": "user", "content": results})

> **EN:**
> Next jobStart over

**VI:** Nhiệm vụ tiếp theoBắt đầu lại

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - Run every tool call in a response, and run them at the same time when they don't depend on each other.

**VI:** - Chạy mọi tool call trong một phản hồi, và chạy đồng thời khi chúng không phụ thuộc lẫn nhau.

> **EN:**
> - Send back one `tool_result` for each tool call, and put them all in one user message.

**VI:** - Gửi lại một `tool_result` cho mỗi tool call, và gộp tất cả chúng vào một tin nhắn user duy nhất.

> **EN:**
> - Don't send each result in its own message, because that reduces parallel tool use.

**VI:** - Không gửi từng kết quả trong các tin nhắn riêng lẻ, vì điều đó làm giảm tần suất Claude gọi tool song song.

> **EN:**
> - Send a failure back as a result with `is_error: true`, so one bad tool call doesn't stop the loop.

**VI:** - Gửi lỗi về dưới dạng một kết quả với `is_error: true`, để một tool call thất bại không làm dừng cả vòng lặp.
