# 3.1 — Viết yêu cầu để Claude có thể xử lý

- **Khóa học:** Giới thiệu về Claude Tag · **Chương 3:** Thực hiện tốt một tác vụ
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with
- **Bản tiếng Anh gốc:** [`01-write-a-request-claude-can-work-with.en.md`](./01-write-a-request-claude-can-work-with.en.md)

---

Giờ đây bạn đã thấy Claude có thể tự động phản hồi, chạy công việc theo lịch trình và tiếp tục xử lý khi bạn vắng mặt — nghĩa là bạn có thể giao cho Claude những công việc lớn hơn thay vì chỉ một câu hỏi đơn lẻ. Loại công việc đó sẽ hiệu quả hơn với một cách hướng dẫn khác so với một yêu cầu hỏi đáp một lần.

Khi bạn giao cho Claude một tác vụ hoặc một đầu việc phụ trách thay vì chỉ một câu hỏi, hãy nghĩ xem Claude cần gì để hiểu công việc đủ rõ: khi nào cần tham gia, khi nào được coi là hoàn thành và cách đưa ra quyết định khi bạn không có mặt. Bài học này sẽ hướng dẫn bạn cách chọn công việc, viết yêu cầu đó và những điều cần kỳ vọng trong lúc Claude thực hiện.

## Bước 1: Chọn công việc

Trước khi viết, hãy nghĩ kỹ về điều bạn muốn, những gì Claude có thể truy cập và cách bạn biết được liệu kết quả có đạt yêu cầu hay không.

- **Chuyển từ tư duy từng bước sang tư duy theo kết quả:** Hãy hình dung bạn đang giao việc cho một người hiểu rõ toàn bộ workspace của bạn. Bạn sẽ nhờ họ tổng hợp hoặc tìm ra điều gì?

- **Xem xét các dữ liệu đầu vào mà tác vụ cần và đảm bảo Claude có thể tiếp cận chúng:** Claude có quyền truy cập vào các công cụ, tệp tin và thread mà công việc phụ thuộc vào không? Nếu không chắc chắn, hãy hỏi `@Claude what can you access from this channel?` Nếu Claude chưa có những gì cần thiết, hãy chuyển tác vụ sang một channel có đủ quyền truy cập hoặc nhờ quản trị viên kết nối công cụ đó ([bài 5](/courses/introduction-to-claude-tag/pick-the-right-place-for-the-work)).

- **Cân nhắc xem ai có thể nhìn thấy công việc này:** Kiểm tra xem channel hiện tại có phù hợp không. Những công việc nhạy cảm nên được thực hiện trong private channel ([bài 4](/courses/introduction-to-claude-tag/claude-in-a-private-channel)).

## Bước 2: Viết yêu cầu

- **Nêu rõ mục tiêu, sau đó mới đến quy trình quan trọng:** Cho biết bạn đang cố gắng đạt được điều gì, tại sao, kết quả tốt trông như thế nào và nó sẽ được dùng ở đâu. Bổ sung các bước hoặc ràng buộc mà bạn quan tâm; với những phần còn lại, việc hiểu rõ mục đích sẽ giúp Claude tự đưa ra lựa chọn hợp lý cho những chi tiết bạn chưa nêu cụ thể.

- **Chỉ rõ các đầu vào bạn muốn Claude sử dụng cho tác vụ:** Claude có thể đọc nội dung trong channel, tìm kiếm trên toàn workspace và sử dụng các kết nối hoặc tệp đính kèm của channel đó. Nếu bạn có một ví dụ về kết quả tốt, hãy gắn link, dán trực tiếp hoặc chỉ cho Claude nơi tìm thấy nó.

- **Tích hợp sẵn cách kiểm tra kết quả của Claude:** Khi bạn đã hình dung ra thế nào là thành công, làm sao bạn biết Claude đã làm đúng? Hãy nghĩ cách yêu cầu Claude tự xác minh công việc, chẳng hạn như cung cấp tiêu chí đánh giá (rubric) cho một kết quả tốt, gắn link nguồn trích dẫn, hoặc tách bạch giữa thông tin đã kiểm chứng và thông tin suy luận.

