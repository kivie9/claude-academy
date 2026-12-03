# 8.1 — Extended thinking

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking
- **Bản tiếng Anh gốc:** [`01-extended-thinking.en.md`](./01-extended-thinking.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
> ```python
> def chat(
>     messages,
>     system=None,
>     temperature=1.0,
>     stop_sequences=[],
>     tools=None,
>     thinking=False,
>     thinking_budget=1024
> ):
>
> if thinking:
>     params["max_tokens"] = thinking_budget + 1000
>     params["thinking"] = {
>         "type": "enabled",
>         "budget_tokens": thinking_budget
>     }
> ```

Lưu ý quan trọng: Extended Thinking không tương thích với một số tính năng khác, đáng chú ý là message pre-filling (điền trước tin nhắn) và temperature. Xem danh sách đầy đủ các giới hạn tại đây: [https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#feature-compatibility](https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#feature-compatibility)

Extended thinking (suy luận mở rộng) là tính năng suy luận nâng cao của Claude, cho phép model có thời gian xử lý các bài toán phức tạp trước khi tạo câu trả lời cuối cùng. Hãy hình dung nó như "giấy nháp" của Claude — bạn có thể quan sát quá trình suy luận dẫn đến câu trả lời, giúp tăng tính minh bạch và thường mang lại chất lượng phản hồi tốt hơn.

## Cách thức hoạt động của Extended Thinking

Khi bật extended thinking, phản hồi của Claude sẽ chuyển từ một text block đơn giản sang một phản hồi có cấu trúc gồm hai phần:

Khi bật thinking, bạn sẽ nhận được cả quá trình suy luận lẫn câu trả lời cuối cùng:

Các lợi ích chính bao gồm:

- Khả năng suy luận tốt hơn cho các tác vụ phức tạp

- Độ chính xác cao hơn đối với các bài toán khó

- Minh bạch hóa quá trình suy nghĩ của Claude

Tuy nhiên, cũng có những đánh đổi quan trọng:

- Chi phí cao hơn (bạn phải trả phí cho các thinking token)

- Độ trễ tăng lên (quá trình suy luận tốn thời gian)

- Việc xử lý phản hồi trong mã nguồn của bạn trở nên phức tạp hơn

## Khi nào nên dùng Extended Thinking

Quyết định này rất đơn giản: hãy dựa vào các bài đánh giá prompt (prompt eval). Trước tiên, hãy chạy prompt của bạn khi chưa bật thinking; nếu độ chính xác vẫn chưa đạt yêu cầu sau khi bạn đã tối ưu prompt, lúc đó hãy cân nhắc bật extended thinking. Đây là công cụ dành cho những trường hợp kỹ thuật prompting thông thường chưa đủ đáp ứng.

## Cấu trúc phản hồi và Bảo mật

Phản hồi của extended thinking đi kèm một hệ thống chữ ký (signature) đặc biệt để đảm bảo bảo mật:

Signature là một mã thông báo mật mã (cryptographic token) giúp đảm bảo bạn không hề chỉnh sửa phần văn bản suy luận. Cơ chế này ngăn lập trình viên can thiệp vào quá trình suy luận của Claude, vốn có thể dẫn dắt model đi theo những hướng không an toàn.

## Redacted Thinking (Suy luận bị ẩn)

Đôi khi bạn sẽ nhận được một redacted thinking block (khối suy luận bị ẩn) thay vì văn bản suy luận có thể đọc được:

Điều này xảy ra khi quá trình suy luận của Claude bị hệ thống an toàn nội bộ gắn cờ. Phần nội dung bị ẩn chứa quá trình suy luận thực tế ở dạng đã mã hóa, cho phép bạn truyền lại toàn bộ tin nhắn cho Claude trong các lượt hội thoại tiếp theo mà không làm mất ngữ cảnh.

## Triển khai

Để bật extended thinking trong mã nguồn, bạn cần thêm hai tham số vào hàm chat của mình:

```
def chat(
messages,
system=None,
temperature=1.0,
stop_sequences=[],
tools=None,
thinking=False,
thinking_budget=1024
):
```

Thinking budget (ngân sách suy luận) quy định số lượng token tối đa mà Claude có thể sử dụng để suy luận. Giá trị tối thiểu là 1024 token, và tham số `max_tokens` của bạn phải lớn hơn thinking budget.

Thêm cấu hình thinking vào các tham số API của bạn:

```
if thinking:
params["thinking"] = {
"type": "enabled",
"budget": thinking_budget
}
```

Sau đó gọi hàm với chế độ thinking được bật:

```
chat(messages, thinking=True)
```

## Kiểm thử phản hồi bị ẩn (Redacted Responses)

Để phục vụ mục đích kiểm thử, bạn có thể ép Claude trả về một redacted thinking block bằng cách gửi một chuỗi kích hoạt đặc biệt. Điều này giúp đảm bảo ứng dụng của bạn xử lý mượt mà các phản hồi bị ẩn mà không bị lỗi hay sập.

Extended thinking là một tính năng mạnh mẽ khi bạn cần Claude giải quyết các tác vụ suy luận phức tạp, nhưng hãy sử dụng cân nhắc do những tác động về chi phí và độ trễ. Hãy bắt đầu với prompting thông thường, tối ưu thật kỹ, sau đó mới bổ sung thinking khi bạn thực sự cần thêm khả năng suy luận.

#### Tải xuống

- [001_thinking_complete.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287773) *(tải từ trang bài học)*

- [001_thinking.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287773) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng tìm hiểu một trong những tính năng nâng cao của Claude được gọi là extended thinking. Extended thinking cho Claude thời gian để suy luận về truy vấn của người dùng trước khi tạo phản hồi cuối cùng. Trong nhiều giao diện chat, phần này sẽ được hiển thị như một quá trình suy nghĩ riêng biệt để người dùng có thể tùy chọn xem qua, từ đó hiểu rõ hơn cách Claude tiếp cận vấn đề. Nhìn chung, việc bật extended thinking giúp Claude xử lý các tác vụ phức tạp hơn với độ chính xác cao hơn, nhưng đi kèm với đó là những đánh đổi đáng kể. Bạn sẽ bị tính phí cho các token mà Claude tạo ra trong giai đoạn suy luận, và bản thân giai đoạn này cũng mất một khoảng thời gian nhất định để hoàn thành. Vì vậy, khả năng suy luận thông minh hơn đồng nghĩa với chi phí cao hơn và độ trễ cũng tăng lên. Một câu hỏi thường gặp xoay quanh extended thinking là khi nào nên bật nó. Và câu trả lời thực ra rất đơn giản.

**[00:47]** Bạn sẽ dựa vào các bài prompt eval của mình. Tức là bạn viết một prompt, rồi chạy eval cho nó. Và nếu độ chính xác vẫn chưa đạt mức bạn mong muốn, dù trước đó bạn đã đầu tư khá nhiều công sức để cải thiện prompt rồi, thì đó chính là lúc bạn nên cân nhắc bật extended thinking. Cách sử dụng extended thinking khá trực quan. Hãy nhớ rằng, khi dùng Claude theo cách thông thường, chúng ta gửi đi một tin nhắn người dùng có thể chứa một text block, và nhận lại một tin nhắn trợ lý cũng chứa một text block. Khi bắt đầu bật extended thinking, phản hồi nhận về sẽ chứa một loại block mới mà chúng ta chưa từng thấy trước đây, gọi là thinking block. Bên trong thinking block này sẽ là phần văn bản được tạo ra trong lúc Claude đang suy nghĩ. Có một điểm rất thú vị xoay quanh thinking block mà tôi muốn chỉ cho bạn ngay, vì bạn sẽ bắt gặp nó rất nhanh ngay khi bắt đầu viết code và gửi request có bật extended thinking. Ở phía bên phải, tôi có một ví dụ về tin nhắn trợ lý bao gồm cả một thinking block và một text block. Bên trong thinking block, bạn sẽ thấy có một trường gọi là signature. Signature là một mã thông báo mật mã, và đây là tác dụng của nó:

**[01:50]** Nếu bạn muốn lấy tin nhắn này và gửi lại cho Claude như một phần của cuộc hội thoại sau này, Claude cần đảm bảo rằng bạn không hề chỉnh sửa phần văn bản trong thinking block dưới bất kỳ hình thức nào. Signature được dùng để xác minh rằng bạn đã không thay đổi đoạn văn bản đó. Claude tuyệt đối không muốn bạn sửa nội dung này vì nó đóng vai trò rất quan trọng trong quá trình tạo phản hồi. Và nếu lập trình viên được phép chỉnh sửa văn bản đó, họ có thể vô tình hoặc cố ý dẫn dắt Claude theo hướng không an toàn. Còn một khía cạnh khác của thinking cũng liên quan đến ý tưởng này. Trong một số trường hợp, bạn có thể nhận được một thinking block có trường redacted content (nội dung bị ẩn) mà không có bất kỳ văn bản suy nghĩ nào cả. Điều này xảy ra bất cứ khi nào nội dung suy nghĩ do Claude tạo ra bị một hệ thống an toàn nội bộ gắn cờ.

**[02:32]** Phần redacted content thực chất chính là văn bản suy nghĩ đó, nhưng ở dạng đã được mã hóa hoàn toàn. Nó được cung cấp cho bạn để bạn có thể gửi lại trọn vẹn tin nhắn này cho Claude trong tương lai như một phần của cuộc hội thoại mà Claude không bị mất ngữ cảnh về quá trình suy nghĩ trước đó của mình. Để thực sự hiểu rõ extended thinking, chúng ta cần viết một ít code. Hãy quay lại với Jupyter notebook của chúng ta nhé. Tôi đã tạo một notebook mới tên là 001 thinking. Một lần nữa, nó chứa khá nhiều đoạn code tương tự những gì chúng ta đã làm từ đầu khóa học, nhưng tôi đã thêm vào một vài điểm rất đặc biệt. Vì vậy tôi khuyến khích bạn nhớ tải notebook này về; nó được đính kèm ngay trong bài giảng này. Để bật thinking, chúng ta cần tìm đến hàm chat của mình. Chúng ta sẽ truyền thêm một số đối số cho hàm chat để sau đó đưa vào đối tượng params này. Tôi sẽ thêm `thinking` với giá trị mặc định là `False`, và `thinking_budget` là `1024`. Thinking budget là số lượng token tối đa mà chúng ta cho phép Claude sử dụng để tạo phần suy nghĩ trong phản hồi. Giá trị tối thiểu ở đây là 1024, nên chúng ta không thể đặt thinking budget nhỏ hơn

**[03:34]** 1024. Hoàn toàn có thể Claude sẽ không dùng hết 1024 token cho quá trình suy luận, nhưng một lần nữa, đây là mức tối thiểu chúng ta có thể chỉ định cho budget. Có một điều rất quan trọng khác bạn cần nắm rõ về thinking budget. Đó là max tokens phải lớn hơn thinking budget của bạn. Chẳng hạn, nếu thinking budget là 1024, thì max tokens phải tối thiểu là 1025. Và như vậy sẽ chỉ còn lại đúng một token để thực sự tạo văn bản. Vì vậy, thông thường bạn sẽ muốn đặt giá trị max tokens lớn hơn đáng kể so với thinking budget. Trong trường hợp của tôi, tôi sẽ tăng max tokens ở đây lên 4.000. Giờ thì tôi đã có một khoảng dự phòng khá rộng rãi. Điều này có nghĩa là tôi có thể tạo một phản hồi phân bổ 1.000 token cho việc suy luận, và 3.000 token còn lại sẽ được dùng để tạo nội dung văn bản thực tế. Sau khi thêm hai keyword argument này, chúng ta sẽ bổ sung thêm một số tham số vào dictionary params. Hãy cuộn xuống một chút đến đoạn này. Tôi sẽ kiểm tra nếu thinking được bật, tôi muốn thêm một key mới

**[04:38]** vào dictionary params, cụ thể là thinking. Giá trị của nó sẽ là một nested dictionary (dictionary lồng nhau) với type là enabled và budget tokens là giá trị chúng ta đã truyền vào cho thinking budget, như thế này. Vậy là xong. Bây giờ tôi sẽ chạy cell này, sau đó cuộn xuống dưới cùng để chúng ta thử nghiệm. Tôi sẽ yêu cầu Claude viết một đoạn hướng dẫn dài một đoạn văn về đệ quy. Tiếp theo, tôi nhớ cập nhật lời gọi hàm chat ngay tại đây để bật thinking bằng cách truyền vào thinking là true. Giờ tôi sẽ chạy và xem kết quả thế nào. Và đây là phản hồi của chúng ta. Trong phản hồi này, tôi nhận được hai block riêng biệt. Đầu tiên là thinking block, và ngay bên dưới một chút là phần bắt đầu của text block. Bên trong thinking block thực sự có một signature. Và đi kèm với đó là nội dung thinking text. Hãy nhớ rằng mục đích của signature là đảm bảo chúng ta không can thiệp hay chỉnh sửa thinking text dưới bất kỳ hình thức nào. Và tất nhiên, text block ngay đây chứa phần hướng dẫn thực tế mà chúng ta đã yêu cầu Claude viết. Điều cuối cùng tôi muốn giới thiệu cho bạn là một thứ bạn có thể dùng khi

**[05:40]** bắt đầu xây dựng và kiểm thử ứng dụng của mình. Xin nhắc lại rằng có một số tình huống Claude sẽ trả về một redacted thinking block (khối suy luận đã được ẩn nội dung). Trong quá trình phát triển ứng dụng, bạn sẽ muốn đảm bảo code của mình hoạt động chính xác bất cứ khi nào nhận được một redacted thinking block. Thực tế là chúng ta có thể buộc Claude trả về một redacted thinking block. Việc cần làm chỉ là gửi một tin nhắn có chứa một chuỗi ký tự được định dạng rất đặc biệt. Nếu cuộn lên đầu cell thứ hai ở đây, bạn sẽ thấy tôi đã đặt sẵn thinking test string. Nó có giá trị gồm Anthropic, magic string triggered redacted thinking, theo sau là một loạt chữ số và ký tự đặc biệt. Nếu gửi chính xác chuỗi này cho Claude, bạn chắc chắn sẽ nhận lại được một redacted thinking block. Một lần nữa, chúng ta chỉ làm điều này cho mục đích kiểm thử nhằm đảm bảo có thể xử lý được dạng phản hồi đó. Hãy để tôi minh họa nhanh cho bạn thấy. Tôi sẽ quay xuống cell dưới cùng, thêm một user message chỉ chứa đúng thinking test string đó rồi gửi đi. Và bây giờ chúng ta sẽ nhận lại một phản hồi có chứa một redacted

**[06:43]** thinking block bên trong. Đấy, xong rồi. Tôi đã nhận được redacted thinking block, và bên trong nó không có gì ngoài data cùng với type là redacted thinking. Giờ thì, như tôi đã nói, chúng ta có thể dùng cách này để đảm bảo ứng dụng không bị crash khi nhận được loại thinking block bất ngờ như vậy trong phản hồi.
