# 6.2 — Tín hiệu mức độ áp dụng

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 6:** Giám sát
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488170
- **Bản tiếng Anh gốc:** [`02-adoption-signals.en.md`](./02-adoption-signals.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 7 phút*

Sau bài học này, bạn sẽ có thể:

- Đọc và diễn giải các tín hiệu mức độ áp dụng trên bảng điều khiển (dashboard), đồng thời xác định mỗi tín hiệu có thể và không thể cho bạn biết điều gì

- Diễn giải từng tín hiệu bằng cách đặt câu hỏi: có bao nhiêu thành viên sử dụng Claude và họ phụ thuộc vào nó ở mức độ nào

- Đặt mục tiêu tốc độ (pace goal) làm thước đo cho quá trình triển khai của bạn

Đây vẫn là quyết định thứ năm trong năm quyết định: Khả năng quan sát (Visibility). Bạn đã thiết lập phần ghi nhận những gì đã xảy ra. Bài học này đề cập đến câu hỏi còn lại mà khả năng quan sát giúp trả lời: Quá trình triển khai có đang đạt được mục tiêu đề ra hay không? Dữ liệu phân tích của bạn (dashboard, Analytics chat và Analytics API được đề cập ở Bài 10) phản ánh những gì thành viên thực sự làm với Claude, và bạn đối chiếu các con số đó với mục tiêu triển khai để xem việc áp dụng đang lan tỏa hay bị chững lại ở một vài nhóm.

Chiều rộng (breadth) và chiều sâu (depth) dùng để đo lường mức độ áp dụng: liệu việc sử dụng Claude có đang bén rễ hay không và các thành viên phụ thuộc vào nó nhiều đến mức nào. Đây là các chỉ báo sớm để bạn hành động, cho biết Claude đang được sử dụng chứ không cho biết việc sử dụng đó đã tạo ra kết quả gì. Để thấy được giá trị mà việc sử dụng mang lại, hãy kết hợp các tín hiệu này với kết quả đầu ra của chính công việc đó. Một con số cao có thể chỉ đến từ một nhóm đầy nhiệt huyết, còn một con số thấp có thể là do một nhóm chưa từng được hướng dẫn kích hoạt đúng cách. Hãy xem các chỉ số này như công cụ chẩn đoán thay vì bằng chứng kết luận — một con số thấp chỉ cho bạn biết nên tìm kiếm ở đâu, chứ không cho biết bạn sẽ tìm thấy nguyên nhân gì.

## Các tín hiệu phổ biến và cách đọc hiểu

Dashboard hiển thị nhiều số liệu hơn mức một bài học có thể liệt kê, vì vậy bài này tập trung vào những tín hiệu bạn sẽ gặp thường xuyên nhất cùng các hướng tiếp cận để diễn giải chúng. Mỗi tín hiệu ở đây thuộc một trong hai loại: chiều rộng hoặc chiều sâu. Khi một chỉ số ở mức thấp, hãy xác định xem nó thuộc loại nào, sau đó tìm kiếm ở đúng nơi mà loại vấn đề đó thường phát sinh.

| Tín hiệu | Ý nghĩa cho bạn biết | Khi chỉ số thấp, hãy kiểm tra |
| --- | --- | --- |
| Thành viên hoạt động theo nhóm (chiều rộng) | Liệu việc áp dụng đang lan tỏa khắp các nhóm hay chỉ tập trung ở một nhóm | Quyền truy cập và mức độ nhận biết: nhóm đó đã có quyền dùng Claude chưa và đã được hướng dẫn triển khai đúng cách chưa? |
| Thành viên quay lại theo từng tuần (chiều rộng) | Liệu thành viên có quay lại hay chỉ dùng thử Claude một lần rồi thôi | Quá trình làm quen (onboarding) và kỳ vọng: phiên sử dụng đầu tiên đã hứa hẹn điều gì? |
| Số lượt chat trên mỗi thành viên hoạt động (chiều sâu) | Mức độ phụ thuộc vào Claude của từng thành viên đang hoạt động | Mức độ phù hợp: các bề mặt làm việc (surfaces) và Connectors của nhóm này có khớp với quy trình làm việc của họ không? |
| Số lượng Skills và/hoặc Projects đang được sử dụng (chiều sâu) | Liệu công việc có đang tích lũy thành các quy trình để người khác tái sử dụng hay không | Định hướng quản trị của bạn: liệu nó có đang cho phép các cách làm đột phá được lan tỏa không? |
| Mức độ sử dụng Connector (chiều sâu) | Những công cụ nào của bạn thực sự quan trọng và Claude đang thao tác bên trong chúng nhiều đến mức nào | Phạm vi Connector từ Bài 7: liệu phạm vi đó có cho phép Connectors tạo ra giá trị trong quy trình làm việc của thành viên không? |

Để có góc nhìn theo từng nhóm mà bài học này sử dụng, hãy dùng các phân tích chi tiết theo nhóm từ Bài 10 (Analytics API theo nhóm, hoặc tệp CSV chi phí được ghép nối với bảng ánh xạ nhóm của bạn). Nếu một số thành viên đang dùng trải nghiệm Claude hợp nhất, mức sử dụng chat và Cowork của họ sẽ được báo cáo dưới mục `Chat and Cowork unified`, vì vậy hãy [tính cả mục này vào](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) trước khi kết luận chiều sâu của một nhóm là thấp. Không có con số nào trong số này là chỉ tiêu để quản lý ép buộc; chúng chỉ là công cụ chẩn đoán. Ngay trong tháng bạn biến một chỉ số chẩn đoán thành hạn mức (quota), các thành viên sẽ tối ưu hóa cho con số đó thay vì cho công việc thực chất.

Tiện ích tương tác bên dưới là một cách giúp bạn suy luận thấu đáo về một con số: nó đưa ra cho bạn một dạng biểu đồ trên dashboard và lần ngược về mọi nguyên nhân có thể tạo ra dạng biểu đồ đó — thường là nhiều hơn một nguyên nhân — để thấy nó có thể cho bạn biết điều gì và không thể cho bạn biết điều gì.

**Chọn một dạng biểu đồ** mà dashboard hiển thị cho bạn — mỗi dạng là một tín hiệu chiều rộng hoặc chiều sâu. Bản đồ sẽ nối nó tới mọi nguyên nhân có thể tạo ra nó — thường là nhiều hơn một nguyên nhân.

Dạng biểu đồ trên dashboard Chọn một mục

Đi ngang và ở mức thấp ngay từ ngày đầu Chiều rộng Tăng vọt rồi suy giảm Chiều rộng Tổng số cao nhưng chỉ một nhóm gánh phần lớn Chiều rộng Nhiều phiên đầu tiên, ít phiên thứ hai Chiều rộng Sử dụng chuyên sâu, nhưng chỉ ở một vài thành viên Chiều sâu Tăng đều đặn ở mọi nơi Chiều rộng + chiều sâu

- Quyền truy cập

họ không thể truy cập được

- Mức độ nhận biết

họ chưa từng được thông báo hoặc chưa được hướng dẫn kích hoạt

- Mức độ phù hợp

các bề mặt làm việc và Connectors không khớp với công việc của họ

- Niềm tin

không chắc công cụ có hiệu quả không, hoặc không chắc có được phép dùng không

- Tín hiệu lành mạnh

không có vấn đề gì cần xử lý

Mang tính minh họa, không bao hàm toàn bộ: các dạng biểu đồ và nguyên nhân chỉ là ví dụ; trường hợp của bạn phụ thuộc vào các phân tích và tiêu chuẩn riêng của tổ chức.

## Cách Pluto đọc tín hiệu mức độ áp dụng

Mục tiêu tốc độ của Pluto: mọi đơn vị đều quay lại sử dụng hằng tuần vào cuối quý, được theo dõi hằng tháng qua chỉ số thành viên hoạt động theo nhóm. Sau bốn tuần, dashboard của Pluto cho thấy hầu hết các nhóm đều hoạt động và đang tăng trưởng, nhưng nhóm Vận hành (Ops) lại đi ngang ở mức khoảng mười phần trăm thành viên hoạt động. Việc nhóm Ops đi ngang là một tín hiệu chiều rộng, vì vậy Pluto xem xét quyền truy cập và mức độ nhận biết thay vì vội kết luận quá trình triển khai đã thất bại, và trao đổi trực tiếp với trưởng nhóm Ops. Nguyên nhân hóa ra rất đơn giản: phần lớn nhân sự Ops là nhân viên hiện trường chưa được tham gia buổi hướng dẫn kích hoạt dành riêng cho nhóm do vướng các ưu tiên công việc khác. Họ hoặc không biết đến sự tồn tại của Claude, hoặc chưa được đào tạo cách sử dụng. Cách khắc phục thường nằm ở việc đào tạo kích hoạt (enablement), chứ không phải thay đổi cài đặt: tổ chức xem lại bản ghi hội thảo toàn công ty hoặc mở một buổi hướng dẫn riêng theo nhóm. Với cùng một con số đó, cách diễn giải sẽ hoàn toàn trái ngược nếu đây là một nhóm từng có quyền truy cập nhưng sau đó ngừng quay lại.

## Tài nguyên thiết lập

Các tín hiệu trong bài học này nằm ở ba vị trí tách biệt; các bài viết dưới đây hướng dẫn cách đọc từng nguồn.

- **[View usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)**: cách đọc chỉ số áp dụng và sử dụng mà dashboard quản trị cung cấp cho bạn.

- **[Analytics APIs (Claude Platform Docs)](https://platform.claude.com/docs/en/manage-claude/analytics-api)**: kéo chính các tín hiệu đó vào hệ thống báo cáo riêng của bạn.

- **[Claude Enterprise consumption guide](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)**: tính năng Analytics chat và cách đọc các con số đằng sau từng tín hiệu.

## Hoạt động bài học

Ở Bài 1, bạn đã viết mục tiêu triển khai của mình, bao gồm hình dung về thành công và các ràng buộc đi kèm. Có thể bạn chưa đo lường được mức độ áp dụng ngay lúc này nếu các thành viên chưa được cấp quyền truy cập Claude, nhưng đây là thời điểm để quyết định *những gì* bạn sẽ đo lường.

- Đặt mục tiêu tốc độ giúp bạn biết qua từng tháng liệu mình có đang đi đúng hướng hay không: những nhóm nào cần hoạt động trước thời điểm nào, và mức chiều rộng cũng như chiều sâu ra sao sẽ được tính là đúng tiến độ so với bị chậm trễ.

- Cụ thể hóa mục tiêu tốc độ gắn với một tín hiệu bạn thực sự có thể đọc được. “Mọi nhóm đã được cấp quyền đều quay lại hằng tuần trong vòng tám tuần” là một mục tiêu tốc độ; “sớm đạt mức độ áp dụng tốt” chỉ là một mong ước.

- Chọn một nhóm mà bạn dự đoán có khả năng chậm nhịp nhất, và quyết định ngay từ bây giờ xem một con số đi ngang ở nhóm đó sẽ thúc đẩy bạn thực hiện bước đầu tiên nào.

- Chốt các cột mốc kiểm tra này cùng với các bên liên quan thay vì tự quyết một mình, vì lãnh đạo từng đơn vị mới nắm rõ mức độ tiếp nhận của đội ngũ họ, và hãy coi đây là bản nháp bạn mang ra thảo luận cùng họ.

- Khi các thành viên đã bắt đầu sử dụng và dashboard đã có tín hiệu, hãy quay lại và đối chiếu các số liệu đó với mục tiêu này.

→ Ghi lại nội dung này vào tài liệu đồng hành (work-along companion), mục Bài 12.

## Tải xuống

- ### Tài liệu đồng hành — Work-along companion (Word)
 Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai mà bạn sẽ điền dần qua từng bài học.

[Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu đồng hành — Work-along companion (PDF)
 Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp.

[Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Học phần tiếp theo, Kế hoạch triển khai của bạn (Your rollout), tổng hợp cả năm quyết định của bạn trên cùng một bản đồ: năm câu trả lời của bạn đặt trong một bảng duy nhất bên cạnh ví dụ của Pluto, cách một quyết định kéo theo tác động dây chuyền lên các quyết định khác, và bốn thiết lập đáng kiểm tra lại tại một chỗ trước khi chính thức đưa vào vận hành.
