# 8.5 — Prompt caching

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287772
- **Bản tiếng Anh gốc:** [`05-prompt-caching.en.md`](./05-prompt-caching.en.md)

---

Prompt caching là tính năng giúp tăng tốc phản hồi của Claude và giảm chi phí sinh văn bản bằng cách tái sử dụng kết quả tính toán từ các request trước đó. Thay vì loại bỏ toàn bộ công việc xử lý sau mỗi request, Claude có thể lưu lại và dùng lại khi bạn gửi tiếp nội dung tương tự.

## Cách Claude xử lý request thông thường

Để hiểu về prompt caching, trước tiên hãy xem điều gì xảy ra trong một request thông thường khi chưa bật tính năng caching.

Khi bạn gửi một tin nhắn cho Claude, nó không bắt đầu sinh phản hồi ngay lập tức. Thay vào đó, Claude thực hiện một lượng lớn công việc tiền xử lý trên dữ liệu đầu vào của bạn:

- Tách prompt thành các token nhỏ hơn

- Tạo các embedding cho từng token

- Bổ sung ngữ cảnh dựa trên văn bản xung quanh

- Sau đó mới thực sự sinh ra văn bản đầu ra

Sau khi gửi phản hồi cho bạn, Claude sẽ loại bỏ toàn bộ kết quả tính toán này — quá trình tokenization, các embedding và phần phân tích ngữ cảnh đều bị bỏ đi.

## Vấn đề khi loại bỏ kết quả xử lý

Cách làm này trở nên kém hiệu quả khi bạn gửi các request tiếp theo có chứa cùng nội dung đó. Ví dụ, trong một cuộc hội thoại mà bạn yêu cầu Claude tinh chỉnh bản tóm tắt của cùng một đoạn văn bản dài:

Claude phải lặp lại toàn bộ quá trình tiền xử lý y hệt trên nội dung mà nó vừa phân tích cách đó ít phút. Giống như Claude có thể tự nhủ: "Mình vừa xử lý tin nhắn đó xong rồi lại bỏ hết công sức đi — đáng lẽ mình đã có thể dùng lại nó!"

## Cách prompt caching giải quyết vấn đề này

Prompt caching thay đổi quy trình này bằng cách lưu lại kết quả tiền xử lý thay vì bỏ đi:

Khi bạn gửi một request ban đầu, Claude thực hiện mọi bước tiền xử lý như bình thường nhưng lưu kết quả vào cache (bộ nhớ đệm) thay vì vứt bỏ. Cache hoạt động như một bảng tra cứu với nguyên tắc: "Nếu gặp lại tin nhắn này lần nữa, mình sẽ dùng lại phần việc đã làm trước đó."

## Lợi ích chính và các giới hạn

Prompt caching mang lại nhiều lợi ích:

- Phản hồi nhanh hơn: Các request sử dụng nội dung đã được cache sẽ thực thi nhanh hơn

- Chi phí thấp hơn: Bạn trả ít phí hơn cho các phần được cache trong request

- Tối ưu hóa tự động: Request đầu tiên ghi dữ liệu vào cache, các request tiếp theo đọc lại từ đó

Tuy nhiên, có một số giới hạn quan trọng bạn cần lưu ý:

- Thời gian tồn tại của cache: Nội dung được cache chỉ tồn tại trong một giờ

- Trường hợp sử dụng hạn chế: Chỉ mang lại lợi ích khi bạn gửi lặp đi lặp lại cùng một nội dung

- Yêu cầu tần suất cao: Hiệu quả nhất khi cùng một nội dung xuất hiện với tần suất cực kỳ thường xuyên trong các request của bạn

Prompt caching phát huy hiệu quả cao nhất trong các kịch bản như quy trình phân tích tài liệu — nơi bạn đặt nhiều câu hỏi về cùng một tài liệu lớn — hoặc các tác vụ chỉnh sửa lặp đi lặp lại trong đó phần nội dung nền giữ nguyên còn bạn chỉ tinh chỉnh một vài khía cạnh cụ thể.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tính năng tiếp theo mà chúng ta sẽ tập trung tìm hiểu là prompt caching. Prompt caching được dùng để tăng tốc phản hồi của Claude và giảm chi phí sinh văn bản. Để giúp bạn hiểu cách prompt caching hoạt động, chúng ta sẽ cùng xem bên trong Claude diễn ra điều gì trong một request thông thường khi hoàn toàn chưa bật prompt caching. Một lần nữa, đây chỉ là một request bình thường. Chúng ta đã nói sơ qua về toàn bộ luồng của một request bình thường trước đây rồi. Nhưng đừng lo, lần này tôi sẽ bổ sung thêm một chút chi tiết về những gì diễn ra bên trong chính Claude. Như thường lệ, mọi thứ bắt đầu khi chúng ta gửi một tin nhắn tới Claude. Và khi Claude nhận được tin nhắn này, trước khi thực sự sinh ra bất kỳ văn bản đầu ra nào, nó phải thực hiện một khối lượng công việc khổng lồ trên tin nhắn đầu vào đó.

