# 2.1 — Gọi tool song song: Giảm độ trễ

- **Khóa học:** Tool use với Messages API · **Chương 2:** Tool call song song và dạng streaming
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/parallel-tool-calling
- **Bản tiếng Anh gốc:** [`01-parallel-tool-calling-cut-the-latency.en.md`](./01-parallel-tool-calling-cut-the-latency.en.md)

---

Gọi tool song song: Giảm độ trễ

Tóm tắtBản chép lời

Hầu hết các agent vô tình tắt mất yếu tố giúp giảm độ trễ lớn nhất của mình. Khi các tool không phụ thuộc lẫn nhau, làm sao chúng ta có thể chạy tất cả chúng cùng một lúc? Giả sử agent của chúng ta kiểm tra xem một công trường đã sẵn sàng chưa: trạng thái dự án, thời tiết và tình trạng giấy phép. Đó là ba lượt tra cứu không phụ thuộc vào nhau.

Mặc định, Claude 4 trở lên có thể xuất ra nhiều block tool_use trong một lượt phản hồi. Ba lượt tra cứu độc lập trở thành một lượt gọi model với ba tool call, và handler của bạn sẽ chạy chúng đồng thời. Nhưng có vài điểm mọi người hay làm sai ở đây. Thứ nhất là công tắc tắt tính năng này: disable_parallel_tool_use nằm bên trong tool_choice, không phải ở cấp cao nhất (top level). Vì vậy nếu bạn truyền nó ở cấp cao nhất thì sẽ bị lỗi ngay. Thứ hai — và lỗi này âm thầm phá hỏng các agent — hãy trả về toàn bộ kết quả tool trong một tin nhắn user duy nhất. Nếu bạn tách chúng ra nhiều tin nhắn, Claude sẽ học từ cấu trúc hội thoại rằng các tool được trả về từng cái một, và nó sẽ bắt đầu tuần tự hóa những lời gọi đáng lẽ có thể chạy cùng nhau.

Một gợi ý nhẹ trong system prompt cũng giúp ích. Đại loại như: "Để đạt hiệu quả tối đa, bất cứ khi nào cần thực hiện nhiều tác vụ độc lập, hãy gọi tất cả các tool liên quan cùng lúc." Được rồi, vậy sao chúng ta không thử chạy đua xem sao? 3,4 giây. 7,3 giây. 11,8 giây. Chúng ta có cùng các câu hỏi kiểm tra mức độ sẵn sàng của công trường.

Được rồi, xong. Đó là cách chạy tuần tự, khi Claude gọi trạng thái dự án, chờ; gọi thời tiết, chờ; rồi gọi giấy phép, chờ. Và bạn có thể thấy ngay đây, chúng ta mất khoảng 20 giây.

Nó phải thực hiện một vòng gửi-nhận (round trip) cho mỗi lượt gọi. Tiếp theo là chạy song song. Hãy xem mất bao lâu nhé. Rồi, ở lượt đầu tiên nó đang làm cả ba việc cùng lúc đây. Và xong rồi, 10 giây. Vậy là chúng ta đã giảm một nửa thời gian.

Như bạn thấy ở đây, chúng ta có ba block tool_use đang diễn ra ngay tại đây. Tất cả đều thực hiện cùng một lúc. Và cả ba kết quả đều được gửi lại trong cùng một tin nhắn.

Nếu bạn không cần logic batching tùy chỉnh hay thứ gì tương tự, bạn có thể dùng Tool Runner ở đây thay thế; nó sẽ tự động xử lý toàn bộ vòng lặp tool use này cho bạn.

Các tác vụ có tác dụng phụ (side effect) phụ thuộc lẫn nhau nên chạy tuần tự. Và đó là quyết định của bạn trong vòng lặp, không phải của model. Nếu bước hai chỉ có ý nghĩa sau khi bước một thành công, hãy chạy chúng theo đúng thứ tự. Và nếu bạn bỏ qua một lời gọi vì lời gọi trước đó thất bại, hãy vẫn trả về một tool_result cho nó với is_error: true, vì Claude cần biết rằng lời gọi đó đã không được thực hiện.

