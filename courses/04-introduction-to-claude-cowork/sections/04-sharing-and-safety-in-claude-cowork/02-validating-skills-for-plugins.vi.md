# 4.2 — Xác thực skill cho plugin

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 4:** Chia sẻ và an toàn trong Claude Cowork
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-claude-cowork/485949
- **Bản tiếng Anh gốc:** [`02-validating-skills-for-plugins.en.md`](./02-validating-skills-for-plugins.en.md)

---

## Những gì bạn sẽ học

*Thời lượng ước tính: 8 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích được eval là gì và vì sao nó quan trọng trước khi bạn chia sẻ hoặc tin cậy vào một skill

- Chạy một eval gọn nhẹ thông qua skill-creator

## Tại sao điều này quan trọng

Khi bạn xây dựng một skill hoặc đóng gói chúng thành một plugin, về cơ bản bạn đang tạo ra một sản phẩm nhỏ để người khác sử dụng. Và giống như bất kỳ thứ gì bạn gửi cho đồng nghiệp — một biểu mẫu, một mô hình bảng tính hay một danh sách kiểm tra — bạn đều nên chạy thử trước khi bàn giao.

Khi tự dùng skill do mình tạo ra, bạn biết cách xoay xở nếu có lỗi hoặc trục trặc. Bạn biết chính xác cần hỏi gì, đưa file nào và câu trả lời trông phải ra sao. Đồng đội của bạn thì không có những thông tin đó. Họ có thể diễn đạt yêu cầu hơi khác đi, cung cấp đầu vào khác một chút, hoặc gặp phải một edge case (trường hợp biên) — tình huống hiếm gặp nhưng có thật, chẳng hạn một yêu cầu nằm ngay sát ngoài phạm vi thiết kế của skill. Đó là lúc skill dễ vấp lỗi, còn người dùng thì chẳng hiểu vì sao.

Kiểm thử skill bằng eval (viết tắt của evaluation — đánh giá) là cách bạn phát hiện sớm những lỗi đó trước khi người khác gặp phải. Đừng để thuật ngữ này làm bạn e ngại. Một eval đơn giản chỉ là một lần chạy thử: bạn đưa vào một yêu cầu thực tế, xem kết quả trả về và nói cho Claude biết cần sửa gì. Không cần viết code, không cần script kiểm thử — chỉ cần đánh giá của chính bạn xem kết quả đã đủ tốt để tự tin sử dụng hay chưa.

## Cách hệ thống eval hoạt động

Khi bạn xây dựng skill bằng skill-creator — công cụ hỗ trợ tích hợp sẵn của Claude để tạo skill — nó sẽ dẫn dắt bạn thực hiện eval như một phần của quy trình. Dưới đây là cách quy trình đó diễn ra trên thực tế.

Skill-creator sẽ đề xuất từ hai prompt thực tế trở lên mà người dùng có thể nhập khi sử dụng skill của bạn. Với mỗi prompt, nó tạo ra một cặp kết quả đầu ra:

- Một kết quả khi Claude sử dụng skill của bạn

- Một kết quả khi Claude trả lời cùng prompt đó *mà không dùng* skill của bạn

Kết quả thứ hai đóng vai trò làm điểm đối chiếu. Nó giúp bạn đặt hai phiên bản cạnh nhau để thấy skill của bạn thực sự tạo ra khác biệt gì — không chỉ là "kết quả này ổn chưa", mà là "kết quả này có tốt hơn những gì Claude tự làm khi không có skill không".

Hãy xem xét từng cặp và góp ý bằng ngôn ngữ tự nhiên ngay trên trang đánh giá. Khi đọc từng cặp kết quả, thực chất bạn chỉ cần trả lời hai câu hỏi:

- Phiên bản có dùng skill có phải là bản tôi sẽ chọn dùng không? Nếu có, tuyệt vời — hãy ghi chú điều gì khiến nó tốt hơn để skill tiếp tục phát huy.

- Nếu không, nó đang thiếu hoặc lệch ở đâu? Hãy nêu thật cụ thể. Những nhận xét như "giọng văn quá trang trọng" hay "đã bỏ sót phần tóm tắt điều hành" giúp Claude biết phải sửa gì; còn "bản này chưa ổn lắm" thì không.

Sau khi bạn gửi phản hồi, Claude sẽ tự động chỉnh sửa skill dựa trên những gì bạn đã góp ý.

## Cải tiến lặp lại cho skill

Phản hồi của bạn chính là bản sửa lỗi. Ngay khi bạn gửi góp ý, Claude sẽ cập nhật skill — viết lại hướng dẫn, điều chỉnh ví dụ, siết chặt các yêu cầu — và bạn có thể chạy lại chính những prompt đó để xem thay đổi đã phát huy tác dụng chưa.

