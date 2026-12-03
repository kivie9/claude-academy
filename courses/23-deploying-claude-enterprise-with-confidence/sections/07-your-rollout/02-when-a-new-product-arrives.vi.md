# 7.2 — Khi một sản phẩm mới ra mắt

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 7:** Lộ trình triển khai của bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488173
- **Bản tiếng Anh gốc:** [`02-when-a-new-product-arrives.en.md`](./02-when-a-new-product-arrives.en.md)

---

## Bạn sẽ học được gì

*Thời lượng dự kiến: 7 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích những phần cấu hình nào tự động được kế thừa sang một sản phẩm mới

- Thực hành quy trình ba câu hỏi cần rà soát lại mỗi khi có một nền tảng (surface) Claude mới ra mắt

- Trả lời ba câu hỏi này cho một nền tảng bạn chưa sử dụng

Các sản phẩm mới ra mắt thường xuyên, và có thể bạn sẽ lại phải đứng trước những quyết định quen thuộc này. Bài học này sẽ hướng dẫn quy trình tiếp nhận một sản phẩm mới: phần nào tự động được kế thừa, và ba câu hỏi bạn cần rà soát lại cho từng sản phẩm.

## Những gì được kế thừa

Phần lớn cấu trúc hiện tại của bạn sẽ được giữ nguyên, vì nó phản ánh mục tiêu của tổ chức chứ không phụ thuộc vào trạng thái của từng sản phẩm. Cụ thể bao gồm:

- Ranh giới tổ chức của bạn (Bài 4)

- Các nhóm và vai trò của bạn (Bài 5)

- Định hướng quản trị của bạn (Bài 8)

- Các hạn mức (caps) của bạn (Bài 9)

- Các thành phần giám sát và hiển thị dữ liệu của bạn (Bài 11)

Hãy kiểm tra lại các thiết lập đó đối chiếu với bất kỳ điểm mới nào của nền tảng này: việc kế thừa tự động là kịch bản phổ biến, nhưng không phải là điều chắc chắn tuyệt đối.

Trường hợp ngoại lệ là một loại sản phẩm hoàn toàn mới, hoạt động ở một phạm vi mà các cơ chế kiểm soát hiện tại của bạn chưa bao quát tới; khi đó có thể phát sinh thêm câu hỏi riêng, tương tự như cách các nền tảng agent (agent surface) trước đây đã bổ sung yếu tố giới hạn phạm vi tác vụ vào hướng dẫn chi tiêu. Với mọi trường hợp còn lại, ba câu hỏi dưới đây đã bao quát đầy đủ.

## Ba câu hỏi cần rà soát

- **Ai sẽ được sử dụng?** Đây là quyết định ở Bài 6 được áp dụng lại: hãy xem xét công việc hằng ngày của nhóm nào thực sự cần đến sản phẩm này, và nên triển khai theo giai đoạn nào.

- **Sản phẩm đi kèm những thiết lập gì?** Liệu nó có đi kèm các thiết lập hay Connectors riêng khiến bạn phải rà soát lại các bài học trước, hay sẽ cần cấp quyền chi tiết hơn?

- **Sản phẩm có làm thay đổi mức độ rủi ro không?** Liệu nó có mở rộng tầm tiếp cận của Claude theo một cách mới: chạm tới một loại dữ liệu mới, có mức độ tự chủ mới, hay tiếp xúc với nhóm người dùng mới không? Nếu có, bạn cần tham vấn người phụ trách quản lý rủi ro (risk owner).

## Sản phẩm mới nhất tại Pluto: Claude Tag

Pluto đang cân nhắc triển khai Claude Tag — tính năng giúp các nhóm làm việc với Claude ngay trong Slack, hiện đang ở giai đoạn beta cho gói Team và Enterprise.

- **Thiết lập và sử dụng**: Primary Owner hoặc Owner sẽ thiết lập, thêm Claude Tag vào nhóm các kênh (channel) đầu tiên, rồi kết nối với các công cụ, dữ liệu và codebase mà họ lựa chọn; sau đó, các thành viên có thể thêm Claude vào các kênh khác và tag Claude để giao việc trong khi tập trung làm công việc khác, đồng thời Claude sẽ tích lũy ngữ cảnh từ các kênh mà nó tham gia.

- **Trong kênh (channel)**: Claude Tag hoạt động dưới danh tính riêng thay vì danh tính của người đã tag nó, với quyền truy cập gắn theo phạm vi của kênh đó, nhờ vậy mọi người trong kênh đều có năng lực sử dụng như nhau; thành viên cũng có thể cho phép nó dùng các Connectors cá nhân của mình cho tác vụ riêng, và kết quả sẽ được đăng công khai để cả kênh cùng xem.

