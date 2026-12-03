# 11.4 — Quy trình điều hướng

- **Khóa học:** Claude trên Google Cloud · **Chương 11:** Agent và workflow
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289242
- **Bản tiếng Anh gốc:** [`04-routing-workflows.en.md`](./04-routing-workflows.en.md)

---

Khi xây dựng các ứng dụng AI, bạn thường sẽ cần những cách tiếp cận khác nhau cho từng loại yêu cầu từ người dùng. Một routing workflow (luồng điều hướng) giải quyết bài toán này bằng cách phân loại đầu vào của người dùng trước, sau đó chuyển hướng nó đến các pipeline xử lý chuyên biệt.

## Hạn chế của Prompt dùng chung cho mọi trường hợp

Hãy xem xét một công cụ tiếp thị mạng xã hội dùng để tạo kịch bản video từ chủ đề người dùng nhập vào. Nếu ai đó nhập "lập trình" so với "lướt sóng", bạn sẽ muốn những kết quả đầu ra rất khác nhau:

- Chủ đề lập trình - Kịch bản mang tính giáo dục với các định nghĩa rõ ràng, ví dụ minh họa và phần giải thích có cấu trúc

- Chủ đề lướt sóng - Kịch bản thiên về giải trí với các câu mở đầu (hook) thu hút và ngôn ngữ bắt trend, không phải những định nghĩa kỹ thuật

Việc dùng cùng một prompt chung chung cho cả hai chủ đề sẽ tạo ra kết quả tầm trung, không phù hợp với phong cách tự nhiên của từng loại nội dung.

## Thiết lập các danh mục nội dung

Hãy bắt đầu bằng việc xác định các loại nội dung khác nhau mà ứng dụng của bạn có thể cần xử lý. Đối với kịch bản video, bạn có thể sử dụng các danh mục như:

- Giải trí

- Giáo dục

- Hài kịch

- Vlog cá nhân

- Đánh giá

- Kể chuyện

## Tạo các Prompt chuyên biệt

Với mỗi danh mục, hãy viết một prompt riêng biệt thể hiện đúng giọng điệu và cách tiếp cận phù hợp. Dưới đây là ví dụ về prompt cho danh mục giáo dục:

`Phát triển một kịch bản rõ ràng, thu hút về [TOPIC] giúp chuyển hóa thông tin phức tạp thành những kiến thức dễ tiếp thu bằng cách sử dụng các ví dụ gần gũi và câu hỏi gợi mở tư duy.`

Hãy so sánh với một prompt dành cho giải trí:

`Viết một kịch bản giàu năng lượng, hợp thị hiếu văn hóa về [TOPIC], sử dụng ngôn ngữ bắt trend và các câu mở đầu (hook) thu hút để cân bằng giữa giá trị giải trí và góc nhìn chuyên sâu.`

## Quy trình hai bước

Một routing workflow sử dụng hai lần gọi riêng biệt tới Claude:

### Bước 1: Phân loại

Gửi chủ đề của người dùng tới Claude kèm theo một prompt phân loại để yêu cầu Claude xác định loại nội dung.

Ví dụ, "Python functions" nhiều khả năng sẽ được phân loại là "Giáo dục".

### Bước 2: Xử lý chuyên biệt

Dựa trên kết quả phân loại của Claude, sử dụng prompt chuyên biệt tương ứng để tạo ra nội dung thực tế.

## Kiến trúc của quy trình điều hướng

Mô hình tổng quát sẽ diễn ra như sau:

- Người dùng cung cấp đầu vào

- Bộ điều hướng (thường là Claude) phân loại yêu cầu

- Đầu vào được chuyển tiếp đến duy nhất một pipeline chuyên biệt

- Mỗi pipeline có luồng xử lý, prompt hoặc công cụ riêng

## Những lợi ích chính

- Chất lượng đầu ra tốt hơn - Mỗi danh mục đều có các prompt được thiết kế riêng cho từng trường hợp sử dụng cụ thể

- Công cụ chuyên biệt - Các danh mục khác nhau có thể sử dụng các API, cơ sở dữ liệu hoặc bước xử lý khác nhau

- Thiết kế dễ mở rộng - Dễ dàng thêm các danh mục mới mà không ảnh hưởng đến những danh mục hiện có

- Tối ưu chi phí - Chỉ chạy quy trình xử lý thực sự cần thiết

## Khi nào nên sử dụng điều hướng

Routing workflow phát huy hiệu quả tốt nhất khi:

- Ứng dụng của bạn xử lý nhiều loại yêu cầu khác biệt rõ rệt

- Các loại yêu cầu khác nhau đòi hỏi những cách tiếp cận xử lý khác nhau

- Bạn muốn ưu tiên tối ưu chất lượng hơn là sự đơn giản

- Bạn có thể xác định rõ ràng từ 3-10 danh mục có ý nghĩa

Độ phức tạp ban đầu khi xây dựng nhiều pipeline chuyên biệt sẽ được đền đáp xứng đáng bằng kết quả vượt trội hơn hẳn so với việc cố gắng xử lý mọi thứ bằng một cách tiếp cận chung duy nhất.

