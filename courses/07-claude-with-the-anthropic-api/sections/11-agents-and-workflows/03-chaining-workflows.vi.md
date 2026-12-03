# 11.3 — Tạo chuỗi workflow

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 11:** Agents và workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287800
- **Bản tiếng Anh gốc:** [`03-chaining-workflows.en.md`](./03-chaining-workflows.en.md)

---

Chaining workflow thoạt nghe có vẻ hiển nhiên, nhưng thực chất đây lại là một trong những mẫu thiết kế (pattern) hữu ích nhất bạn sẽ gặp khi làm việc với Claude. Cách tiếp cận này đặc biệt giá trị khi bạn phải xử lý các tác vụ phức tạp hoặc những prompt dài mà Claude khó có thể đáp ứng một cách nhất quán.

## Workflow Chaining là gì?

Chaining workflow chia nhỏ một tác vụ lớn, phức tạp thành các tác vụ con (subtask) nhỏ hơn, thực hiện tuần tự. Thay vì yêu cầu Claude làm mọi thứ cùng một lúc, bạn tách công việc thành các bước tập trung và kế thừa lẫn nhau.

Hãy xem một ví dụ thực tế: tưởng tượng bạn đang xây dựng một công cụ tiếp thị mạng xã hội tự động tạo và đăng video. Thay vì yêu cầu Claude xử lý toàn bộ trong một prompt khổng lồ, bạn có thể chia nhỏ như sau:

- Tìm các chủ đề đang thịnh hành liên quan trên Twitter

- Chọn chủ đề thú vị nhất (dùng Claude)

- Nghiên cứu về chủ đề đó (dùng Claude)

- Viết kịch bản cho một video dạng ngắn (dùng Claude)

- Sử dụng avatar AI và công nghệ chuyển văn bản thành giọng nói (text-to-speech) để tạo video

- Đăng video lên mạng xã hội

## Tại sao nên tạo chuỗi thay vì dùng một prompt lớn?

Có thể bạn sẽ thắc mắc tại sao không gộp tất cả các tác vụ của Claude vào một prompt duy nhất. Lợi ích cốt lõi nằm ở sự tập trung — khi bạn giao cho Claude từng nhiệm vụ cụ thể một, nó có thể dồn toàn lực để làm tốt nhiệm vụ đó thay vì phải xoay xở cùng lúc với nhiều yêu cầu khác nhau.

Cách tiếp cận tạo chuỗi mang lại nhiều lợi ích:

- Chia nhỏ các tác vụ lớn thành những tác vụ con không thể chạy song song

- Tùy chọn thực hiện các bước xử lý không dùng LLM xen giữa mỗi tác vụ

- Giúp Claude tập trung vào từng khía cạnh cụ thể của bài toán tổng thể

## Vấn đề với prompt dài

Đây là lúc kỹ thuật tạo chuỗi thực sự phát huy giá trị. Bạn sẽ thường xuyên gặp những tình huống cần Claude viết nội dung với nhiều ràng buộc cụ thể. Giả sử bạn muốn Claude viết một bài báo kỹ thuật và đặt ra các yêu cầu sau:

- Không đề cập rằng bài viết do AI tạo ra

- Tránh sử dụng emoji

- Tránh ngôn ngữ sáo rỗng hoặc quá suồng sã

- Viết với văn phong kỹ thuật, chuyên nghiệp

Ngay cả khi đã nêu rõ toàn bộ các ràng buộc này, Claude vẫn có thể tạo ra nội dung vi phạm một số quy tắc của bạn. Bạn vẫn có thể nhận lại một bài viết có emoji, nhắc đến việc do AI viết, hoặc nghe thiếu chuyên nghiệp.

## Giải pháp bằng chaining

Thay vì vật lộn với một prompt khổng lồ, hãy sử dụng cách tiếp cận chaining hai bước:

Bước 1: Gửi prompt ban đầu của bạn và chấp nhận rằng kết quả đầu tiên có thể chưa hoàn hảo. Claude sẽ tạo ra một bài viết, nhưng có thể vẫn vi phạm một vài ràng buộc.

Bước 2: Gửi một yêu cầu tiếp theo tập trung riêng vào việc khắc phục các vấn đề đó. Cung cấp bài viết Claude vừa tạo cùng hướng dẫn chỉnh sửa cụ thể:

