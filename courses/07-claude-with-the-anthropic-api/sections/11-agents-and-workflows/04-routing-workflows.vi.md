# 11.4 — Quy trình điều hướng

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 11:** Agents và workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287801
- **Bản tiếng Anh gốc:** [`04-routing-workflows.en.md`](./04-routing-workflows.en.md)

---

Quy trình điều hướng (routing workflow) giải quyết một vấn đề phổ biến trong các ứng dụng AI: những loại yêu cầu khác nhau từ người dùng đòi hỏi cách xử lý khác nhau. Thay vì dùng một prompt chung cho mọi trường hợp, bạn có thể phân loại các yêu cầu đầu vào và điều hướng chúng đến những pipeline xử lý chuyên biệt.

## Vấn đề của các prompt chung chung

Hãy xét một công cụ tiếp thị mạng xã hội chuyên tạo kịch bản video từ chủ đề người dùng nhập vào. Người dùng có thể nhập "lập trình" hoặc "lướt sóng", nhưng hai chủ đề này cần tạo ra những kiểu nội dung rất khác nhau:

Các chủ đề về lập trình đòi hỏi nội dung mang tính giáo dục với phần giải thích và định nghĩa rõ ràng. Ngược lại, chủ đề lướt sóng lại phù hợp hơn với kịch bản thiên về giải trí, nhấn mạnh sự hào hứng và tính hấp dẫn về mặt hình ảnh. Một prompt chung duy nhất không thể xử lý tốt cả hai trường hợp này.

## Thiết lập các danh mục nội dung

Bước đầu tiên là xác định các loại nội dung khác nhau mà ứng dụng của bạn có thể cần tạo. Bạn có thể phân loại yêu cầu thành các thể loại như:

- Giải trí - Nội dung giàu năng lượng, bắt kịp văn hóa đại chúng với ngôn ngữ hợp xu hướng

- Giáo dục - Giải thích rõ ràng, lôi cuốn kèm các ví dụ gần gũi

- Hài hước - Nội dung sắc sảo, bất ngờ với những góc nhìn tinh tế và nhịp điệu đúng lúc

- Vlog cá nhân - Nội dung chân thực, gần gũi theo lối kể chuyện tự nhiên

- Đánh giá (Review) - Nội dung dứt khoát, dựa trên trải nghiệm thực tế, làm nổi bật ưu và nhược điểm

- Kể chuyện - Nội dung giàu sức cuốn hút, sử dụng chi tiết sống động và tạo kết nối cảm xúc

Mỗi danh mục sẽ có một prompt mẫu chuyên biệt riêng. Chẳng hạn, prompt cho danh mục giáo dục có thể yêu cầu Claude "xây dựng một kịch bản rõ ràng, lôi cuốn, biến thông tin phức tạp thành những kiến thức dễ tiếp thu thông qua các ví dụ gần gũi và những câu hỏi gợi mở tư duy."

## Cách hoạt động của việc điều hướng trong thực tế

Quá trình điều hướng diễn ra theo hai bước:

- Phân loại - Gửi chủ đề của người dùng đến Claude kèm yêu cầu phân loại nó vào một trong các thể loại bạn đã định nghĩa trước

- Xử lý chuyên biệt - Dựa vào kết quả phân loại để chọn prompt mẫu phù hợp và tạo nội dung

Ví dụ, nếu người dùng nhập chủ đề "Python functions", trước tiên bạn sẽ yêu cầu Claude phân loại chủ đề này:

```
Categorize the topic of a video into one of the listed categories:
<topic>Python functions</topic>

<categories>
- Educational
- Entertainment
- Comedy
- Personal vlog
- Reviews
- Storytelling
</categories>
```

Claude phản hồi với kết quả "Giáo dục" (Educational), nhờ đó bạn sẽ sử dụng prompt mẫu dành cho nội dung giáo dục để tạo ra kịch bản hoàn chỉnh.

## Kiến trúc của quy trình điều hướng

Một quy trình điều hướng tuân theo mô hình sau:

- Dữ liệu đầu vào của người dùng sẽ đi qua thành phần điều hướng (router) trước tiên

- Router phân loại yêu cầu thông qua một lời gọi Claude ban đầu

- Dựa trên kết quả phân loại, đầu vào được chuyển tiếp đến một pipeline xử lý cụ thể

- Mỗi pipeline có thể sở hữu quy trình, prompt hoặc bộ công cụ riêng được tối ưu hóa cho danh mục đó

Điểm mấu chốt là đầu vào của người dùng chỉ đi vào một pipeline chuyên biệt duy nhất chứ không đi qua tất cả các pipeline. Điều này cho phép mỗi pipeline được tối ưu hóa chuyên sâu cho đúng trường hợp sử dụng của nó.

## Khi nào nên sử dụng điều hướng

Quy trình điều hướng phát huy hiệu quả tốt khi:

- Ứng dụng của bạn xử lý nhiều loại yêu cầu đa dạng đòi hỏi các cách tiếp cận khác nhau

- Bạn có thể xác định rõ ràng các danh mục bao quát được các trường hợp sử dụng của mình

- Bước phân loại có thể được Claude thực hiện một cách đáng tin cậy

