# 1.4 — Sử dụng subagent hiệu quả

- **Khóa học:** Giới thiệu về subagent · **Chương 1:** Giới thiệu về subagent
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-subagents/using-subagents-effectively
- **Bản tiếng Anh gốc:** [`04-using-subagents-effectively.en.md`](./04-using-subagents-effectively.en.md)

---

Bạn đã biết cách tạo subagent và thiết kế chúng cho tốt. Giờ câu hỏi đặt ra là:
khi nào chúng thực sự hữu ích, và khi nào chúng gây cản trở? Sự khác biệt
quy về một điều duy nhất — liệu quá trình xử lý trung gian có quan trọng đối với
luồng chính của bạn hay không.

## Khi nào subagent phát huy thế mạnh

Subagent hoạt động tốt nhất khi quá trình tìm hiểu tách biệt với quá trình thực thi. Nếu mỗi bước trong một tác vụ phụ thuộc vào những gì bước trước vừa phát hiện, bạn nên giữ công việc đó ở luồng chính. Nhưng nếu bạn chỉ cần câu trả lời mà không cần bận tâm đến hành trình tìm ra nó, hãy giao việc đó cho subagent.

Subagent đặc biệt hiệu quả với những tác vụ mà:

- Bạn chỉ cần kết quả, không cần tường thuật chi tiết từng bước tìm ra nó

- Quá trình tìm hiểu sẽ làm rối context của luồng chính

- Tác vụ cần một góc nhìn mới hoặc một system prompt tùy chỉnh

## Tác vụ nghiên cứu

Nghiên cứu là trường hợp sử dụng kinh điển của subagent. Hãy thử hình dung việc tìm hiểu cách xác thực hoạt động trong một codebase lạ. Luồng chính của bạn cần biết JWT được xác thực *ở đâu*, nhưng không cần phải xem từng file đã được tìm kiếm trong suốt quá trình đó.

Một research subagent có thể đọc hàng chục file, lần theo các lời gọi hàm và khám phá nhiều nhánh code khác nhau. Toàn bộ quá trình tìm hiểu đó nằm gọn trong context của subagent. Luồng chính của bạn nhận về một bản tóm tắt gọn gàng như sau:

```
JWT validation happens in middleware/auth.js line 42,
called from the Express router in route/api.js

```

Subagent đã gánh vác phần việc nặng nhọc. Luồng chính của bạn nhận được chính xác những gì cần thiết để đi tiếp.

## Code review

Claude review code hiệu quả hơn khi đoạn code đó được trình bày như do người khác viết. Nếu bạn xây dựng một tính năng qua nhiều lượt trao đổi ở luồng chính, việc yêu cầu chính luồng đó review lại thường cho ra phản hồi thiếu sắc bén. Vì Claude đã tham gia tạo ra đoạn code đó nên nó khó nhìn nhận lại với một góc nhìn mới mẻ.

Một reviewer subagent sẽ xem xét các thay đổi trong một context tách biệt. Nó chạy `git diff`, đọc các file đã chỉnh sửa và áp dụng bộ tiêu chí review chuyên biệt mà không bị ảnh hưởng bởi lịch sử cách đoạn code đó được viết ra. Sự tách biệt này cũng cho phép bạn đưa các tiêu chuẩn review riêng của dự án vào system prompt của subagent, đảm bảo tiêu chí review nhất quán trong toàn đội ngũ.

## System prompt tùy chỉnh

System prompt mặc định của Claude Code nhấn mạnh vào câu trả lời ngắn gọn, tập trung vào code. Điều này rất hiệu quả cho việc lập trình, nhưng không phù hợp với mọi tác vụ.

Dưới đây là hai trường hợp mà một system prompt tùy chỉnh giúp subagent thực sự làm tốt hơn luồng chính:

- **Copywriting subagent** — Cung cấp cho nó hướng dẫn về giọng văn, đối tượng độc giả và phong cách. Prompt mặc định của Claude Code có xu hướng viết theo kiểu kỹ thuật ngắn gọn, điều mà bạn chắc chắn không muốn dùng cho một trang landing page hay chiến dịch email. Một copywriting subagent có thể có những chỉ dẫn hoàn toàn khác về giọng điệu và cấu trúc.