---

## Phụ đề / Lời giảng Video

**[00:00]** Quy trình tiếp theo sẽ cho chúng ta thấy một cách để cải thiện công cụ tiếp thị mạng xã hội này. Một lần nữa, hãy hình dung người dùng sẽ nhập vào một chủ đề, sau đó chúng ta sẽ tạo ra các video bằng cách nào đó rồi đăng chúng lên tài khoản mạng xã hội của họ. Giờ thì có một điều tôi rất muốn bạn suy nghĩ kỹ về quá trình tạo kịch bản — nói cách khác là giọng điệu và ngôn ngữ thực tế được dùng trong những video khác nhau này. Với hai chủ đề khác nhau, chẳng hạn như lập trình ở bên trái và lướt sóng ở bên phải, chúng ta thực sự kỳ vọng nhận được các kịch bản video có bản chất rất khác nhau. Với chủ đề lập trình ở bên trái, ta sẽ muốn có nhiều thông tin, giải thích cẩn thận các định nghĩa, và nhìn chung là một video mang tính giáo dục. Còn nếu người dùng nhập chủ đề là lướt sóng, ta hẳn sẽ muốn nhận lại một kịch bản video hoàn toàn khác — ít mang tính giáo dục hơn và không có những định nghĩa dài dòng kiểu lướt sóng là gì. Vì vậy, hãy để tôi chỉ cho bạn một quy trình giúp đảm bảo rằng với bất kỳ chủ đề nào được đưa vào, kết quả nhận lại sẽ là một kịch bản video thực sự phù hợp với bản chất của chủ đề đó. Trước hết, chúng ta sẽ ngồi lại và nghĩ về tất cả các thể loại khác nhau của

**[01:04]** những video mà người dùng có thể yêu cầu chúng ta tạo. Vì vậy, ta có thể quyết định rằng các chủ đề người dùng đưa vào sẽ thuộc một trong sáu thể loại khác nhau: giải trí, giáo dục, hài hước, v.v. Trong ví dụ vừa rồi, lập trình có thể thuộc thể loại giáo dục còn lướt sóng thuộc thể loại giải trí. Sau đó, với từng thể loại này, ta sẽ viết sẵn một prompt tạo kịch bản. Nếu có ai yêu cầu một chủ đề mà ta phân loại là mang tính giáo dục, ta sẽ yêu cầu Claude viết kịch bản bằng prompt này. Prompt này yêu cầu Claude tạo ra một kịch bản rõ ràng, lôi cuốn với các ví dụ thú vị, những câu hỏi hấp dẫn, v.v. Còn nếu người dùng đưa ra chủ đề lướt sóng, ta có thể phân loại nó là giải trí. Khi đó, ta lấy prompt tương ứng ở đây, điền chủ đề là lướt sóng rồi đưa toàn bộ prompt vào Claude, yêu cầu Claude viết kịch bản về lướt sóng với ngôn ngữ hợp xu hướng và những đoạn mở đầu thu hút, v.v. Giờ hãy cùng xem toàn bộ luồng xử lý này diễn ra như thế nào trong thực tế.

**[02:01]** Ban đầu, chúng ta sẽ gửi một yêu cầu tới Claude chỉ chứa chủ đề mà người dùng đã nhập — chẳng hạn như Python functions — và yêu cầu Claude phân loại chủ đề này vào một trong các danh mục ta vừa đặt ra. Trong tình huống này, Python functions có thể gần nhất với danh mục giáo dục. Sau đó, ta lấy phản hồi này từ Claude rồi gửi tiếp một yêu cầu kế tiếp, bảo Claude viết kịch bản chứa thông tin rõ ràng, lôi cuốn về Python functions kèm theo các ví dụ gợi mở tư duy. Và kết quả ta nhận về sẽ là một kịch bản có đầy đủ những yếu tố đó cùng giọng điệu phù hợp cho một video giáo dục. Đây chính là ví dụ về một quy trình điều hướng (routing workflow). Trong quy trình điều hướng, ta lấy dữ liệu đầu vào ban đầu của người dùng và đưa qua một bước điều hướng. Bước điều hướng này thường là một lời gọi tới chính Claude, yêu cầu Claude phân loại đầu vào hoặc tác vụ của người dùng theo một cách nào đó. Tiếp theo, tùy vào câu trả lời của Claude, ta sẽ chuyển tiếp đầu vào của người dùng tới một pipeline xử lý tiếp theo thật cụ thể — có thể là pipeline này, pipeline kia, hoặc pipeline khác nữa, nhưng thường chỉ chọn một trong số đó.

**[03:05]** Mỗi lựa chọn điều hướng khác nhau này có thể được triển khai với một quy trình riêng bên trong, một prompt tùy chỉnh, hoặc một bộ công cụ riêng được thiết kế chuyên biệt để xử lý chính xác tác vụ mà người dùng đang yêu cầu.