Mỗi lần chỉ nên thay đổi một thứ. Nếu vòng đầu tiên cho thấy skill vừa quá dài dòng *lại vừa* thiếu một mục, hãy chọn vấn đề quan trọng hơn để sửa trước, chạy lại, rồi quay lại đánh giá tiếp. Nhờ vậy bạn sẽ biết rõ thay đổi nào thực sự tạo ra hiệu quả. Nếu sau khi chỉnh sửa bạn vẫn chưa hài lòng với kết quả, hãy chạy lại lần nữa — đây là một vòng lặp, không phải cánh cổng chỉ qua một lần. Hầu hết skill đều sẵn sàng sau một hoặc hai vòng. Tiêu chuẩn để đưa một skill vào sử dụng — cho chính bạn hay cho đồng đội — không phải là đạt điểm eval tuyệt đối, mà là các trường hợp bạn quan tâm đạt kết quả tốt hơn rõ rệt so với mức cơ sở, đồng thời bạn đã nhận diện được những trường hợp skill chưa xử lý.

Còn nếu kết quả đã ổn ngay từ lần chạy đầu tiên? Vậy là xong. Eval không phải là thủ tục rườm rà bắt buộc phải vượt qua — nó tồn tại để giúp bạn yên tâm về chất lượng, không phải để làm màu.

## Thực hành ngay

Hãy thử đi qua một bài đánh giá eval mô phỏng dưới đây — gồm ba prompt, mỗi prompt đặt song song hai kết quả: có skill và không có skill.

Đọc một eval

Một eval chỉ đơn giản là hai kết quả đặt cạnh nhau, kèm theo vài quy tắc xác định thế nào là “đạt chuẩn”. **Nhiệm vụ của bạn là chọn ra bản mà bạn thực sự muốn gửi đi** — và nói cho Claude biết cần thay đổi điều gì.

**1** / 3

Trường hợp điển hình

### Tóm tắt cuộc họp đồng bộ định kỳ của nhóm

Prompt

Hãy viết bản tóm tắt cho buổi họp đồng bộ sản phẩm hôm nay. Ghi chú nằm trong `notes/2026-05-01-product-sync.md`.

Có skill✓✓✓✓4/4

Họp đồng bộ sản phẩm — tóm tắt

Các quyết định

- Triển khai luồng onboarding mới cho 10% người dùng đăng ký mới bắt đầu từ thứ Hai.\n- Tạm dừng việc thiết kế lại phần hướng dẫn trong ứng dụng cho đến sau khi ra mắt.

Việc cần làm

- Maya — hoàn thiện kế hoạch triển khai trước thứ Sáu, 09/05.\n- Devon — gắn đo lường tỷ lệ kích hoạt cho luồng mới trước thứ Tư, 07/05.\n- Priya — soạn bản nháp bài thông báo trước thứ Hai, 12/05.

Câu hỏi còn bỏ ngỏ

- *Chúng ta có cần bộ phận pháp chế phê duyệt nội dung văn bản mới trước khi mở rộng lên 10% không?*

Quy tắc nội bộ

- ✓Mở đầu bằng các quyết định\n- ✓Mỗi việc cần làm đều có người phụ trách và hạn chót\n- ✓Làm rõ các câu hỏi còn bỏ ngỏ\n- ✓Dưới 150 từ

Không có skill×××✓1/4

Tóm tắt họp đồng bộ sản phẩm

Sáng nay cả nhóm đã có buổi thảo luận hiệu quả về luồng onboarding mới. Sau khi xem xét các bản mẫu thiết kế mới nhất, cả nhóm thống nhất triển khai thử nghiệm cho 10% người dùng bắt đầu từ thứ Hai tới. Chủ đề thiết kế lại phần hướng dẫn trong ứng dụng cũng được nhắc đến nhưng mọi người đồng thuận sẽ xem xét lại sau khi ra mắt.

Maya đề xuất sẽ hoàn thiện kế hoạch triển khai và Devon cho biết anh ấy sẽ xem phần gắn đo lường. Priya sẽ soạn thảo nội dung cho bài thông báo. Cũng có vài trao đổi qua lại về việc liệu bộ phận pháp chế có cần xem xét nội dung văn bản mới hay không — nhóm vẫn chưa đi đến kết luận về vấn đề này.

Nhìn chung *đây là một cuộc họp hiệu quả với các bước tiếp theo rõ ràng*.

Quy tắc nội bộ

- ×Mở đầu bằng các quyết định\n- ×Mỗi việc cần làm đều có người phụ trách và hạn chót\n- ×Làm rõ các câu hỏi còn bỏ ngỏ\n- ✓Dưới 150 từ

Bạn sẽ gửi bản nào?

Tôi sẽ gửi bản nàyTôi sẽ gửi bản này

Một điều bạn muốn bảo Claude thay đổi

Với mỗi cặp: hãy chọn phiên bản bạn thực sự muốn gửi và viết một dòng góp ý gửi cho Claude. Toàn bộ vòng lặp chỉ có vậy.

## Tiếp theo

Trong bài học tiếp theo, bạn sẽ chuyển từ "chạy tốt cho riêng tôi" sang "chạy tốt cho cả nhóm" — những mẫu thiết kế và lựa chọn giúp biến quy trình cá nhân thành hạ tầng dùng chung.
