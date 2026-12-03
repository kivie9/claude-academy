# 3.2 — Connectors

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 3:** Quyền truy cập
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488162
- **Bản tiếng Anh gốc:** [`02-connectors.en.md`](./02-connectors.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 10 phút*

Sau bài học này, bạn sẽ có thể:

- Nêu tên ba cổng kiểm soát (gate) cho phép sử dụng connector và hiểu cách cấu hình những phần bạn nắm quyền kiểm soát

- Giải thích cách cơ chế ủy quyền do doanh nghiệp quản lý (enterprise-managed authorization - EMA) giúp bạn cấp quyền truy cập connector tập trung

- Giải thích sự khác biệt giữa quyền đọc và quyền ghi, đồng thời quyết định nhóm nào được cấp connector nào và ở mức độ nào

Đây vẫn là quyết định thứ hai trong năm quyết định: Quyền truy cập (Access). Bạn đã quyết định những bề mặt sản phẩm và tính năng nào các nhóm của bạn có thể truy cập; giờ là lúc quyết định những công cụ và nguồn dữ liệu nào Claude có thể kết nối tới.

## Connector là gì

Connector cấp cho Claude quyền truy cập vào một ứng dụng khác (ổ lưu trữ drive, wiki, hệ thống theo dõi ticket của bạn) để các thành viên có thể đưa ngữ cảnh công việc trực tiếp (live context) vào cuộc trò chuyện thay vì phải sao chép dán hoặc tải tệp lên. Phạm vi tiếp cận đó vừa là giá trị vừa là rủi ro, nên quyền truy cập connector được kiểm soát qua ba cổng riêng biệt. Đây cũng là yếu tố thúc đẩy việc áp dụng sớm: một nhóm kết nối công cụ sớm sẽ có ngay ngữ cảnh trực tiếp để làm việc từ ngày đầu tiên, vì vậy việc bật connector đầu tiên cho một nhóm là một trong những bước đi mang lại đòn bẩy cao nhất khi triển khai.

## Ba cổng kiểm soát

Giữa bất kỳ connector nào và việc một thành viên thực sự sử dụng được nó có ba cổng kiểm soát, và cả ba cổng đều phải mở thì Claude mới có thể truy cập dữ liệu của connector đó.

| | **Cổng kiểm soát** | | **Phạm vi kiểm soát** | | **Người thiết lập** | | **Nếu đóng** | |

| | **Cổng tổ chức (Organization gate)** | | Connector đó có khả dụng trong tổ chức của bạn hay không | | Owner hoặc Primary Owner | | Không ai nhìn thấy connector đó, bất kể vai trò nào | |

| | **Cổng vai trò (Role gate)** | | Vai trò của một nhóm có bao gồm connector đó hay không | | Owner hoặc Primary Owner | | Một số nhóm có connector này; nhóm của thành viên đó thì không | |

| | **Cổng thành viên (Member gate)** | | Thành viên đó đã kết nối tài khoản của riêng họ để ủy quyền cho Claude hành động thay mình hay chưa | | Chính thành viên đó | | Connector đã được cấp, nhưng chưa thể sử dụng cho đến khi thành viên kết nối tài khoản | |

Quyền truy cập connector của mỗi nhóm được thiết lập trong tab Connectors của vai trò tùy chỉnh (custom role) tương ứng. Các vai trò tùy chỉnh đã có sẵn từ trước được đặt ở mức “Always allow” (Luôn cho phép) trên mọi connector, nên thành viên vẫn giữ nguyên quyền truy cập hiện có cho đến khi bạn thu hẹp vai trò đó; hãy kiểm tra tab Connectors của từng vai trò. Một vai trò bạn tạo mới hiện tại sẽ bắt đầu ở mức “Needs approval” (Cần phê duyệt — thành viên phải xác nhận mỗi lần gọi) trên mọi connector.

## Những gì bạn kiểm soát

Trong hai cổng thuộc quyền mình, bạn nắm ba quyền kiểm soát sau:

- Các connector bạn thêm vào tổ chức của mình.

- Phân quyền theo từng nhóm: nhóm nào được sử dụng connector nào.

- Mức độ truy cập (nếu connector hỗ trợ): chỉ đọc (read-only) hoặc đọc-ghi (read-write). Trong sản phẩm, các công cụ ghi và xóa của một connector được đặt riêng lẻ ở trạng thái “Always allow” (Luôn cho phép), “Needs approval” (Cần phê duyệt) hoặc “Blocked” (Bị chặn), do đó chặn chúng sẽ giữ connector ở chế độ chỉ đọc.

Khi truy cập một connector, Claude kế thừa chính các quyền của thành viên từ dịch vụ được kết nối: nếu thành viên không thể truy cập một tệp, kênh hoặc bản ghi cụ thể trong hệ thống nguồn, ranh giới quyền hạn đó cũng được áp dụng qua connector.

Phạm vi mạng của Claude Code — tức các tên miền được phép mà trưởng nhóm nền tảng (platform lead) thiết lập trong phần cài đặt được quản lý (Bài 6) — thực chất là cùng một câu hỏi áp dụng ở tầng mạng, vì vậy hãy trao đổi về nó trong cùng cuộc thảo luận với danh sách connector.

## Ủy quyền do doanh nghiệp quản lý (EMA)

Theo mặc định, cổng thứ ba thuộc về thành viên: họ tự kết nối tài khoản của mình và bạn không thể làm thay họ. Với hầu hết tổ chức thì cách này hoạt động ổn, nhưng điều đó có nghĩa là bạn không thể đảm bảo connector thực sự đã hoạt động cho nhóm mà bạn đã phân quyền.

Cơ chế ủy quyền do doanh nghiệp quản lý (Enterprise-managed authorization - EMA) lấp đầy khoảng trống đó. Thay vì từng thành viên tự kết nối tài khoản, bạn cấp quyền truy cập tập trung thông qua nhà cung cấp danh tính (IdP) của tổ chức: một khi connector được bật, mọi người trong phạm vi phân quyền sẽ tự động có sẵn connector ngay lần đăng nhập đầu tiên, với quyền hạn được kế thừa từ các nhóm và vai trò IdP hiện có. Quy trình thu hồi quyền khi nhân sự nghỉ việc (offboarding) đều đi qua IdP trong cả hai trường hợp. EMA chỉ khả dụng cho những connector mà nhà cung cấp đã xây dựng hỗ trợ, nên một số connector trong danh sách của bạn vẫn phải đi qua cổng thành viên. Bài viết [Authorize MCP connectors for your entire organization](https://support.claude.com/en/articles/15537633-authorize-mcp-connectors-for-your-entire-organization) trình bày chi tiết chức năng của EMA, những connector và nhà cung cấp danh tính nào hỗ trợ nó, cùng cách thiết lập (MCP là chuẩn mở làm nền tảng xây dựng các connector).

## Quyền đọc và quyền ghi

Quyền truy cập connector có hai cấp độ, đi kèm mức độ rủi ro khác nhau. Quyền đọc — cấp độ rủi ro thấp hơn — cho phép Claude xem hệ thống: lấy tài liệu, tìm kiếm trong hệ thống theo dõi, đọc bảng điều khiển, v.v. Quyền ghi cho phép Claude thay đổi dữ liệu: tạo ticket, chỉnh sửa trang, tạo bản ghi mới, v.v. Cấp quyền ghi đồng nghĩa với việc Claude, khi hành động thay cho thành viên, có thể thay đổi hoặc ghi đè thông tin trong ứng dụng được kết nối (trong Cowork và [trải nghiệm Claude hợp nhất](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization), thành viên vẫn phải xác nhận từng thao tác ghi trừ khi tùy chọn Allow “Always allow” for connector tools được bật). Đó là lý do quyền ghi cần một mức phê duyệt khác: hãy cân nhắc để người chịu trách nhiệm rủi ro dữ liệu mà bạn đã chỉ định ở Bài 2 phê duyệt các yêu cầu cấp quyền ghi, nhằm đảm bảo rủi ro được quản lý bởi đúng người chịu trách nhiệm.

Connectors là thay đổi dễ nhận thấy nhất mà bạn sẽ kích hoạt: các thành viên nhận ra ngay khoảnh khắc Claude đột nhiên có thể truy cập trực tiếp dữ liệu của họ. Hãy thông báo mỗi khi một connector mới được cung cấp, và nêu rõ điều gì thay đổi và không thay đổi đối với thành viên: connector giờ đã khả dụng cho họ, nhưng từng thành viên vẫn tự chọn có bật nó lên hay không. Hãy chuyển các yêu cầu thêm connector mới qua người phụ trách quyền truy cập (access owner) mà bạn đã chỉ định ở Bài 2.

## Các connector của Pluto

Pluto đã thêm drive và wiki ở chế độ chỉ đọc cho mọi nhóm, đồng thời thêm hệ thống theo dõi ticket ở chế độ đọc-ghi cho nhóm Engineering — nhóm có quy trình làm việc tạo ticket suốt cả ngày — với sự phê duyệt của người chịu trách nhiệm rủi ro cho quyền ghi đó. Nhóm Payments-eng (đã được tách khỏi Engineering ở Bài 5) vẫn giữ chế độ chỉ đọc, và bất kỳ connector nào chứa dữ liệu nằm ngoài phạm vi phụ trách của nhóm đều bị tắt hoàn toàn khỏi nhóm đó — thể hiện lập trường kiểm soát chặt chẽ hơn mà Payments & Trust luôn áp dụng.

Tiện ích tương tác dưới đây mô phỏng ba cổng kiểm soát của Pluto cho một connector: hãy đóng hoặc mở bất kỳ cổng nào để xem ai nắm quyền kiểm soát cổng đó và từng thành viên sẽ trải nghiệm ra sao.

**Đóng hoặc mở bất kỳ cổng nào.** Connector chỉ tiếp cận được thành viên khi mọi cổng phía trên họ đều đang mở.

Pluto EnterpriseConnector kho dữ liệu khách hàng**Đã thêm

B2BCông cụ ghi: Luôn cho phépMở

Payments & TrustCông cụ ghi: Bị chặn · chỉ đọcMở

OpsCông cụ ghi: Cần phê duyệtĐóng

D

Dana

đã kết nối

M

Marco

Kết nối

P

Priya

Kết nối

S

Sam

Kết nối

L

Lee

không có quyền truy cập

N

Nia

không có quyền truy cập

Đang tiếp cận 1** trên 6 thành viênXác thực do doanh nghiệp quản lý · tổ chức kết nối một lần cho tất cả

## 1 · Quyết định của bạn

Mỗi nhóm được cấp những connector nào, và ở mức độ nào: chỉ đọc hay đọc-ghi cho từng công cụ?

## 2 · Các lựa chọn dành cho bạn

Quyền truy cập connector xét cho cùng là một quyết định đánh giá về rủi ro: với mỗi connector, hãy tự hỏi công việc của nhóm nào thực sự cần quyền ghi hằng tuần.

| | **Lựa chọn** | | **Khi nào nên chọn** | | **Ý nghĩa và tác động** | |

| | **Chỉ đọc (read-only), giới hạn cho các nhóm có công việc gắn liền với hệ thống đó** | | Hầu hết tổ chức chọn phương án này trừ khi rơi vào tình huống bên dưới. | | Quyền đọc mang lại giá trị ngay lập tức: bản thân việc truy xuất và tìm kiếm đã tạo ra hiệu quả thực tế. Cách này giúp tránh phải giải quyết bài toán Claude được phép thay đổi gì trong hệ thống, trong lúc tổ chức quan sát xem thành viên thực sự sử dụng phạm vi kết nối đó như thế nào. Mô hình phổ biến là cấp quyền ghi sau, khi một quy trình làm việc đã chứng minh được nhu cầu và được người chịu trách nhiệm rủi ro phê duyệt. | |

| | **Cấp quyền ghi theo lộ trình kèm phê duyệt** | | Quy trình làm việc của nhóm rõ ràng cần Claude ghi dữ liệu vào hệ thống (tạo ticket, cập nhật trang) và người chịu trách nhiệm rủi ro chấp thuận điều đó. | | Nhóm bắt đầu với quyền chỉ đọc như mọi nhóm khác, rồi được cấp quyền ghi khi nhu cầu đã thể hiện rõ và có sự phê duyệt từ người chịu trách nhiệm rủi ro. Khi đó Claude có thể thay đổi hệ thống thay mặt thành viên, với trách nhiệm rủi ro thuộc về người đã phê duyệt. | |

## 3 · Nếu bạn thay đổi quyết định sau này

Cài đặt connector hoàn toàn có thể đảo ngược: các connector bạn đã thêm, phạm vi phân quyền của từng nhóm, cũng như chế độ chỉ đọc hay đọc-ghi đều có thể điều chỉnh trong phần cài đặt tổ chức. Mở rộng quyền không gây bất tiện gì cho thành viên. Tuy nhiên, việc thu hẹp quyền cần được xử lý cẩn trọng: thu hồi quyền ghi hoặc gỡ bỏ một connector sẽ làm gián đoạn các quy trình làm việc mà thành viên đã xây dựng dựa trên đó. Thực hành tốt nhất là luôn thông báo trước mọi thay đổi về quyền truy cập để các thành viên nắm rõ.

## Thiết lập tài nguyên

Khi đã đưa ra quyết định, hãy thiết lập các Connectors cho tổ chức của bạn. Các Connectors bạn thêm vào và phạm vi áp dụng của từng nhóm sẽ nằm cùng với phần quản lý nhóm và phân quyền vai trò (role assignments) trong mục Organization settings; và khi sử dụng EMA, đó cũng là nơi bạn trực tiếp thiết lập lớp kiểm soát tập trung cho thành viên.

- **[Sử dụng Connectors để mở rộng khả năng của Claude](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)**: Connector là gì và hoạt động ra sao từ góc độ thành viên — chính là đối tượng bạn đang kiểm soát quyền truy cập.

- **[Bắt đầu với custom connector sử dụng remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)**: cách xây dựng và thêm một custom connector, giúp bạn nắm rõ thứ mình đang phê duyệt.

- **[Thiết lập quyền dựa trên vai trò trên gói Enterprise](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: cách các vai trò tùy chỉnh (custom roles) kiểm soát những Connectors nào từng nhóm được phép sử dụng.

- **[Ủy quyền MCP connectors cho toàn tổ chức](https://support.claude.com/en/articles/15537633-authorize-mcp-connectors-for-your-entire-organization)**: cơ chế enterprise-managed authorization (ủy quyền do doanh nghiệp quản lý) — tác dụng, những Connectors và nhà cung cấp danh tính (identity providers) nào hỗ trợ, cùng cách thiết lập.

- **[Enterprise-managed authorization (tài liệu MCP)](https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization)**: tiêu chuẩn đứng sau EMA.

- **[Cấu hình công cụ Bash chạy trong sandbox](https://code.claude.com/docs/en/sandboxing)**: phạm vi truy cập mạng của Claude Code — danh sách tên miền được phép trong sandbox tại phần cài đặt được quản lý (managed settings) do trưởng nhóm nền tảng (platform lead) của bạn phụ trách.

## Hoạt động bài học

Điền vào bảng connector trong tài liệu thực hành đi kèm: tên connector, nhóm đối tượng được cấp, và mức độ truy cập (chỉ đọc hoặc đọc-ghi).

**Nội dung cần trao đổi với người chịu trách nhiệm quản lý rủi ro (risk owner):** mọi dòng có quyền ghi (write access) — bao gồm quy trình làm việc (workflow) cần quyền đó, nhóm người dùng nắm giữ quyền, và phần phân tích rủi ro giữa quyền đọc và quyền ghi từ mục trên.

→ Ghi lại nội dung này vào tài liệu thực hành đi kèm (work-along companion), mục Lesson 7.

## Tài liệu tải xuống

- ### Tài liệu thực hành đi kèm (Word)

Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu thực hành đi kèm (PDF)

Cùng kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Học phần tiếp theo, Governance (Quản trị), sẽ đi sâu vào mức độ tự do của thành viên khi tùy chỉnh chính Claude: các Skills họ xây dựng, cách chia sẻ những Skills đó, cùng các chỉ dẫn cấp tổ chức (organization instructions) định hình hành vi của Claude cho mọi người và định hướng quản trị bao quát cả ba khía cạnh này.
