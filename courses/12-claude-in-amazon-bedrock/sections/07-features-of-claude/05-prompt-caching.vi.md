# 7.5 — Prompt caching

- **Khóa học:** Claude với Amazon Bedrock · **Chương 7:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276786
- **Bản tiếng Anh gốc:** [`05-prompt-caching.en.md`](./05-prompt-caching.en.md)

---

Prompt caching là một tính năng giúp tăng tốc độ phản hồi của Claude và giảm chi phí sinh văn bản bằng cách tái sử dụng kết quả tính toán từ các yêu cầu trước đó. Để hiểu rõ cơ chế này, trước tiên hãy cùng xem điều gì thường diễn ra bên trong Claude trong một yêu cầu thông thường.

## Cách Claude xử lý request thông thường

Khi bạn gửi một tin nhắn cho Claude, rất nhiều bước xử lý diễn ra ở phía sau trước khi bạn nhận được phản hồi. Claude không chỉ bắt đầu sinh văn bản ngay lập tức — trước hết, nó thực hiện một khối lượng lớn công việc xử lý trên tin nhắn đầu vào của bạn.

Đây là những gì Claude thực hiện với tin nhắn của bạn:

- Tách prompt thành các token

- Tạo embedding cho từng token

- Bổ sung ngữ cảnh dựa trên phần văn bản xung quanh

- Sinh văn bản đầu ra

Toàn bộ công việc tiền xử lý này diễn ra trước khi Claude thực sự tạo ra bất kỳ phản hồi nào. Sau khi Claude xử lý xong yêu cầu và gửi lại phản hồi cho bạn, nó sẽ hủy bỏ toàn bộ kết quả tính toán vừa thực hiện.

## Vấn đề khi hủy bỏ kết quả tính toán

Điều này gây ra sự kém hiệu quả khi bạn trò chuyện nhiều lượt với Claude. Giả sử bạn gửi một yêu cầu tiếp theo bao gồm lại chính tin nhắn trước đó, cộng thêm phản hồi trước của Claude và một tin nhắn mới để tiếp tục cuộc hội thoại.

Khi Claude gặp lại tin nhắn ban đầu đó, nó phải làm lại toàn bộ các bước tính toán giống hệt như lúc vừa hủy bỏ ít giây trước. Về cơ bản, Claude như đang nghĩ: "Mình vừa xử lý chính xác tin nhắn này và làm hết ngần ấy việc, rồi lại vứt đi. Giờ mình phải làm lại từ đầu."

## Cách prompt caching giải quyết vấn đề này

Prompt caching giải quyết sự kém hiệu quả này bằng cách lưu lại kết quả tính toán thay vì vứt bỏ nó. Cách hoạt động như sau:

Khi Claude xử lý yêu cầu ban đầu của bạn, thay vì hủy bỏ toàn bộ phần tiền xử lý, nó lưu kết quả đó vào bộ nhớ đệm (cache). Cache hoạt động giống như một bảng tra cứu ánh xạ các tin nhắn đầu vào cụ thể tới kết quả tính toán tương ứng của chúng.

Khi bạn gửi một yêu cầu tiếp theo có chứa cùng nội dung đó, Claude có thể kiểm tra cache và tái sử dụng kết quả trước đó thay vì tính toán lại từ đầu.

## Lợi ích chính và các giới hạn

Prompt caching mang lại nhiều lợi ích:

- Các yêu cầu sử dụng nội dung trong cache sẽ có chi phí thấp hơn và thời gian thực thi nhanh hơn

- Yêu cầu ban đầu sẽ ghi dữ liệu vào cache

- Các yêu cầu tiếp theo có thể đọc dữ liệu từ cache

- Cache tồn tại trong 5 phút

- Chỉ hữu ích khi bạn gửi lặp lại cùng một nội dung (nhưng tình huống này xảy ra cực kỳ thường xuyên)

Cache có thời gian sống là 5 phút, vì vậy nó mang lại lợi ích cao nhất cho các cuộc hội thoại hoặc quy trình làm việc (workflow) mà bạn gửi nhiều yêu cầu có phần nội dung trùng lặp trong một khoảng thời gian ngắn. Trên thực tế, mô hình này rất phổ biến trong các ứng dụng thực tế — chẳng hạn như chatbot, công cụ phân tích tài liệu hoặc bất kỳ hệ thống nào duy trì ngữ cảnh hội thoại.

Prompt caching đặc biệt giá trị vì nhiều ứng dụng AI thực sự phải gửi lặp lại cùng một nội dung. Dù đó là system prompt, lịch sử hội thoại hay các tài liệu lớn đang được phân tích, cùng một đoạn văn bản thường xuyên xuất hiện xuyên suốt nhiều yêu cầu trong một phiên làm việc.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tính năng tiếp theo mà chúng ta sẽ tập trung tìm hiểu là prompt caching. Prompt caching được dùng để tăng tốc độ phản hồi của Claude và giảm chi phí sinh văn bản. Để giúp bạn hiểu cách prompt caching hoạt động, chúng ta sẽ cùng đi qua những gì diễn ra bên trong Claude trong một yêu cầu thông thường khi chưa hề bật bất kỳ tính năng prompt caching nào. Nhắc lại, đây chỉ là một yêu cầu bình thường. Trước đây chúng ta đã nói sơ qua về các yêu cầu thông thường trong toàn bộ luồng xử lý, nhưng đừng lo, lần này tôi sẽ bổ sung thêm một chút chi tiết về những gì diễn ra ngay bên trong bản thân Claude. Như thường lệ, mọi thứ bắt đầu bằng việc chúng ta gửi một tin nhắn đến Claude. Và khi Claude nhận được tin nhắn này, trước khi thực sự sinh ra bất kỳ văn bản đầu ra nào, nó phải thực hiện một khối lượng công việc khổng lồ trên tin nhắn đầu vào đó.