- **Cho Claude biết cần ưu tiên điều gì:** Nêu rõ những yếu tố bạn coi trọng trong một câu trả lời tốt. Hãy cân nhắc các khía cạnh như đối tượng đọc, mức độ trau chuốt, những điều cần tránh hoặc những quyết định nào cần hỏi lại bạn. Khi Claude gặp phải tình huống lựa chọn ngoài dự kiến, những chỉ dẫn này sẽ giúp định hướng phán đoán của nó.

- **Nêu rõ định dạng kết quả mong muốn:** Một câu trả lời ngắn phù hợp để đăng trực tiếp trong thread hoặc channel. Nếu mọi người sẽ mở ra xem, quay lại tham khảo hoặc chia sẻ tiếp, hãy yêu cầu tạo một trang (page). Claude sẽ xuất bản dashboard, báo cáo hoặc prototype lên claude.ai rồi đăng link; cả channel đều có thể mở xem và các yêu cầu tiếp theo trong thread sẽ cập nhật ngay trên chính đường link đó.

Với một số tác vụ, bạn có thể muốn viết yêu cầu theo cách khác:

- **Đối với các tác vụ lớn, phức tạp cần lập kế hoạch,** hãy yêu cầu Claude đề xuất dàn ý kế hoạch trước để bạn thống nhất hướng tiếp cận trước khi bắt đầu.

- **Khi công việc mang tính thăm dò hoặc còn mơ hồ,** hãy nói rõ điều đó. Đưa cho Claude câu hỏi và lý do tại sao nó quan trọng, sau đó chừa không gian để Claude đề xuất một vài hướng đi trước khi quyết định cách thực thi.

