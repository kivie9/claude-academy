# 4.3 — Chia sẻ những gì bạn xây dựng với đội ngũ

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 4:** Chia sẻ và an toàn trong Claude Cowork
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-cowork/share-what-you-build-with-your-team
- **Bản tiếng Anh gốc:** [`03-share-what-you-build-with-your-team.en.md`](./03-share-what-you-build-with-your-team.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Claude Cowork nay đã được gọi chung là Claude. Những gì bạn học ở đây vẫn hoạt động bình thường — bạn chỉ cần yêu cầu Claude

## Nội dung bạn sẽ học

*Thời lượng ước tính: 8 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Giải thích cách plugin được phân phối trong toàn bộ tổ chức Enterprise

- Áp dụng một số thói quen tốt để duy trì hoạt động ổn định lâu dài cho plugin dùng chung

## Mở rộng quy trình làm việc cho cả đội ngũ

Đến giai đoạn này, đội ngũ của bạn đã có một số skill chứng minh được giá trị thực tế. Chúng bắt đầu từ cách làm việc cá nhân của một ai đó, đã trải qua quá trình chạy eval và đáp ứng tốt các use case của nhiều thành viên khác nhau.

Khi muốn nhân rộng các skill đó ra toàn đội ngũ một cách hiệu quả, bạn đóng gói chúng thành một plugin — như bạn đã tìm hiểu ở Bài 8. Bài học này sẽ tập trung vào bước tiếp theo: đưa plugin đó đến tay tất cả những người cần dùng.

## Phân phối plugin trong tổ chức của bạn

Trong một công ty quy mô lớn, cách được khuyến nghị để chia sẻ plugin là thông qua private marketplace (chợ ứng dụng nội bộ) của tổ chức — một danh mục các plugin đã được công ty phê duyệt và do admin quản lý.

Trên thực tế, việc phân phối là một bước bàn giao. Bạn gửi plugin cho người phụ trách marketplace của tổ chức — có thể là trưởng nhóm, người phụ trách đào tạo/vận hành (enablement/operations), hoặc bộ phận IT — và họ sẽ xuất bản plugin đó. Khi xuất bản, họ sẽ chọn cách plugin xuất hiện đối với mọi người:

- Available (Có sẵn) — plugin xuất hiện trong Directory của công ty và mọi người có thể tự cài đặt nếu muốn.

- Installed by default (Cài đặt mặc định) — plugin được cài sẵn cho tất cả mọi người; người dùng có thể tự tắt nếu muốn.

- Required (Bắt buộc) — plugin được cài sẵn và luôn bật; hữu ích cho các quy trình như kiểm tra tuân thủ (compliance) mà mọi người đều phải thực hiện giống nhau.

Ở phía đồng nghiệp của bạn, plugin sẽ hiển thị trực tiếp trong Directory với nhãn thuộc về công ty bạn, nằm cạnh các plugin công khai của Anthropic. Họ có thể sử dụng và tắt plugin đi (trừ trường hợp bắt buộc), nhưng không thể chỉnh sửa — mọi bản cập nhật sẽ được đồng bộ từ người bảo trì plugin.

Trải nghiệm thực tế đối với *bạn* sẽ tùy thuộc vào cách admin đã thiết lập. Một số tổ chức đã vận hành sẵn marketplace và có người phụ trách rõ ràng để bàn giao; số khác thì chưa bật tính năng này. Hãy sử dụng mục tương tác bên dưới để xác định tình huống của bạn và bước tiếp theo phù hợp.

Các lộ trình phân phối

Khi bạn chia sẻ plugin trong Cowork, **những gì bạn thấy sẽ phụ thuộc vào cách tổ chức của bạn đã thiết lập**. Hãy chọn tình huống phù hợp với bạn:

Đã có sẵn — Tôi biết người phụ trách (bàn giao) | Tôi chưa chắc đã có hay chưa (tìm hiểu) | Tôi là admin (thiết lập)

Lộ trình A

### Marketplace đã tồn tại và bạn biết ai là người vận hành

Mọi thứ đã được chuẩn bị sẵn sàng. Việc của bạn chỉ là bàn giao, không cần thiết lập từ đầu.

Bước tiếp theo của bạn: Đưa plugin cho **người phụ trách marketplace** — trưởng nhóm, bộ phận enablement hoặc IT. Cho họ biết plugin dành cho ai và nên được triển khai theo mức độ nào. Họ sẽ chọn một trong các mức cài đặt dưới đây khi xuất bản.

Available (Có sẵn)

Hiển thị trong Directory cho bất kỳ ai muốn dùng. Phù hợp với hầu hết các plugin của đội ngũ.

Installed by default (Cài đặt mặc định)

Đã bật sẵn cho đồng nghiệp của bạn; họ có thể tự tắt nếu muốn.

Required (Bắt buộc)

Luôn được bật và không thể tắt. Dành riêng cho các quy trình tuân thủ hoặc công việc bắt buộc mọi người phải chạy giống nhau.

Hidden (Ẩn)

Có trong marketplace nhưng không hiển thị trên Directory — dùng cho môi trường thử nghiệm (staging) hoặc triển khai giới hạn.

Sau khi được xuất bản, đồng nghiệp của bạn sẽ thấy plugin trong Directory với nhãn đến từ công ty bạn. **Các bản cập nhật của bạn sẽ tự động được đẩy tới họ.**

Dù áp dụng lộ trình nào, mục tiêu cuối cùng vẫn giống nhau: biến một skill khởi đầu từ máy tính cá nhân thành công cụ mà đồng nghiệp có thể cài đặt và sử dụng.

Đối chiếu tình trạng thực tế tại tổ chức của bạn với lộ trình phân phối phù hợp — và xác định xem cần trao đổi với ai nếu marketplace chưa được kích hoạt.

## Những thói quen nên duy trì

Một vài thói quen đơn giản giúp plugin dùng chung không bị lỗi thời theo thời gian:

- **Một người phụ trách chính.** Mỗi plugin dùng chung cần có một người chịu trách nhiệm cụ thể để rà soát thay đổi, chạy eval sau khi chỉnh sửa và quyết định khi nào cần cập nhật hoặc ngừng sử dụng.

- **Chạy eval trước mỗi lần xuất bản.** Hãy coi vòng lặp eval như cổng kiểm duyệt — nếu các trường hợp quan trọng không còn đạt yêu cầu sau khi chỉnh sửa, đừng đẩy bản cập nhật đó cho mọi người.

- **Đặt tên skill và plugin thật cụ thể.** "meeting-prep" rất dễ trùng với ba skill chuẩn bị họp khác trong thư mục plugin của tổ chức, còn "sales-customer-renewal-prep" thì không.

- **Thiết lập lịch rà soát định kỳ.** Theo quý là một điểm khởi đầu hợp lý để kiểm tra những gì đã cài đặt, những gì thực sự được sử dụng và những gì đã lỗi thời. Hãy gỡ bỏ những plugin không còn ai chạy và chỉnh sửa ở những chỗ mọi người thấy có thể cải thiện.

## Chiêm nghiệm sau bài học

Hãy nghĩ về những skill mà bạn và các đồng nghiệp trực tiếp của mình đang phụ thuộc nhiều nhất trong Cowork hiện nay.

- Hai hoặc ba skill nào sẽ là những ứng viên đầu tiên để đóng gói thành một plugin cho đội ngũ?

- Trong tổ chức của bạn, ai là người bạn sẽ gửi plugin đó tới — người có thể đưa nó lên marketplace?

Nếu bạn chưa biết câu trả lời cho câu hỏi thứ hai, thì việc tìm ra người đó chính là bước tiếp theo thực sự của bạn.

## Tiếp theo là gì

Ở bài học cuối cùng, bạn sẽ được tóm tắt nhanh toàn bộ chặng đường vừa qua và những bước đi tiếp theo để tiếp tục duy trì đà phát triển.
