# 8.5 — Prompt caching

- **Khóa học:** Claude trên Google Cloud · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289196
- **Bản tiếng Anh gốc:** [`05-prompt-caching.en.md`](./05-prompt-caching.en.md)

---

Prompt caching là tính năng giúp tăng tốc phản hồi của Claude và giảm chi phí sinh văn bản bằng cách tái sử dụng kết quả tính toán từ các request trước đó. Thay vì loại bỏ toàn bộ công việc xử lý sau mỗi request, Claude có thể lưu lại và dùng lại khi bạn gửi tiếp nội dung tương tự.

## Cách Claude xử lý request thông thường

Để hiểu về prompt caching, trước tiên hãy xem điều gì xảy ra trong một request thông thường khi chưa bật tính năng caching.

Khi bạn gửi một tin nhắn cho Claude, mô hình không bắt đầu tạo câu trả lời ngay lập tức. Thay vào đó, Claude thực hiện rất nhiều bước tiền xử lý trên dữ liệu đầu vào của bạn:

- Tách prompt thành các token (chia văn bản thành các đơn vị nhỏ hơn)

- Tạo các embedding cho từng token (biểu diễn toán học)

- Bổ sung ngữ cảnh dựa trên văn bản xung quanh

- Sau đó mới thực sự sinh ra văn bản đầu ra

Sau khi gửi phản hồi cho bạn, Claude hủy bỏ toàn bộ kết quả tính toán này. Mọi thứ đều bị loại bỏ, và Claude chuyển sang trạng thái sẵn sàng cho yêu cầu tiếp theo.

## Vấn đề với nội dung lặp lại

Đây chính là chỗ khiến quy trình trở nên kém hiệu quả. Hãy hình dung bạn đang trò chuyện với Claude, nên yêu cầu tiếp theo của bạn sẽ bao gồm:

- Chính tin nhắn người dùng ban đầu lúc trước

- Phản hồi trước đó của Claude

- Tin nhắn nối tiếp mới của bạn

Claude phải xử lý lại toàn bộ tin nhắn ban đầu đó từ đầu, dù chỉ vài khoảnh khắc trước nó vừa phân tích chính xác nội dung đó xong. Có thể hình dung Claude sẽ nghĩ: "Mình vừa mới xử lý tin nhắn đó rồi vứt bỏ hết công sức vừa làm. Đáng lẽ mình đã có thể tái sử dụng nó!"

## Cách prompt caching giải quyết vấn đề này

Prompt caching thay đổi quy trình lãng phí này. Thay vì hủy bỏ kết quả tiền xử lý, Claude lưu chúng lại vào bộ nhớ đệm (cache).

Cách hoạt động như sau:

- Yêu cầu ban đầu: Claude xử lý tin nhắn của bạn và ghi kết quả tính toán vào cache

- Các yêu cầu tiếp theo: Khi gặp lại cùng nội dung đó, Claude đọc kết quả đã xử lý trước đó từ cache thay vì phải làm lại từ đầu

Cache hoạt động giống như một bảng tra cứu: "Nếu tôi từng gặp lại tin nhắn này, tôi sẽ tái sử dụng phần việc mình đã làm."

## Lợi ích chính và các giới hạn

Prompt caching mang lại nhiều lợi ích:

- Phản hồi nhanh hơn: Các request sử dụng nội dung đã được cache sẽ thực thi nhanh hơn

- Chi phí thấp hơn: Bạn trả ít phí hơn cho phần xử lý tái sử dụng kết quả đã được cache

- Tối ưu hóa tự động: Yêu cầu ban đầu ghi vào cache, các yêu cầu tiếp theo đọc lại từ đó

Tuy nhiên, có một số giới hạn quan trọng bạn cần lưu ý:

- Thời gian tồn tại ngắn: Cache chỉ tồn tại trong 5 phút

- Yêu cầu khớp chính xác: Chỉ hữu ích khi bạn gửi lặp đi lặp lại cùng một nội dung

- Trường hợp sử dụng phổ biến: Tình huống này xảy ra cực kỳ thường xuyên trong các ứng dụng hội thoại và quy trình phân tích tài liệu

Prompt caching đặc biệt giá trị đối với những ứng dụng mà người dùng thường xuyên tham chiếu đến cùng một tài liệu, tiếp tục các cuộc hội thoại hoặc tinh chỉnh lặp lại trên các prompt tương tự trong một khoảng thời gian ngắn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tính năng tiếp theo mà chúng ta sẽ tập trung tìm hiểu là prompt caching. Prompt caching được dùng để tăng tốc phản hồi của Claude và giảm chi phí sinh văn bản. Để giúp bạn hiểu cách prompt caching hoạt động, chúng ta sẽ cùng xem bên trong Claude diễn ra điều gì trong một request thông thường khi hoàn toàn chưa bật prompt caching. Một lần nữa, đây chỉ là một request bình thường. Chúng ta đã nói sơ qua về toàn bộ luồng của một request bình thường trước đây rồi. Nhưng đừng lo, lần này tôi sẽ bổ sung thêm một chút chi tiết về những gì diễn ra bên trong chính Claude. Như thường lệ, mọi thứ bắt đầu khi chúng ta gửi một tin nhắn tới Claude. Và khi Claude nhận được tin nhắn này, trước khi thực sự sinh ra bất kỳ văn bản đầu ra nào, nó phải thực hiện một khối lượng công việc khổng lồ trên tin nhắn đầu vào đó.

