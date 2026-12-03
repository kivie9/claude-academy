# 2.1 — Giải thích về agent loop

- **Khóa học:** Claude Platform 101 · **Chương 2:** Dạy Agent của bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486254
- **Bản tiếng Anh gốc:** [`01-the-agent-loop-explained.en.md`](./01-the-agent-loop-explained.en.md)

---

### Giải thích về agent loop

Bạn đã từng thực hiện các API call, nhưng một lệnh gọi đơn lẻ chỉ trả về một phản hồi duy nhất. Nếu bạn muốn tự động hóa một quy trình làm việc, Claude cần hành động, xem xét kết quả, quyết định bước tiếp theo và tiếp tục thực hiện. Mẫu hình này chính là điều mọi người nhắc đến khi nói về **agentic workflows** (quy trình làm việc tự chủ).

## Agent thực chất là gì

Một **agent** là phiên bản tự chủ của Claude, vận hành cả hai chiều của vòng lặp trao đổi tin nhắn mà không cần con người can thiệp ở giữa. Agent nhận một tác vụ, chọn tool và thực thi mã nguồn theo vòng lặp cho đến khi Claude quyết định tác vụ đã hoàn tất.

Cách đơn giản nhất để triển khai một agent loop diễn ra như sau:

- Gửi một tin nhắn tới Claude kèm theo danh sách các tool khả dụng.

- Claude sẽ phản hồi bằng câu trả lời cuối cùng hoặc yêu cầu sử dụng một tool mà bạn đã định nghĩa.

- Mã nguồn của bạn thực thi tool đó.

- Bạn gửi kết quả trở lại cho Claude.

- Lặp lại cho đến khi **stop reason** (lý do dừng) là `end_turn`.

Hãy hình dung đây như một cuộc hội thoại luân phiên theo từng lượt: người dùng bắt đầu, agent gọi một tool, tool trả về kết quả, và agent tiếp tục xử lý cho đến khi có câu trả lời.

## Một ví dụ tối giản hoạt động được

Để quan sát vòng lặp này chạy từ đầu đến cuối mà không cần kéo theo cơ sở dữ liệu hay giao diện người dùng (UI), chúng ta sẽ nối một tool giả lập tên là `get_weather` và hỏi Claude hôm nay nên mặc gì ở Austin. Claude không thể tự biết được thời tiết, nên nó bắt buộc phải gọi tool, đọc kết quả rồi mới đưa ra câu trả lời cho bạn.

Dưới đây là toàn bộ đoạn script:

```
import anthropic

client = anthropic.Anthropic()

# The tools array tells Claude what's available:
# a name, a description, and a JSON schema for the inputs.
tools = [
    {
        "name": "get_weather",
        "description": "Get the current weather for a city.",
        "input_schema": {
            "type": "object",
            "properties": {
                "city": {
                    "type": "string",
                    "description": "The city to get weather for",
                }
            },
            "required": ["city"],
        },
    }
]

# run_tool is just a hardcoded lookup.
# In a real app, this would hit your database, an API, whatever.
def run_tool(name, tool_input):
    if name == "get_weather":
        return f"Weather in {tool_input['city']}: 95F, sunny"
    raise ValueError(f"Unknown tool: {name}")

messages = [
    {"role": "user", "content": "What should I wear in Austin today?"}
]

# The agent loop. Each iteration sends messages to Claude
# and switches on the response's stop reason.
while True:
    response = client.messages.create(
        model="claude-sonnet-5",
        max_tokens=1024,
        tools=tools,
        messages=messages,
    )

    if response.stop_reason == "end_turn":
        # Claude is done. Print the final text and break.
        for block in response.content:
            if block.type == "text":
                print(block.text)
        break

    if response.stop_reason == "tool_use":
        # Find the tool use blocks in the response and run each one.
        tool_results = []
        for block in response.content:
            if block.type == "tool_use":
                result = run_tool(block.name, block.input)
                tool_results.append(
                    {
                        "type": "tool_result",
                        "tool_use_id": block.id,
                        "content": result,
                    }
                )

        # Push the assistant's response and our tool results
        # back into messages, then loop again so Claude can answer.
        messages.append({"role": "assistant", "content": response.content})
        messages.append({"role": "user", "content": tool_results})
```

