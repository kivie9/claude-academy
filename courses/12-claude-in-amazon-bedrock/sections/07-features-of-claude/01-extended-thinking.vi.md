# 7.1 — Extended thinking

- **Khóa học:** Claude với Amazon Bedrock · **Chương 7:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788
- **Bản tiếng Anh gốc:** [`01-extended-thinking.en.md`](./01-extended-thinking.en.md)

---

Extended thinking là tính năng nâng cao của Claude, cho phép mô hình có thời gian suy luận qua các vấn đề phức tạp trước khi tạo ra câu trả lời cuối cùng. Bạn có thể hình dung đây như lời độc thoại nội tâm của Claude — giúp bạn thấy cách mô hình tiếp cận vấn đề từng bước một.

## Cách thức hoạt động của Extended Thinking

Khi bạn bật extended thinking, phản hồi của Claude sẽ gồm hai phần thay vì một:

- Reasoning Content Part — Quá trình suy nghĩ bên trong của Claude

- Text Part — Phản hồi cuối cùng mà bạn thực sự mong muốn

Nội dung suy luận cho bạn thấy chính xác cách Claude phân tách vấn đề, những yếu tố nó cân nhắc và cách nó đi đến câu trả lời cuối cùng. Tính minh bạch này cực kỳ hữu ích để hiểu rõ và gỡ lỗi các tác vụ phức tạp.

## Những đánh đổi cần cân nhắc

Extended thinking đi kèm với những lợi ích và chi phí rõ ràng:

- Độ chính xác cao hơn ở các tác vụ phức tạp

- Chi phí cao hơn — bạn phải trả tiền cho toàn bộ thinking token

- Độ trễ tăng lên — quá trình suy nghĩ cần thời gian

Nguyên tắc quyết định rất đơn giản: hãy dựa vào các bài eval (đánh giá) của bạn. Nếu bạn đã tối ưu hóa prompt nhưng vẫn chưa đạt được độ chính xác mong muốn, đó chính là lúc nên cân nhắc sử dụng extended thinking.

## Hệ thống chữ ký (Signature)

Một chi tiết quan trọng bạn sẽ nhận thấy ngay là chữ ký mật mã được đính kèm vào nội dung suy luận:

Chữ ký này đảm bảo bạn không thể chỉnh sửa nội dung suy nghĩ. Nếu muốn đưa phần suy luận trước đó của Claude vào một cuộc hội thoại tiếp nối, chữ ký sẽ xác minh rằng nội dung này chưa bị can thiệp. Điều này giúp ngăn ngừa các rủi ro an toàn tiềm ẩn từ việc thay đổi văn bản suy luận.

## Nội dung bị ẩn (Redacted Content)

Đôi khi quá trình suy nghĩ của Claude bị các hệ thống an toàn gắn cờ. Khi điều này xảy ra, bạn sẽ nhận được trường `redactedContent` thay vì văn bản suy nghĩ có thể đọc được:

Nội dung bị ẩn này đã được mã hóa nhưng vẫn hoạt động bình thường — bạn có thể truyền ngược lại cho Claude trong các cuộc hội thoại sau mà không làm mất ngữ cảnh. Chỉ là bạn với tư cách lập trình viên sẽ không đọc được nó.

## Triển khai

Để bật extended thinking, bạn cần điều chỉnh lời gọi API của mình với hai tham số:

```
additional_model_fields["thinking"] = {
    "type": "enabled",
    "budget_tokens": thinking_budget
}
```

Tham số `thinking_budget` kiểm soát số lượng token tối đa mà Claude có thể dùng cho việc suy luận. Mức tối thiểu là 1024 token, nhưng bạn có thể cần nhiều hơn cho các bài toán phức tạp. Giống như mọi thứ khác khi làm việc với Claude, hãy dùng các bài eval để tìm ra mức ngân sách phù hợp cho trường hợp sử dụng của bạn.

Dưới đây là hàm chat sau khi được cập nhật:

```
def chat(
    messages,
    system=None,
    temperature=1.0,
    stop_sequences=[],
    tools=None,
    tool_choice="auto",
    text_editor=None,
    thinking=False,
    thinking_budget=1024
):
```

## Kiểm thử phần triển khai của bạn

Khi xây dựng các ứng dụng xử lý extended thinking, bạn nên kiểm thử cả kịch bản có nội dung suy luận bình thường lẫn kịch bản có nội dung bị ẩn. Thực tế có một chuỗi kiểm thử đặc biệt giúp buộc Claude trả về nội dung bị ẩn — rất hữu ích để đảm bảo mã của bạn xử lý đúng cả hai trường hợp.

Điểm quan trọng nhất cần nhớ về extended thinking là quyết định sử dụng nó phải luôn dựa trên dữ liệu thực tế. Hãy chạy các bài eval trước, tối ưu prompt của bạn, và chỉ khi đó mới cân nhắc đến extended thinking nếu bạn cần tăng thêm độ chính xác cho các tác vụ phức tạp.

#### Tải xuống

- [001_thinking_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788) *(tải từ trang bài học)*

