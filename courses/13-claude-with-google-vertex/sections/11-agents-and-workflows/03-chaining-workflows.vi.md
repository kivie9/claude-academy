# 11.3 — Tạo chuỗi workflow

- **Khóa học:** Claude trên Google Cloud · **Chương 11:** Agent và workflow
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289239
- **Bản tiếng Anh gốc:** [`03-chaining-workflows.en.md`](./03-chaining-workflows.en.md)

---

Chaining workflow (luồng xử lý nối chuỗi) thoạt nhìn có vẻ hiển nhiên, nhưng thực tế lại là một trong những mẫu thiết kế hữu ích nhất khi làm việc với Claude. Cách tiếp cận này đặc biệt giá trị khi bạn xử lý các tác vụ phức tạp hoặc khi Claude không tuân thủ nhất quán mọi ràng buộc bạn đặt ra.

## Chaining là gì?

Chaining workflow chia nhỏ một tác vụ lớn thành các tác vụ con tuần tự. Thay vì yêu cầu Claude xử lý mọi thứ cùng một lúc, bạn tách công việc ra thành nhiều yêu cầu tập trung vào từng phần.

Ví dụ thực tế: hãy hình dung bạn đang xây dựng một công cụ tiếp thị mạng xã hội có khả năng tạo và đăng video. Thay vì dùng một prompt khổng lồ, bạn có thể xâu chuỗi các bước sau:

- Tìm các chủ đề đang thịnh hành liên quan trên Twitter

- Chọn chủ đề thú vị nhất (dùng Claude)

- Nghiên cứu về chủ đề đó (dùng Claude)

- Viết kịch bản cho một video dạng ngắn (dùng Claude)

- Sử dụng avatar AI và công nghệ chuyển văn bản thành giọng nói (text-to-speech) để tạo video

- Đăng video lên mạng xã hội

Những lợi ích chính của cách tiếp cận này:

- Chia nhỏ các tác vụ lớn thành những tác vụ con không thể chạy song song

- Tùy chọn thực hiện các bước xử lý không dùng LLM xen giữa mỗi tác vụ

- Giúp Claude tập trung vào từng khía cạnh cụ thể của bài toán tổng thể

## Bài toán thực tế mà Chaining giải quyết

Đây là lúc chaining trở nên cực kỳ giá trị: xử lý tình trạng vi phạm ràng buộc trong các prompt phức tạp.

Hãy hình dung kịch bản sau: bạn dùng Claude để viết các bài viết kỹ thuật. Bạn bắt đầu bằng một prompt đơn giản, nhưng kết quả chưa thật sự ổn. Claude có thể tự nhận mình là AI, dùng quá nhiều emoji, hoặc viết với giọng điệu thiếu tự nhiên. Vì thế, bạn thêm các ràng buộc vào prompt.

Theo thời gian, prompt của bạn phình to thành một danh sách dài các chỉ dẫn "KHÔNG ĐƯỢC LÀM". Nhưng dù bạn có thêm bao nhiêu ràng buộc đi nữa, đôi khi Claude vẫn vi phạm — vẫn chèn emoji, tự nhận là AI, hoặc giữ nguyên giọng văn thiếu chuyên nghiệp đó.

## Giải pháp bằng chaining

Thay vì cố giải quyết vấn đề này trong một prompt đồ sộ duy nhất, hãy dùng cách tiếp cận chaining hai bước:

- Yêu cầu đầu tiên: Gửi prompt gốc kèm đầy đủ các ràng buộc, chấp nhận rằng bạn sẽ nhận được một bài viết chưa hoàn hảo

- Yêu cầu thứ hai: Nhờ Claude chỉnh sửa lại bài viết với các chỉ dẫn cụ thể và tập trung

Prompt tiếp nối của bạn có thể trông như sau:

`Hãy chỉnh sửa lại bài viết được cung cấp dưới đây.

Thực hiện theo các bước sau để viết lại bài viết:
1. Xác định mọi đoạn văn bản nhận tác giả là AI và loại bỏ chúng
2. Tìm và xóa toàn bộ emoji
3. Phát hiện các câu chữ sượng sùng, thiếu tự nhiên và thay thế bằng cách diễn đạt của một người viết tài liệu kỹ thuật`