- **Đối với công việc chủ động hoặc chạy theo lịch trình,** hãy nói rõ phần nào Claude tự chủ và phần nào do bạn quyết định. Một cách để làm điều này là [đặt mục tiêu kim chỉ nam](https://claude.com/blog/building-effective-human-agent-teams): một thành viên đăng một mục tiêu tham vọng, có thể đo lường vào channel mà Claude có quyền đọc rồi ghim tin nhắn đó lại. Sau đó, Claude trong channel đó có thể tự đề xuất các đầu việc hướng tới mục tiêu này.

Để tìm hiểu cách thiết lập và vận hành một đội ngũ người–agent, hãy xem khóa học [Building Effective Human-Agent Teams](/courses/building-effective-human-agent-teams). Ví dụps://claude.com/docs/claude-tag/users/use-cases).

Yêu cầu này đã bỏ sót điều gì?

Mỗi tình huống sẽ hiển thị một yêu cầu, phản hồi của Claude và điểm mà kết quả chưa đạt. Hãy chọn phần mô tả yêu cầu (brief) lẽ ra có thể thay đổi kết quả đó.

Tình huống 1 / 3

Y
@Claude hãy so sánh ba nhà cung cấp status-page trong thread này. Sử dụng các tệp PDF báo giá mà Sam đã đăng và trình bày theo bố cục của bảng so sánh CDN năm ngoái. Gắn link nguồn cho mọi số liệu và đăng tại đây để tôi mang vào buổi review.

ClaudeĐây là bảng so sánh theo bố cục năm ngoái, mọi số liệu đều đã được gắn link nguồn. Cả ba đều là những lựa chọn tốt tùy theo mức độ ưu tiên của bạn.
status-page-vendors · bảng so sánh

Điểm Claude làm chưa tớiBảng so sánh chính xác và trình bày rõ ràng, nhưng lại không đề xuất chọn nhà cung cấp nào. Cả nhóm vẫn phải tự bàn xem nên chọn bên nào trước thứ Sáu.

Phần còn thiếu:Mục đích sử dụngNơi cần tìm và ví dụ mẫuCách kiểm tra kết quảĐịnh dạng kết quả trả về

Tình huống tiếp theo

## Bước 3: Để Claude làm việc

Claude sẽ thả reaction vào tin nhắn của bạn và đăng một ghi chú ngắn báo rằng nó đã bắt đầu. Nó vẫn tiếp tục làm việc ngay cả khi không có bạn, và nếu bạn đang làm việc trong một channel, bất kỳ ai ở đó cũng có thể tham gia bổ sung ngữ cảnh hoặc điều chỉnh kế hoạch của Claude. Mọi thứ đều nằm gọn trong thread, nên ai cũng có thể tiếp nối công việc từ chỗ bạn đang làm.

Bạn sẽ thấy:

- Danh sách kiểm tra tiến độ (checklist) được chỉnh sửa tại chỗ: Với tác vụ dài hơn, Claude sẽ dùng [một tin nhắn duy nhất và cập nhật dần trong lúc làm việc](https://claude.com/docs/claude-tag/concepts/how-it-works#how-the-checklist-updates). Các lần chỉnh sửa này không gửi thông báo, vì vậy hãy kiểm tra những mục đã được đánh dấu hoàn thành kể từ lần xem trước, hoặc nêu trong yêu cầu rằng bạn muốn nhận tin nhắn tại các điểm quyết định lớn để Claude đăng thông báo riêng vào thread.

- Một phản hồi mới khi Claude cần bạn hoặc đã có kết quả: Đó có thể là một câu hỏi, một vấn đề Claude không thể tự giải quyết, hoặc công việc đã hoàn thành. Hãy trả lời các câu hỏi của Claude ngay trong thread.

- Im lặng thường có nghĩa là đang làm việc: Nếu công việc bị tắc nghẽn, Claude thường sẽ phản hồi báo lại thay vì im lặng hoàn toàn.

Việc chỉnh sửa tin nhắn bạn đã gửi có thể không làm thay đổi hành động của Claude; thay vào đó, hãy gửi một [phản hồi mới](https://claude.com/docs/claude-tag/concepts/how-it-works#reply-in-the-thread-to-steer). Mỗi tin nhắn cấp cao nhất (top-level message) sẽ bắt đầu một tác vụ mới cho Claude. Hãy giữ các tác vụ riêng biệt trong những thread khác nhau, nhưng lưu ý rằng các ghi chú cấp channel của Claude được áp dụng cho mọi thread trong channel đó.

Claude đang chuẩn bị được một nửa và bạn muốn nhận kết quả dưới dạng một tài liệu gắn link thay vì một tin nhắn dài. Hãy chọn nơi bạn sẽ nhắn bảo Claude.

#call-prep

Y
Bạn9:12@Claude chuẩn bị giúp tôi cho cuộc gọi gia hạn với Acme lúc 2 giờ chiều: các đầu việc còn mở, ba cuộc gọi gần nhất và lịch sử hỗ trợ. Đăng kết quả vào thread này.

Claude9:13

- ✓Đã lấy các đầu việc còn mở từ CRM

- ✓Đã tóm tắt ba cuộc gọi gần nhất

- ✱Đang bổ sung lịch sử hỗ trợ

- ○Đăng bản chuẩn bị vào thread này

Trả lời trong thread của tác vụbên dưới checklist của ClaudeChỉnh sửa tin nhắn gốc của bạnđổi “vào thread này” thành “dưới dạng tài liệu gắn link”Đăng một tin nhắn mới trong channel@Claude chuyển cái đó thành một tài liệu nhé

## Bước 4: Rà soát kết quả

Hãy rà soát kết quả của Claude trước khi sử dụng, và kiểm tra kỹ hơn khi mức độ quan trọng cao hơn. Một kết quả trả về trong thread sẽ không đi kèm sẵn các dashboard hay tài liệu mà bạn thường dùng để đối chiếu. Vì bạn đã tích hợp bước xác minh ngay trong yêu cầu, bạn có thể lần theo các đường link, tệp tin hoặc truy vấn mà Claude trích dẫn để xem nó đã đi đến câu trả lời bằng cách nào.

Nếu kết quả cần điều chỉnh, hãy xem Claude đã thực sự làm những gì bằng cách đọc checklist của nó. Nếu bạn phát hiện điểm cần sửa:

- Nếu Claude tìm nhầm chỗ hoặc không thể truy cập đúng nơi cần thiết, hãy chuyển tác vụ sang một channel có công cụ đó hoặc nhờ quản trị viên kết nối nó.

- Nếu kết quả của Claude chưa đầy đủ, hãy hỏi xem nó đã tìm kiếm ở những nguồn hoặc channel nào. Có thể nó đã bị chặn quyền truy cập vào một số nguồn bạn muốn dùng, hoặc đã dừng tác vụ sớm.

- Nếu yêu cầu của bạn chưa rõ ràng, hãy trả lời và viết lại yêu cầu đó. Bao gồm điều bạn muốn, định dạng kết quả, những gì cần ưu tiên và nơi cần tìm.

- Nếu Claude bỏ sót một quy chuẩn mà nhóm bạn tuân theo, bao gồm cả cách bạn kiểm tra công việc, hãy lưu quy chuẩn đó vào bộ nhớ (memory) để mọi người trong channel đều được hưởng lợi về sau ([bài 6](/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)).

> Nếu gặp các lỗi khác, hãy truy cập [trang khắc phục sự cố](https://claude.com/docs/claude-tag/users/troubleshooting) hoặc liên hệ quản trị viên của bạn. [`@Claude !help`](https://claude.com/docs/claude-tag/users/commands#see-the-commands-available-to-you) sẽ liệt kê các lệnh bạn có thể gửi trong một thread.

## Thực hành

### Thực hiện một tác vụ thực tế qua cả bốn bước

Trong workspace của bạn · 15 phút

- Chọn một tác vụ và xác nhận Claude có thể tiếp cận những gì nó cần: `@Claude what c

---

### Bài tập tương tác
- **Bài tập 1:** {"aria": "- group \"Bài tập tương tác\":\n  - text: Yêu cầu đã bỏ sót điều gì? · Mỗi tình huống hiển thị một yêu cầu, câu trả lời của Claude và điểm mà kết quả chưa đạt. Hãy chọn phần của bản mô tả yêu cầu (brief) đáng lẽ sẽ thay đổi kết quả đó. · Tình huống 1 / 3 · @Claude hãy so sánh ba nhà cung cấp trang trạng thái (status-page) trong thread này. Sử dụng các file PDF báo giá mà Sam đã đăng và trình bày theo bố cục bảng so sánh CDN năm ngoái. Gắn link nguồn cho mọi số liệu, rồi đăng tại đây để tôi mang vào buổi rà soát. · Claude Đây là bảng so sánh theo bố cục năm ngoái, mọi số liệu đều đã được gắn link nguồn. Cả ba đều là những lựa chọn tốt tùy thuộc vào mức độ ưu tiên của bạn. · status-page-vendors · bảng so sánh · Điểm Claude chưa đạt Bảng so sánh chính xác và trình bày rõ ràng, nhưng lại không đề xuất một lựa chọn nào. Nhóm vẫn phải tự tìm cách chốt nhà cung cấp trước thứ Sáu.\n  - 'group \"Tình huống 1: phần còn thiếu\"':\n    - text: \"Còn thiếu:\"\n    - button \"Mục đích sử dụng\" [ref=e61] [cursor=pointer] [offscreen]\n    - button \"Nơi cần tìm và ví dụ mẫu\" [ref=e62] [cursor=pointer] [offscreen]\n    - button \"Cách kiểm chứng\" [ref=e63] [cursor=pointer] [offscreen]\n    - button \"Định dạng kết quả trả về\" [ref=e64] [cursor=pointer] [offscreen]\n  - button \"Tình huống tiếp theo\" [disabled] [ref=e65] [cursor=pointer] [offscreen]", "index": 0, "text": "Yêu cầu đã bỏ sót điều gì?\nMỗi tình huống hiển thị một yêu cầu, câu trả lời của Claude và điểm mà kết quả chưa đạt. Hãy chọn phần của bản mô tả yêu cầu (brief) đáng lẽ sẽ thay đổi kết quả đó.\nTình huống 1 / 3\n@Claude hãy so sánh ba nhà cung cấp trang trạng thái (status-page) trong thread này. Sử dụng các file PDF báo giá mà Sam đã đăng và trình bày theo bố cục bảng so sánh CDN năm ngoái. Gắn link nguồn cho mọi số liệu, rồi đăng tại đây để tôi mang vào buổi rà soát.\nClaude Đây là bảng so sánh theo bố cục năm ngoái, mọi số liệu đều đã được gắn link nguồn. Cả ba đều là những lựa chọn tốt tùy thuộc vào mức độ ưu tiên của bạn.\nstatus-page-vendors · bảng so sánh\nĐiểm Claude chưa đạt Bảng so sánh chính xác và trình bày rõ ràng, nhưng lại không đề xuất một lựa chọn nào. Nhóm vẫn phải tự tìm cách chốt nhà cung cấp trước thứ Sáu.\nCòn thiếu: Mục đích sử dụng | Nơi cần tìm và ví dụ mẫu | Cách kiểm chứng | Định dạng kết quả trả về\nTình huống tiếp theo"}
- **Bài tập 2:** {"aria": "- group \"Bài tập tương tác\":\n  - text: \"Claude đang thực hiện dở phần chuẩn bị và bạn muốn nhận kết quả dưới dạng một tài liệu được gắn link thay vì một tin nhắn dài. Hãy chọn nơi bạn sẽ nhắn cho Claude. · #call-prep\"\n  - generic:\n    - text: \"Bạn 9:12 @Claude giúp tôi chuẩn bị cho cuộc gọi gia hạn hợp đồng với Acme lúc 2 giờ chiều: các đầu việc còn tồn đọng, ba cuộc gọi gần nhất và lịch sử hỗ trợ. Đăng kết quả ngay trong thread này nhé. · Claude 9:13\"\n    - listitem: Đã lấy các đầu việc còn tồn đọng từ CRM\n    - listitem: Đã tóm tắt ba cuộc gọi gần nhất\n    - listitem: Đang bổ sung lịch sử hỗ trợ\n    - listitem: Đăng phần chuẩn bị trong thread này\n  - group \"Bạn sẽ nhắn cho Claude ở đâu?\":\n    - button \"Trả lời trong thread của tác vụ ngay dưới danh sách kiểm tra của Claude\" [ref=e66] [cursor=pointer] [offscreen]\n    - button \"Chỉnh sửa tin nhắn gốc của bạn, đổi “trong thread này” thành “dưới dạng một tài liệu được gắn link”\" [ref=e67] [cursor=pointer] [offscreen]\n    - button \"Đăng một tin nhắn mới trong kênh @Claude chuyển phần đó thành tài liệu nhé\" [ref=e68] [cursor=pointer] [offscreen]", "index": 1, "text": "Claude đang thực hiện dở phần chuẩn bị và bạn muốn nhận kết quả dưới dạng một tài liệu được gắn link thay vì một tin nhắn dài. Hãy chọn nơi bạn sẽ nhắn cho Claude.\n#call-prep\nBạn 9:12 @Claude giúp tôi chuẩn bị cho cuộc gọi gia hạn hợp đồng với Acme lúc 2 giờ chiều: các đầu việc còn tồn đọng, ba cuộc gọi gần nhất và lịch sử hỗ trợ. Đăng kết quả ngay trong thread này nhé.\nClaude 9:13\nĐã lấy các đầu việc còn tồn đọng từ CRM\nĐã tóm tắt ba cuộc gọi gần nhất\nĐang bổ sung lịch sử hỗ trợ\nĐăng phần chuẩn bị trong thread này\nTrả lời trong thread của tác vụ ngay dưới danh sách kiểm tra của Claude | Chỉnh sửa tin nhắn gốc của bạn, đổi “trong thread này” thành “dưới dạng một tài liệu được gắn link” | Đăng một tin nhắn mới trong kênh @Claude chuyển phần đó thành tài liệu nhé"}