**[00:41]** Nói cách khác, Claude sẽ tạo ra rất nhiều cấu trúc dữ liệu nội bộ và thực hiện vô số phép tính chỉ riêng trên văn bản đầu vào. Sau đó, nó mới sinh ra văn bản đầu ra dựa trên toàn bộ phần việc đã làm trước đó, rồi gửi phản hồi lại cho chúng ta dưới dạng một assistant message (tin nhắn từ trợ lý). Sau khi phản hồi được gửi đi, Claude sẽ lấy văn bản đầu ra cùng kết quả của tất cả những phép tính trước đó trên tin nhắn đầu vào và ném tất cả vào thùng rác. Mọi thứ biến mất hoàn toàn, toàn bộ công sức đó coi như tan thành mây khói. Sau khi hoàn tất việc dọn dẹp đó, Claude tuyên bố với thế giới rằng tôi đã sẵn sàng xử lý request tiếp theo. Bây giờ, hãy thử tưởng tượng rằng sau khi gửi request ban đầu này, chúng ta gửi tiếp một request nữa. Trong request tiếp theo này, giả sử chúng ta đang tiếp tục cuộc hội thoại đó. Vì vậy, chúng ta sẽ đính kèm một danh sách các tin nhắn. Tin nhắn đầu tiên chính là tin nhắn y hệt mà chúng ta vừa gửi cách đó ít phút, tiếp theo là phản hồi assistant message mà chúng ta nhận được, và sau đó là một user message (tin nhắn từ người dùng) mới để tiếp tục cuộc trò chuyện. Vậy là chúng ta sẽ gửi toàn bộ những

**[01:45]** các tin nhắn đó rồi gửi cho Claude. Và ở bên trong, có lẽ Claude sẽ thấy hơi bức bối khi nhìn thấy tin nhắn đầu tiên đó. Bởi vì Claude sẽ nhìn vào tin nhắn đầu tiên ấy và tự nhủ — tất nhiên thực tế không hẳn diễn ra đúng như vậy, nhưng chúng ta có thể hình dung đại khái chuyện gì đang xảy ra đằng sau hậu trường. Claude sẽ thấy tin nhắn đầu tiên và nói: mình vừa mới thấy tin nhắn này xong, mình vừa tốn bao nhiêu công sức để xử lý nó, rồi sau đó lại vứt bỏ hết tất cả những tính toán đó. Và Claude sẽ thầm nghĩ: giá mà mình có thể tái sử dụng toàn bộ phần việc vừa làm cách đây chỉ 10 giây rồi lại đem bỏ đi ấy. Nếu Claude lưu lại phần việc mà nó vừa vứt bỏ cách đó một lát, có lẽ nó đã có thể gửi lại phản hồi cho chúng ta nhanh hơn nhiều vì không phải lặp lại toàn bộ công việc đó. Vậy giờ khi đã thấy rõ vấn đề này, hãy cùng nghĩ xem có cách nào để giải quyết nó không. À, đây là một cách khả thi để xử lý vấn đề này. Có lẽ chúng ta có thể quy ước rằng bất cứ khi nào gửi một yêu cầu ban đầu tới Claude, và Claude thực hiện toàn bộ phần việc khởi tạo trên tin nhắn người dùng mà chúng ta gửi vào, thay vì lấy kết quả của tất cả phân tích đó rồi ném vào thùng rác, có lẽ thay vào đó chúng ta có thể cache

**[02:49]** toàn bộ phần việc đó hoặc đưa nó vào một kho lưu trữ dữ liệu tạm thời nào đó. Sau đó, nếu chúng ta gửi một yêu cầu tiếp theo có kèm chính xác tin nhắn người dùng đầu vào giống hệt như vậy, Claude có thể tìm vào cache của mình và nói: này, mình vừa mới thấy đúng y chang tin nhắn này cách đây một lát và đã lưu lại kết quả của toàn bộ quá trình phân tích xung quanh tin nhắn đó rồi. Thế nên thay vì phân tích lại tin nhắn một lần nữa, nó có thể tái sử dụng toàn bộ phần việc đã làm trước đó. Và hy vọng điều này sẽ tăng tốc đáng kể quá trình tạo văn bản đầu ra, bởi một lần nữa, chúng ta đang tái sử dụng phần việc vốn đã hoàn thành từ trước. Ý tưởng lưu lại một phần kết quả xử lý từ yêu cầu trước để dùng cho về sau này chính là bản chất của prompt caching. Vậy hãy quay lại sau một lát nữa và chúng ta sẽ cùng đi sâu vào một số chi tiết triển khai của prompt caching để hiểu thật rõ cách Claude thực hiện tính năng này.