- [001_thinking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng tìm hiểu một trong những tính năng nâng cao hơn của Claude có tên là extended thinking. Extended thinking cho Claude thời gian để suy luận về truy vấn của người dùng trước khi tạo câu trả lời cuối cùng. Trong nhiều giao diện chat, phần này sẽ được hiển thị như một quá trình suy nghĩ riêng biệt, nơi người dùng có thể tùy chọn xem qua để hiểu rõ hơn cách Claude tiếp cận vấn đề của họ. Nhìn chung, việc bật extended thinking sẽ giúp Claude xử lý các tác vụ phức tạp với độ chính xác cao hơn, nhưng đi kèm với đó là một số đánh đổi lớn. Bạn sẽ bị tính phí cho các token do Claude tạo ra trong giai đoạn suy nghĩ, và bản thân giai đoạn này cũng mất một khoảng thời gian để hoàn thành. Vì vậy, sự gia tăng trí thông minh đi đôi với chi phí cao hơn và độ trễ cũng tăng theo.

**[00:41]** Một vấn đề phổ biến xoay quanh extended thinking là quyết định khi nào nên bật nó, và câu trả lời thực ra rất đơn giản. Bạn sẽ dựa vào các bài prompt eval của mình. Cụ thể, bạn viết một prompt, chạy eval trên đó, và nếu độ chính xác chưa đạt mức bạn mong muốn dù bạn đã đầu tư kha khá công sức để cải thiện prompt ngay từ đầu, thì đó là lúc bạn nên cân nhắc bật extended thinking. Việc sử dụng extended thinking thực chất rất trực quan. Hãy nhớ lại rằng khi dùng Claude theo cách thông thường, chúng ta gửi một user message có thể chứa một text part, rồi nhận lại một assistant message cũng chứa một text part.

**[01:18]** Khi bắt đầu bật extended thinking, phản hồi nhận về sẽ chứa một loại phần nội dung mới mà chúng ta chưa từng thấy trước đây. Nó được gọi là reasoning content part. Bên trong phần này sẽ là văn bản được tạo ra trong lúc Claude đang suy nghĩ. Có một điểm rất thú vị về reasoning content part này mà tôi muốn chỉ cho bạn ngay, vì bạn sẽ thấy nó rất nhanh ngay khi bắt đầu viết code và gửi request có extended thinking. Điểm thú vị đó chính là signature (chữ ký). Ở phía bên phải, tôi có một ví dụ về assistant message bao gồm cả reasoning content part lẫn text part. Bên trong reasoning content part, bạn sẽ nhận thấy có một trường gọi là signature.

**[02:00]** Signature là một token mật mã. Đây là tác dụng của nó: nếu sau này bạn muốn lấy message này và gửi lại cho Claude như một phần của cuộc hội thoại, Claude muốn chắc chắn rằng bạn không hề chỉnh sửa văn bản trong khối reasoning content theo bất kỳ cách nào. Signature được dùng để xác minh bạn không thay đổi đoạn văn bản đó. Hệ thống không cho phép bạn sửa văn bản này chút nào, vì nó được sử dụng rất nhiều trong quá trình tạo câu trả lời. Nếu lập trình viên được phép chỉnh sửa văn bản đó, họ có thể lái Claude đi theo hướng không an toàn. Ngoài ra còn có một khía cạnh khác của reasoning content part cũng liên quan đến ý tưởng này.

**[02:36]** Trong một số trường hợp, bạn có thể nhận lại một reasoning content part chỉ chứa trường redacted content. Điều này xảy ra bất cứ khi nào Claude tạo ra nội dung suy nghĩ bị hệ thống an toàn nội bộ gắn cờ. Redacted content chính là văn bản suy nghĩ thực tế, nhưng ở dạng được mã hóa hoàn toàn. Nó được cung cấp cho bạn để sau này bạn có thể gửi lại toàn bộ message này cho Claude trong cuộc hội thoại mà Claude không bị mất ngữ cảnh về quá trình suy nghĩ trước đó của mình. Để thực sự hiểu extended thinking, chúng ta cần viết một chút code. Hãy quay lại Jupyter notebook nhé. Tôi đã tạo một notebook mới tên là 001 thinking. Bên trong đây, việc đầu tiên chúng ta cần làm là cập nhật hàm trợ giúp chat mà mình đã xây dựng trước đó.

**[03:15]** Tôi sẽ tìm hàm chat ngay tại đây và bắt đầu cập nhật nó để thêm một vài tham số từ khóa (keyword argument) bổ sung. Tôi sẽ truyền vào tham số thinking với giá trị mặc định là false và thinking_budget là 1024. Mức thinking_budget này là số lượng token tối đa mà chúng ta cho phép Claude dùng để tạo phần suy nghĩ trong phản hồi. Nghĩa là 1024 cho phép Claude tiêu tốn tối đa 1024 token để suy nghĩ trước, trước khi buộc phải đưa ra phản hồi cuối cùng cho chúng ta.

**[03:51]** 1024 là mức tối thiểu, nên nó sẽ đóng vai trò là giá trị mặc định của chúng ta. Và nếu muốn cho Claude thêm một chút dư địa để suy nghĩ lâu hơn, chúng ta có thể tăng giá trị này lên một chút. Giá trị tối ưu ở đây một lần nữa phụ thuộc vào các bài eval của bạn. Thực sự không có quy tắc chung nào để tôi có thể nói với bạn rằng: "Ồ, 1024 là hoàn hảo rồi". Bạn phải dựa vào các bài eval của mình để quyết định mức ngân sách phù hợp cho ứng dụng cụ thể của bạn. Vậy là chúng ta đã thêm xong các tham số từ khóa này. Tiếp theo, chúng ta sẽ tái cấu trúc thêm một chút ở phía dưới. Tôi sẽ tìm câu lệnh if của text editor — bạn có thể nhớ trước đây chúng ta đã thêm khả năng cho Claude sử dụng công cụ text editor đó. Và để bật nó, chúng ta đã phải tạo thêm tham số additional model request fields này.

**[04:34]** Để bật thinking, chúng ta cần đặt thêm một tham số vào dictionary này. Vì vậy, mình sẽ refactor lại một chút ở đây để việc dùng text editor và thinking tách biệt nhau dễ dàng hơn. Chúng ta sẽ làm như sau. Ngay phía trên câu lệnh if, mình sẽ tạo một dictionary mới tên là additional model fields và khởi tạo nó dưới dạng rỗng. Sau đó, bên trong câu lệnh if, mình sẽ xóa toàn bộ phần từ dấu hai chấm ngay chỗ tools trở về đầu dòng. Rồi mình gõ là additional model request — à không, không có request, chỉ fields thôi. Được rồi. Tiếp theo, mình sẽ truy cập vào khóa tools bên trong dictionary này và gán cho nó danh sách đó như thế này, vậy là chúng ta sẽ có additional model fields.

**[05:16]** Chúng ta trỏ tới tools bên trong đó và gán toàn bộ danh sách này cho nó. Ngay bên dưới, mình sẽ đặt một câu lệnh if mới: nếu chúng ta đang bật thinking, mình muốn thêm vào additional model fields một thuộc tính thinking — đây sẽ là một dictionary với type là enabled và budget tokens là thinking budget của chúng ta. Và cuối cùng, mình sẽ thêm vào params mà chúng ta sắp gửi tới hàm converse: mình gán additional model request fields trong params bằng chính dictionary additional model fields vừa tạo lúc nãy, thế là xong.

**[06:01]** Giờ thì mình nhớ chạy cell đó nhé. Sau đó, nếu cuộn xuống một chút, mình đã chuẩn bị sẵn một cell làm mẫu nhỏ ở đây để bạn có thể dễ dàng thử nghiệm thinking. Mình sẽ thêm một truy vấn gửi cho Claude, chẳng hạn yêu cầu nó viết một bài hướng dẫn dài một đoạn văn về đệ quy (recursion). Và mình muốn bật thinking, nên mình sẽ đặt thinking là true, rồi chạy đoạn này, in ra toàn bộ các phần và xem kết quả nhận được là gì. Chẳng bao lâu sau, mình đã nhận được phản hồi. Và chúng ta có thể thấy rất rõ là phản hồi này thực sự có hai phần tách biệt. Đây là phần thứ nhất ngay ở đây: đó chính là phần reasoning content, bên trong nó sẽ chứa văn bản thinking.

**[06:40]** Phần này cho chúng ta biết Claude đang suy nghĩ về điều gì ở đây. Tiếp theo, chúng ta có signature để đảm bảo rằng mình không bao giờ can thiệp hay thay đổi đoạn văn bản này, phòng trường hợp sau này bạn quyết định gửi lại phần tin nhắn này cho Claude để tiếp tục cuộc hội thoại. Và ở phía dưới hơn một chút là văn bản cuối cùng, tức phần hướng dẫn thực sự được tạo ra. Trong một số trường hợp, bạn có thể muốn kiểm thử ứng dụng của mình để đảm bảo đoạn code bạn viết để xử lý các phản hồi này có thể xử lý được reasoning content chứa văn bản thực tế, đồng thời cũng đảm bảo nó xử lý được cả khi nhận về phản hồi có redacted content nữa.

**[07:18]** Thực ra có một cách để chúng ta buộc Claude trả về trường redacted content, phòng khi bạn muốn kiểm thử ứng dụng của mình và chắc chắn rằng bạn xử lý được phần redacted content này. Để buộc Claude trả về redacted content, chúng ta có thể cập nhật prompt đang gửi vào ngay tại đây để chèn thêm một chuỗi rất đặc biệt — chuỗi này mình đã viết sẵn trước đó trong notebook này rồi. Nếu bạn cuộn lên tận trên cùng, bên trong phần client setup, bạn sẽ thấy mình đã đặt sẵn thinking test string ngay tại đây. Đó chính là magic string, thậm chí nó còn được gắn nhãn là magic string nữa. Nếu bạn đưa chính xác chuỗi này vào bên trong user message của mình, Claude chắc chắn sẽ
