# 3.3 — Gửi một request

- **Khóa học:** Claude trên Google Cloud · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/making-a-request
- **Bản tiếng Anh gốc:** [`03-making-a-request.en.md`](./03-making-a-request.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
> ```python
> %pip install "anthropic[vertex]<1"
>
> from anthropic import AnthropicVertex
>
> client = AnthropicVertex(region="global", project_id="your-project-id")
> model = "claude-haiku-4-5@20251001"
> ```

Giờ là lúc bắt tay vào thực hành với Anthropic Python SDK và gửi request đầu tiên tới Claude thông qua Vertex AI. Chúng ta sẽ đi qua ba bước thiết yếu: cài đặt SDK, khởi tạo client và thực hiện lệnh gọi API đầu tiên.

## Cài đặt Anthropic Python SDK

Đầu tiên, bạn cần cài đặt Anthropic SDK có hỗ trợ Vertex AI. Trong Jupyter notebook của bạn, hãy chạy magic command sau:

```
%pip install "anthropic[vertex]"
```

Phần `[vertex]` đảm bảo bạn cài đặt đúng các thành phần cần thiết để kết nối với nền tảng Vertex AI của Google Cloud.

## Khởi tạo API Client

Tiếp theo, import và khởi tạo một instance client được thiết kế riêng cho Vertex AI:

```
from anthropic import AnthropicVertex

client = AnthropicVertex(region="global", project_id="your-project-id")
model = "claude-sonnet-4@20250514"
```

Bạn cần thay `"your-project-id"` bằng project ID Google Cloud thực tế của mình; bạn có thể tìm thấy ID này trong bộ chọn project của Google Cloud Console. Việc gán tên model vào một biến giúp bạn không phải gõ lặp đi lặp lại trong suốt các notebook của mình.

## Tìm hiểu về hàm Create

Trọng tâm của việc gửi request tới Claude là hàm `create`, hàm này yêu cầu ba tham số chính:

- model - Tên của model Claude mà bạn muốn sử dụng

- max_tokens - Giới hạn an toàn cho độ dài phản hồi (Claude sẽ không cố đạt tới con số này, mà chỉ không vượt quá nó)

- messages - Lịch sử hội thoại mà bạn gửi tới Claude

Hãy coi `max_tokens` như một ngân sách (budget) thay vì một mục tiêu. Nếu bạn đặt giá trị là 1000, Claude sẽ viết phản hồi với độ dài mà nó thấy phù hợp, nhưng sẽ dừng lại nếu sắp vượt quá 1000 token.

## Tìm hiểu về Messages

Messages đại diện cho cuộc hội thoại qua lại giữa bạn và Claude, giống hệt như trong một ứng dụng chat:

Có hai loại message:

- User message - Nội dung do con người viết mà bạn muốn đưa vào cho Claude

- Assistant message - Nội dung do Claude tạo ra và gửi lại cho bạn

## Gửi request đầu tiên của bạn

Dưới đây là cách cấu trúc một request cơ bản:

```
message = client.messages.create(
    model=model,
    max_tokens=1000,
    messages=[
        {
            "role": "user",
            "content": "What is quantum computing? Answer in one sentence"
        }
    ]
)
```

Mỗi message là một dictionary gồm `role` ("user" hoặc "assistant") và `content` (nội dung văn bản thực tế).

## Trích xuất phản hồi

Khi chạy request, bạn sẽ nhận lại một đối tượng response phức tạp chứa rất nhiều metadata. Để chỉ lấy phần văn bản mà Claude đã tạo ra, hãy dùng:

```
message.content[0].text
```

Cách này trả về đầu ra gọn gàng, dễ đọc thay vì toàn bộ đối tượng response với đầy đủ các chi tiết kỹ thuật. Bạn sẽ dùng mẫu này rất thường xuyên khi làm việc với các phản hồi của Claude.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tôi nghĩ chúng ta đã nói lý thuyết đủ rồi, giờ là lúc thực sự viết một ít code và bắt tay vào làm. Trong video này, chúng ta sẽ đi qua ba bước khác nhau để gửi một request tới Vertex. Bước một, trước tiên chúng ta sẽ tạo một notebook và cài đặt Anthropic Python SDK. SDK này sẽ cho phép chúng ta gửi request tới Vertex. Tôi đã tạo sẵn một notebook từ trước, và tôi khuyến khích bạn cũng làm tương tự để có thể thực hành theo. Vậy cho bước một ở đây, chúng ta sẽ viết một magic command để cài đặt Anthropic SDK. Chúng ta làm điều đó bằng dấu phần trăm, pip install, rồi bên trong dấu ngoặc kép là Anthropic, ngoặc vuông, vertex. Tôi sẽ chạy cell đó. Được rồi, sau đó chúng ta sẽ tạo một API client. Từ package Anthropic vừa cài đặt, tôi sẽ import AnthropicVertex. Đây là phiên bản đặc biệt của Anthropic client được thiết kế riêng để kết nối tới Vertex. Tôi sẽ khởi tạo một instance của lớp đó. Và mỗi khi khởi tạo instance này, chúng ta cũng phải truyền vào hai keyword argument. Tham số đầu tiên là region. Tôi sẽ điền

**[01:03]** là global và project ID của chúng ta. Lưu ý là project ID của bạn sẽ không giống của tôi. Bạn sẽ phải vào Google Cloud console và tra cứu project ID của mình bằng bộ chọn project trên thanh tiêu đề. Với tôi, project ID là course 460319. Nhưng nhắc lại, bạn sẽ không dùng chung ID với tôi. Sau đó, tôi sẽ chỉ định phiên bản model cụ thể mà tôi muốn dùng và gán nó vào một biến để không phải gõ đi gõ lại ở khắp mọi nơi trong tất cả các notebook tiếp theo của khóa học này. Vì vậy, với biến model, tôi sẽ gán phiên bản model cụ thể mà mình muốn chạy. Tôi sẽ dùng Claude, Sonnet, gạch ngang 4, rồi ký tự @, và 20250514. Giờ, trước khi chuyển sang bước ba để thực hiện request, tôi muốn điểm qua một chút về mặt thuật ngữ. Điều đầu tiên cần hiểu ở đây là chúng ta sẽ truy cập Claude thông qua hàm create trong Anthropic SDK. Hàm này yêu cầu ba keyword argument khác nhau: model, max_tokens và messages. Keyword argument model

**[02:08]** chính là tên của model mà chúng ta muốn chạy. Chúng ta đã định nghĩa sẵn biến đó ở cell trước rồi. Keyword argument bắt buộc thứ hai là max_tokens. Tham số này đặt mức ngân sách tối đa cho số lượng token mà Claude có thể tạo ra. Ví dụ, nếu chúng ta truyền max_tokens là 1000, thì nếu Claude cố gắng tạo ra nội dung dài hơn mức đó, quá trình sinh văn bản sẽ tự động dừng lại và chúng ta sẽ nhận về 1000 token đầu tiên đã được tạo. Một điểm cần lưu ý ở đây là Claude không cố nhắm tới con số max_tokens của bạn. Nói cách khác, Claude sẽ không cố viết một phản hồi dài đúng 1000 token, mà chỉ viết phản hồi nào nó cho là phù hợp.

**[02:46]** Và do đó, bạn thực sự nên xem max_tokens như một cơ chế an toàn để đảm bảo bạn không tạo ra quá nhiều văn bản. Cuối cùng là messages. Và đây là phần mà tôi thực sự muốn tập trung vì messages sẽ là trọng tâm lớn của chúng ta trong các video sắp tới. Để hiểu messages là gì, tôi muốn bạn nhớ lại ứng dụng chat mà chúng ta đã thảo luận lúc nãy. Một người dùng có thể gõ một câu hỏi nào đó gửi cho Claude và mong đợi nhận lại câu trả lời. Những message mà chúng ta nói tới khi truyền vào hàm create này dùng để biểu diễn các lượt trao đổi như vậy. Có hai loại message: user message và assistant message. User message chứa văn bản mà chúng ta muốn đưa vào cho Claude.

**[03:29]** Nội dung bên trong user message là văn bản do người dùng hoặc chính bạn và tôi với tư cách lập trình viên soạn ra. Nói cách khác, một user message sẽ chứa văn bản được viết bởi một con người. Loại message thứ hai là assistant message. Những message này chứa văn bản do model tạo ra và gửi lại cho chúng ta. Giờ thì đến đây, tôi nghĩ chúng ta đã có đủ kiến thức để ít nhất thực hiện request đầu tiên của mình. Vậy hãy làm điều đó rồi thảo luận thêm một chút về messages. Quay lại bên trong notebook của tôi, ở cell cuối cùng, tôi sẽ khai báo một biến là message. Biến này sẽ nhận kết quả từ client.messages.create. Và tôi sẽ truyền vào những tham số khác nhau mà chúng ta vừa thảo luận.

**[04:08]** Vậy tôi sẽ truyền vào model bằng model, max_tokens thì tôi sẽ dùng 1000 ở đây, mức này tôi nghĩ chắc chắn là một giới hạn an toàn, và sau đó là một danh sách các input message. Bên trong đó, tôi sẽ đặt một user message duy nhất, chứa câu hỏi hoặc truy vấn mà tôi muốn gửi tới Claude. Để tạo một user message, chúng ta sẽ tạo một dictionary có role là user, và content chứa chuỗi văn bản thực tế mà chúng ta muốn gửi cho Claude. Trong trường hợp này, tôi sẽ yêu cầu Claude định nghĩa về điện toán lượng tử bằng câu đại loại như: điện toán lượng tử là gì, trả lời trong một câu. Sau đó tôi sẽ chạy cell này. Sẽ mất một vài giây để chạy vì lúc này chúng ta đang thực sự kết nối tới Claude. Rồi ở cell tiếp theo bên dưới, tôi sẽ thử in biến message ra. Hãy xem chúng ta nhận được gì. Được rồi, bên trong đây, chúng ta thấy có rất nhiều thứ được trả về, nhưng đáng chú ý là chúng ta có phần định nghĩa ngay chỗ này về điện toán lượng tử thực chất là gì. Như vậy bên trong biến message nhận về, phần văn bản của chúng ta đang nằm lồng khá sâu.

**[05:09]** Chúng ta rất thường chỉ muốn lấy phần văn bản mà Claude đã tạo ra, và rất thường không thực sự quan tâm đến bất kỳ thuộc tính nào khác nằm bên trong đối tượng này. Vì vậy, để chỉ truy cập vào phần văn bản được tạo ra, chúng ta sẽ viết là message.content[0].text như thế này. Và nếu tôi chạy lại cell đó, giờ tôi sẽ chỉ thấy mỗi phần văn bản được tạo ra chứ không còn gì khác nữa.