- **Trong tin nhắn trực tiếp (DM) và bảng điều khiển trợ lý (assistant panel)**: Claude mang theo các năng lực từ chính tài khoản của thành viên đó, và mức sử dụng được tính vào suất (seat) cũng như hạn mức của cá nhân thành viên thay vì hạn mức của Claude Tag; các cuộc trò chuyện DM nhóm, và theo mặc định là DM một-một từ những thành viên chưa có tài khoản Claude (ngoại trừ Slack guest) trong một khoảng thời gian giới hạn cho mỗi thành viên, sẽ được tính phí cho tổ chức tương tự như trong kênh.

Pluto đã triển khai Claude Enterprise được bốn tháng và áp dụng quy trình ba câu hỏi cho Claude Tag:

| Câu hỏi | Quyết định của Pluto | Mối liên hệ với mục tiêu của Pluto |
| --- | --- | --- |
| Ai sẽ được sử dụng? | Theo mặc định, bất kỳ ai trong workspace Slack đều có thể dùng Claude Tag ngay cả khi không có tài khoản Claude, vì vậy Pluto đã bật giới hạn theo vai trò (role restriction) để cấp quyền theo vai trò như mọi nền tảng khác (Bài 6; mọi vai trò dựng sẵn đều bao gồm quyền này, nên chỉ một vai trò tùy chỉnh không có quyền này mới chặn được một nhóm thành viên), và chỉ bật Claude trong các kênh thuộc những đơn vị vốn đã xử lý công việc qua các luồng trao đổi (thread) trên Slack | Nền tảng mới được đưa đến đúng nơi công việc hằng ngày của các nhóm đang diễn ra, thay vì mở tràn lan cho mọi kênh |
| Sản phẩm đi kèm những thiết lập gì? | Được cấu hình mới cho những kênh được cấp quyền, vì nó gắn theo phạm vi kênh và kế thừa rất ít từ cấu hình theo từng thành viên (quyền truy cập model ở cấp tổ chức vẫn được áp dụng); mức sử dụng trong kênh được tính phí cho tổ chức thay vì từng suất cá nhân, có hạn mức riêng và không có ngưỡng trần cho tới khi được thiết lập, nên người phụ trách chi tiêu (spend owner) đã thiết lập các ngưỡng này song song với những hạn mức hiện có | Quyền truy cập theo phạm vi kênh là cơ chế mới nên các thiết lập cấp quyền theo từng thành viên trước đó không thể bao phủ được; việc tính phí ở cấp tổ chức giúp khoản này nằm trong tầm rà soát của người phụ trách chi tiêu thay vì tính vào hạn mức thành viên |
| Sản phẩm có làm thay đổi mức độ rủi ro không? | Có: ở phiên bản beta hiện tại, Claude giữ nguyên quyền truy cập của kênh bất kể ai đang trò chuyện với nó, nên Pluto đã giữ thiết lập mặc định chặn Claude trong các kênh có khách (guest) tham gia — điều này cũng ngăn Claude xuất hiện trong các kênh chia sẻ với công ty khác qua Slack Connect — đồng thời tiếp tục tắt Claude Tag đối với Payments & Trust, nhóm chịu quản lý chặt chẽ nhất của họ, giữ nguyên định hướng kiểm soát nghiêm ngặt như ở các nền tảng khác; người phụ trách quản lý rủi ro đã ký duyệt lựa chọn này | Các kênh có khách và Slack Connect đặt những người ngoài tổ chức trước quyền truy cập theo phạm vi kênh của Claude — đây chính là dạng mở rộng tầm tiếp cận mới cần chuyển cho người phụ trách quản lý rủi ro |

Công cụ tương tác dưới đây mô phỏng việc đưa Claude Tag qua ba câu hỏi tại Pluto và chỉ ra những quyết định nào hiện có của Pluto cần mở lại để xem xét, trong khi các quyết định còn lại được kế thừa.

Claude Tag ra mắt tại Pluto: Claude ngay trong Slack, giới hạn theo phạm vi kênh thay vì theo thành viên. **Hãy thay đổi bất kỳ câu trả lời nào trong ba câu hỏi** và quan sát xem quyết định nào trong năm quyết định sẽ cần xem lại.

Ba câu hỏi

1 · Ai sẽ được sử dụng? Quyết định phân quyền theo vai trò, sau khi bạn bật giới hạn theo vai trò **Một số nhóm trước Tất cả các nhóm

2 · Sản phẩm có mang theo thiết lập riêng không? Các thiết lập phần lớn bắt đầu lại từ đầu thay vì kế thừa từ cấu hình theo thành viên: chỉ quyền truy cập model của tổ chức và — khi quyền truy cập đã được giới hạn theo vai trò — năng lực vai trò “Claude Tag in Slack” được kế thừa Có, có thiết lập riêng Không, chỉ bật/tắt

3 · Sản phẩm có làm thay đổi rủi ro của nhóm nào không? Tầm tiếp cận mới: dữ liệu mới, mức độ tự chủ mới, nhóm người dùng mới Có, đối với một nhóm Không

Năm quyết định của Pluto

1 Cấu trúc & Danh tính Kế thừa

