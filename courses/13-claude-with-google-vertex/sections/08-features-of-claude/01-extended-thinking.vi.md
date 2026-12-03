# 8.1 — Extended thinking

- **Khóa học:** Claude trên Google Cloud · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking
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
>     params["max_tokens"] = thinking_budget + 3000
>     params["thinking"] = {
>         "type": "enabled",
>         "budget_tokens": thinking_budget
>     }
> ```

Extended thinking là tính năng suy luận nâng cao của Claude, cho phép model có thời gian suy nghĩ thấu đáo qua các bài toán phức tạp trước khi tạo câu trả lời. Khi được bật, Claude sẽ tạo ra một quá trình suy nghĩ hiển thị rõ ràng để người dùng có thể xem xét và hiểu cách model tiếp cận truy vấn của họ.

Tính năng này cải thiện đáng kể khả năng xử lý các tác vụ phức tạp với độ chính xác cao hơn của Claude, nhưng cũng đi kèm những đánh đổi quan trọng. Bạn sẽ bị tính phí cho toàn bộ token được tạo ra trong giai đoạn suy nghĩ, đồng thời thời gian xử lý bổ sung cũng làm tăng độ trễ phản hồi. Điều mấu chốt là biết khi nào mức độ thông minh được cải thiện xứng đáng với chi phí và thời gian chờ tăng thêm.

## Khi nào nên dùng Extended Thinking

Quyết định bật extended thinking nên dựa trên kết quả eval prompt của bạn. Dưới đây là cách tiếp cận được khuyến nghị:

- Viết và kiểm thử prompt của bạn trước khi bật extended thinking

- Chạy eval để đo lường độ chính xác

- Nếu kết quả vẫn chưa đạt tiêu chuẩn của bạn sau khi đã nỗ lực tối ưu hóa prompt

- Lúc đó mới cân nhắc bật extended thinking như một giải pháp

## Extended Thinking thay đổi phản hồi như thế nào

Khi không bật extended thinking, luồng phản hồi của Claude rất đơn giản — bạn gửi một tin nhắn người dùng (user message) chứa khối văn bản và nhận lại một tin nhắn trợ lý (assistant message) chứa khối văn bản.

Khi bật extended thinking, cấu trúc phản hồi thay đổi đáng kể. Bạn sẽ nhận được một tin nhắn trợ lý chứa hai khối riêng biệt:

- Một khối `thinking` chứa quá trình suy luận của Claude

- Một khối `text` chứa câu trả lời cuối cùng

## Hệ thống chữ ký (Signature)

Mỗi khối `thinking` đều đi kèm một chữ ký mã hóa (cryptographic signature) phục vụ mục đích bảo mật quan trọng. Chữ ký này đảm bảo nội dung suy nghĩ không bị chỉnh sửa khi bạn đưa tin nhắn đó vào các lượt hội thoại tiếp theo.

Claude phụ thuộc rất nhiều vào nội dung suy nghĩ để tạo câu trả lời, vì vậy việc ngăn chặn chỉnh sửa trái phép là yếu tố then chốt để duy trì hành vi an toàn và nhất quán. Nếu bạn sửa đổi nội dung suy nghĩ, quá trình xác thực chữ ký sẽ thất bại.

## Redacted Thinking (Suy luận bị ẩn)

Đôi khi quá trình suy nghĩ của Claude bị các hệ thống an toàn nội bộ gắn cờ. Khi điều này xảy ra, bạn sẽ nhận được một khối suy nghĩ bị ẩn (redacted thinking block) thay cho văn bản suy nghĩ gốc.

Nội dung bị ẩn thực chất vẫn chứa văn bản suy nghĩ thật nhưng ở dạng đã mã hóa. Dù bạn không thể đọc được, bạn vẫn có thể đưa khối này vào các lượt hội thoại tiếp theo để Claude không bị mất ngữ cảnh từ quá trình suy luận trước đó.

## Triển khai

Để bật extended thinking trong code, bạn cần cập nhật hàm `chat` với hai tham số mới:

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

Ngân sách suy nghĩ (`thinking_budget`) đại diện cho số token tối đa mà Claude có thể dùng để suy luận. Giá trị tối thiểu được phép là 1024 token. Quan trọng là tham số `max_tokens` của bạn phải lớn hơn `thinking_budget` — nếu bạn đặt `thinking_budget` là 1024, thì `max_tokens` phải ít nhất là 1025.

Trong thực tế, bạn sẽ muốn một khoảng dự phòng lớn hơn nhiều. Ví dụ, với `thinking_budget` là 1024 và `max_tokens` là 4000, Claude có thể dùng tối đa 1024 token để suy nghĩ và tối đa 2976 token cho câu trả lời thực tế.

Thêm cấu hình `thinking` vào các tham số API của bạn khi tính năng này được bật:

```
if thinking:
    params["thinking"] = {
        "type": "enabled",
        "budget": thinking_budget
    }