Cách làm này hiệu quả vì nó cho phép Claude tập trung vào từng khía cạnh cụ thể tại một thời điểm. Ngay cả khi phản hồi ban đầu chưa đáp ứng hết mọi yêu cầu, prompt tiếp nối sẽ giao cho Claude một nhiệm vụ rõ ràng, có trọng tâm để cải thiện.

## Khi nào nên sử dụng Chaining

Chaining workflow đặc biệt hữu ích khi:

- Bạn có một tác vụ phức tạp với nhiều ràng buộc

- Claude không tuân thủ nhất quán tất cả yêu cầu của bạn

- Bạn muốn xử lý hoặc kiểm tra tính hợp lệ của đầu ra giữa các bước

- Bạn cần duy trì sự tập trung vào từng khía cạnh cụ thể của một tác vụ lớn hơn

Dù thoạt nghe có vẻ tốn thêm công sức, chaining thường mang lại kết quả đáng tin cậy hơn so với việc cố nhồi nhét mọi thứ vào một prompt phức tạp duy nhất. Đây là mẫu thiết kế bạn sẽ thường xuyên sử dụng khi xây dựng các ứng dụng tinh vi hơn với Claude.

---

## Phụ đề / Lời giảng Video

**[00:00]** Workflow tiếp theo mà chúng ta sẽ tìm hiểu thoạt nhìn có vẻ hơi hiển nhiên và đơn giản, nhưng tin tôi đi, nó thực sự là một trong những workflow hữu ích nhất, đặc biệt trong một tình huống cụ thể mà bạn sẽ gặp rất thường xuyên. Hãy bắt đầu nhé. Chúng ta sẽ thay đổi bối cảnh ứng dụng một chút. Hãy hình dung bạn đang xây dựng một công cụ tiếp thị mạng xã hội. Người dùng sẽ nhập một chủ đề cho tài khoản mạng xã hội của họ, đại loại là định hướng nội dung chính của tài khoản. Mục tiêu của ứng dụng là tạo và đăng một số video lên tài khoản đó. Vậy chúng ta có thể triển khai như thế nào? Bạn không thực sự cần một agent cầu kỳ với hàng tá tool phức tạp để làm việc này. Chúng ta có thể xây dựng một workflow đi tuần tự qua từng bước đã định sẵn. Ở bước một, bạn lấy chủ đề người dùng đã nhập vào biểu mẫu rồi tìm kiếm các chủ đề đang thịnh hành trên Twitter. Sau đó, bạn đưa danh sách các chủ đề đó cho Claude và yêu cầu Claude chọn ra chủ đề thú vị nhất.

**[00:56]** Tiếp theo, ta có thể gửi một yêu cầu nối tiếp cho Claude để nhờ tìm kiếm và nghiên cứu thông tin trên web về chủ đề đó. Khi đã nghiên cứu xong, ta lại yêu cầu Claude viết kịch bản cho một video dạng ngắn. Có kịch bản rồi, ta dùng avatar AI và một phần mềm chuyển văn bản thành giọng nói (text-to-speech) để tạo ra video hoàn chỉnh, và cuối cùng là đăng video đó lên mạng xã hội. Đây chính là một ví dụ về chaining workflow. Trong một chaining workflow, ta lấy một tác vụ lớn — ban đầu là tạo video và đăng lên mạng xã hội — rồi chia nhỏ thành một chuỗi các bước tách biệt. Trong trường hợp của chúng ta, các tác vụ con chính là từng lời gọi riêng lẻ gửi tới Claude. Đáng lẽ ra ta cũng có thể thử gộp cả ba nhiệm vụ này vào trong một lời gọi duy nhất tới Claude: đưa danh sách chủ đề vào, bảo Claude chọn chủ đề thú vị nhất, nghiên cứu về nó, rồi viết luôn kịch bản trong cùng một prompt.

