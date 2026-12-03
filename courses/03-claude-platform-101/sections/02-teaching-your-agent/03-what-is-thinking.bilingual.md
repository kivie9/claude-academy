# 2.3 — What is thinking?
**Tiêu đề (VI):** Thinking là gì?
- **Khóa học:** Claude Platform 101 · **Chương 2:** Teaching your Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486256
- **Bản tiếng Anh nguyên gốc:** [`03-what-is-thinking.en.md`](./03-what-is-thinking.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### What is thinking?
### Thinking là gì?

> **EN:**
> Some tasks need more than a quick answer. Claude can work through a problem
> before responding — a feature called **extended thinking**. In this lesson,
> we'll look at what thinking is, how it works, and when it actually
> helps.

**VI:** Một số tác vụ đòi hỏi nhiều hơn một câu trả lời nhanh. Claude có thể phân tích thấu đáo vấn đề trước khi phản hồi — một tính năng gọi là **extended thinking** (suy nghĩ mở rộng). Trong bài học này, chúng ta sẽ tìm hiểu thinking là gì, cách nó hoạt động và khi nào nó thực sự hữu ích.

> **EN:**
> Here's the failure mode we're trying to avoid. Ask a model a multi-step question and have it answer immediately, and it can confidently get it wrong:

**VI:** Đây là lỗi thường gặp mà chúng ta muốn tránh. Nếu bạn đặt một câu hỏi nhiều bước và yêu cầu mô hình trả lời ngay lập tức, nó có thể trả lời sai một cách đầy tự tin:

![Diagram of an app sending a multi-step apples question to a model, which immediately replies with the wrong answer: you](https://academy.claude.com/assets/media/f5d4c633d434b2972169941e685cd3c1a049b9db48c4126de844bb8490389065.png)

## What is extended thinking?
## Extended thinking là gì?

> **EN:**
> Extended thinking lets Claude reason step by step before producing a final response. When it's enabled, Claude generates internal reasoning tokens — often called a **chain of thought** — and then delivers the answer. On Claude Opus 5, the thinking text stays hidden unless your request's `thinking` setting includes `"display": "summarized"`, as the example below does. When it does, a summary of Claude's reasoning comes back in the response alongside the final text.

**VI:** Extended thinking cho phép Claude suy luận từng bước trước khi đưa ra câu trả lời cuối cùng. Khi bật tính năng này, Claude tạo ra các token suy luận nội bộ — thường gọi là **chain of thought** (chuỗi suy luận) — rồi mới trả về kết quả. Trên Claude Opus 5, nội dung thinking mặc định được ẩn đi trừ khi thiết lập `thinking` trong request của bạn có `"display": "summarized"`, như trong ví dụ dưới đây. Khi đó, phần tóm tắt quá trình suy luận của Claude sẽ được trả về trong response cùng với văn bản cuối cùng.

## Adaptive thinking on Claude Opus 5
## Adaptive thinking trên Claude Opus 5

> **EN:**
> On Opus 5, thinking is **adaptive** and on by default. There's no token budget to pick: Claude decides dynamically when to think and how much.

**VI:** Trên Opus 5, thinking hoạt động theo cơ chế **adaptive** (thích ứng) và được bật mặc định. Bạn không cần chọn ngân sách token (token budget): Claude tự động quyết định khi nào cần suy luận và suy luận ở mức độ nào.

> **EN:**
> To control how much Claude thinks, use the **effort** parameter. One gotcha: it goes inside `output_config`, not next to the `thinking` block. The levels are:

**VI:** Để kiểm soát mức độ suy luận của Claude, bạn dùng tham số **effort**. Một điểm cần lưu ý: tham số này nằm bên trong `output_config`, không đặt ngang hàng với block `thinking`. Các mức gồm:

> **EN:**
> - `low`

**VI:** - `low`

> **EN:**
> - `medium`

**VI:** - `medium`

> **EN:**
> - `high` (the default)

**VI:** - `high` (mặc định)

> **EN:**
> - `xhigh` (extra high)

**VI:** - `xhigh` (rất cao)

> **EN:**
> - `max`

**VI:** - `max`

## When to use it (and when to skip it)
## Khi nào nên dùng (và khi nào nên bỏ qua)

> **EN:**
> Extended thinking helps with:

**VI:** Extended thinking phát huy hiệu quả với:

> **EN:**
> - Math and multi-step logic

**VI:** - Toán học và logic nhiều bước

> **EN:**
> - Code debugging

**VI:** - Debug mã nguồn

> **EN:**
> - Regulatory analysis

**VI:** - Phân tích quy định pháp lý

> **EN:**
> - Anything that involves trade-offs or comparing options

**VI:** - Bất kỳ bài toán nào liên quan đến việc cân nhắc đánh đổi hoặc so sánh các phương án

![Slide showing extended thinking use cases: math, multi-step logic, code debugging, regulatory analysis, and complex comparisons](https://academy.claude.com/assets/media/b6dff79101adfefbcca44c884b9b18a8a19e987a67cf5376756e35160d69ef53.png)

> **EN:**
> Skip it for simple classification, extraction, or boilerplate. For those tasks it just adds latency and cost without actually improving the results.

**VI:** Hãy bỏ qua tính năng này với các tác vụ phân loại đơn giản, trích xuất dữ liệu hoặc tạo code mẫu (boilerplate). Với những tác vụ đó, nó chỉ làm tăng độ trễ và chi phí mà không thực sự cải thiện kết quả.

## Thinking in action
## Thinking trong thực tế

> **EN:**
> Let's see it work. Here's an agent loop with one weather tool, and we'll ask Claude to plan a road trip out of San Francisco — two stops, weighing weather and drive time. That's a real trade-off, the kind of question where thinking earns its keep.

**VI:** Hãy xem cách nó hoạt động. Đây là một agent loop với một weather tool, và chúng ta sẽ yêu cầu Claude lên kế hoạch cho chuyến đi đường bộ xuất phát từ San Francisco — gồm hai điểm dừng, cân nhắc giữa thời tiết và thời gian lái xe. Đây là một bài toán đánh đổi thực sự, đúng kiểu câu hỏi mà thinking phát huy giá trị.

```
import anthropic

client = anthropic.Anthropic()

weather_tool = {
    "name": "get_weather",
    "description": "Get the current weather for a city.",
    "input_schema": {
        "type": "object",
        "properties": {
            "city": {"type": "string", "description": "City name"}
        },
        "required": ["city"],
    },
}

response = client.messages.create(
    model="claude-opus-5",
    max_tokens=16000,
    thinking={"type": "adaptive", "display": "summarized"},  # summarized = return the reasoning text
    output_config={"effort": "high"},  # low | medium | high | xhigh | max
    tools=[weather_tool],
    messages=[
        {
            "role": "user",
            "content": "Plan a road trip out of San Francisco with two stops, "
                       "weighing weather and drive time.",
        }
    ],
)
```

> **EN:**
> When you run this, the output is more interesting than usual. You'll see **thinking blocks** where Claude works through the trade-offs, followed by tool calls to check each city, and finally a text block with the actual recommendation.

**VI:** Khi chạy đoạn code này, kết quả trả về sẽ thú vị hơn bình thường. Bạn sẽ thấy các **thinking block** nơi Claude phân tích những yếu tố cần đánh đổi, tiếp theo là các tool call để kiểm tra từng thành phố, và cuối cùng là một text block chứa đề xuất cụ thể.

> **EN:**
> The reasoning is visible — that's the whole point.

**VI:** Quá trình suy luận được hiển thị rõ ràng — đó chính là điểm mấu chốt.

## Why this matters in production
## Tại sao điều này quan trọng trong môi trường production

> **EN:**
> In a production app, this is the difference between an agent that finds problems one at a time and an agent that connects them. Take a compliance review app: toggling adaptive thinking on the auto-review call lets the agent reason *across* report sections — catching things like a wind load spec in section three that conflicts with the material spec elsewhere in the document.

**VI:** Trong ứng dụng production, đây chính là khác biệt giữa một agent chỉ tìm ra từng vấn đề rời rạc với một agent biết liên kết chúng lại với nhau. Hãy lấy ví dụ một ứng dụng rà soát tuân thủ: bật adaptive thinking cho lời gọi auto-review giúp agent suy luận *xuyên suốt* các phần của báo cáo — phát hiện được những lỗi như thông số tải trọng gió ở phần ba mâu thuẫn với thông số vật liệu ở một phần khác trong tài liệu.

![Compliance review app UI with a Thorough review checkbox enabled, running an auto-review that cross-references findings between report sections](https://academy.claude.com/assets/media/965c3809645179776a2e75d93d26acd5a60a03496c55ce3c69418090f3728b8d.png)

## Recap
## Tóm tắt

> **EN:**
> - **Extended thinking** gives Claude room to reason before it answers. On Opus 5, the response carries a summary of that reasoning only when you ask for it.

**VI:** - **Extended thinking** cho phép Claude có không gian suy luận trước khi trả lời. Trên Opus 5, response chỉ trả về bản tóm tắt quá trình suy luận đó khi bạn yêu cầu.

> **EN:**
> - On Opus 5, adaptive thinking is on by default — no token budget needed. Add `"display": "summarized"` to see the reasoning in the response.

**VI:** - Trên Opus 5, adaptive thinking được bật mặc định — không cần đặt ngân sách token. Hãy thêm `"display": "summarized"` để xem quá trình suy luận trong response.

> **EN:**
> - Dial the depth with the **effort** parameter inside `output_config`: `low`, `medium`, `high` (default), `xhigh`, or `max`.

**VI:** - Điều chỉnh độ sâu suy luận bằng tham số **effort** bên trong `output_config`: `low`, `medium`, `high` (mặc định), `xhigh`, hoặc `max`.

> **EN:**
> - Use it for hard, trade-off-heavy problems. Skip it for simple ones — there it just costs latency and tokens.

**VI:** - Dùng cho các bài toán khó, đòi hỏi cân nhắc nhiều yếu tố đánh đổi. Bỏ qua với các tác vụ đơn giản — vì lúc đó nó chỉ làm tốn thêm độ trễ và token.
