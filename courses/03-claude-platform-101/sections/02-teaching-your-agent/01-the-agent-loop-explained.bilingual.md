# 2.1 — The agent loop explained
**Tiêu đề (VI):** Giải thích về agent loop
- **Khóa học:** Claude Platform 101 · **Chương 2:** Teaching your Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486254
- **Bản tiếng Anh nguyên gốc:** [`01-the-agent-loop-explained.en.md`](./01-the-agent-loop-explained.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### The agent loop explained
### Giải thích về agent loop

> **EN:**
> You've made API calls, but a single call only returns one response. If you
> want to automate a workflow, Claude needs to act, look at the result, decide
> what's next, and keep going. That pattern is what people mean when they talk
> about **agentic workflows**.

**VI:** Bạn đã từng thực hiện các API call, nhưng một lệnh gọi đơn lẻ chỉ trả về một phản hồi duy nhất. Nếu bạn muốn tự động hóa một quy trình làm việc, Claude cần hành động, xem xét kết quả, quyết định bước tiếp theo và tiếp tục thực hiện. Mẫu hình này chính là điều mọi người nhắc đến khi nói về **agentic workflows** (quy trình làm việc tự chủ).

## What an agent actually is
## Agent thực chất là gì

> **EN:**
> An **agent** is an autonomous version of Claude, running both sides of the messaging loop without a human in the middle. An agent receives a task, picks a tool, and executes code in a loop until Claude decides the task is done.

**VI:** Một **agent** là phiên bản tự chủ của Claude, vận hành cả hai chiều của vòng lặp trao đổi tin nhắn mà không cần con người can thiệp ở giữa. Agent nhận một tác vụ, chọn tool và thực thi mã nguồn theo vòng lặp cho đến khi Claude quyết định tác vụ đã hoàn tất.

> **EN:**
> The easiest way to implement an agent loop looks like this:

**VI:** Cách đơn giản nhất để triển khai một agent loop diễn ra như sau:

> **EN:**
> - Send a message to Claude with tools available.

**VI:** - Gửi một tin nhắn tới Claude kèm theo danh sách các tool khả dụng.

> **EN:**
> - Claude responds with either a final answer or a request to use a tool you defined.

**VI:** - Claude sẽ phản hồi bằng câu trả lời cuối cùng hoặc yêu cầu sử dụng một tool mà bạn đã định nghĩa.

> **EN:**
> - Your code executes that tool.

**VI:** - Mã nguồn của bạn thực thi tool đó.

> **EN:**
> - You send the result back to Claude.

**VI:** - Bạn gửi kết quả trở lại cho Claude.

> **EN:**
> - Repeat until the **stop reason** is `end_turn`.

**VI:** - Lặp lại cho đến khi **stop reason** (lý do dừng) là `end_turn`.

> **EN:**
> Think of it as a conversation where the turns alternate: the user kicks things off, the agent calls a tool, the tool returns a result, and the agent keeps going until it has an answer.

**VI:** Hãy hình dung đây như một cuộc hội thoại luân phiên theo từng lượt: người dùng bắt đầu, agent gọi một tool, tool trả về kết quả, và agent tiếp tục xử lý cho đến khi có câu trả lời.

## A minimal working example
## Một ví dụ tối giản hoạt động được

> **EN:**
> To see this loop run end to end without dragging in a database or a UI, we'll wire up a fake tool called `get_weather` and ask Claude what to wear in Austin today. Claude has no way to know the weather on its own, so it has to call the tool, read the result, and then give you an answer.

**VI:** Để quan sát vòng lặp này chạy từ đầu đến cuối mà không cần kéo theo cơ sở dữ liệu hay giao diện người dùng (UI), chúng ta sẽ nối một tool giả lập tên là `get_weather` và hỏi Claude hôm nay nên mặc gì ở Austin. Claude không thể tự biết được thời tiết, nên nó bắt buộc phải gọi tool, đọc kết quả rồi mới đưa ra câu trả lời cho bạn.

> **EN:**
> Here's the whole script:

**VI:** Dưới đây là toàn bộ đoạn script:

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

> **EN:**
> Three pieces to notice:

**VI:** Ba thành phần cần lưu ý:

> **EN:**
> - The **tools array** tells Claude what's available: a name, a description, and a JSON schema for the inputs.

**VI:** - **Mảng tools** cho Claude biết những công cụ nào hiện có: gồm tên, mô tả và một JSON schema cho các tham số đầu vào.

> **EN:**
> - **`run_tool`** is just a hardcoded lookup. In a real app, this would hit your database, an API, whatever.

**VI:** - **`run_tool`** chỉ là một hàm tra cứu dữ liệu viết cứng (hardcoded). Trong ứng dụng thực tế, phần này sẽ truy vấn cơ sở dữ liệu, gọi một API hoặc kết nối với bất kỳ nguồn dữ liệu nào của bạn.

> **EN:**
> - The **loop** is the agent loop. Each iteration sends the messages to Claude and switches on the response's stop reason. On `end_turn`, Claude is done — print the final text and break. On `tool_use`, find the tool use blocks, run each one, push the assistant's response and your tool results back into `messages`, and loop again so Claude can answer.

**VI:** - **Vòng lặp (loop)** chính là agent loop. Mỗi lần lặp sẽ gửi danh sách tin nhắn tới Claude và rẽ nhánh dựa trên stop reason của phản hồi. Với `end_turn`, Claude đã hoàn tất — in ra đoạn văn bản cuối cùng và thoát vòng lặp. Với `tool_use`, tìm các khối tool use, chạy từng khối một, đẩy phản hồi của assistant cùng kết quả thực thi tool vào lại `messages`, rồi tiếp tục vòng lặp để Claude có thể trả lời.

## Running it
## Chạy thử nghiệm

> **EN:**
> When you run the script, you'll see two turns:

**VI:** Khi chạy script này, bạn sẽ thấy hai lượt trao đổi:

> **EN:**
> - **Turn one:** the stop reason is `tool_use`. Claude requests `get_weather` for Austin, and your code returns the temperature and conditions.

**VI:** - **Lượt một:** stop reason là `tool_use`. Claude yêu cầu gọi `get_weather` cho Austin, và mã nguồn của bạn trả về nhiệt độ cùng tình trạng thời tiết.

> **EN:**
> - **Turn two:** the stop reason is `end_turn`, and Claude tells you to wear something light and breathable.

**VI:** - **Lượt hai:** stop reason là `end_turn`, và Claude khuyên bạn nên mặc trang phục nhẹ nhàng, thoáng mát.

![Terminal output of the agent loop: turn 1 stops with tool_use and calls get_weather for Austin, then turn 2 stops with end_turn and Claude prints its final clothing recommendations](https://academy.claude.com/assets/media/1dde6d32a96f660239deb21494ecb642a61aab5b00043c2ca5c306716c310d80.png)

> **EN:**
> Two API calls, one tool execution, one final answer. That's the entire loop. Everything you build with the Claude API is going to be similar to this.

**VI:** Hai API call, một lần thực thi tool, một câu trả lời cuối cùng. Toàn bộ vòng lặp chỉ có vậy. Mọi thứ bạn xây dựng với Claude API đều sẽ vận hành theo cấu trúc tương tự thế này.

## The same loop in production
## Vòng lặp tương tự trong môi trường production

> **EN:**
> In a real environment, this same loop powers something like an auto-review endpoint: a compliance agent that reads a structural report, looks up the relevant building codes via a tool, and writes risk findings back to the database one by one as it works.

**VI:** Trong môi trường thực tế, chính vòng lặp này là nền tảng cho những tác vụ như endpoint tự động rà soát (auto-review): một compliance agent đọc báo cáo kết cấu, tra cứu các quy chuẩn xây dựng liên quan thông qua tool và lần lượt ghi nhận các phát hiện rủi ro vào cơ sở dữ liệu trong suốt quá trình xử lý.

![A compliance review dashboard listing uploaded structural reports, each with a Run auto-review button that kicks off the agent](https://academy.claude.com/assets/media/ec53ce30d18abff70f5ce7722eb3071b8a41b147fc1544cc49756b1bcc3d93df.png)

> **EN:**
> The shape of the loop is identical to what you just ran. The differences are:

**VI:** Cấu trúc vòng lặp hoàn toàn giống với đoạn mã bạn vừa chạy. Điểm khác biệt chỉ nằm ở:

> **EN:**
> - Real tools instead of a mock weather lookup.

**VI:** - Sử dụng các tool thực tế thay vì hàm tra cứu thời tiết giả lập.

> **EN:**
> - Results stream back to the UI as server-sent events.

**VI:** - Kết quả được stream về giao diện (UI) dưới dạng server-sent events.

> **EN:**
> - Findings get persisted to a risk-finding table.

**VI:** - Các phát hiện được lưu trữ bền vững vào bảng dữ liệu risk-finding.

![The review trace of a running compliance agent: dozens of tool calls searching the building-code library and looking up specific code sections as the loop iterates](https://academy.claude.com/assets/media/df29fa081f1dd13a5f5c6882a4a04a2446fb2ac075227a350dac5002345805be.png)

## Recap
## Tóm tắt

> **EN:**
> - An agent is **Claude in a loop**: observe, decide, act, repeat.

**VI:** - Một agent chính là **Claude chạy trong vòng lặp**: quan sát, quyết định, hành động, lặp lại.

> **EN:**
> - The loop is simple: send messages with tools, run any tool Claude requests, feed the result back, and stop when the stop reason is `end_turn`.

**VI:** - Vòng lặp này rất đơn giản: gửi tin nhắn kèm theo các tool, chạy bất kỳ tool nào Claude yêu cầu, đưa kết quả trở lại và dừng khi stop reason là `end_turn`.

> **EN:**
> - **You own the loop and the tools. Claude owns the reasoning.**

**VI:** - **Bạn kiểm soát vòng lặp và các tool. Claude đảm nhận phần suy luận.**

> **EN:**
> - The same loop shape scales from a mock weather demo to a production compliance agent — only the tools and plumbing change.

**VI:** - Cùng một cấu trúc vòng lặp có thể mở rộng từ bản demo thời tiết giả lập lên đến một compliance agent ở môi trường production — chỉ có các tool và hạ tầng kết nối thay đổi.

> **EN:**
> - When you don't want to own the loop, managed agents run this exact loop for you on Anthropic's infrastructure.

**VI:** - Khi bạn không muốn tự quản lý vòng lặp, managed agents sẽ chạy chính xác vòng lặp này thay cho bạn trên hạ tầng của Anthropic.