Ba thành phần cần lưu ý:

- **Mảng tools** cho Claude biết những công cụ nào hiện có: gồm tên, mô tả và một JSON schema cho các tham số đầu vào.

- **`run_tool`** chỉ là một hàm tra cứu dữ liệu viết cứng (hardcoded). Trong ứng dụng thực tế, phần này sẽ truy vấn cơ sở dữ liệu, gọi một API hoặc kết nối với bất kỳ nguồn dữ liệu nào của bạn.

- **Vòng lặp (loop)** chính là agent loop. Mỗi lần lặp sẽ gửi danh sách tin nhắn tới Claude và rẽ nhánh dựa trên stop reason của phản hồi. Với `end_turn`, Claude đã hoàn tất — in ra đoạn văn bản cuối cùng và thoát vòng lặp. Với `tool_use`, tìm các khối tool use, chạy từng khối một, đẩy phản hồi của assistant cùng kết quả thực thi tool vào lại `messages`, rồi tiếp tục vòng lặp để Claude có thể trả lời.

## Chạy thử nghiệm

Khi chạy script này, bạn sẽ thấy hai lượt trao đổi:

- **Lượt một:** stop reason là `tool_use`. Claude yêu cầu gọi `get_weather` cho Austin, và mã nguồn của bạn trả về nhiệt độ cùng tình trạng thời tiết.

- **Lượt hai:** stop reason là `end_turn`, và Claude khuyên bạn nên mặc trang phục nhẹ nhàng, thoáng mát.

![Terminal output of the agent loop: turn 1 stops with tool_use and calls get_weather for Austin, then turn 2 stops with end_turn and Claude prints its final clothing recommendations](https://academy.claude.com/assets/media/1dde6d32a96f660239deb21494ecb642a61aab5b00043c2ca5c306716c310d80.png)

Hai API call, một lần thực thi tool, một câu trả lời cuối cùng. Toàn bộ vòng lặp chỉ có vậy. Mọi thứ bạn xây dựng với Claude API đều sẽ vận hành theo cấu trúc tương tự thế này.

## Vòng lặp tương tự trong môi trường production

Trong môi trường thực tế, chính vòng lặp này là nền tảng cho những tác vụ như endpoint tự động rà soát (auto-review): một compliance agent đọc báo cáo kết cấu, tra cứu các quy chuẩn xây dựng liên quan thông qua tool và lần lượt ghi nhận các phát hiện rủi ro vào cơ sở dữ liệu trong suốt quá trình xử lý.

![A compliance review dashboard listing uploaded structural reports, each with a Run auto-review button that kicks off the agent](https://academy.claude.com/assets/media/ec53ce30d18abff70f5ce7722eb3071b8a41b147fc1544cc49756b1bcc3d93df.png)

Cấu trúc vòng lặp hoàn toàn giống với đoạn mã bạn vừa chạy. Điểm khác biệt chỉ nằm ở:

- Sử dụng các tool thực tế thay vì hàm tra cứu thời tiết giả lập.

- Kết quả được stream về giao diện (UI) dưới dạng server-sent events.

- Các phát hiện được lưu trữ bền vững vào bảng dữ liệu risk-finding.

![The review trace of a running compliance agent: dozens of tool calls searching the building-code library and looking up specific code sections as the loop iterates](https://academy.claude.com/assets/media/df29fa081f1dd13a5f5c6882a4a04a2446fb2ac075227a350dac5002345805be.png)

## Tóm tắt

- Một agent chính là **Claude chạy trong vòng lặp**: quan sát, quyết định, hành động, lặp lại.

- Vòng lặp này rất đơn giản: gửi tin nhắn kèm theo các tool, chạy bất kỳ tool nào Claude yêu cầu, đưa kết quả trở lại và dừng khi stop reason là `end_turn`.

- **Bạn kiểm soát vòng lặp và các tool. Claude đảm nhận phần suy luận.**

- Cùng một cấu trúc vòng lặp có thể mở rộng từ bản demo thời tiết giả lập lên đến một compliance agent ở môi trường production — chỉ có các tool và hạ tầng kết nối thay đổi.

- Khi bạn không muốn tự quản lý vòng lặp, managed agents sẽ chạy chính xác vòng lặp này thay cho bạn trên hạ tầng của Anthropic.