- Lợi ích về hiệu quả xử lý chuyên biệt vượt trội hơn chi phí phát sinh của bước điều hướng

Mô hình này đặc biệt hữu ích cho các bot chăm sóc khách hàng, công cụ tạo nội dung và bất kỳ ứng dụng nào mà câu trả lời "đúng đắn" phụ thuộc lớn vào việc hiểu rõ loại yêu cầu đang được gửi đến.

---

## Phụ đề / Lời giảng Video

**[00:00]** Quy trình tiếp theo sẽ cho chúng ta thấy một cách để cải thiện công cụ tiếp thị mạng xã hội này. Một lần nữa, hãy hình dung người dùng sẽ nhập vào một chủ đề, sau đó chúng ta sẽ tạo ra các video bằng cách nào đó rồi đăng chúng lên tài khoản mạng xã hội của họ. Giờ thì có một điều tôi rất muốn bạn suy nghĩ kỹ về quá trình tạo kịch bản — nói cách khác là giọng điệu và ngôn ngữ thực tế được dùng trong những video khác nhau này. Với hai chủ đề khác nhau, chẳng hạn như lập trình ở bên trái và lướt sóng ở bên phải, chúng ta thực sự kỳ vọng nhận được các kịch bản video có bản chất rất khác nhau. Với chủ đề lập trình ở bên trái, ta sẽ muốn có nhiều thông tin, giải thích cẩn thận các định nghĩa, và nhìn chung là một video mang tính giáo dục. Còn nếu người dùng nhập chủ đề là lướt sóng, ta hẳn sẽ muốn nhận lại một kịch bản video hoàn toàn khác — ít mang tính giáo dục hơn và không có những định nghĩa dài dòng kiểu lướt sóng là gì. Vì vậy, hãy để tôi chỉ cho bạn một quy trình giúp đảm bảo rằng với bất kỳ chủ đề nào được đưa vào, kết quả nhận lại sẽ là một kịch bản video thực sự phù hợp với bản chất của chủ đề đó. Trước hết, chúng ta sẽ ngồi lại và nghĩ về tất cả các thể loại khác nhau của

**[01:04]** những video mà người dùng có thể yêu cầu chúng ta tạo. Vì vậy, ta có thể quyết định rằng các chủ đề người dùng đưa vào sẽ thuộc một trong sáu thể loại khác nhau: giải trí, giáo dục, hài hước, v.v. Trong ví dụ vừa rồi, lập trình có thể thuộc thể loại giáo dục còn lướt sóng thuộc thể loại giải trí. Sau đó, với từng thể loại này, ta sẽ viết sẵn một prompt tạo kịch bản. Nếu có ai yêu cầu một chủ đề mà ta phân loại là mang tính giáo dục, ta sẽ yêu cầu Claude viết kịch bản bằng prompt này. Prompt này yêu cầu Claude tạo ra một kịch bản rõ ràng, lôi cuốn với các ví dụ thú vị, những câu hỏi hấp dẫn, v.v. Còn nếu người dùng đưa ra chủ đề lướt sóng, ta có thể phân loại nó là giải trí. Khi đó, ta lấy prompt tương ứng ở đây, điền chủ đề là lướt sóng rồi đưa toàn bộ prompt vào Claude, yêu cầu Claude viết kịch bản về lướt sóng với ngôn ngữ hợp xu hướng và những đoạn mở đầu thu hút, v.v. Giờ hãy cùng xem toàn bộ luồng xử lý này diễn ra như thế nào trong thực tế.

**[02:01]** Ban đầu, chúng ta sẽ gửi một yêu cầu tới Claude chỉ chứa chủ đề mà người dùng đã nhập — chẳng hạn như Python functions — và yêu cầu Claude phân loại chủ đề này vào một trong các danh mục ta vừa đặt ra. Trong tình huống này, Python functions có thể gần nhất với danh mục giáo dục. Sau đó, ta lấy phản hồi này từ Claude rồi gửi tiếp một yêu cầu kế tiếp, bảo Claude viết kịch bản chứa thông tin rõ ràng, lôi cuốn về Python functions kèm theo các ví dụ gợi mở tư duy. Và kết quả ta nhận về sẽ là một kịch bản có đầy đủ những yếu tố đó cùng giọng điệu phù hợp cho một video giáo dục. Đây chính là ví dụ về một quy trình điều hướng (routing workflow). Trong quy trình điều hướng, ta lấy dữ liệu đầu vào ban đầu của người dùng và đưa qua một bước điều hướng. Bước điều hướng này thường là một lời gọi tới chính Claude, yêu cầu Claude phân loại đầu vào hoặc tác vụ của người dùng theo một cách nào đó. Tiếp theo, tùy vào câu trả lời của Claude, ta sẽ chuyển tiếp đầu vào của người dùng tới một pipeline xử lý tiếp theo thật cụ thể — có thể là pipeline này, pipeline kia, hoặc pipeline khác nữa, nhưng thường chỉ chọn một trong số đó.

**[03:05]** Mỗi lựa chọn điều hướng khác nhau này có thể được triển khai với một quy trình riêng bên trong, một prompt tùy chỉnh, hoặc một bộ công cụ riêng được thiết kế chuyên biệt để xử lý chính xác tác vụ mà người dùng đang yêu cầu.