**[01:43]** nhưng bằng cách tách ra thành ba lần gọi riêng biệt, chúng ta cho phép Claude tập trung vào duy nhất một tác vụ tại một thời điểm. Như tôi đã nói, đây có lẽ trông giống một workflow khá đơn giản và hiển nhiên, thậm chí có thể bạn nghĩ chẳng cần phải bàn tới vì bạn từng triển khai rồi. Nhưng có một lý do rất đặc biệt khiến tôi nhấn mạnh workflow này: đây thực chất lại là workflow quan trọng bậc nhất cần nắm vững để nhận được đầu ra chất lượng một cách nhất quán từ Claude khi sử dụng các prompt khá dài. Hãy để tôi dẫn bạn qua một kịch bản nhỏ. Có thể bạn chưa từng gặp tình huống này trước đây, nhưng tôi gần như chắc chắn bạn sẽ gặp vào một lúc nào đó. Hãy tưởng tượng bạn đang dùng Claude để viết một bài viết về một chủ đề nhất định. Ban đầu, bạn có thể chỉ gửi một prompt rất đơn giản yêu cầu Claude viết bài, rồi nhận lại kết quả — dù nhìn chung tạm ổn, vẫn có một vài điểm bạn không hài lòng.

**[02:34]** Chẳng hạn, ban đầu bạn có thể thấy Claude nhắc đến việc mình là AI viết bài — điều mà có lẽ bạn không muốn. Nó có thể dùng quá nhiều emoji, hoặc dùng ngôn ngữ hơi sáo rỗng khắp bài viết — những điều bạn cũng không hề mong muốn. Thế là theo thời gian, khi tinh chỉnh prompt này, bạn dần lập ra một danh sách dài dằng dặc những thứ dặn Claude tuyệt đối không được làm. Nhưng rồi gần như không thể tránh khỏi: bất kể bạn lặp lại những yêu cầu đó bao nhiêu lần, đến một lúc nào đó Claude vẫn trả về một câu trả lời kiểu gì cũng dính emoji, nhắc đến việc do AI viết, và nhìn chung có giọng văn hơi sượng sùng, thiếu chuyên nghiệp.

**[03:12]** Và Claude có thể vẫn tiếp tục viết bài theo kiểu như vậy, bất kể bạn lặp lại các ràng buộc hay những điều không được làm bao nhiêu lần đi nữa. Để giải quyết vấn đề này, bạn có thể sử dụng một prompt-chaining workflow rất đơn giản. Bạn có thể làm như sau: gửi vào prompt dài ban đầu chứa toàn bộ các ràng buộc đó, và chấp nhận rằng bài viết đầu tiên nhận về sẽ chưa thực sự đúng ý bạn mong muốn. Claude gần như khó tránh khỏi việc vi phạm một vài ràng buộc bạn đã đề ra. Để khắc phục, bạn có thể gửi một yêu cầu tiếp nối tới Claude, đính kèm bài viết Claude vừa tạo. Ngay bên dưới bài viết đó, bạn yêu cầu Claude viết lại theo một số chỉ dẫn cụ thể — chẳng hạn: tìm bất kỳ chỗ nào tác giả tự nhận mình là AI và xóa bỏ, tìm và xóa toàn bộ emoji, rồi viết lại văn bản theo phong cách của một người viết tài liệu kỹ thuật chuyên nghiệp. Bằng cách dùng chaining workflow này và chia tác vụ thành nhiều bước, bạn giúp Claude tập trung hơn hẳn vào từng nhiệm vụ riêng lẻ được giao. Nhờ vậy, dù bản đầu tiên chưa đáp ứng hết mọi yêu cầu trong prompt dài ban đầu, prompt tiếp nối sẽ giúp Claude tập trung

**[04:16]** vào đúng những giới hạn mà bạn thực sự quan tâm, và nhiều khả năng sẽ viết lại bài viết theo đúng phong cách bạn mong muốn. Một lần nữa, dù prompt chaining nghe có vẻ khá hiển nhiên và đơn giản, đây lại là kỹ thuật bạn sẽ sử dụng rất thường xuyên — bất cứ khi nào bạn giao cho Claude một tác vụ có nhiều ràng buộc mà Claude dường như không phải lúc nào cũng tuân thủ đầy đủ như bạn kỳ vọng.