```

## Kiểm thử phản hồi bị ẩn (Redacted Responses)

Trong quá trình phát triển, bạn có thể muốn kiểm thử cách ứng dụng xử lý các khối suy nghĩ bị ẩn (redacted thinking block). Bạn có thể buộc Claude trả về phản hồi bị ẩn bằng cách đưa chuỗi kích hoạt đặc biệt này vào tin nhắn của mình:

```
TRIGGER_REDACTED_THINKING_46C9A13E193C177646C7398A98432ECCCE4C1253D5E2D82641AC0E52CC2876CB
```

Điều này đảm bảo phần xử lý lỗi của bạn hoạt động chính xác khi gặp nội dung bị ẩn trong môi trường production.

#### Tải xuống

- [001_thinking_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289197) *(tải từ trang bài học)*

- [001_thinking.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289197) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng tìm hiểu một trong những tính năng nâng cao của Claude được gọi là extended thinking. Extended thinking cho Claude thời gian để suy luận về truy vấn của người dùng trước khi tạo phản hồi cuối cùng. Trong nhiều giao diện chat, phần này sẽ được hiển thị như một quá trình suy nghĩ riêng biệt để người dùng có thể tùy chọn xem qua, từ đó hiểu rõ hơn cách Claude tiếp cận vấn đề. Nhìn chung, việc bật extended thinking giúp Claude xử lý các tác vụ phức tạp hơn với độ chính xác cao hơn, nhưng đi kèm với đó là những đánh đổi đáng kể. Bạn sẽ bị tính phí cho các token mà Claude tạo ra trong giai đoạn suy luận, và bản thân giai đoạn này cũng mất một khoảng thời gian nhất định để hoàn thành. Vì vậy, khả năng suy luận thông minh hơn đồng nghĩa với chi phí cao hơn và độ trễ cũng tăng lên. Một câu hỏi thường gặp xoay quanh extended thinking là khi nào nên bật nó. Và câu trả lời thực ra rất đơn giản.

**[00:47]** Bạn sẽ dựa vào các bài prompt eval của mình. Tức là bạn viết một prompt, rồi chạy eval cho nó. Và nếu độ chính xác vẫn chưa đạt mức bạn mong muốn, dù trước đó bạn đã đầu tư khá nhiều công sức để cải thiện prompt rồi, thì đó chính là lúc bạn nên cân nhắc bật extended thinking. Cách sử dụng extended thinking khá trực quan. Hãy nhớ rằng, khi dùng Claude theo cách thông thường, chúng ta gửi đi một tin nhắn người dùng có thể chứa một text block, và nhận lại một tin nhắn trợ lý cũng chứa một text block. Khi bắt đầu bật extended thinking, phản hồi nhận về sẽ chứa một loại block mới mà chúng ta chưa từng thấy trước đây, gọi là thinking block. Bên trong thinking block này sẽ là phần văn bản được tạo ra trong lúc Claude đang suy nghĩ. Có một điểm rất thú vị xoay quanh thinking block mà tôi muốn chỉ cho bạn ngay, vì bạn sẽ bắt gặp nó rất nhanh ngay khi bắt đầu viết code và gửi request có bật extended thinking. Ở phía bên phải, tôi có một ví dụ về tin nhắn trợ lý bao gồm cả một thinking block và một text block. Bên trong thinking block, bạn sẽ thấy có một trường gọi là signature. Signature là một mã thông báo mật mã, và đây là tác dụng của nó:

**[01:50]** Nếu bạn muốn lấy tin nhắn này và gửi lại cho Claude như một phần của cuộc hội thoại sau này, Claude cần đảm bảo rằng bạn không hề chỉnh sửa phần văn bản trong thinking block dưới bất kỳ hình thức nào. Signature được dùng để xác minh rằng bạn đã không thay đổi đoạn văn bản đó. Claude tuyệt đối không muốn bạn sửa nội dung này vì nó đóng vai trò rất quan trọng trong quá trình tạo phản hồi. Và nếu lập trình viên được phép chỉnh sửa văn bản đó, họ có thể vô tình hoặc cố ý dẫn dắt Claude theo hướng không an toàn. Còn một khía cạnh khác của thinking cũng liên quan đến ý tưởng này. Trong một số trường hợp, bạn có thể nhận được một thinking block có trường redacted content (nội dung bị ẩn) mà không có bất kỳ văn bản suy nghĩ nào cả. Điều này xảy ra bất cứ khi nào nội dung suy nghĩ do Claude tạo ra bị một hệ thống an toàn nội bộ gắn cờ.

**[02:32]** Nội dung bị ẩn (redacted content) thực chất là văn bản suy nghĩ thật, nhưng ở dạng được mã hóa hoàn toàn. Nó được cung cấp để bạn có thể gửi lại toàn bộ tin nhắn này cho Claude trong các lượt hội thoại sau mà Claude không bị mất bất kỳ ngữ cảnh nào từ quá trình suy nghĩ trước đó. Để thực sự hiểu rõ về extended thinking, chúng ta cần viết một ít code. Hãy quay lại Jupyter notebook của chúng ta. Tôi đã tạo một notebook mới tên là `001_thinking`. Một lần nữa, nó có rất nhiều đoạn code tương tự những gì chúng ta đã làm xuyên suốt khóa học, nhưng tôi có thêm một vài điểm rất đặc biệt. Vì vậy, tôi khuyến khích bạn tải notebook này về; nó được đính kèm ngay trong bài giảng này. Để bật thinking, chúng ta cần tìm hàm `chat`. Chúng ta sẽ truyền thêm một số đối số vào hàm `chat` để sau đó đưa vào đối tượng `params` này. Vì vậy, tôi sẽ thêm tham số `thinking` với giá trị mặc định là `false`, và `thinking_budget` là 1024. `thinking_budget` là số lượng token tối đa mà chúng ta cho phép Claude sử dụng khi tạo phần suy nghĩ của phản hồi. Giá trị tối thiểu ở đây là 1024, nên chúng ta không thể đặt `thinking_budget` nhỏ hơn

**[03:34]** 1024. Hoàn toàn có khả năng Claude sẽ không dùng hết 1024 token để suy nghĩ, nhưng nhắc lại, đây là mức tối thiểu mà chúng ta có thể chỉ định làm ngân sách. Có một điều rất quan trọng khác bạn cần hiểu về `thinking_budget`: đó là `max_tokens` phải lớn hơn `thinking_budget` của bạn. Ví dụ, nếu chúng ta đặt `thinking_budget` là 1024, thì `max_tokens` phải ít nhất là 1025. Và như vậy chỉ còn lại đúng 1 token để thực sự tạo văn bản trả lời. Do đó, thông thường bạn sẽ muốn giá trị `max_tokens` lớn hơn đáng kể so với `thinking_budget`. Trong trường hợp của tôi, tôi sẽ tăng `max_tokens` ở đây lên 4000. Lúc này tôi đã có một khoảng dự phòng khá lớn. Điều đó có nghĩa là tôi có thể tạo một phản hồi phân bổ khoảng 1000 token cho việc suy nghĩ, và 3000 token còn lại dành cho việc tạo văn bản trả lời thực tế. Sau khi đã thêm hai đối số từ khóa (keyword arguments) này, chúng ta sẽ bổ sung thêm một số tham số vào dictionary `params`. Hãy cuộn xuống một chút ngay dưới đây. Tôi sẽ viết: nếu `thinking` được bật, tôi muốn thêm một key mới

**[04:38]** vào dictionary `params` của mình, cụ thể là `thinking`. Đây sẽ là một dictionary lồng nhau có `type` là `enabled` và `budget_tokens` bằng với giá trị `thinking_budget` mà chúng ta đã truyền vào, như thế này. Thế là xong. Giờ tôi sẽ chạy cell này, sau đó cuộn xuống cuối để thử nghiệm. Tôi sẽ yêu cầu Claude viết một hướng dẫn dài một đoạn văn về đệ quy (recursion). Sau đó, tôi nhớ cập nhật lời gọi hàm `chat` ngay tại đây để bật thinking bằng cách truyền `thinking=True`. Giờ tôi sẽ chạy và xem kết quả thế nào. Và đây là phản hồi của chúng ta. Trong phản hồi, tôi nhận được hai khối riêng biệt. Đầu tiên là khối `thinking`, và ngay bên dưới một chút là phần bắt đầu của khối `text`. Bên trong khối `thinking`, đúng là tôi có một `signature` (chữ ký). Và cùng với đó là phần văn bản suy nghĩ. Hãy nhớ rằng mục đích của chữ ký là đảm bảo chúng ta không can thiệp hay chỉnh sửa văn bản suy nghĩ dưới bất kỳ hình thức nào. Và tất nhiên, khối `text` ngay đây chứa bài hướng dẫn thực tế mà chúng ta đã yêu cầu Claude viết. Điều cuối cùng tôi muốn chỉ cho bạn là một thủ thuật bạn có thể dùng khi

**[05:40]** mới xây dựng và kiểm thử ứng dụng của mình. Nhắc lại là có thể có một số tình huống Claude trả về một khối suy nghĩ bị ẩn (redacted thinking block). Khi phát triển ứng dụng, bạn sẽ muốn chắc chắn rằng code của mình hoạt động đúng mỗi khi nhận được khối suy nghĩ bị ẩn. Thực tế chúng ta có thể buộc Claude trả về một khối suy nghĩ bị ẩn. Tất cả những gì cần làm là gửi một tin nhắn chứa một chuỗi có định dạng rất đặc biệt. Nếu bạn cuộn lên đầu cell thứ hai ở trong đây, bạn sẽ thấy tôi đã đặt biến chuỗi `thinking_test`. Và nó có giá trị là `Anthropic, magic_string_triggered_redacted_thinking` kèm theo một loạt chữ số và chữ cái đặc biệt phía sau. Nếu bạn gửi chính xác chuỗi này cho Claude, bạn chắc chắn sẽ nhận lại được một khối suy nghĩ bị ẩn. Một lần nữa, chúng ta chỉ làm điều này cho mục đích kiểm thử nhằm đảm bảo có thể xử lý tốt loại phản hồi đó. Hãy để tôi minh họa nhanh cho bạn thấy. Tôi sẽ quay xuống cell dưới cùng, thêm một user message chỉ chứa chuỗi `thinking_test` đó, rồi gửi đi. Và bây giờ chúng ta sẽ nhận lại được một phản hồi có phần suy nghĩ bị ẩn

**[06:43]** thinking block bên trong. Đấy, xong rồi. Tôi đã nhận được redacted thinking block, và bên trong nó không có gì ngoài data cùng với type là redacted thinking. Giờ thì, như tôi đã nói, chúng ta có thể dùng cách này để đảm bảo ứng dụng không bị crash khi nhận được loại thinking block bất ngờ như vậy trong phản hồi.
