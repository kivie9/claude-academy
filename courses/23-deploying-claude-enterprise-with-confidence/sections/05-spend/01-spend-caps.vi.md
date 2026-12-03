# 5.1 — Hạn mức chi tiêu

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 5:** Chi phí
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488166
- **Bản tiếng Anh gốc:** [`01-spend-caps.en.md`](./01-spend-caps.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 9 phút*

Sau bài học này, bạn sẽ có thể:

- Mô tả được ba cấp độ hạn mức chi tiêu (spend cap) và dự đoán được hạn mức nào sẽ áp dụng cho một thành viên cụ thể

- Giải thích được điều gì xảy ra với thành viên khi chạm hạn mức và ai có quyền phê duyệt yêu cầu tăng thêm hạn mức của họ

- Quyết định được mức đặt các hạn mức cho tổ chức của bạn và ai là người phụ trách xử lý yêu cầu chuyển cấp (escalation)

Đây là quyết định thứ tư trong năm quyết định trọng tâm: Chi tiêu (Spend). Bạn đã thiết lập các quy tắc cho những gì thành viên có thể xây dựng. Bài học này sẽ đề cập đến hạn mức chi tiêu (spend cap): ba cấp độ của hạn mức, điều gì xảy ra khi thành viên chạm ngưỡng, và ai là người phụ trách xử lý các yêu cầu chuyển cấp (escalation).

## Hạn mức chi tiêu là gì và nằm ở đâu

Hạn mức chi tiêu gồm ba cấp độ, từ phạm vi rộng nhất đến hẹp nhất:

- **Mức trần toàn tổ chức (organization ceiling):** tổng mức chi tiêu mà tổ chức của bạn có thể sử dụng trong một tháng bất kỳ; không có hạn mức nhóm hay ngoại lệ cho từng thành viên (per-member override) nào cho phép chi tiêu vượt quá mức này.

- **Hạn mức nhóm (group cap): giới hạn áp dụng cho từng thành viên mà mọi thành viên trong nhóm đều kế thừa, được định cỡ theo mức sử dụng thông thường của nhóm đó.**

- **Ngoại lệ cho từng thành viên (per-member override)**: giới hạn riêng của một thành viên cụ thể, được thiết lập riêng lẻ, có thể cao hơn hoặc thấp hơn mức của nhóm.

Bên dưới các hạn mức nhóm là hạn mức mặc định cho mỗi tài khoản (seat default limit), được thiết lập trong mục Spending defaults — đây là mức thành viên nhận được trước khi có bất kỳ hạn mức nhóm hay ngoại lệ nào. Khi một thành viên thuộc về hai nhóm đều có hạn mức, một thiết lập chung cho toàn tổ chức (Member limit from groups, trong mục Spending defaults) sẽ quyết định mức nào được áp dụng, và bạn có thể chọn ưu tiên hạn mức nhóm cao hơn hay thấp hơn. Hạn mức mặc định của tài khoản cũng được tính vào phép so sánh này, vì vậy nếu chọn “Higher group limit” (hạn mức nhóm cao hơn), mức mặc định cao hơn hạn mức của nhóm sẽ trở thành giới hạn của thành viên đó. Hãy cân nhắc kỹ khi thiết lập giá trị này, vì không giống như quy tắc hợp nhất quyền (permissions union) ở Bài 5 — nơi quyền rộng hơn luôn được ưu tiên — ở đây quyết định nằm ở bạn.

## Cách hạn mức hoạt động trong thực tế

Khi một thành viên chạm hạn mức, quyền sử dụng của họ sẽ bị tạm dừng. Trạng thái tạm dừng này không phải là sự cố gián đoạn dịch vụ, và cũng không có tác vụ nào được đưa vào hàng đợi để chạy sau. Thành viên đó không thể tiếp tục dùng Claude vượt quá hạn mức cho đến khi giới hạn được đặt lại vào tháng mới, hoặc cho đến khi yêu cầu nâng hạn mức được phê duyệt. Họ cũng sẽ thấy một thông báo ngay trong ứng dụng cho phép gửi yêu cầu xin thêm hạn mức. Yêu cầu này sẽ xuất hiện trên trang Usage trong Organization settings, nơi Owners, Primary Owners và bất kỳ ai có vai trò tùy chỉnh (custom role) với quyền Billing được đặt là “Can manage” đều có thể phê duyệt hoặc từ chối.

Một điểm cần lưu ý khi triển khai ở quy mô lớn: những người có quyền phê duyệt yêu cầu thường không phải là người nắm ngân sách, nên các yêu cầu gửi trực tiếp trong sản phẩm đôi khi phải chờ nhiều ngày mới có quyết định. Nếu người quản lý ngân sách đang dùng vai trò tùy chỉnh, một vai trò có quyền Billing đặt thành “Can manage” sẽ cho phép họ tự quyết định trực tiếp; hãy chỉ cấp quyền này cho vai trò của những người thực sự chịu trách nhiệm phê duyệt chi tiêu. Các tổ chức lớn thường điều hướng yêu cầu tăng hạn mức qua hệ thống ticketing nội bộ của họ — Spend Limits API hỗ trợ liệt kê, phê duyệt và từ chối yêu cầu cũng như thiết lập các giới hạn.

Thay vì đặt hạn mức cho từng người một, hãy sử dụng hạn mức nhóm làm cơ chế mở rộng quy mô: định cỡ hạn mức theo mức sử dụng thông thường của nhóm rồi để việc phân nhóm tự động gán giới hạn cho thành viên. Hạn mức nhóm không phải là một quỹ ngân sách dùng chung cho cả nhóm, và cũng không nhất thiết tỷ lệ thuận với số lượng nhân sự — nó trả lời cho câu hỏi: “một thành viên trong nhóm này thường cần bao nhiêu?”. Các ngoại lệ (override) chỉ dành cho những trường hợp cá biệt, chẳng hạn một chuyên viên phân tích cần chạy tác vụ phân tích dữ liệu nặng hàng tháng bằng Claude Code. Cách này đáp ứng đúng nhu cầu của chuyên viên đó mà không làm tăng hạn mức cho toàn bộ nhóm chứa họ.

Khi số lượng ngoại lệ theo từng thành viên tăng nhiều, Spend Limits API — một phần của Claude Enterprise Admin API (đang ở giai đoạn public beta) — cho phép thiết lập chúng bằng mã lệnh, giúp đội ngũ platform không phải chỉnh sửa thủ công từng người. Hạn mức nhóm vẫn được quản lý trong cài đặt tổ chức (organization settings). Nếu danh sách ngoại lệ cứ tiếp tục dài ra, hãy coi đó là tín hiệu cho thấy những thành viên ấy cần một nhóm riêng, chứ không phải một danh sách ngoại lệ dài hơn.

## Hạn mức tại Pluto

Pluto thiết lập mức trần toàn tổ chức dựa trên con số của người nắm ngân sách, cùng các hạn mức nhóm được định cỡ theo thành viên điển hình của từng bộ phận. Sau đợt rà soát mức sử dụng tháng đầu tiên, một số ít kỹ sư thuộc nhóm Platform có khối lượng công việc trên Claude Code vượt xa mức thông thường của nhóm đã được cấp ngoại lệ riêng thay vì tăng hạn mức chung của nhóm Platform. Việc nâng hạn mức nhóm sẽ làm tăng giới hạn cho mọi kỹ sư, kể cả những người đang sử dụng rất thoải mái trong ngưỡng cũ, vì vậy các ngoại lệ chỉ nhắm đúng vào những trường hợp đặc biệt thực sự cần thêm dư địa. Nhóm Payments & Trust sẽ trực tiếp xem xét mọi yêu cầu liên quan đến nhóm của mình.

Tiện ích tương tác dưới đây minh họa cách hạn mức nhóm và ngoại lệ cho từng thành viên kết hợp với nhau cho một thành viên, cũng như hạn mức nào sẽ được thiết lập Member limit from groups áp dụng khi cô ấy thuộc về hai nhóm.

Thanh ngang biểu thị giới hạn chi tiêu của một thành viên; hai vạch đánh dấu là hạn mức của các nhóm. **Hãy chọn một trường hợp** và quan sát sự thay đổi của thanh giới hạn so với hai vạch đó.

Không có ngoại lệ — áp dụng hạn mức nhómDevin · EngineeringNgoại lệ thấp hơn hạn mứcSam · nhân sự hợp đồng, EngineeringNgoại lệ cao hơn hạn mứcPriya · PlatformThuộc hai nhóm — thiết lập Member limit from groups quyết địnhMaya · Engineering + Platform

Hạn mức Engineering$400

Hạn mức Platform$600

$400

Không có ngoại lệ, nên giới hạn của anh ấy chính là hạn mức nhóm Engineering: $400.

giới hạn chi tiêu của thành viênđược cộng thêm bởi ngoại lệbị giảm bớt bởi ngoại lệ

Các con số chỉ mang tính minh họa, không phải dự báo. Hạn mức nhóm là giới hạn riêng cho từng thành viên được kế thừa từ nhóm, tuyệt đối không phải ngân sách dùng chung.

## 1 · Quyết định của bạn

Các hạn mức cho tổ chức của bạn sẽ được đặt ở mức nào (mức trần toàn tổ chức, các hạn mức nhóm, và bất kỳ ngoại lệ nào ngay từ ngày đầu), và ai sẽ phụ trách xử lý chuyển cấp khi thành viên chạm hạn mức?

## 2 · Các lựa chọn dành cho bạn

Đây là một quyết định cần sự cân nhắc đánh giá, chứ không đơn thuần là một nút bật/tắt. Bạn phải tự đưa ra quyết định cho cả hai khía cạnh: cách thiết lập các hạn mức và ai là người phụ trách xử lý chuyển cấp sau khi hạn mức đã được đặt. Hãy cân nhắc đồng thời các yếu tố dưới đây cho từng phần.

Bạn có thể dựa vào cấu trúc phân tầng trong [hướng dẫn mức tiêu thụ trên Claude Enterprise](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide) thay vì tự xây dựng từ đầu. Tài liệu này khuyến nghị xác định các bậc tiêu thụ theo loại vai trò trước khi triển khai (nhẹ, tiêu chuẩn và chuyên sâu — light, standard, power) để việc gán và điều chỉnh hạn mức diễn ra nhất quán. Các tác vụ mang tính agent (agentic) có thể tiêu thụ nhiều hơn trong mỗi phiên làm việc so với một cuộc trò chuyện nhanh: bao gồm Claude Code, Cowork, và một cuộc trò chuyện trong [trải nghiệm Claude hợp nhất](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization) khi được chuyển sang phiên Cowork trên đám mây.

Hãy gán một con số cho mỗi bậc dựa trên lịch sử sử dụng thực tế của tổ chức hoặc hướng dẫn định cỡ từ đội ngũ phụ trách tài khoản (nếu có), ghi lại ngày bạn thiết lập, và xem đó là con số khởi điểm để điều chỉnh dần theo mức dùng thực tế chứ không phải một mục tiêu cố định. Có hai yếu tố giới hạn con số cuối cùng bạn chọn: mức trần toàn tổ chức do người nắm ngân sách quy định, và các bề mặt công cụ (surface) mà từng nhóm thực sự được cấp ở Bài 6.

Việc thiết lập hạn mức xoay quanh ba yếu tố cân nhắc, cộng thêm một ràng buộc nếu bạn trả trước, mỗi yếu tố đều được đánh giá dựa trên lượng dữ liệu lịch sử sử dụng bạn đang có và đặc thù công việc của nhóm:

- **Định cỡ theo mức sử dụng thông thường:** phương án phù hợp nhất trong đa số trường hợp. Hạn mức nhóm được thiết kế theo nhu cầu của một thành viên điển hình trong từng nhóm, và việc phân nhóm sẽ tự động thực hiện phần gán hạn mức.

- **Bắt đầu chặt chẽ, tăng dần theo dữ liệu thực tế:** khi bạn thực sự chưa rõ mức sử dụng (chưa có dữ liệu lịch sử, mới mở các bề mặt công cụ mới), hãy đặt hạn mức khởi điểm chặt và coi mỗi yêu cầu tăng thêm là bằng chứng thực tế giúp bạn căn chỉnh lại ngân sách cho phù hợp. Tăng theo dữ liệu thực tế nghĩa là điều chỉnh lại mức nền cho hạn mức của nhóm dựa trên mức dùng ghi nhận được sau tháng đầu tiên, thay vì liên tục phê duyệt những khoản tăng nhỏ lẻ.

- **Dự phòng dư địa cho các đợt cao điểm:** một nhóm có các đợt phân tích cuối tháng hoặc khối lượng công việc mang tính mùa vụ nên được cấp hạn mức cao hơn, hoặc áp dụng các ngoại lệ thiết lập riêng cho giai đoạn cao điểm rồi gỡ bỏ sau đó, thay vì phải xử lý hàng loạt phê duyệt khẩn cấp.

- **Nếu bạn trả trước tín dụng sử dụng (usage credits):** mức trần chính là số tín dụng trả trước còn lại của bạn. Khi về 0, việc sử dụng sẽ tạm dừng trên toàn tổ chức cho đến khi bạn nạp thêm tín dụng, vì vậy người nắm ngân sách cần tham gia vào mọi thay đổi liên quan đến mức trần.

Hãy phân định rõ trách nhiệm xử lý chuyển cấp ngay tại thời điểm thiết lập hạn mức, chứ đừng đợi đến khi yêu cầu đầu tiên xuất hiện. Chỉ định rõ ai là người phê duyệt các yêu cầu thông thường — từ danh sách những người có quyền phê duyệt nêu trên — và thống nhất trước phạm vi được phép duyệt với người nắm ngân sách; bất kỳ thay đổi nào làm dịch chuyển hạn mức nhóm hoặc mức trần toàn tổ chức đều thuộc quyền quyết định của người nắm ngân sách, kèm theo số liệu giải trình về mức độ sử dụng của bạn. Việc thành viên biết rằng quy trình xử lý này tồn tại quan trọng hơn ranh giới phân chia chi tiết.

## 3 · Nếu bạn thay đổi sau này

Bạn có thể thay đổi các hạn mức một cách linh hoạt; mỗi thay đổi sẽ có hiệu lực kể từ thời điểm cập nhật.

## Tài nguyên thiết lập

Sau khi đã chốt phương án, bạn sẽ thiết lập mức trần, hạn mức nhóm và các ngoại lệ (nếu có) trong cài đặt tổ chức (organization settings).

- **[Quản lý nhóm và giới hạn chi tiêu của nhóm trên gói Enterprise](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**: cách thiết lập hạn mức cho một nhóm và vị trí cấu hình hạn mức đó.

- **[Quản lý credit sử dụng cho gói Team và gói Enterprise theo seat](https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans)**: quỹ credit toàn tổ chức mà các giới hạn chi tiêu của bạn sẽ trừ vào nếu bạn thanh toán trước credit.

- **[Cách thức hoạt động của giới hạn mức sử dụng và độ dài](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**: các giới hạn ở cấp độ model và gói dịch vụ nằm bên dưới mọi giới hạn chi tiêu bạn thiết lập.

## Hoạt động bài học

Ở nhiều tổ chức, người phụ trách ngân sách sẽ chốt các con số này; nếu tổ chức của bạn cũng vậy, phần tương ứng trong tài liệu thực hành đi kèm sẽ kiêm luôn bản tóm tắt để bạn gửi cho họ. Trong tài liệu thực hành đi kèm, hãy phác thảo:

- Bảng giới hạn chi tiêu: mức trần tổng, con số cho từng nhóm và cấp độ (tier) bạn đã chọn cho mỗi nhóm kèm lý do chọn cấp độ đó.

- Các thành viên (nếu có) mà bạn dự kiến trước sẽ cần cấp quyền vượt mức giới hạn.

- Phân cấp phê duyệt: phần nào bạn tự phê duyệt ngay trong ngày, phần nào cần chuyển lên người phụ trách ngân sách.

- Giới hạn nào được ưu tiên áp dụng khi một thành viên thuộc hai nhóm đều có đặt giới hạn chi tiêu.

- Lịch sử sử dụng của tổ chức (nếu có), chia sẻ kèm theo bảng này để cơ sở lập luận cho từng mức giới hạn đi cùng luôn với đề xuất.

**Những gì cần trình lên người phụ trách ngân sách**: bảng giới hạn chi tiêu, các trường hợp dự kiến cần vượt giới hạn, cơ chế phân cấp phê duyệt và lịch sử sử dụng làm căn cứ.

→ Ghi lại nội dung này vào tài liệu thực hành đi kèm, mục Lesson 9.

## Tài liệu tải về

- ### Tài liệu thực hành đi kèm (Word)

Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu thực hành đi kèm (PDF)

Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Bài học tiếp theo sẽ đề cập đến cách bạn được tính phí và các thiết lập giúp điều chỉnh chi tiêu mà không cần đụng tới bất kỳ giới hạn nào, nhờ vậy khi có yêu cầu tăng mức sử dụng, việc nâng con số giới hạn sẽ là lựa chọn cuối cùng thay vì lựa chọn đầu tiên của bạn.
