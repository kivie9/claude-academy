# 1.1 — Năm quyết định và khung triển khai

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 1:** Bản kế hoạch
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488154
- **Bản tiếng Anh gốc:** [`01-five-decisions-and-the-frame.en.md`](./01-five-decisions-and-the-frame.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 8 phút*

Sau bài học này, bạn sẽ có thể:

- Gọi tên được năm quyết định trong quá trình triển khai Claude Enterprise

- Viết được mục tiêu triển khai: thế nào là thành công và những ràng buộc đi kèm

- Bắt đầu sử dụng tài liệu đồng hành (work-along companion) — bản ghi quyết định sẽ trở thành kế hoạch triển khai của bạn

Nếu bạn đang đọc bài này, hẳn bạn đang trực tiếp dẫn dắt hoặc hỗ trợ việc triển khai Claude Enterprise tại công ty mình. Khóa học này được viết dành cho đúng vị trí đó: quản trị viên, cụ thể là Owner (Chủ sở hữu), bởi năm quyết định sắp tới đều là các thiết lập cấp tổ chức đòi hỏi quyền truy cập mức Owner. Mọi chữ “bạn” trong các bài học này đều mặc định bạn đang ở vai trò đó. Khóa học sẽ dẫn dắt bạn qua năm quyết định đặt nền móng cho mọi kế hoạch triển khai Claude tại doanh nghiệp, với mục tiêu từng bước hoàn thiện kế hoạch triển khai ngay trong quá trình học.

Triển khai Claude Enterprise trên toàn công ty không đơn thuần là đặt một công cụ phía sau hệ thống single sign-on (đăng nhập một lần). Nếu làm đúng cách, quá trình này có thể chuyển đổi cách các nhóm của bạn làm việc, và những quyết định trong khóa học này sẽ giúp bạn thực hiện điều đó phù hợp với các mục tiêu riêng của công ty.

Một lưu ý về phạm vi: khóa học này tập trung vào tư duy ra quyết định, không đi sâu vào thao tác kỹ thuật. Để xem hướng dẫn thiết lập từng bước, mỗi bài học đều có liên kết tới các bài viết trong trung tâm trợ giúp.

## Năm quyết định cốt lõi

Mọi kế hoạch triển khai ở quy mô doanh nghiệp đều cần trả lời năm câu hỏi giống nhau:

- **Cấu trúc & Danh tính (Bài 4 và 5):** Bạn vận hành bao nhiêu tổ chức, và những nhóm nào nằm bên trong đó? Mọi cơ chế kiểm soát khác đều gắn phạm vi theo các nhóm bạn định nghĩa tại đây.

- **Quyền truy cập (Bài 6 và 7):** Mỗi nhóm được cấp những bề mặt tương tác (surfaces — nơi thành viên sử dụng Claude) và Connectors nào? Phạm vi tiếp cận đó phụ thuộc vào các nhóm đã được thiết lập trước đó.

- **Quản trị (Bài 8):** Ai có thể xây dựng và chia sẻ các tùy chỉnh, và ở mức độ tự do nào? Câu trả lời phụ thuộc vào phạm vi quyền truy cập hiện có.

- **Chi tiêu (Bài 9 và 10):** Hạn mức được đặt ở đâu, và ai chịu trách nhiệm xử lý khi cần nâng hạn mức? Hạn mức được gắn theo nhóm và sẽ được tinh chỉnh sau khi có dữ liệu sử dụng thực tế.

- **Khả năng giám sát (Bài 11 và 12):** Bạn có thể đo lường những gì, và dữ liệu được lưu giữ trong bao lâu? Khả năng giám sát là cách bạn đo lường kết quả của bốn quyết định còn lại.

Các quyết định này nên được đưa ra theo đúng thứ tự trên, bởi mỗi quyết định sẽ định hình phạm vi cho những quyết định theo sau nó.

## Bốn thiết lập khó hoàn tác

Có bốn thiết lập đòi hỏi bạn cân nhắc kỹ hơn một chút để quá trình triển khai diễn ra suôn sẻ:

- **Xác nhận quyền sở hữu tên miền — Domain claiming (Bài 3):** thiết lập này đưa các tài khoản cá nhân dùng tên miền email công ty vào tổ chức của bạn; một khi đã bật, thiết lập này không thể đảo ngược.

- **Cấu trúc liên kết tổ chức — số lượng tổ chức bạn vận hành (Bài 4):** việc gộp hoặc tách các tổ chức về sau đồng nghĩa với việc phải cấp phát lại tài khoản (re-provision) cho toàn bộ thành viên bị ảnh hưởng.

- **Cấu trúc nhóm (Bài 5):** phần lớn các kiểm soát của bạn gắn liền với nhóm; thay đổi một ánh xạ nhóm IdP sang vai trò (IdP-group-to-role mapping) đang hoạt động sẽ làm thay đổi quyền truy cập của mọi thành viên thuộc ánh xạ đó.

- **Lưu giữ dữ liệu — Data retention (Bài 11):** bạn có thể thay đổi thời hạn lưu giữ bất cứ lúc nào, nhưng những cuộc hội thoại đã bị xóa theo khoảng thời gian ngắn hơn trước đó sẽ mất vĩnh viễn.

Tiện ích tương tác bên dưới minh họa bản đồ năm quyết định và đánh dấu vị trí của bốn thiết lập này. Bạn sẽ xem lại bản đồ này ở Bài 13, sau khi đã hoàn tất cả năm quyết định, để thấy việc thay đổi bất kỳ quyết định nào sẽ kéo theo tác động gì.

**Nhấp vào một quyết định** để xem câu hỏi đặt ra, những gì phụ thuộc vào nó và những điều cần lưu ý.

⚑ đánh dấu thiết lập tốn kém nếu thay đổi về sau. Mọi thiết lập khác bạn đều có thể điều chỉnh.

**1Cấu trúc & Danh tính⚑3

2Quyền truy cập3Quản trị4Chi tiêu

5Khả năng giám sát⚑1

Cấu trúc & Danh tính là gốc rễ. Bốn quyết định còn lại kế thừa các nhóm do phần này định nghĩa.

Câu hỏi: Bạn vận hành bao nhiêu tổ chức, và những nhóm nào nằm bên trong đó?

Những gì phụ thuộc vào nó: Quyền truy cập, Quản trị, Chi tiêu và Khả năng giám sát — cả bốn yếu tố.** Thay đổi cấu trúc thì mọi quyết định bên dưới đều phải gắn lại.

⚑ Tốn kém nếu thay đổi về sau
- Cấu trúc liên kết tổ chức Bài 4 Gộp hoặc tách tổ chức về sau đồng nghĩa với việc phải cấp phát lại tài khoản cho toàn bộ thành viên bị ảnh hưởng.

- Xác nhận quyền sở hữu tên miền Bài 3 Thiết lập duy nhất thực sự không thể đảo ngược: một khi đã bật, không thể tắt lại được.

- Cấu trúc nhóm Bài 5 Thay đổi một ánh xạ đang hoạt động sẽ làm thay đổi quyền truy cập của mọi thành viên bị ảnh hưởng; việc đảo ngược thực chất là một đợt thay đổi hàng loạt thứ hai, chứ không phải thao tác hoàn tác.

## Bộ khung bạn sẽ dùng cho mọi quyết định

Mỗi bài học thiết lập một quyết định cấu hình (từ Bài 4 đến Bài 11) đều đi theo cùng ba bước, dưới cùng ba tiêu đề, theo đúng thứ tự sau:

**1 · Quyết định của bạn:** điều bạn đang quyết định, được tóm tắt trong một hoặc hai câu.

**2 · Các lựa chọn bạn có thể đưa ra:** những phương án trước mắt được trình bày rõ ràng, cùng các yếu tố giúp bạn nghiêng về phương án này thay vì phương án khác.

**3 · Nếu bạn thay đổi điều này về sau:** những gì cần cân nhắc trước khi đảo ngược quyết định, đối với cả bạn trên cương vị quản trị viên lẫn các thành viên. Mọi quyết định đều có mục này; nếu việc thay đổi dễ dàng và ít tốn kém, mục này sẽ nêu rõ chỉ trong một câu.

## Mục tiêu triển khai của bạn

Thay vì bắt đầu ngay bằng các thiết lập, bước đầu tiên là xác định điều công ty bạn thực sự muốn đạt được với Claude Enterprise. Với nhiều công ty, câu trả lời là chuyển đổi trên diện rộng: một phương thức làm việc mới ở mọi bộ phận. Với số khác, nhiệm vụ tập trung hơn, chẳng hạn như trang bị cho một nhóm cụ thể, một quy trình cụ thể, hoặc hiện thực hóa một cam kết mà ban lãnh đạo đã đề ra. Dù câu trả lời là gì, năm quyết định vẫn giống nhau, nhưng mục tiêu sẽ định hướng cách bạn lựa chọn từng quyết định đó.

Một mục tiêu triển khai hữu ích gồm hai vế. Vế đầu tiên mô tả thế nào là thành công. Vế thứ hai nêu rõ mọi ràng buộc đặc thù của công ty hoặc các nhóm. Dù quy mô công ty lớn hay nhỏ, bạn nên xác định một khát vọng chung ở cấp toàn công ty. Hãy thật cụ thể — điều đó trông như thế nào và bạn sẽ truyền đạt tầm nhìn này tới nhân viên ra sao? Sự khác biệt ở cấp từng đơn vị sẽ được đưa vào sau, thông qua lộ trình triển khai theo giai đoạn và nhóm đối tượng bạn đo lường, chứ không phải qua các mục tiêu tách lẻ cho từng đơn vị. Bạn sẽ bắt đầu khóa học với mục tiêu này, rồi bổ sung thêm khi thu nhận được nhiều góc nhìn mới.

## Pluto: ví dụ xuyên suốt bạn sẽ theo dõi

Pluto là một công ty giả định sẽ xuyên suốt khóa học nhằm minh họa các dạng quyết định bạn cần đưa ra khi triển khai Claude Enterprise. Pluto vận hành năm đơn vị kinh doanh: Retail, B2B, Payments & Trust, Platform và Ops. Trong đó, Payments & Trust hoạt động dưới các quy định quản lý tài chính. Nhờ có cả các nhóm thông thường lẫn một nhóm chịu quản lý chặt chẽ, bạn sẽ thấy các ràng buộc đó tác động ra sao đến quá trình ra quyết định.

Mục tiêu triển khai của Pluto là giúp cả năm đơn vị kinh doanh đưa Claude vào công việc hằng ngày trước khi kết thúc quý — được đo lường bằng mức sử dụng hoạt động hằng tuần (weekly active usage) tại mỗi đơn vị — mà không phát sinh bất kỳ sự cố leo thang bảo mật nào từ Payments & Trust. Vế đầu tiên là khát vọng chung toàn công ty, cụ thể và đo đếm được. Vế thứ hai là ràng buộc bắt buộc phải giữ vững. Khi một lựa chọn giúp Pluto đạt mức độ phổ cập nhanh hơn nhưng lại tiềm ẩn nguy cơ gây ra sự cố bảo mật đó, Pluto sẽ chọn lộ trình chậm mà chắc hơn. Trong mỗi bài học tập trung vào quyết định, bạn sẽ học khái niệm, xem cách Pluto áp dụng, rồi vận dụng cho chính công ty mình trong phần thực hành.

## Tài liệu đồng hành của bạn

Tài liệu đồng hành là văn bản bạn sẽ điền dần trong suốt quá trình học khóa học này. Đây là bản kế hoạch triển khai gồm một mục cho mỗi bài học, được gom nhóm theo đúng năm quyết định: cuối mỗi bài, bạn sẽ ghi lại quyết định của mình hoặc bối cảnh cần mang tới trao đổi với người phụ trách quyết định đó. Đây là bản ghi bạn có thể dùng để rà soát cùng các bên liên quan tại buổi khởi động, và cũng là tài liệu bạn quay lại đối chiếu khi quá trình triển khai tiến triển. Hãy tải tài liệu đồng hành ngay bây giờ và điền vào dần theo tiến độ học.

## Hoạt động cuối bài

Hãy xác định mục tiêu triển khai của công ty bạn ngay lúc này, bao gồm khát vọng chung toàn công ty bạn hướng tới và ràng buộc bắt buộc phải bảo đảm trên hành trình đó. Bạn sẽ nhập mục tiêu này vào bảng câu hỏi tiếp nhận thông tin (intake questionnaire) ở bài học tiếp theo, và dùng nó làm thước đo đối chiếu cho cả năm quyết định.

→ Ghi lại nội dung này vào tài liệu đồng hành, mục Lesson 1.

## Tải xuống

- ### Tài liệu đồng hành (Word)

Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền theo từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu đồng hành (PDF)

Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Trước khi đưa ra bất kỳ quyết định nào trong năm quyết định trên, bạn cần biết ai là người chịu trách nhiệm cho từng quyết định đó. Ở bài học tiếp theo, bạn sẽ chỉ định người phụ trách cho mọi quyết định và hoàn thành bảng câu hỏi tiếp nhận thông tin giúp làm rõ những nội dung cần trao đổi với các bên liên quan.
