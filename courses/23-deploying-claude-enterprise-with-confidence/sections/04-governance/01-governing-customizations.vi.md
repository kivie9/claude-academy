# 4.1 — Quản trị các tùy chỉnh

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 4:** Quản trị
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488164
- **Bản tiếng Anh gốc:** [`01-governing-customizations.en.md`](./01-governing-customizations.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 11 phút*

Sau bài học này, bạn sẽ có thể:

- Mô tả các loại tùy chỉnh (customizations) mà bạn quản trị (skills và plugins, projects, và organization instructions)

- Giải thích lý do các tùy chỉnh cần được quản trị và cách các thiết lập thực thi một quy chế quản trị (posture) phối hợp với nhau

- Lựa chọn quy chế quản trị của bạn, bao gồm việc xác định xem một quy chế chung có phù hợp cho toàn tổ chức hay không, và nhận biết các dấu hiệu cho thấy quy chế đó không còn phù hợp

Đây là quyết định thứ ba trong năm quyết định: Quản trị (Governance). Bạn đã xác định những gì Claude có thể truy cập. Giờ đây, bạn sẽ tìm hiểu về các tùy chỉnh làm thay đổi cách Claude hoạt động và cách những thay đổi đó có thể lan tỏa khắp tổ chức của bạn. Skills, các thiết lập dùng chung và những hướng dẫn luôn bật (always-on) mà tổ chức cung cấp cho Claude đều nằm ở đây vì chúng cùng trả lời một câu hỏi ở các tầng khác nhau: phần thiết lập của một thành viên có thể tiếp cận đến những người khác ở mức độ nào?

## Tùy chỉnh người dùng và hướng dẫn cấp tổ chức

Bài học này tập trung vào ba loại tùy chỉnh. Các phần dưới đây sẽ phân tích từng loại, sau đó đi sâu vào quy chế quản trị (posture — quy tắc của tổ chức về việc ai được phép tạo, chia sẻ và mở rộng quy mô chúng) nhằm kiểm soát phạm vi lan tỏa của các tùy chỉnh này.

- **Skills và plugins**
 Một [skill](https://support.claude.com/en/articles/12512176-what-are-skills) là một thư mục chứa các hướng dẫn, script và tài nguyên mà Claude nạp vào khi tác vụ cần đến. Trên thực tế, nó đóng gói một quy trình làm việc (workflow) để Claude thực hiện nhất quán mọi lúc: chẳng hạn như trình rà soát hợp đồng bước đầu mà đội ngũ pháp lý chạy theo bộ quy chuẩn riêng, công cụ định dạng bản tóm tắt theo văn phong của bạn, hoặc mẫu báo cáo phân tích sự cố (postmortem) theo đúng template của tổ chức. Nhờ có skill, Claude đã nắm sẵn các quy ước của bạn, nên không ai phải giải thích lại chúng trong mỗi cuộc hội thoại.
 Một [plugin](https://support.claude.com/en/articles/13837440-use-plugins-in-claude) đóng gói các skills cùng với những thành phần khác (connectors, subagents) để cài đặt trọn bộ công cụ cùng một lúc; cùng một quy chế quản trị sẽ áp dụng cho cả skills và plugins, vì vậy phần còn lại của bài học sẽ dùng thuật ngữ “tùy chỉnh” (customizations) để chỉ chung nhóm này. Một plugin không thể cấp cho thành viên một connector hay tính năng (capability) mà nhóm (group) của họ chưa được cấp quyền; nó chỉ hoạt động trên những gì đã có sẵn.

- **Projects**
 Một [project](https://support.claude.com/en/articles/9517075-what-are-projects) là một không gian làm việc có ngữ cảnh (context) và tệp tin riêng, được lưu giữ xuyên suốt cho tất cả mọi người cùng làm việc trong đó. Thiết lập chia sẻ Projects quyết định xem một project do thành viên tạo ra có thể được chia sẻ với những người khác trong tổ chức hay không và ở phạm vi rộng đến đâu. Khi tắt tùy chọn “Public projects”, mọi project công khai sẽ chuyển sang chế độ riêng tư, đồng nghĩa những người chưa được thêm vào project sẽ mất quyền truy cập. Không ai có thể tạo mới một project công khai nữa, dù việc chia sẻ với các cá nhân hoặc nhóm (group) được chỉ định vẫn tiếp tục hoạt động. Tính năng chia sẻ project với một nhóm hiện đang ở giai đoạn beta, nên mức độ chi tiết bạn thấy có thể khác với tổ chức khác; bản thân thiết lập này chính là lựa chọn quy chế quản trị của bạn.

- **Organization instructions**
 [Organization instructions](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide) (Hướng dẫn cấp tổ chức) là một khối nội dung chỉ dẫn được tự động đính kèm vào các cuộc hội thoại của thành viên với Claude trên những nền tảng (surfaces) có hỗ trợ: đây chính là ngữ cảnh luôn bật của tổ chức bạn. Hãy dùng tính năng này để cung cấp cho Claude các thông tin cố định và quy tắc thường trực: tổ chức của bạn là ai và có cơ cấu ra sao, giọng điệu khi viết tài liệu hướng tới khách hàng, hoặc một quy tắc cho mọi phiên làm việc, chẳng hạn như yêu cầu trích dẫn tài liệu nguồn mỗi khi Claude dẫn lại tư liệu nội bộ. Phiên bản của Pluto sẽ xuất hiện ở phần sau của bài học này.

## Tại sao các tùy chỉnh cần được quản trị

Khả năng chia sẻ tùy chỉnh mang lại giá trị thực tiễn rõ rệt cho trải nghiệm làm việc với Claude của các thành viên. Một skill do một thành viên xây dựng có thể chuẩn hóa quy trình mà đội ngũ đang vận hành, giúp nó lan tỏa dưới dạng đồng nhất hơn, thường nhanh hơn và đạt chất lượng cao hơn. Các thành viên cũng có thể tạo ra những quy trình chưa từng tồn tại trước khi có Claude và nhân rộng chúng trên toàn tổ chức.

Mặt trái của việc này là sự bùng phát mất kiểm soát (sprawl): nếu không được quản trị, tổ chức của bạn có thể rơi vào tình trạng có hàng chục skills gần như trùng lặp, các quy trình chưa qua kiểm thử lan sang những đội nhóm cứ ngỡ chúng đã được thẩm định, hoặc dữ liệu nhạy cảm bị lộ quyền truy cập do một project được chia sẻ toàn tổ chức. Quản trị là cách bạn kiểm soát sự lan tỏa một cách có chủ đích, và trọng tâm của nó là quyết định xem bạn cho phép ai tạo mới và nhân rộng các tùy chỉnh.

Việc quản trị xoay quanh ba câu hỏi cốt lõi:

- Các tùy chỉnh được phép làm gì khi chúng chạy?

- Ai có thể tạo chúng, và ai có thể sử dụng chúng?

- Chúng được chuyển từ thành viên xây dựng đến những người khác bằng cách nào?

## Những gì các tùy chỉnh có thể làm khi chạy

Những gì một skill được phép thực hiện khi chạy phụ thuộc vào các tính năng (capabilities) được bật: một số skills chạy code, số khác tìm kiếm web hoặc đọc tệp tin. Một skill chỉ chạy được khi tính năng mà nó cần đang ở trạng thái bật, vì vậy khi kích hoạt một tính năng, hãy kiểm tra đồng thời cả hai nút bật/tắt: tính năng đó và các skills mà đội ngũ của bạn cần dùng có phụ thuộc vào nó. Skills yêu cầu quyền thực thi code: trong Organization settings, bạn cần bật thiết lập Cloud code execution and file creation (một số bảng điều khiển vẫn hiển thị là Code execution and file creation) cùng với Skills trước khi thành viên có thể sử dụng bất kỳ skill nào. Nếu bạn tắt một tính năng mà skill phụ thuộc trên toàn tổ chức, skill mà đội ngũ tài chính muốn dùng (ví dụ: công cụ tóm tắt nghiên cứu) sẽ hoàn toàn không khả dụng.

## Ai có thể tạo và sử dụng chúng

Việc thành viên có thể tạo và sử dụng skills hay không là một thiết lập cấp toàn tổ chức. Đây là một trong số ít các thiết lập nằm ở tầng cao hơn các nhóm (groups) thay vì gắn vào một nhóm cụ thể, mặc dù quyền Create skills của một vai trò tùy chỉnh (custom role) sẽ quyết định ai được phép xây dựng, còn các quyền chia sẻ của vai trò đó sẽ quyết định ai được phép chia sẻ. Tuy nhiên, việc phân phối vẫn có thể gắn với từng nhóm: một skill được đóng gói vào plugin có thể được gán cho một nhóm cụ thể, nhờ đó chỉ nhóm đó mới nhìn thấy nó.

## Cách chúng đến tay những người khác

Cách một skill lan tỏa được kiểm soát bởi bốn cơ chế phân phối riêng biệt, tạo nên quy chế quản trị của bạn:

- **Cấp phát bởi Owner (Owner provisioning)**: Owner tải lên một skill và nó sẽ xuất hiện trong danh sách skills của mọi thành viên ở trạng thái bật mặc định (thành viên có thể tự tắt đối với tài khoản của mình). Chỉ các Owner, và bất kỳ ai có vai trò được đặt quyền Libraries là “Can manage”, mới có thể thêm hoặc xóa những skills này.

- **Chia sẻ Skill (Skill sharing — bật mặc định trừ khi tổ chức của bạn đã thiết lập tùy chọn riêng cho skills)**: thành viên chia sẻ trực tiếp một skill hoặc plugin do họ tạo với những đồng nghiệp cụ thể; người nhận có thể sử dụng nhưng không thể chỉnh sửa.

- **Chia sẻ với nhóm (Share with groups — tắt mặc định)**: thành viên chia sẻ một skill hoặc plugin với toàn bộ một nhóm có bật thiết lập “Share resources with this group”.

- **Xuất bản (Publishing — “Off”, “Requires review”, hoặc “Open”)**: thành viên gửi một skill hoặc plugin lên thư viện tổ chức (organization library), nơi nó có thể tiếp cận toàn bộ tổ chức (khi xét duyệt, người phê duyệt sẽ chọn cấp cho tất cả mọi người hay chỉ các nhóm cụ thể). Với “Off”, thành viên không thể gửi lên, dù Owner vẫn có thể trực tiếp thêm skills cho toàn tổ chức. Với “Requires review”, mỗi lần gửi và mỗi phiên bản cập nhật sau đó đều phải chờ Owner, hoặc người có vai trò đặt quyền Libraries là “Can manage”, phê duyệt; không ai được tự phê duyệt bản gửi của chính mình. Với “Open”, các bản gửi có thể xuất bản ngay mà không cần xét duyệt. Nếu chưa ai trong tổ chức của bạn chọn giá trị cho Publishing, hệ thống sẽ áp dụng một giá trị mặc định và giá trị này không giống nhau ở mọi tổ chức, vì vậy hãy kiểm tra xem tổ chức bạn đang dùng mức nào.

## Mô hình quản trị của Pluto

Pluto áp dụng một quy chế quản trị phân tách (split posture): thành viên ở hầu hết các nhóm có thể tự do xây dựng và chia sẻ trong phạm vi nhóm của mình, còn bất kỳ tùy chỉnh nào muốn đưa ra ngoài nhóm đều phải qua một người xét duyệt (reviewer) được chỉ định trong nhóm đó; riêng nhóm Payments & Trust áp dụng chặt chẽ hơn, nên mọi thứ được tạo ở đây hoàn toàn không được chia sẻ cho đến khi được phê duyệt (approve-first), một quy tắc mà Pluto thực thi thông qua người xét duyệt và chính sách nội bộ; một vai trò tùy chỉnh (custom role) cũng có thể tắt tính năng chia sẻ skill và chia sẻ project đối với thành viên của một nhóm nếu bạn muốn hệ thống trực tiếp ràng buộc một phần quy tắc như vậy. Phần Organization instructions của Pluto nêu rõ tên Pluto, năm đơn vị kinh doanh và văn phong chuẩn khi viết cho khách hàng. Nội dung như sau: “Bạn đang hỗ trợ Pluto, một công ty fintech với năm đơn vị kinh doanh: Retail, B2B, Payments & Trust, Platform và Ops. Văn phong viết cho khách hàng cần rõ ràng, ngắn gọn, theo đúng phong cách chuẩn của Pluto.”

Tiện ích tương tác dưới đây theo dõi một skill đi qua vòng lặp xây dựng – xét duyệt – xuất bản: hãy chuyển đổi giữa các quy chế quản trị — chế độ tự do xây dựng kèm xét duyệt khi lan tỏa của Pluto cho hầu hết các nhóm, và chế độ phê duyệt trước (approve-first) cho Payments & Trust — để quan sát vị trí đặt cổng xét duyệt (review gate).

**Chuyển đổi quy chế quản trị** và quan sát vị trí đặt cổng xét duyệt cũng như Skill nào bị chặn lại.

Tự do xây dựng, lan tỏa có xét duyệt · Pluto (hầu hết các nhóm) | Phê duyệt trước · Payments & Trust | Tập trung hóa | Hoàn toàn mở

Skill

Xây dựng · Bất kỳ thành viên nào

Kiểm tra sơ bộ · Bất kỳ thành viên nào

Đề xuất mở rộng · Người xét duyệt được chỉ định

Lan tỏa · Bất kỳ thành viên nào

Cổng xét duyệt

notes-formatter · do một thành viên xây dựng

pricing-helper · do một thành viên xây dựng

customer-data-lookup · do một thành viên xây dựng · tiếp cận dữ liệu thuộc diện quản lý

Trả lại để chỉnh sửa

refund-handler · do một thành viên xây dựng

**Đã qua giai đoạn này** · Bị chặn tại cổng xét duyệt · **Chưa từng đạt tới**

## 1 · Quyết định của bạn

Chính sách tùy biến của bạn: các thành viên được tự do tạo và chia sẻ skill, plugin và project đến mức nào, và liệu một chính sách duy nhất có phù hợp cho toàn bộ tổ chức hay không?

## 2 · Các lựa chọn dành cho bạn

Không có một chính sách chung nào mà hầu hết các công ty đều áp dụng ở đây; chính sách này sẽ đi theo cách công ty bạn đang quản lý các công cụ do chính nhân sự nội bộ xây dựng. Ba mô hình chính sách sau bao quát hầu hết các trường hợp:

| | **Lựa chọn** | | **Khi nào nên chọn** | | **Ý nghĩa và tác động** | |

| | **Tự do xây dựng, kiểm duyệt khi phổ biến** | | Bạn muốn các thành viên thoải mái thử nghiệm và xây dựng, đồng thời bạn có một nhóm CoE (Center of Excellence) hoặc nhóm tiên phong đủ năng lực thẩm định những gì được lan tỏa ra ngoài phạm vi người tạo. | | Ai cũng có thể tự xây dựng các tùy biến cho riêng mình, nhưng việc đưa một tùy biến lên phạm vi toàn tổ chức phải trải qua khâu kiểm duyệt trước. Các thành viên vẫn tiếp tục thử nghiệm tự do, và khi Publishing được đặt thành Requires review, mọi nội dung thành viên gửi lên sẽ chưa thể vào thư viện tổ chức cho đến khi có người kiểm duyệt phê duyệt.**Cài đặt**: Bật Skill sharing, đặt Publishing thành Requires review. | |

| | **Tập trung** | | Bạn đã có sẵn một đội ngũ chuyên trách quản lý quy trình tạo lập và mở rộng các công cụ nội bộ, và bạn muốn các tùy biến Claude cũng đi theo quy trình đó. | | Một đội ngũ chuyên trách sẽ xây dựng và thẩm định toàn bộ; các thành viên chỉ cài đặt từ những gì đã được phát hành cho tổ chức. Mọi thứ đưa vào sử dụng đều đáp ứng đúng tiêu chuẩn của bạn; đánh đổi lại là tốc độ lan tỏa chậm hơn.**Cài đặt**: Tắt Skill sharing, đặt Publishing thành Off; chỉ Owner mới có quyền cấp phát. | |

| | **Mở hoàn toàn** | | Phù hợp với tổ chức quy mô nhỏ hoặc có mức độ tin cậy cao, nơi các thành viên vốn tự kiểm tra chéo công việc của nhau và quy trình kiểm duyệt chính thức chỉ làm chậm tiến độ. | | Bất kỳ ai cũng có thể xây dựng, chia sẻ và cài đặt; việc thẩm định dựa trên sự tin cậy giữa các thành viên thay vì quy trình bắt buộc. Không có rào cản nào chặn việc phổ biến.**Cài đặt**: Bật toàn bộ tính năng chia sẻ, đặt Publishing thành Open. | |

## 3 · Nếu bạn thay đổi lựa chọn này sau này

Hầu hết các thiết lập chính sách đều có thể đảo ngược dễ dàng: chỉ cần thay đổi một thiết lập và nó sẽ áp dụng từ thời điểm đó trở đi mà không cần thao tác hoàn tác thủ công. Tuy nhiên, hai chiều thay đổi không tác động giống nhau. Nới lỏng thì hoàn toàn thoải mái — cho phép xây dựng và chia sẻ nhiều hơn thì thành viên sẽ có thêm không gian sáng tạo. Siết chặt mới là chiều bạn cần cân nhắc kỹ lưỡng, và có hai thiết lập hoạt động theo hướng trái ngược nhau. Việc tắt “Public projects” sẽ tác động ngược lên các project đang có sẵn: các project công khai sẽ chuyển thành riêng tư, và chúng vẫn giữ trạng thái riêng tư ngay cả khi bạn bật lại tính năng này. Ngược lại, một thiết lập Publishing chặt chẽ hơn sẽ không xóa bất kỳ nội dung nào đã được phát hành trước đó — chúng vẫn nằm trong thư viện tổ chức cho đến khi Owner gỡ bỏ — vì vậy bạn cần rà soát các skill đang được sử dụng phổ biến theo quy định mới và gỡ bỏ những skill không đạt chuẩn.

## Tài nguyên thiết lập

Khi bạn đã đưa ra quyết định, các thiết lập về tạo và chia sẻ, thực thi mã (code execution), chia sẻ project và chỉ dẫn cấp tổ chức (organization instructions) đều nằm trong phần Organization settings.

- **[Skill là gì?](https://support.claude.com/en/articles/12512176-what-are-skills)**: giải thích skill là gì và hoạt động ra sao từ góc độ thành viên, trước khi bạn thiết lập chính sách quản trị cho chúng.

- **[Cấp phát và quản lý skill cho tổ chức của bạn](https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization)**: hướng dẫn tạo, kích hoạt và quản trị skill, bao gồm các thiết lập chia sẻ toàn tổ chức và Publishing mà bạn cấu hình tại đây.

- **[Project là gì?](https://support.claude.com/en/articles/9517075-what-are-projects)**: tìm hiểu project là gì và chứa những gì, giúp bạn quyết định phạm vi chia sẻ phù hợp.

- **[Quản lý quyền hiển thị và chia sẻ project](https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing)**: các thiết lập chia sẻ project nằm trong Organization settings.

- **[Kiểm soát chia sẻ project cho tổ chức của bạn](https://support.claude.com/en/articles/9927533-control-project-sharing-for-your-organization)**: tác động khi tắt “Share projects” hoặc “Public projects”, và cách thiết lập quyền chia sẻ project theo vai trò.

- **[Thiết lập chỉ dẫn cấp tổ chức](https://support.claude.com/en/articles/14546867-set-organization-instructions)**: vị trí thiết lập các chỉ dẫn, ai có quyền cấu hình và giới hạn ký tự.

- **[Hướng dẫn sử dụng Claude Enterprise](https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide)**: phần organization instructions — những chỉ dẫn thường trực đi kèm trong mọi cuộc hội thoại.

- **[Mở rộng quy trình làm việc với Claude Cowork tại tổ chức của bạn](https://academy.claude.com/tutorials/scaling-workflows-with-claude-cowork-at-your-organization)**: mô hình chia sẻ quy mô lớn trong thực tế, từ thư viện hướng dẫn của Claude.

## Hoạt động bài học

**Những nội dung cần trao đổi với người phụ trách quản trị (governance owner) và trưởng bộ phận bảo mật (security lead)**: chính sách bạn đã chọn, ai là người kiểm duyệt các tùy biến trước khi phổ biến toàn tổ chức và áp dụng cho những nhóm nào, cũng như việc có bật thực thi mã (code execution) hay không và dành cho đối tượng nào. Nếu bạn không phải người duy nhất có quyền quyết định chính sách này, đây chính là bản tóm tắt để trình bày với họ.

Trước khi ghi nhận chính sách, hãy đối chiếu với ba câu hỏi mà bạn đã có thể tự trả lời ngay lúc này:

- Chính sách nào trong ba lựa chọn phù hợp nhất với cách công ty bạn đang quản lý các công cụ do nhân sự nội bộ tự xây dựng hiện nay, và liệu có nhóm bộ phận chịu quy định nghiêm ngặt nào cần áp dụng chính sách chặt chẽ hơn phần còn lại không?

- Nếu chính sách của bạn có khâu kiểm duyệt, ai sẽ là người kiểm duyệt và phụ trách cho những nhóm nào?

- Phần chỉ dẫn cấp tổ chức nên viết gì: hai hoặc ba dòng mà mọi cuộc hội thoại cần mang theo để giới thiệu tổ chức của bạn là ai và những tiêu chuẩn mà Claude cần tuân thủ?

→ Ghi lại nội dung này vào tài liệu thực hành đi kèm (work-along companion), mục Lesson 8.

## Tài liệu tải xuống

- ### Tài liệu thực hành đi kèm (Word)

Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu thực hành đi kèm (PDF)

Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Giờ đây, các thành viên đã có thể xây dựng và chia sẻ trong phạm vi bạn thiết lập. Học phần tiếp theo, Chi tiêu (Spend), sẽ chuyển sang khía cạnh chi phí của các hoạt động đó: nơi đặt các hạn mức chi tiêu (spend cap) trong toàn tổ chức và ai là người xử lý khi một thành viên chạm ngưỡng hạn mức.