Claude Tag vận hành trong phạm vi tổ chức và các nhóm đã được định nghĩa sẵn; không có nội dung nào ở đây cần xem lại khi thêm một nền tảng mới.

2 Quyền truy cập Cần xem lại

Cấp quyền theo vai trò, lần lượt từng nhóm: ưu tiên các đơn vị vốn đang làm việc trên các thread của Slack trước, các nhóm còn lại triển khai theo giai đoạn. Nhóm có mức độ rủi ro thay đổi sẽ được rà soát lại các câu trả lời về Connectors cho nền tảng này.

3 Quản trị Cần xem lại

Payments & Trust hoàn toàn không sử dụng Claude Tag — giữ nguyên định hướng kiểm soát chặt chẽ như ở các nền tảng khác — và Pluto giữ nguyên thiết lập mặc định chặn Claude trong các kênh có khách tham gia hoặc được chia sẻ với công ty khác (thiết lập “How should Claude work in channels with guests”, mặc định là “Restrict”); người phụ trách quản lý rủi ro đã ký duyệt lựa chọn này.

4 Chi tiêu Cần xem lại

Phần lớn các thiết lập theo phạm vi kênh không kế thừa từ cấu hình theo thành viên; Claude Tag có các hạn mức riêng, và hóa đơn sẽ không có ngưỡng trần cho tới khi hạn mức được thiết lập, vì vậy người phụ trách chi tiêu đã thiết lập các giới hạn đó.

5 Khả năng giám sát Kế thừa

Các sự kiện của sản phẩm sẽ chảy về các đích nhận đã cấu hình sẵn. Chỉ cần xác nhận một lần rằng nền tảng mới này nằm trong phạm vi của chúng.

Claude Tag tại Pluto: 3** quyết định cần xem lại, 2 quyết định được kế thừa. Chỉ cần một phiên rà soát quản trị, không cần xây dựng lại từ đầu.

Việc kế thừa tự động là trường hợp phổ biến chứ không phải cam kết tuyệt đối: một loại nền tảng hoàn toàn mới vẫn có thể phát sinh thêm câu hỏi riêng.

## Tài nguyên thiết lập

Để tìm hiểu thêm về Claude Tag cũng như nơi cần tra cứu khi có một nền tảng mới ra mắt, bạn có thể bắt đầu với các tài nguyên dưới đây.

- **[Claude Tag là gì?](https://support.claude.com/en/articles/15594475-what-is-claude-tag)**: chức năng của nền tảng này và các tùy chọn kiểm soát dành cho quản trị viên đi kèm.

- **[Làm việc với Claude Tag](https://claude.com/docs/claude-tag/overview)**: tổng quan sản phẩm trong tài liệu hướng dẫn: chức năng của nền tảng, cách hoạt động của cơ chế truy cập do quản trị viên kiểm soát, và điểm khởi đầu cho phần còn lại của tài liệu Claude Tag.

- **[Thiết lập Claude Tag](https://claude.com/docs/claude-tag/admins/setup-overview)**: tổng quan thiết lập dành cho quản trị viên và điểm khởi đầu cho bộ tài liệu quản trị Claude Tag đầy đủ: quyền truy cập theo từng kênh, các giới hạn, hạn mức chi tiêu và chuyển đổi dữ liệu.

- **[Quản lý quyền truy cập model cho tổ chức của bạn](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization)**: các thiết lập model ở cấp toàn tổ chức và theo từng vai trò. Các kênh dùng Claude Tag tuân theo thiết lập toàn tổ chức, không dùng quyền truy cập model riêng của từng thành viên.

- **[Capabilities (gói Team và Enterprise)](https://support.claude.com/en/collections/9811414-capabilities)**: danh mục nơi bài viết hướng dẫn của một sản phẩm mới sẽ xuất hiện khi ra mắt.

## Hoạt động trong bài học

Hãy chọn một nền tảng Claude mà tổ chức của bạn hiện chưa sử dụng và áp dụng ba câu hỏi trên vào tài liệu hướng dẫn thực hành (work-along companion) của bạn. Nếu tổ chức bạn đã sử dụng tất cả các nền tảng, hãy xem lại phần tương tác ở trên để nắm những gì sản phẩm tiếp theo sẽ yêu cầu bạn cân nhắc.

→ Ghi lại nội dung này vào tài liệu hướng dẫn thực hành (work-along companion), mục Bài 14.

## Tài liệu tải xuống

- ### Tài liệu hướng dẫn thực hành (Word)
 Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học.

[Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu thực hành kèm theo (PDF)
 Cùng một kế hoạch triển khai dưới dạng PDF có thể điền trực tiếp.

[Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Khóa học kết thúc bằng một bài kiểm tra ngắn để đảm bảo bạn đã nắm vững các khái niệm. Tài liệu thực hành bạn đã hoàn thành — chứ không phải điểm số — mới là minh chứng cho thấy bạn đã sẵn sàng.