**[00:40]** Nói cách khác, ở bên trong, Claude sẽ tạo ra vô số cấu trúc dữ liệu nội bộ và thực hiện hàng loạt phép tính chỉ riêng trên phần văn bản đầu vào. Sau đó, nó mới sử dụng toàn bộ kết quả xử lý trước đó để sinh ra văn bản đầu ra, rồi gửi phản hồi lại cho chúng ta dưới dạng một assistant message. Sau khi phản hồi được gửi đi, Claude sẽ gom toàn bộ văn bản đầu ra cùng kết quả của tất cả các phép tính trước đó trên tin nhắn đầu vào và ném thẳng vào sọt rác. Tất cả biến mất sạch sẽ, toàn bộ công sức đó coi như tan thành mây khói. Sau khi hoàn tất việc dọn dẹp đó, Claude tuyên bố với cả thế giới rằng: "Tôi đã sẵn sàng xử lý yêu cầu tiếp theo." Giờ hãy thử tưởng tượng rằng sau khi gửi yêu cầu ban đầu này, chúng ta tiếp tục gửi một yêu cầu tiếp theo.

**[01:25]** Và trong yêu cầu tiếp theo này, hãy tưởng tượng chúng ta đang tiếp tục cuộc hội thoại đó. Vì vậy, chúng ta sẽ đính kèm một danh sách các tin nhắn. Tin nhắn đầu tiên sẽ chính xác là tin nhắn mà chúng ta đã gửi cách đó ít giây, tiếp theo là phản hồi assistant message mà chúng ta nhận được, và sau đó là một user message mới để kéo dài cuộc trò chuyện. Chúng ta gộp tất cả các tin nhắn này và gửi cho Claude. Và ở bên trong, có lẽ Claude sẽ hơi bực mình một chút khi nhìn thấy tin nhắn đầu tiên đó, bởi vì nó sẽ thầm nghĩ — tất nhiên thực tế không hẳn diễn ra như vậy, nhưng ta có thể hình dung đó là những gì xảy ra phía sau hậu trường — Claude sẽ nhìn tin nhắn đầu tiên và tự nhủ: "Mình vừa mới thấy tin nhắn này xong. Mình vừa bỏ bao nhiêu công sức để xử lý nó, rồi lại ném hết đống tính toán đó đi." Và Claude sẽ nghĩ: "Ước gì mình có thể tái sử dụng toàn bộ công việc mà mình vừa làm cách đây 10 giây rồi vứt bỏ đó." Nếu Claude lưu lại phần việc mà nó vừa vứt đi chỉ vài giây trước, có lẽ nó đã có thể gửi phản hồi lại cho chúng ta nhanh hơn rất nhiều vì không phải lặp lại toàn bộ công việc đó nữa.

**[02:25]** Vậy sau khi đã thấy rõ vấn đề này, hãy cùng nghĩ xem có những cách nào để giải quyết nó. Đây là một hướng xử lý khả dĩ. Có thể mỗi khi chúng ta gửi một yêu cầu ban đầu đến Claude và Claude thực hiện toàn bộ phần xử lý ban đầu trên user message gửi vào, thay vì lấy kết quả phân tích đó rồi ném vào sọt rác, chúng ta có thể cache toàn bộ phần việc đó hoặc đưa nó vào một kho lưu trữ dữ liệu tạm thời. Sau đó, nếu chúng ta gửi một yêu cầu tiếp theo và có kèm chính xác cùng user message đầu vào đó, Claude có thể tìm vào cache của mình và nói: "Khoan đã, mình vừa thấy chính xác tin nhắn này lúc nãy, và mình đã lưu lại toàn bộ kết quả phân tích xoay quanh tin nhắn đó rồi." Nhờ vậy, thay vì phải phân tích lại tin nhắn đó một lần nữa, nó có thể tái sử dụng toàn bộ công việc đã làm trước đó.

**[03:13]** Và hy vọng điều này sẽ giúp đẩy nhanh đáng kể quá trình sinh văn bản đầu ra, bởi vì một lần nữa, chúng ta đang tái sử dụng lại phần công việc đã làm sẵn trước đó. Ý tưởng lưu giữ kết quả xử lý từ một yêu cầu để dùng lại về sau chính là cốt lõi của prompt caching. Chúng ta sẽ quay lại ngay sau đây để đi sâu vào một số chi tiết triển khai của prompt caching và thực sự hiểu cách Anthropic xây dựng tính năng này.
