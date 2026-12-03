# 5.2 — Quản lý chi tiêu

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 5:** Chi phí
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488167
- **Bản tiếng Anh gốc:** [`02-managing-spend.en.md`](./02-managing-spend.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 11 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích cách Claude Enterprise tính phí

- Sử dụng các đòn bẩy giúp điều chỉnh mức chi tiêu mà không cần thay đổi hạn mức (cap)

- Thiết lập định hướng quản trị chi tiêu: các thiết lập mặc định, tần suất rà soát và quy tắc phê duyệt tăng hạn mức

Đây vẫn là quyết định thứ tư trong năm quyết định: Chi tiêu (Spend). Bạn đã thiết lập ba cấp độ hạn mức; giờ là lúc đưa chúng vào vận hành. Việc quản lý chi tiêu gồm ba phần: cách bạn được tính phí, các thiết lập giúp điều tiết chi tiêu trước khi chạm hạn mức, và thói quen rà soát để biết cần điều chỉnh yếu tố nào. Mục tiêu là để mỗi yêu cầu tăng hạn mức trở thành tín hiệu thúc đẩy việc xem xét kỹ lưỡng, chứ không phải một cái gật đầu tự động.

## Cách bạn được tính phí

Theo thỏa thuận Enterprise thông thường, bạn sẽ trả một khoản phí nền tảng tính theo từng thành viên cộng với mức tiêu thụ dùng chung được đo bằng token. Bạn có thể kiểm tra hợp đồng để nắm thông tin chính xác nhất của công ty mình. [Token](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) là những mẩu văn bản nhỏ mà Claude đếm khi đọc dữ liệu đầu vào và viết phản hồi cho bạn. Các prompt dài hơn và cuộc hội thoại dài hơn thường tốn nhiều chi phí hơn, đồng thời mức tiêu thụ cũng khác nhau tùy giao diện; các giao diện agentic (như Cowork và Claude Code, nơi Claude tự thực hiện nhiều bước) xử lý nhiều tác vụ ngầm hơn so với một lượt trao đổi chat đơn lẻ, nên thường tiêu tốn nhiều hơn cho mỗi tác vụ. Nếu hợp đồng của bạn có đội ngũ kinh doanh hỗ trợ (sales-assisted), phần tiêu thụ này sẽ được xuất hóa đơn trả sau hàng tháng; nếu bạn dùng gói Enterprise tự phục vụ (self-serve), bạn sẽ trả trước bằng credit và việc sử dụng sẽ tạm dừng khi hết credit. Hãy xem trung tâm trợ giúp để tìm hiểu thêm về [cách tính phí cho các gói Enterprise](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan) hoặc truy cập Claude Academy để tìm hiểu thêm về [token và embeddings](https://academy.claude.com/tutorials/tokens-and-embeddings).

Điểm quan trọng cần nhớ trong bài học này: mức tiêu thụ — chứ không chỉ số lượng nhân sự — mới là yếu tố quyết định hóa đơn, và quỹ tiêu thụ được dùng chung trên toàn tổ chức, nên việc một nhóm dùng nhiều trong tháng sẽ rút từ quỹ chung của tất cả mọi người. Việc một nhóm có thể dùng cạn quỹ chung hay không phụ thuộc vào các hạn mức bạn đặt ra (Bài 9): không có hạn mức nào là bắt buộc, và bất kỳ cấp độ nào không đặt hạn mức sẽ đơn giản là không giới hạn.

## Các thiết lập giúp điều chỉnh chi tiêu

Hạn mức chi tiêu đặt ra mức trần; còn các thiết lập dưới đây quyết định tốc độ các nhóm tiến gần đến mức trần đó.

- **Model mặc định và mức độ suy luận (effort level):** Bài 6 đã đề cập vị trí của các thiết lập này; ở đây, hệ quả về chi tiêu mới là điều đáng quan tâm. Phần lớn thành viên không bao giờ đụng vào trình chọn model, vì vậy nếu cấu hình mặc định là model mạnh nhất ở mức effort cao, đó sẽ là cấu hình đắt đỏ nhất và cũng là cấu hình mà hầu hết lượt sử dụng của bạn sẽ chạy trên đó. Việc đặt một model tầm trung làm mặc định (trên toàn tổ chức hoặc theo từng vai trò như đã thiết lập ở Bài 6), chọn mức effort mặc định vừa phải và giới hạn effort cho toàn tổ chức hoặc cho các tác vụ thường nhật của một vai trò sẽ tác động đến chi tiêu nhiều hơn hầu hết các thay đổi về hạn mức.

- **Chỉ dẫn cấp tổ chức như hướng dẫn ngay tại điểm sử dụng:** các chỉ dẫn cấp tổ chức tiếp cận thành viên ngay trong cuộc hội thoại, đúng thời điểm phát sinh chi phí, thay vì nằm trong một tài liệu mà họ phải tự đi tìm. Một vài chỉ dẫn có thể giúp kiểm soát mức tiêu thụ: giữ câu trả lời ở phiên bản ngắn gọn trừ khi thành viên yêu cầu chi tiết hơn; chỉ làm việc dựa trên các tệp thực sự cần cho tác vụ thay vì toàn bộ tệp đính kèm; dành mức effort cao nhất cho những công việc thực sự đòi hỏi. Đây là cơ chế điều hướng mềm giúp định hình đầu ra của Claude, chứ không phải giới hạn cứng.

- **Tùy biến như một đòn bẩy tái sử dụng:** một skill chỉ được tải khi tác vụ cần đến, giúp tiết kiệm token hơn so với việc gửi lại prompt mỗi lần, đồng thời nhất quán hơn. Projects cũng mang lại lợi ích tương tự: các chỉ dẫn và tệp trong đó được lưu giữ cho tất cả những người được chia sẻ dự án, mặc dù ngữ cảnh đó sẽ luôn hiện diện trong từng cuộc hội thoại của Project thay vì chỉ tải khi cần.

- **Thói quen sử dụng agentic của thành viên:** với các tác vụ agentic, một tác vụ đã khởi chạy và để chạy ngầm vẫn tiếp tục tiêu tốn từ quỹ chung ngay cả khi người tạo không còn theo dõi nó nữa. Chẳng hạn trong Cowork, các tác vụ theo lịch (scheduled tasks) vẫn tiếp tục tiêu thụ theo chu kỳ bất kể có ai giám sát hay không. Các công cụ kiểm soát của quản trị viên ở đây mang tính tổng quát: thiết lập “Run Cowork in the cloud” (mặc định tắt trên các gói Enterprise) quyết định liệu các phiên Cowork có thể chạy trên hạ tầng của Anthropic hay không, và hạn mức chi tiêu của từng thành viên sẽ tạm dừng quyền sử dụng khi họ chạm mức đó. Các thành viên sử dụng [trải nghiệm Claude hợp nhất](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) là ngoại lệ: họ vẫn chạy tác vụ agentic trên hạ tầng của Anthropic ngay cả khi thiết lập đó đang tắt. Giải pháp nằm ở thói quen của thành viên: khoanh vùng phạm vi tác vụ, chỉ trỏ đến đúng các tệp quan trọng, thường xuyên rà soát các tác vụ theo lịch và xóa những tác vụ không còn cần thiết — giống như cách bạn ngừng tổng hợp một báo cáo định kỳ không ai đọc.

## Rà soát trước khi tăng hạn mức

Ba thói quen giúp chi tiêu được quản lý thực chất thay vì chỉ bị chặn trần.

- **Đặt câu hỏi với mọi yêu cầu tăng hạn mức:** trước khi phê duyệt một yêu cầu, hãy đảm bảo khoản chi tiêu tăng thêm đó thực sự hợp lý chứ không phải dấu hiệu của một vấn đề tiềm ẩn.

- **Đặt câu hỏi cả với những lần tăng lặp lại:** việc liên tục tăng hạn mức cho cùng một nhóm có thể cho thấy mức sử dụng đang tăng trưởng, hoặc có thể do hạn mức ban đầu bị đặt thấp hơn nhu cầu thực tế của thành viên — điều này cản trở công việc thực sự chứ không làm giảm chi tiêu gốc. Nhiệm vụ của quá trình rà soát là xác định tình huống nào đang diễn ra: điều chỉnh các thiết lập nếu vấn đề nằm ở cách sử dụng, và thiết lập lại mức nền hạn mức nếu vấn đề nằm ở chính hạn mức đó.

- **Rà soát hạn mức định kỳ theo cả hai chiều:** xem những thành viên và nhóm nào đang chạm hạn mức, và những ai đang dùng chưa hết mức được cấp, để bạn chủ động đón đầu thay vì chạy theo các yêu cầu, đồng thời điều chỉnh nhằm cân đối chi tiêu hợp lý hơn trên toàn tổ chức.

## Đọc dữ liệu chi tiêu

Ba giao diện trả lời ba kiểu câu hỏi khác nhau, vì vậy hãy chọn công cụ phù hợp.

| Giao diện | Câu hỏi được giải đáp | Mục đích sử dụng |
| --- | --- | --- |
| Bảng điều khiển phân tích (Analytics dashboard) | Xu hướng áp dụng và chi tiêu: chi tiêu theo model, những người dùng nhiều nhất, khu vực có mức sử dụng đang tăng | Đợt rà soát định kỳ của bạn |
| Analytics chat | Các câu hỏi phát sinh bằng ngôn ngữ tự nhiên (“ai chi tiêu nhiều nhất tháng này và trên model nào?”) | Câu hỏi đột xuất không cần lập báo cáo |
| Analytics API | Cùng dữ liệu sử dụng và chi phí đó, được kéo tự động qua lập trình vào công cụ tài chính nội bộ của bạn | Đối soát và phân bổ chi phí nội bộ (chargeback); Primary Owner là người tạo key |

Để xem theo từng nhóm, Analytics API phân tách mức sử dụng và chi phí theo nhóm, còn Analytics dashboard có chế độ xem Groups (bài viết [Xem phân tích mức sử dụng cho gói Team và Enterprise](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans) liệt kê chi tiết các thông tin hiển thị); tệp CSV chi tiêu được xuất theo từng thành viên, nên bạn hãy ghép dữ liệu này với bảng ánh xạ nhóm của mình nếu muốn xem theo nhóm cho các chỉ số khác. Một lưu ý về phạm vi để bạn chọn đúng công cụ khi tự động hóa: Analytics API dùng để đọc dữ liệu sử dụng, còn Spend Limits API (Bài 9) dùng để thiết lập hạn mức cho từng thành viên.

## Quản trị chi tiêu tại Pluto

Pluto đặt một model tầm trung làm mặc định cho toàn tổ chức và rà soát bảng điều khiển hàng tháng. Sang tháng thứ hai, nhóm Platform chạm hạn mức và gửi yêu cầu tăng hạn mức; quá trình rà soát cho thấy phần lớn chi tiêu đó đến từ việc dùng model mạnh nhất cho các tác vụ tóm tắt pull request thường nhật, vì vậy Pluto đã hạ model mặc định ở vai trò Engineering (vai trò mà các thành viên Platform đang giữ) và giữ nguyên hạn mức cũ. Sang tháng tiếp theo, Platform vận hành dưới hạn mức với cùng khối lượng công việc.

Tiện ích tương tác dưới đây mô phỏng tiếp diễn biến từ tháng thứ hai của Pluto: bạn chọn thiết lập mà Pluto thay đổi (tăng hạn mức, đổi mặc định hoặc đặt giới hạn effort) và quan sát mức chi tiêu tháng tiếp theo cùng hạn mức phản hồi ra sao.

Các thành viên nhóm Platform đã chạm hạn mức trong tháng thứ hai và lượt sử dụng mới bị tạm dừng. **Thay đổi một thiết lập** — mỗi lựa chọn áp dụng cho toàn bộ vai trò hoặc nhóm chứ không chỉ một thành viên — và quan sát mức sử dụng tháng tiếp theo của một thành viên biến động thế nào so với hạn mức.

hạn mức nhóm · theo từng thành viên

Lượt chạy effort cao Tác vụ thường nhật ĐÃ TẠM DỪNG KHI CHẠM HẠN MỨC

một thành viên · mức sử dụng hàng tháng ↑

Hạn mức nhóm Tăng hạn mức của Platform Đường giới hạn được nâng lên cho mọi thành viên Platform, không chỉ riêng thành viên này. Mặc định theo vai trò Hạ model mặc định của vai trò Thành viên bắt đầu với một model tầm trung trừ khi họ tự chuyển đổi. Cùng khối lượng công việc, ít tiêu thụ hơn. Giới hạn theo vai trò Giới hạn mức effort của vai trò Công việc thường nhật không thể chạy ở mức effort cao nhất. Cắt giảm các lượt chạy effort cao. Không thay đổi Giữ nguyên các thiết lập Vẫn tạm dừng cho đến khi sang chu kỳ tháng mới hoặc yêu cầu tăng hạn mức được phê duyệt.

Chỉ mang tính minh họa xu hướng, không phải dự báo; bốn đòn bẩy này chỉ là ví dụ, không phải các lựa chọn duy nhất của bạn.

## 1 · Quyết định của bạn

Định hướng quản trị chi tiêu của bạn là gì: các thiết lập mặc định nằm ở đâu, tần suất rà soát như thế nào, và điều gì cần diễn ra trước khi hạn mức được điều chỉnh?

## 2 · Các lựa chọn bạn có thể cân nhắc

Quyết định này đòi hỏi sự cân nhắc đánh giá chứ không phải chọn từ một danh sách có sẵn. Nó xoay quanh hai lựa chọn: tần suất bạn rà soát, và liệu chi tiêu của nhóm nào có cần được rà soát riêng thêm hay không.

- **Tần suất rà soát:** hãy bắt đầu theo tháng, vì một khi các thiết lập mặc định đã ổn định, chi tiêu sẽ biến động chậm, và việc rà soát bảng điều khiển phân tích (analytics dashboard) hằng tháng là đủ để phát hiện xu hướng khi bạn vẫn còn phương án điều chỉnh. Hãy rút ngắn xuống hằng tuần hoặc hai tuần một lần trong giai đoạn bức tranh sử dụng còn đang định hình (ví dụ: trong những tháng đầu triển khai, khi có thêm nền tảng hoặc nhóm người dùng mới tham gia, khi ngân sách không có phần dự phòng, v.v.), rồi giãn ra lại khi nhu cầu thay đổi bắt đầu đi vào ổn định.

- **Nhóm chịu quy định nghiêm ngặt có cần quy trình rà soát riêng hay không:** một nhóm thuộc diện quản lý đặc thù cần giám sát chi tiêu tách biệt nên có lịch rà soát và người phụ trách riêng, bên cạnh chu kỳ rà soát chung của phần còn lại trong tổ chức.

## 3 · Nếu bạn thay đổi thiết lập này sau này

Model mặc định, các mức giới hạn effort (effort caps) và tần suất rà soát đều là những thiết lập bạn có thể điều chỉnh khi có dữ liệu thực tế; mỗi thay đổi sẽ có hiệu lực kể từ thời điểm đó.

## Tài nguyên thiết lập

Khi bạn đã chốt phương án, các thiết lập mặc định và giới hạn effort nằm trong phần cài đặt tổ chức, hướng dẫn cấp tổ chức (organization instructions) nằm tại vị trí bạn đã thiết lập ở Bài 8, còn việc rà soát được thực hiện dựa trên bảng điều khiển phân tích.

- **[Hướng dẫn mức tiêu thụ Claude Enterprise](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)**: cách đo lường mức sử dụng, cùng với Analytics chat, Analytics API và organization instructions — tài liệu nền tảng cho mọi đợt rà soát chi tiêu.

- **[Gói Enterprise của tôi được tính phí như thế nào?](https://support.claude.com/en/articles/11526368-how-am-i-billed-for-my-enterprise-plan)**: cách hóa đơn được tính toán, giúp việc tăng hay cắt giảm ngân sách tác động đúng vào chỗ bạn dự kiến.

- **[Quản lý quyền truy cập model cho tổ chức của bạn](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization)**: quyền truy cập model và giới hạn effort ở cấp toàn tổ chức và theo từng vai trò — công cụ đứng sau thói quen kết hợp model hợp lý.

- **[Quản lý usage credits cho gói Team và Enterprise tính theo seat](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)**: cách mua, theo dõi và nạp thêm vào quỹ credit.

## Hoạt động cuối bài

Hãy ghi lại model mặc định toàn tổ chức, mức effort mặc định và giới hạn effort theo từng model, cùng với model mặc định và giới hạn effort cho bất kỳ vai trò tùy chỉnh nào cần thiết lập riêng; sau đó chốt tần suất rà soát toàn tổ chức, đặt lịch cho buổi rà soát đầu tiên và ghi chú ba bước kiểm tra đầu tiên bạn sẽ thực hiện khi có yêu cầu tăng hạn mức. Tiếp theo, hãy soạn ba dòng bạn sẽ thêm vào organization instructions và viết hướng dẫn dành cho thành viên theo đúng văn phong của bạn như thông báo sẽ gửi khi triển khai.

**Những nội dung cần trao đổi với người phụ trách ngân sách:** các thiết lập mặc định bạn đề xuất, tần suất rà soát cùng người phụ trách thực hiện, và quy tắc bạn sẽ áp dụng trước khi phê duyệt bất kỳ yêu cầu tăng hạn mức nào.

→ Ghi lại nội dung này vào tài liệu thực hành đi kèm (work-along companion), mục Lesson 10.

## Tài liệu tải xuống

- ### Tài liệu thực hành đi kèm (Word)
 Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học.

[Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu thực hành đi kèm (PDF)
 Cùng mẫu kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp.

[Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Mô-đun tiếp theo, Visibility (Khả năng hiển thị và theo dõi), trình bày những gì bạn có thể đo lường và thời gian lưu trữ dữ liệu hội thoại: phần hồ sơ bạn cần cung cấp khi có người hỏi chuyện gì đã xảy ra.