`Hãy chỉnh sửa lại bài viết được cung cấp dưới đây.

Thực hiện theo các bước sau để viết lại bài viết:
1. Xác định mọi đoạn văn bản nhận tác giả là AI và loại bỏ chúng
2. Tìm và xóa toàn bộ emoji
3. Phát hiện các câu chữ sượng sùng, thiếu tự nhiên và thay thế bằng cách diễn đạt của một người viết tài liệu kỹ thuật`

Cách tiếp cận này hiệu quả vì Claude có thể tập trung hoàn toàn vào nhiệm vụ chỉnh sửa thay vì phải cân bằng giữa việc sáng tạo nội dung và tuân thủ hàng loạt ràng buộc.

## Khi nào nên sử dụng Chaining

Chaining workflow đặc biệt hữu ích khi:

- Bạn có các tác vụ phức tạp với nhiều yêu cầu

- Claude liên tục bỏ qua một số ràng buộc trong các prompt dài

- Bạn cần xử lý hoặc kiểm tra tính hợp lệ của đầu ra giữa các bước

- Bạn muốn giữ cho mỗi lượt tương tác gọn gàng, tập trung và dễ kiểm soát

Mặc dù chaining có vẻ tốn thêm công sức, nhưng nó thường cho kết quả tốt hơn nhiều so với việc cố nhồi nhét mọi thứ vào một prompt duy nhất. Điều quan trọng là nhận biết được khi nào một tác vụ đủ phức tạp để hưởng lợi từ việc chia nhỏ thành các bước tuần tự, tập trung.

---

## Phụ đề / Lời giảng Video

**[00:00]** Workflow tiếp theo mà chúng ta sẽ tìm hiểu thoạt nghe có vẻ hơi hiển nhiên và đơn giản, nhưng tin tôi đi, đây thực chất lại là một trong những workflow hữu ích nhất, đặc biệt trong một tình huống cụ thể mà bạn sẽ rất thường xuyên gặp phải. Nào, hãy cùng bắt đầu. Chúng ta hãy thay đổi ứng dụng ví dụ một chút nhé. Giả sử bạn đang xây dựng một công cụ tiếp thị mạng xã hội. Người dùng sẽ được yêu cầu nhập một chủ đề cho tài khoản mạng xã hội của họ, kiểu như định hướng nội dung chính của tài khoản. Mục tiêu của ứng dụng là tạo và đăng các video lên tài khoản đó. Đây là cách chúng ta có thể triển khai trên thực tế. Ta thực sự không cần đến một agent cầu kỳ với hàng tá tool phức tạp để làm việc này. Thay vào đó, ta có thể xây dựng một workflow chạy lần lượt qua một chuỗi các bước đã định sẵn. Ở bước một, ta có thể lấy chủ đề mà người dùng vừa nhập vào biểu mẫu đó và tìm kiếm các chủ đề đang thịnh hành trên Twitter. Sau đó, ta đưa toàn bộ danh sách chủ đề này cho Claude và yêu cầu Claude chọn ra chủ đề thú vị nhất.

**[00:56]** Tiếp theo, ta có thể gửi một yêu cầu nối tiếp cho Claude để nhờ tìm kiếm và nghiên cứu thông tin trên web về chủ đề đó. Khi đã nghiên cứu xong, ta lại yêu cầu Claude viết kịch bản cho một video dạng ngắn. Có kịch bản rồi, ta dùng avatar AI và một phần mềm chuyển văn bản thành giọng nói (text-to-speech) để tạo ra video hoàn chỉnh, và cuối cùng là đăng video đó lên mạng xã hội. Đây chính là một ví dụ về chaining workflow. Trong một chaining workflow, ta lấy một tác vụ lớn — ban đầu là tạo video và đăng lên mạng xã hội — rồi chia nhỏ thành một chuỗi các bước tách biệt. Trong trường hợp của chúng ta, các tác vụ con chính là từng lời gọi riêng lẻ gửi tới Claude. Đáng lẽ ra ta cũng có thể thử gộp cả ba nhiệm vụ này vào trong một lời gọi duy nhất tới Claude: đưa danh sách chủ đề vào, bảo Claude chọn chủ đề thú vị nhất, nghiên cứu về nó, rồi viết luôn kịch bản trong cùng một prompt.