Claude có thể gọi nhiều tool trong mỗi lượt, và nhiệm vụ của bạn là đừng vô tình tập cho nó bỏ thói quen đó. Giữ disable_parallel_tool_use bên trong tool_choice. Trả về tất cả kết quả trong một tin nhắn. Chủ động chạy tuần tự các tác vụ có tác dụng phụ phụ thuộc nhau. Và dùng Tool Runner khi bạn không cần một vòng lặp tùy chỉnh. Chỉ một tham số, một quy tắc về cấu trúc tin nhắn, và một truy vấn trước đây phải chờ ba lời gọi liên tiếp giờ đây chỉ phải chờ lời gọi chậm nhất.

*Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các model mới hơn.*

Việc chạy từng tool call một khiến người dùng của bạn phải chờ lần lượt từng cái.

Khi các tool mà Claude cần không phụ thuộc lẫn nhau, nó có thể yêu cầu tất cả trong cùng một phản hồi. **Claude làm điều này theo mặc định, vì vậy vòng lặp của bạn phải xử lý mọi tool call và gửi lại kết quả cho từng cái.**

## Ba tool call trong một phản hồi

**Parallel tool use (gọi tool song song) nghĩa là một phản hồi chứa nhiều block `tool_use`.**

Meridian có một script Python dùng để kiểm tra xem công trường đã sẵn sàng cho công việc thực địa hay chưa. Việc kiểm tra công trường cần ba lượt tra cứu không phụ thuộc lẫn nhau: trạng thái dự án, thời tiết tại công trường và tình trạng giấy phép.

Dưới đây là phản hồi của Claude cho yêu cầu kiểm tra công trường của Meridian, gồm một block `tool_use` cho mỗi tool mà nó muốn gọi.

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

Giá trị `stop_reason` của phản hồi là `tool_use`, và mỗi tool call có một `id` riêng.

## Chạy mọi tool call

Một vòng lặp được viết cho một tool call duy nhất chỉ đọc block `tool_use` đầu tiên. Nó chỉ gửi lại một kết quả, hai tool call còn lại không bao giờ nhận được kết quả, và API sẽ từ chối request đó. **Vì vậy, hãy thu thập mọi block `tool_use` trong phản hồi.**

```python
calls = [b for b in resp.content if b.type == "tool_use"]
```

Tiếp theo, hãy chạy các tool call đó cùng một lúc. Mỗi lượt tra cứu dành phần lớn thời gian để chờ một hệ thống khác. Khi cấp cho mỗi lượt một thread riêng, ba khoảng thời gian chờ sẽ diễn ra đồng thời thay vì cộng dồn vào nhau.

```python
with ThreadPoolExecutor() as pool:
    results = list(pool.map(run_tool, calls))
```

`run_tool` thực thi một tool call và trả về kết quả của nó; hai phần tiếp theo sẽ xây dựng hàm này.

Việc chạy đồng thời các tool call thường an toàn khi chúng chỉ đọc dữ liệu và không phụ thuộc lẫn nhau, giống như các lượt tra cứu của Meridian. Khi các tool làm thay đổi dữ liệu hoặc phải chạy theo một thứ tự cố định, tốt hơn hết là chạy chúng lần lượt từng cái một.

## Gửi lại mọi kết quả trong một tin nhắn

Sau khi ba tool call đã chạy xong, Claude sẽ chờ kết quả của chúng. Mỗi kết quả được trả về trong một block `tool_result`, với trường `tool_use_id` chứa `id` của tool call mà nó phản hồi.

```python
result = {"type": "tool_result", "tool_use_id": call.id}
```

**Mỗi block `tool_use` tương ứng với một `tool_result`, và tất cả chúng được đặt trong tin nhắn user tiếp theo.**