- **Styling subagent** — Chỉ dẫn trong system prompt của nó phải đọc các file design system trước, để nó nắm rõ các biến màu sắc, quy ước khoảng cách và pattern của các component trước khi bắt đầu viết bất kỳ dòng CSS nào.

## Khi nào subagent gây phản tác dụng

Chi phí phát sinh khi khởi chạy một subagent — ẩn quá trình làm việc khỏi luồng chính và nén các phát hiện của nó thành một bản tóm tắt — chỉ thực sự hợp lý khi subagent làm được điều mà luồng chính không thể. Có ba anti-pattern phổ biến mà bạn cần tránh.

### Tự nhận là chuyên gia

Những subagent tự nhận có chuyên môn sâu hiếm khi giúp ích. Các prompt kiểu "you are a Python expert" hay "you are a Kubernetes specialist" không mang lại giá trị gia tăng nào vì Claude vốn đã có sẵn kiến thức đó. Chẳng có điều gì một subagent gắn mác chuyên gia làm được mà luồng chính của bạn không thể làm trực tiếp.

### Pipeline tuần tự

Các pipeline gồm nhiều subagent chạy nối tiếp thường gây ra vấn đề. Hãy xét một quy trình ba agent: một để tái hiện lỗi, một để debug, và một để sửa lỗi. Pipeline chỉ hiệu quả khi các tác vụ thực sự độc lập với nhau. Chúng thất bại khi mỗi bước phụ thuộc vào những phát hiện từ bước trước — và việc sửa lỗi hầu như lúc nào cũng như vậy. Thông tin sẽ bị rơi rớt trong quá trình chuyển giao giữa các agent.

### Subagent chạy test

Các subagent chuyên chạy test thường che giấu những thông tin bạn đang cần. Khi test thất bại, bạn muốn xem toàn bộ output để chẩn đoán vấn đề. Một subagent chỉ trả về "tests failed" sẽ buộc bạn phải viết thêm các script debug khác để lấy những chi tiết vốn đã hiển thị rõ ràng nếu chạy trực tiếp. Thực tế kiểm thử cho thấy mô hình test runner cho hiệu quả kém nhất trong tất cả các cấu hình.

## Quy tắc ra quyết định

Khi cân nhắc có nên dùng subagent hay không, hãy tự hỏi một câu: **quá trình xử lý trung gian có quan trọng không?**

Nếu câu trả lời là không — bạn chỉ cần kết quả cuối cùng — hãy giao cho subagent. Nếu câu trả lời là có — bạn cần theo dõi và phản ứng với những gì đang diễn ra trong quá trình thực hiện — hãy giữ nó ở luồng chính.

Nên dùng subagent cho:

- Nghiên cứu và tìm hiểu

- Code review

- Các tác vụ cần system prompt tùy chỉnh

Tránh dùng subagent cho:

- Các vai diễn "chuyên gia" không bổ sung năng lực thực sự nào

- Pipeline nhiều bước mà mỗi bước phụ thuộc vào bước trước

- Chạy test khi bạn cần toàn bộ output để debug

---

## Phụ đề / Lời giảng Video

Bạn đã biết cách tạo subagent và thiết kế chúng cho tốt. Giờ hãy cùng tìm hiểu khi nào chúng thực sự giúp ích và khi nào chúng gây cản trở.

Nói một cách đơn giản, sự khác biệt nằm ở việc quá trình xử lý trung gian có quan trọng với luồng chính của bạn hay không. Khi việc tìm hiểu tách biệt với việc thực thi, subagent phát huy rất tốt. Còn khi mỗi bước phụ thuộc vào phát hiện của bước trước, thông tin sẽ bị thất lạc trong quá trình chuyển giao.

Subagent rất mạnh ở các tác vụ nghiên cứu, nơi bạn chỉ cần câu trả lời chứ không cần xem cả hành trình tìm kiếm. Hãy hình dung bạn cần tìm hiểu cách xác thực hoạt động trong một codebase lạ. Luồng chính có thể cần biết JWT được xác thực ở đâu, nhưng không cần xem từng file đã được tìm qua. Một research subagent có thể đọc hàng chục file, lần theo các lời gọi hàm và dò xét nhiều nhánh code khác nhau. Toàn bộ quá trình tìm hiểu đó nằm lại trong context của subagent. Luồng chính của bạn sẽ nhận được câu trả lời kiểu như "Việc xác thực JWT diễn ra tại middleware/auth.js dòng 42, được gọi từ Express router và routes/api.js," hoặc đại loại vậy.

