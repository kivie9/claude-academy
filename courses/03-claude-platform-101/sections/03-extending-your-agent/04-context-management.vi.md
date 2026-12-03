# 3.4 — Quản lý ngữ cảnh

- **Khóa học:** Claude Platform 101 · **Chương 3:** Mở rộng Agent của bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486261
- **Bản tiếng Anh gốc:** [`04-context-management.en.md`](./04-context-management.en.md)

---

### Quản lý ngữ cảnh

Mỗi request bạn gửi cho Claude đều có một **context window** (cửa sổ ngữ cảnh). Một triệu token nghe có vẻ rất lớn, nhưng nó sẽ cạn nhanh hơn bạn nghĩ khi bạn triển khai một agent thực tế. Đó là lúc cần đến **quản lý ngữ cảnh** (context management): cách giúp bạn giữ mọi thứ nằm gọn trong giới hạn của cửa sổ mà không đánh mất những thông tin quan trọng.

## Những gì được tính vào context

Context là **mọi thứ mà Claude nhìn thấy trong một lượt xử lý**:

- System prompt

- Lịch sử tin nhắn

- Định nghĩa tool và kết quả từ tool

- Các file đính kèm và skills

- Thinking blocks

![Diagram of the five components of context: system prompt, message history, tools, files and skills, and thinking blocks](https://academy.claude.com/assets/media/0223d85fc703611c0aa3e8bfc1a1d8b6c33b87ba4708d716c89a26487c94f836.png)

Đó là đầu vào cho mọi lệnh gọi API. Bạn phải trả phí cho cả phần đầu vào lẫn phần đầu ra. Và một khi context window bị đầy, request sẽ thất bại.

Vì vậy, mục tiêu không phải là nhồi nhét mọi thứ vào đó, mà là **đưa vào đúng những thứ cần thiết**.

Anthropic công bố **bốn mẫu thiết kế (pattern)** để quản lý context cho các agent chạy dài. Ba trong số đó là tính năng tích hợp sẵn ở cấp API, và một là mẫu thiết kế kiến trúc (design pattern).

![Diagram of the four patterns for managing context: just-in-time context, compaction, caching, and memory](https://academy.claude.com/assets/media/aa9eae1644eab04cb5954503b69a4622a7a21bb6af326f3c4ca0d9aaea86d849.png)

## Pattern 1: Just-in-time context (Nạp ngữ cảnh đúng lúc)

Đừng nạp mọi thứ ngay từ đầu. Chỉ nạp những gì agent cần *ngay lúc này*, và để nó tự kéo thêm thông tin qua các tool khi cần.

Hãy hình dung một agent rà soát tuân thủ quy định. Nó không bị nhồi toàn bộ cuốn quy chuẩn xây dựng vào system prompt — thay vào đó, nó gọi tool `lookup_building_code` khi cần tra cứu một mục cụ thể. Đây là mẫu mang tính design pattern trong số bốn cách: không có cơ chế đặc biệt nào trong API, chỉ là lựa chọn có chủ đích về việc bạn nạp dữ liệu gì và vào lúc nào.

## Pattern 2: Server-side compaction (Nén ngữ cảnh phía server)

Khi một cuộc hội thoại kéo dài, tính năng **server-side compaction** (nén ngữ cảnh phía server) của Anthropic sẽ tóm tắt các lượt trao đổi cũ thành một khối duy nhất. Bạn kích hoạt tính năng này bằng cách thêm key `context_management` vào request, bên trong chứa một mục chỉnh sửa (edit) kèm type tương ứng:

```
response = client.beta.messages.create(
    betas=["compact-2026-01-12"],
    model="claude-opus-5",
    max_tokens=1024,
    context_management={
        "edits": [
            {"type": "compact_20260112"}
        ]
    },
    messages=messages,
)
```

API sẽ tự động tóm tắt khi lượng đầu vào vượt qua ngưỡng kích hoạt. Bạn không cần phải tự theo dõi độ dài cuộc hội thoại.

## Pattern 3: Prompt caching

**Prompt caching** cho phép bạn đánh dấu những phần ổn định, ít thay đổi trong request — như system prompt, các định nghĩa tool, hay một tài liệu dài — và tái sử dụng chúng qua nhiều lượt gọi với chi phí chỉ bằng một phần nhỏ.

Bài toán chi phí này quan trọng hơn vẻ ngoài của nó rất nhiều. Nếu system prompt của bạn dài 4.000 token và bạn gọi 100 lần mỗi giờ, caching chính là ranh giới giữa một hóa đơn hợp lý và một cuộc gọi chất vấn từ bộ phận tài chính.

## Pattern 4: Memory tool (Công cụ bộ nhớ)

Một số ngữ cảnh cần được lưu giữ *xuyên suốt các phiên làm việc*: tùy chọn của người dùng, ghi chú tạm của agent, hoặc những gì đã chốt từ tuần trước. Thành phần nền tảng được khuyến nghị cho việc này là **memory tool**.

Cách hoạt động như sau:

- Claude đọc và ghi dữ liệu vào một thư mục bộ nhớ (memory directory) thông qua các tool call.

- Bạn tự triển khai hệ thống lưu trữ (storage backend) ở phía client — có thể là hệ thống file, cơ sở dữ liệu, kho lưu trữ mã hóa, hoặc bất kỳ giải pháp nào bạn muốn.

- Anthropic sẽ tự động chèn một chỉ dẫn hệ thống (system instruction) yêu cầu Claude kiểm tra thư mục bộ nhớ trước khi bắt đầu xử lý công việc.

![A memory directory viewed in the browser, with folders for incidents and saas-pricing and a saved incident note from a previous session](https://academy.claude.com/assets/media/151cfe356d66b03d1e13d1f02081c2bcf76d0ab15bb144209018db18b3bc71b8.png)

## Kết hợp nhiều pattern với nhau

Trong một ứng dụng production, bạn thường sẽ kết hợp cả bốn pattern cùng lúc. Chẳng hạn, agent rà soát tuân thủ quy định vừa cache system prompt và các định nghĩa tool, vừa nạp các mục quy chuẩn xây dựng tức thời khi cần thông qua `lookup_building_code`.

Mỗi pattern giải quyết một vấn đề khác nhau: **chi phí**, **giới hạn kích thước cửa sổ**, và **tính phi trạng thái (statelessness)**. Hãy chọn những pattern phù hợp với nút thắt mà hệ thống của bạn đang gặp phải.

## Tóm tắt

- Context là mọi thứ Claude nhìn thấy trong một lượt xử lý — và nó không miễn phí cũng không vô hạn. Một khi context window đầy, request sẽ thất bại.

- **Just-in-time context**: nạp những gì cần ngay lúc này và để các tool kéo phần còn lại vào sau. Đây là mẫu mang tính design pattern trong số bốn cách.

- **Server-side compaction**: thêm key `context_management`, và API sẽ tự động tóm tắt các lượt trao đổi cũ khi đầu vào vượt ngưỡng kích hoạt.

- **Prompt caching**: đánh dấu các phần ổn định trong request và tái sử dụng chúng qua nhiều lượt gọi với chi phí chỉ bằng một phần nhỏ.

- **Memory tool**: Claude đọc và ghi vào một thư mục bộ nhớ qua các tool call; bạn tự quản lý storage backend nên ngữ cảnh được giữ lại xuyên suốt các phiên làm việc.

- Bốn pattern, một mục tiêu chung. Bạn có thể tự tích hợp thủ công, hoặc sử dụng Claude managed agents — dịch vụ đã bật sẵn tính năng caching và compaction mặc định.