```python
messages.append({"role": "assistant", "content": resp.content})
messages.append({"role": "user", "content": results})
```

![A band at the top shows Claude's one response with three tool calls: toolu_01 get_project_status, toolu_02 get_site_weather, and toolu_03 get_permit_state. Below, the left panel, marked with a check, shows one user message holding all three tool results. The right panel, marked with a cross, shows three user messages holding one result each.](/assets/media/9ffcb87244d16acc0b59bf6580a6cc9995ad6a916d17cb1f92187d1d0c94ea28.png)

*Một tin nhắn user chứa cả ba kết quả giúp Claude tiếp tục gọi các tool song song.*

Ngược lại, nếu vòng lặp của bạn gửi từng kết quả trong các tin nhắn riêng lẻ, cuộc hội thoại sẽ trông như thể Claude chỉ yêu cầu từng tool một. Đó là một nguyên nhân phổ biến khiến Claude ít gọi tool song song hơn.

## Trả về kết quả lỗi cho tool call thất bại

Chạy ba tool call cùng lúc đồng nghĩa với việc một cái có thể thất bại trong khi hai cái còn lại thành công. Nếu code của bạn ném ra exception mà không có gì bắt lại, vòng lặp sẽ dừng hẳn và hai kết quả thành công kia cũng mất theo.

**Vì vậy, hãy gửi lỗi đó về dưới dạng một kết quả.** Đó là một `tool_result` bình thường với thông báo lỗi nằm trong `content`, kèm theo `is_error: true`. Thông báo nên nêu rõ điều gì đã xảy ra và Claude nên thử gì tiếp theo.

```python
try:
    result["content"] = HANDLERS[call.name](**call.input)
except Exception as exc:
    result["content"] = f"{call.name} failed: {exc}"
    result["is_error"] = True
```

`HANDLERS` là một dict ánh xạ từ tên tool sang các hàm Python thực hiện công việc của từng tool. Mỗi hàm trả về một chuỗi (string), vì `content` của `tool_result` phải là một chuỗi hoặc một danh sách các content block.

## Ghép hoàn chỉnh vòng lặp

Các đoạn code trên được lắp ghép vào vòng lặp của Meridian bên dưới. Script đã thiết lập sẵn `client`, `tools`, `prompt` và `HANDLERS`.

Hãy chọn dòng code trong chương trình thực hiện nhiệm vụ này.

Nhiệm vụ 1 / 5

Claude yêu cầu cả ba lượt tra cứu trong một phản hồi, và bạn muốn vòng lặp lấy ra mọi tool call có trong đó.

from concurrent.futures import ThreadPoolExecutor

def run_tool(call):    result = {"type": "tool_result", "tool_use_id": call.id}    try:        result["content"] = HANDLERS[call.name](**call.input)    except Exception as exc:        result["content"] = f"{call.name} failed: {exc}"        result["is_error"] = True    return result

messages = [{"role": "user", "content": prompt}]while True:    resp = client.messages.create(        model="claude-sonnet-5", max_tokens=1024,        tools=tools, messages=messages,    )    if resp.stop_reason != "tool_use":        break    calls = [b for b in resp.content if b.type == "tool_use"]    with ThreadPoolExecutor() as pool:        results = list(pool.map(run_tool, calls))    messages.append({"role": "assistant", "content": resp.content})    messages.append({"role": "user", "content": results})

Nhiệm vụ tiếp theoBắt đầu lại

## Điểm chính cần nhớ

- Chạy mọi tool call trong một phản hồi, và chạy đồng thời khi chúng không phụ thuộc lẫn nhau.

- Gửi lại một `tool_result` cho mỗi tool call, và gộp tất cả chúng vào một tin nhắn user duy nhất.

- Không gửi từng kết quả trong các tin nhắn riêng lẻ, vì điều đó làm giảm tần suất Claude gọi tool song song.

- Gửi lỗi về dưới dạng một kết quả với `is_error: true`, để một tool call thất bại không làm dừng cả vòng lặp.