**[01:43]** Nhưng bằng cách tách ra thành ba lời gọi riêng biệt, chúng ta cho phép Claude tập trung vào đúng một nhiệm vụ tại một thời điểm. Như tôi đã nói, workflow này nghe có vẻ đơn giản và hiển nhiên, thậm chí không đáng để bàn đến vì có thể bạn đã từng áp dụng nó trước đây rồi. Nhưng có một lý do rất cụ thể khiến tôi nhấn mạnh vào workflow này: trên thực tế, đây là workflow quan trọng bậc nhất cần nắm vững để thu được kết quả đầu ra chất lượng một cách ổn định từ Claude khi sử dụng các prompt khá dài. Hãy để tôi dẫn bạn qua một tình huống nhỏ. Có thể bạn chưa gặp phải chuyện này bao giờ, nhưng tôi gần như chắc chắn rằng đến một lúc nào đó bạn sẽ gặp. Hãy tưởng tượng bạn đang dùng Claude để viết một bài báo về một chủ đề nhất định. Ban đầu, bạn có thể chỉ gửi một prompt rất đơn giản yêu cầu Claude viết bài, rồi nhận lại kết quả — dù nhìn chung tạm ổn nhưng vẫn có vài điểm bạn không ưng ý.

**[02:34]** Chẳng hạn, ban đầu bạn có thể thấy Claude nhắc đến việc mình là AI viết bài — điều mà có lẽ bạn không muốn. Nó có thể dùng quá nhiều emoji, hoặc dùng ngôn ngữ hơi sáo rỗng khắp bài viết — những điều bạn cũng không hề mong muốn. Thế là theo thời gian, khi tinh chỉnh prompt này, bạn dần lập ra một danh sách dài dằng dặc những thứ dặn Claude tuyệt đối không được làm. Nhưng rồi gần như không thể tránh khỏi: bất kể bạn lặp lại những yêu cầu đó bao nhiêu lần, đến một lúc nào đó Claude vẫn trả về một câu trả lời kiểu gì cũng dính emoji, nhắc đến việc do AI viết, và nhìn chung có giọng văn hơi sượng sùng, thiếu chuyên nghiệp.

**[03:12]** Và Claude vẫn có thể tiếp tục viết ra một bài viết kiểu như vậy, bất kể bạn lặp đi lặp lại các ràng buộc hay những điều Claude không nên làm bao nhiêu lần đi nữa. Để giải quyết vấn đề này, bạn có thể áp dụng một quy trình prompt chaining rất đơn giản. Bạn có thể thực hiện như sau: đưa vào prompt dài ban đầu chứa toàn bộ các ràng buộc đó, rồi chấp nhận rằng bài viết ban đầu nhận lại sẽ chưa thực sự đáp ứng đúng kỳ vọng của bạn. Việc Claude vi phạm một vài ràng buộc khác nhau mà bạn đã đặt ra gần như là điều khó tránh khỏi. Để khắc phục các vấn đề đó, bạn có thể gửi thêm một yêu cầu tiếp nối tới Claude, kèm theo bài viết mà Claude vừa tạo. Và bên dưới bài viết đó, bạn yêu cầu Claude viết lại bài theo một cách cụ thể nào đó. Chẳng hạn, bạn có thể yêu cầu: tìm mọi chỗ tác giả tự nhận là AI và xóa chi tiết đó đi, tìm và xóa toàn bộ emoji, rồi viết lại văn bản theo đúng văn phong của một người viết tài liệu kỹ thuật chuyên nghiệp. Bằng cách sử dụng quy trình prompt chaining này và chia nhỏ tác vụ thành nhiều bước, bạn giúp Claude tập trung hơn rất nhiều vào từng nhiệm vụ riêng lẻ được giao. Vì vậy, dù kết quả có thể chưa đáp ứng hết mọi yêu cầu bạn đặt ra trong prompt dài ban đầu, prompt tiếp theo sẽ giúp Claude tập trung

**[04:16]** vào đúng những giới hạn mà bạn thực sự quan tâm, và nhiều khả năng sẽ viết lại bài viết theo đúng phong cách bạn mong muốn. Một lần nữa, dù prompt chaining nghe có vẻ khá hiển nhiên và đơn giản, đây lại là kỹ thuật bạn sẽ sử dụng rất thường xuyên — bất cứ khi nào bạn giao cho Claude một tác vụ có nhiều ràng buộc mà Claude dường như không phải lúc nào cũng tuân thủ đầy đủ như bạn kỳ vọng.