**[00:41]** Nói cách khác, Claude sẽ tạo ra rất nhiều cấu trúc dữ liệu nội bộ và thực hiện vô số phép tính chỉ riêng trên văn bản đầu vào. Sau đó, nó mới sinh ra văn bản đầu ra dựa trên toàn bộ phần việc đã làm trước đó, rồi gửi phản hồi lại cho chúng ta dưới dạng một assistant message (tin nhắn từ trợ lý). Sau khi phản hồi được gửi đi, Claude sẽ lấy văn bản đầu ra cùng kết quả của tất cả những phép tính trước đó trên tin nhắn đầu vào và ném tất cả vào thùng rác. Mọi thứ biến mất hoàn toàn, toàn bộ công sức đó coi như tan thành mây khói. Sau khi hoàn tất việc dọn dẹp đó, Claude tuyên bố với thế giới rằng tôi đã sẵn sàng xử lý request tiếp theo. Bây giờ, hãy thử tưởng tượng rằng sau khi gửi request ban đầu này, chúng ta gửi tiếp một request nữa. Trong request tiếp theo này, giả sử chúng ta đang tiếp tục cuộc hội thoại đó. Vì vậy, chúng ta sẽ đính kèm một danh sách các tin nhắn. Tin nhắn đầu tiên chính là tin nhắn y hệt mà chúng ta vừa gửi cách đó ít phút, tiếp theo là phản hồi assistant message mà chúng ta nhận được, và sau đó là một user message (tin nhắn từ người dùng) mới để tiếp tục cuộc trò chuyện. Vậy là chúng ta sẽ gửi toàn bộ những

**[01:45]** tin nhắn này vào Claude. Và bên trong, có lẽ Claude sẽ hơi bực một chút khi nhìn thấy tin nhắn đầu tiên đó. Bởi vì Claude sẽ thấy tin nhắn đầu tiên và tự nhủ — tất nhiên thực tế không hẳn diễn ra đúng như vậy, chúng ta chỉ hình dung đây là những gì xảy ra phía sau hậu trường — Claude sẽ nhìn thấy tin nhắn đầu tiên và nói: mình vừa mới thấy tin nhắn này xong. Mình vừa tốn bao nhiêu công sức để xử lý nó. Rồi mình lại vứt bỏ hết toàn bộ các phép tính đó. Và Claude sẽ nghĩ thầm: ước gì mình có thể dùng lại toàn bộ công việc mà mình vừa làm cách đây 10 giây rồi lỡ vứt đi mất. Nếu Claude lưu lại phần việc vừa vứt đi đó, có lẽ nó đã có thể gửi phản hồi lại cho chúng ta nhanh hơn nhiều vì không phải lặp lại toàn bộ công việc kia nữa. Vậy là sau khi thấy rõ vấn đề này, hãy cùng nghĩ xem có cách nào để giải quyết không. Đây là một hướng khả thi để xử lý vấn đề đó. Có lẽ chúng ta có thể quy định rằng mỗi khi gửi một request ban đầu tới Claude và Claude hoàn thành toàn bộ phần xử lý ban đầu trên user message gửi vào, thay vì đem kết quả phân tích đó vứt vào thùng rác, chúng ta có thể cache

**[02:49]** toàn bộ phần việc đó hoặc lưu nó vào một vùng lưu trữ dữ liệu tạm thời nào đó. Sau đó, nếu chúng ta gửi một request tiếp theo có chứa chính xác cùng user message đầu vào đó, Claude có thể tìm vào cache của mình và nói: này, mình vừa thấy đúng tin nhắn này cách đây một lúc và mình đã lưu lại toàn bộ kết quả phân tích xoay quanh tin nhắn đó rồi. Thế nên thay vì phải phân tích lại tin nhắn từ đầu, nó có thể dùng lại toàn bộ phần việc đã làm trước đó. Và hy vọng rằng điều này sẽ đẩy nhanh đáng kể quá trình sinh văn bản đầu ra vì một lần nữa, chúng ta đang tái sử dụng phần việc đã thực hiện sẵn. Ý tưởng lưu lại một phần công việc từ request để dùng lại về sau chính là cốt lõi của prompt caching. Vậy hãy quay lại ngay sau đây để chúng ta đi sâu vào một số chi tiết triển khai của prompt caching và thực sự hiểu cách Claude hiện thực hóa tính năng này.