Việc review code đạt hiệu quả cao hơn khi đoạn code được nhìn nhận như do người khác viết. Nếu bạn xây dựng một tính năng qua nhiều lượt trao đổi trên luồng chính, rồi nhờ chính luồng đó review lại thì phản hồi thường không tốt lắm. Vì Claude đã tham gia tạo ra nó nên khó nhìn nhận lại với đôi mắt mới mẻ. Một reviewer subagent sẽ xem các thay đổi trong một context riêng biệt. Nó chạy git diff, đọc các file đã sửa và áp dụng các tiêu chí review chuyên biệt mà không bị vướng bận bởi lịch sử quá trình viết code. Sự tách biệt này cũng cho phép bạn đưa các tiêu chuẩn review riêng của dự án vào system prompt của subagent, giúp đảm bảo tiêu chí review đồng nhất cho cả team.

System prompt mặc định của Claude Code chú trọng vào các phản hồi ngắn gọn, tập trung vào code. Điều này rất hiệu quả cho việc code, nhưng không phải cho mọi thứ. Vì vậy, hãy chạy một copywriting subagent với các hướng dẫn về giọng văn, đối tượng mục tiêu và phong cách. Nó sẽ tạo ra nội dung marketing tốt hơn so với luồng chính. Prompt mặc định của Claude Code có xu hướng viết ngắn gọn mang tính kỹ thuật, thứ mà bạn chắc chắn không muốn dùng cho landing page hay chiến dịch email, trừ khi bạn muốn làm khách hàng ngủ gật. Một copywriting subagent có thể có những hướng dẫn hoàn toàn khác về giọng điệu và cấu trúc.

Một styling subagent được @mention tới các file design system của bạn sẽ áp dụng các CSS pattern nhất quán. Khi subagent chạy, các file đó tự động được nạp vào context, nhờ vậy nó nắm được các biến màu sắc, quy ước khoảng cách và component pattern của bạn ngay cả trước khi bắt đầu viết bất kỳ đoạn CSS nào.

Những subagent tự nhận là chuyên gia hiếm khi mang lại lợi ích. Các prompt như "you are a Python expert" hay "you are a Kubernetes specialist" không thêm giá trị gì vì Claude đã có sẵn kiến thức đó rồi. Chi phí phát sinh từ việc khởi chạy subagent, mất khả năng theo dõi trực tiếp công việc của nó và phải nén kết quả thành một bản tóm tắt chỉ có ý nghĩa khi subagent làm được điều mà luồng chính không làm được — chẳng hạn như áp dụng một system prompt tùy chỉnh hoặc cô lập quá trình tìm hiểu.

Các pipeline subagent tuần tự thường tạo ra rắc rối. Hãy thử nghĩ đến một luồng ba agent: một để tái hiện bug, một để debug và một để sửa bug. Pipeline chỉ hoạt động tốt khi các tác vụ thực sự độc lập. Chúng sẽ thất bại khi mỗi bước đều phụ thuộc vào những phát hiện của bước trước đó.

Các subagent chạy test thường giấu đi những thông tin bạn cần. Khi test lỗi, bạn muốn thấy toàn bộ output để chẩn đoán nguyên nhân. Một subagent chỉ trả về "tests failed" sẽ buộc bạn phải tạo thêm các script debug khác để lấy những chi tiết vốn đã hiển thị rõ nếu xem output trực tiếp. Thử nghiệm thực tế cho thấy mô hình test-runner có hiệu quả kém nhất trong tất cả các cấu hình.

Xuyên suốt loạt bài này, chúng ta đã tìm hiểu cách các subagent hoạt động như những luồng tách biệt chỉ trả về bản tóm tắt, cách tạo chúng bằng lệnh /agents, và cách thiết kế chúng với đầu ra có cấu trúc cùng phần mô tả cụ thể. Hãy dùng chúng cho việc nghiên cứu, rà soát (review) và các tác vụ cần system prompt tùy chỉnh. Tuy nhiên, hãy tránh dùng chúng cho các tuyên bố mang tính chuyên gia, pipeline nhiều bước và trình chạy kiểm thử (test runner).

Câu hỏi then chốt: quá trình xử lý trung gian có quan trọng không? Nếu không, hãy ủy quyền việc đó.
