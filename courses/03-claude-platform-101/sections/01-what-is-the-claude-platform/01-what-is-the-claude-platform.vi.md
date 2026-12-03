# 1.1 — Claude Platform là gì?

- **Khóa học:** Claude Platform 101 · **Chương 1:** Claude Platform là gì?
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486250
- **Bản tiếng Anh gốc:** [`01-what-is-the-claude-platform.en.md`](./01-what-is-the-claude-platform.en.md)

---

### Claude Platform là gì?

**Claude Platform** là hạ tầng của Anthropic giúp bạn xây dựng ứng dụng tích hợp Claude bằng mã nguồn. Thay vì trò chuyện với Claude trên trình duyệt, bạn gửi các request có cấu trúc từ code và nhận về response có cấu trúc, đồng thời kiểm soát mọi chi tiết: chọn model nào, sử dụng bao nhiêu token, Claude được dùng những tool nào và tuân theo hướng dẫn hệ thống (system instruction) nào.

Cụ thể, nền tảng này bao gồm một số thành phần sau:

- Một **REST API** bạn có thể gọi từ bất kỳ ngôn ngữ lập trình nào

- Các **SDK** cho nhiều ngôn ngữ lập trình khác nhau

- **Giao diện dòng lệnh (CLI)**

- Một **console** (bảng điều khiển) nơi bạn quản lý API key, theo dõi mức sử dụng, triển khai managed agent và kiểm thử prompt

## Ba tầng của nền tảng

Một cách trực quan để hình dung nền tảng này là xem nó gồm ba tầng xếp chồng lên nhau.

- **Primitives** (Thành phần nền tảng) — các khối xây dựng API được tinh chỉnh riêng cho Claude. Đây là Messages API, tool use, files, web search, code execution, MCP server và skill. Đây là những thành phần bạn sẽ trực tiếp gọi từ code của mình.

- **Infrastructure** (Hạ tầng) — những gì bạn cần để xây dựng và mở rộng các hệ thống agentic vượt ra khỏi giai đoạn nguyên mẫu (prototype). Managed agent, cơ chế thử lại (retry), hàng đợi (queue), khả năng quan sát (observability) — lớp hạ tầng vận hành giúp hệ thống chạy ổn định khi một lượt gọi Claude tăng lên hàng nghìn lượt.

- **Controls** (Kiểm soát) — các công cụ để vận hành hệ thống ở môi trường production, chẳng hạn như dashboard và eval. Đây là những công cụ điều chỉnh mà đội ngũ của bạn sử dụng khi hệ thống đã đi vào hoạt động thực tế.

![Diagram of the Claude Platform](https://academy.claude.com/assets/media/c0b387c11cfeb9623b40a5f857693c4bf88212403b7307cba592b040a3d351a6.png)

Nói ngắn gọn: **xây dựng với primitives, mở rộng trên infrastructure, vận hành với control.**

Bạn có thể thấy cấu trúc này được thể hiện ngay trong Claude Console — đây là nơi đặt tầng infrastructure và control, với các mục dành cho việc xây dựng, quản lý agent và phân tích dữ liệu.

## Ví dụ thực tế: soạn thảo phản hồi hỗ trợ khách hàng

Giả sử bạn đang quản lý một ứng dụng help desk cơ bản và được yêu cầu bổ sung một tính năng: tự động soạn bản nháp câu trả lời dựa trên nội dung của ticket, tuân theo văn phong và hướng dẫn của đội ngũ. Bạn muốn gắn tính năng này vào một nút bấm trên giao diện người dùng (UI).

![A help desk app showing an open support ticket about a duplicate charge, with a Draft reply with Claude button above an empty reply box](https://academy.claude.com/assets/media/95d639f351882b6778e264a898638447582768595d77be27fa478e7f80e8a611.png)

Đây là một trường hợp sử dụng lý tưởng cho **Messages API**. Luồng xử lý sẽ như sau:

- Khởi tạo một client

- Lấy thông tin ticket mà cuộc trò chuyện đề cập đến

- Gọi `messages.create`

- Trả response về cho nút bấm để hiển thị lên giao diện

```
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-haiku-4-5",   # Haiku: a good fit for a simple drafting task
    max_tokens=1024,
    system=TONE_AND_GUIDELINES,
    messages=[
        {"role": "user", "content": ticket_content}
    ],
)

draft = response.content
```

Mỗi tham số đảm nhận một vai trò cụ thể:

- **model** — chỉ định model nào sẽ xử lý request. Ở đây là **Haiku**, vì soạn thảo câu trả lời là một tác vụ đơn giản.

- **max_tokens** — giới hạn độ dài tối đa cho câu trả lời của Claude.

- **system** — system prompt, nơi bạn định nghĩa vai trò của Claude. Văn phong và các hướng dẫn liên quan sẽ được đặt tại đây.

- **messages** — một mảng các object. Role `user` báo cho Claude biết đây là đầu vào từ người dùng; nội dung ticket sẽ được đưa vào đây.

Sau đó, bạn lấy response và trả về cho nút bấm để hiển thị. Thế là xong.

![The help desk app](https://academy.claude.com/assets/media/0d0ae20981f7f5d29a69c70fc35854a5063c0c58eb8f454ac2571eb77ef6e308.png)

## Từ "hỏi Claude một câu" đến "Claude là một phần của sản phẩm"

Hãy để ý điều vừa diễn ra trong ví dụ trên: bạn không phải xây dựng một chatbot từ đầu. Bạn đang tích hợp Claude vào một sản phẩm sẵn có, và API chính là cầu nối giúp bạn làm điều đó.

Đó chính là ý tưởng cốt lõi. Claude Platform là cánh cổng truy cập ở cấp độ API vào các model, tool và hạ tầng của Claude. Đây là cách bạn chuyển từ *hỏi Claude một câu* sang *biến Claude thành một phần của sản phẩm*.

Và khi sản phẩm của bạn cần đến agent, nền tảng không chỉ cung cấp model. Với **managed agents**, nền tảng sẽ trực tiếp vận hành các agent đó cho bạn.

## Tóm tắt

- Claude Platform là hạ tầng của Anthropic giúp xây dựng ứng dụng với Claude bằng mã nguồn: bao gồm REST API, các SDK, CLI và một console để quản lý API key, theo dõi mức sử dụng, vận hành managed agent và kiểm thử prompt.

- Hãy hình dung nền tảng gồm ba tầng: **primitives** (Messages API, tool use, files, web search, code execution, MCP server, skill), **infrastructure** (managed agent, retry, queue, observability) và **controls** (dashboard, eval).

- Nói ngắn gọn: xây dựng với primitives, mở rộng trên infrastructure, vận hành với control.

- Chỉ một lần gọi `messages.create` đã cho bạn toàn quyền kiểm soát model, độ dài phản hồi, system prompt và đầu vào của người dùng — đủ để tích hợp Claude vào một tính năng sẵn có như soạn thảo phản hồi hỗ trợ khách hàng.

- Nền tảng đưa bạn từ việc chỉ đặt câu hỏi cho Claude tiến tới việc biến Claude thành một phần trong sản phẩm của mình — và với managed agents, nền tảng còn có thể trực tiếp vận hành các agent thay cho bạn.
