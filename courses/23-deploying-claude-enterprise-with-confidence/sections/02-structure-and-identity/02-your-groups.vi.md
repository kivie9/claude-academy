# 2.2 — Các nhóm của bạn

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 2:** Cấu trúc & Định danh
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488159
- **Bản tiếng Anh gốc:** [`02-your-groups.en.md`](./02-your-groups.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 9 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích khái niệm nhóm (group) và cách hầu hết mọi cơ chế kiểm soát về sau đều gắn với nhóm thay vì từng thành viên riêng lẻ

- Dự đoán quyền hạn mà một thành viên nhận được khi thuộc về hai nhóm, cũng như cách giới hạn các khả năng một cách có chủ đích

- Chọn mô hình tổ chức nhóm phù hợp và nắm rõ chi phí khi thay đổi ánh xạ (mapping) sau khi các thành viên đã bắt đầu làm việc với Claude

Nội dung này vẫn nằm trong quyết định đầu tiên trong năm quyết định: Cấu trúc & Danh tính (Structure & Identity). Bạn đã thiết lập xong ranh giới tổ chức. Giờ đây, bạn có thể chuyển sang phần bên trong ranh giới đó: các nhóm và những vai trò (role) mà chúng nắm giữ. Nhóm chính là đơn vị mà hầu hết mọi quyết định tiếp theo sẽ gắn vào.

## Nhóm là đơn vị mà hầu hết mọi cơ chế kiểm soát gắn vào

Mọi nội dung còn lại trong học phần này đều xuất phát từ bản chất của nhóm và những gì nhóm đó mang theo.

- **Nhóm là một tập hợp thành viên được đặt tên.**
 Nhà cung cấp danh tính (identity provider) của bạn đã phân loại sẵn các thành viên vào từng nhóm, và Claude tự động đọc chúng thông qua đồng bộ SCIM. Tổ chức của bạn có thể có từ vài trăm đến hàng chục nghìn thành viên, nên việc cấu hình từng người một sẽ không thể mở rộng. Nhóm cho phép bạn cấu hình các khả năng cho nhiều thành viên cùng lúc thay vì thao tác từng người.

- **Một cấu trúc nhóm duy nhất bao phủ mọi nền tảng trong hợp đồng của bạn.**
 Bạn chỉ xây dựng một cấu trúc nhóm chung, không phải mỗi nền tảng một cấu trúc riêng (ví dụ: Cowork hay Claude Code). Vai trò bạn gắn cho một nhóm sẽ được áp dụng trên tất cả các bề mặt sản phẩm của Claude, nên những quyền mà vai trò đó cấp ở một sản phẩm sẽ không cần phải thiết lập lại cho sản phẩm khác.

- **Hầu như mọi thiết lập trong bốn quyết định tiếp theo đều gắn với một nhóm:**
 Gần như mọi thứ bạn cấu hình đều được áp dụng cho cấp nhóm; chỉ một số ít thiết lập đóng vai trò là mức trần toàn tổ chức, và các bài học sẽ chỉ rõ những trường hợp đó khi đề cập đến.

Nếu sau này bạn muốn giới hạn một cơ chế kiểm soát cho một tập con cụ thể (“chỉ ba thành viên này”, “mọi người trừ nhân sự hợp đồng”), đó thường là dấu hiệu cho thấy cấu trúc tổ chức của bạn cần thêm một nhóm mới.

## Cách hoạt động của RBAC: thành viên, nhóm, vai trò

Claude Enterprise sử dụng cơ chế kiểm soát truy cập dựa trên vai trò — RBAC (role-based access control). Cơ chế này gồm ba thành phần:

- **Thành viên (Members):** nhân sự trong tổ chức của bạn.

- **Nhóm (Groups):** các tập hợp thành viên được đặt tên, đồng bộ từ nhà cung cấp danh tính (IdP) qua SCIM hoặc, nếu không đồng bộ, được tạo thủ công trong Organization settings (Cài đặt tổ chức).

- **Vai trò (Roles):** các tập quyền hạn bạn gắn vào một nhóm. Mọi thành viên sử dụng custom role (vai trò tùy chỉnh) đều nhận được những quyền mà các vai trò trên nhóm của họ cấp.

Bạn thiết lập quyền truy cập theo vai trò, không phải theo từng thành viên. Để biết một thành viên có thể làm gì, hãy xem các vai trò gắn với những nhóm mà họ thuộc về. Khi bạn thay đổi một vai trò, quyền của mọi thành viên trong nhóm đó sẽ thay đổi đồng loạt.

Có ba loại vai trò:

- **Vai trò quản trị (Primary Owner, Owner, Admin):** quyết định ai có thể thay đổi các thiết lập, chẳng hạn như mời thành viên, chỉnh sửa hạn mức sử dụng (cap) và xem thanh toán (hai quyền sau yêu cầu từ cấp Owner trở lên). Một Admin có thể quản lý thành viên nhưng không xem được thông tin thanh toán; một Owner có thể thực hiện hầu hết các tác vụ quản trị, ngoại trừ một số quyền dành riêng cho Primary Owner như xuất dữ liệu của tổ chức và chuyển giao vai trò Primary Owner cho người khác; hãy kiểm tra tài liệu [Roles and permissions](https://support.claude.com/en/articles/9267276-roles-and-permissions) để xem danh sách đầy đủ trước khi quyết định ai sẽ giữ vai trò Primary Owner.

- **Vai trò người dùng (User):** quyết định những gì thành viên có thể làm trong Claude, bao gồm các khả năng (capabilities), quyền truy cập model và những công cụ mà Claude được phép sử dụng thay mặt họ. Phần lớn khóa học này sẽ giới hạn các quyền này thông qua custom role (xem bên dưới).

- **Custom roles (Vai trò tùy chỉnh):** tập quyền hạn do bạn tự định nghĩa khi các vai trò tích hợp sẵn không đáp ứng đúng nhu cầu. Vai trò này có thể chứa quyền quản trị hoặc quyền người dùng.

Một custom role thiết lập bốn loại quyền truy cập, và mỗi loại đều có thể được cấu hình khác với mặc định toàn tổ chức:

- **Khả năng (Capabilities):** những tính năng nào được bật, ví dụ như Claude Code và Cowork.

- **Quyền truy cập model (Model access):** những model Claude nào mà nhóm có thể sử dụng.

- **Quyền đối với Connector (Connector permissions):** nhóm có thể truy cập những connector nào và có được phép ghi dữ liệu thông qua chúng hay không.

- **Quyền quản trị (Admin permissions):** đối với custom admin role, vai trò đó được phép thực hiện những tác vụ quản trị nào.

Các thiết lập này chỉ có hiệu lực đối với thành viên sử dụng custom role; những thành viên dùng vai trò tích hợp sẵn vẫn giữ toàn bộ bề mặt sản phẩm, model và connector đang được bật trên phạm vi toàn tổ chức. Việc chuyển vai trò sang Custom — bằng cách chỉnh thủ công hoặc thông qua ánh xạ vai trò trên IdP — là một phần công việc bàn giao của bài học này.

Khi một thành viên thuộc về nhiều hơn một nhóm, quyền hạn của họ là phép hợp (union) của vai trò từ tất cả các nhóm đó. Nếu bất kỳ nhóm nào cấp một khả năng, thành viên sẽ có khả năng đó, và một nhóm hẹp hơn không thể tước bỏ quyền mà một nhóm rộng hơn đã cấp. Để giữ ranh giới chặt chẽ hơn, hãy đặt những thành viên đó vào một nhóm riêng với vai trò riêng, đồng thời đưa họ ra khỏi nhóm rộng đang nắm giữ quyền nhạy cảm.

## Các nhóm của Pluto

Cấu trúc nhóm của Pluto đi theo mô hình kết hợp (hybrid): nó phản ánh sơ đồ tổ chức với một nhóm cho mỗi đơn vị kinh doanh cộng thêm một nhóm Engineering liên đơn vị — áp dụng ở mọi nơi ngoại trừ Payments & Trust, vì nếu không, các kỹ sư tại đây sẽ kế thừa quyền truy cập connector rộng của Engineering thông qua quy tắc phép hợp. Do đó, Pluto đã tạo thêm một nhóm payments-eng chuyên biệt với vai trò riêng, và các kỹ sư mảng thanh toán được xếp vào nhóm này thay vì nhóm Engineering chung, đảm bảo họ chỉ nhận đúng những quyền cần thiết.

Tiện ích tương tác bên dưới đặt một thành viên vào hai nhóm của Pluto và minh họa những gì cô ấy thực sự nhận được theo quy tắc phép hợp.

Dana là kỹ sư thuộc bộ phận Payments & Trust, nên cô ấy nằm trong cả hai nhóm. **Nhấp vào một vùng** để xem thành viên được đặt tại đó sẽ nhận được những gì.

Cả hai nhóm — Dana5 + 4 → **7** quyền riêng biệt

****Chat****Tải tệp lên**Claude Code**GitHub connector**Tìm kiếm web**Công cụ Ledger (chỉ đọc)**Shared Projects

**Engineering cấp quyền này**payments-eng cấp quyền này

Phép hợp chỉ cộng thêm. payments-eng không loại bỏ bất kỳ quyền nào mà Engineering đã cấp.

## 1 · Quyết định của bạn

Các cơ chế kiểm soát của bạn sẽ gắn với mô hình nhóm nào: tổ chức của bạn có những nhóm nào, và mỗi nhóm sẽ mang theo những cơ chế kiểm soát nào về sau (bề mặt sản phẩm, connector, quản trị, hạn mức)?

## 2 · Các lựa chọn dành cho bạn

| | **Lựa chọn** | | **Khi nào nên chọn** | | **Ý nghĩa và tác động** | |

| | **Phản ánh sơ đồ tổ chức công ty** | | Các cơ chế kiểm soát chỉ cần thay đổi theo phòng ban chứ không theo mức độ rủi ro. Cấu trúc này thường đã có sẵn trong nhà cung cấp danh tính của bạn. | | Mỗi phòng ban hoặc nhóm làm việc tương ứng một nhóm trên Claude. Mọi cơ chế kiểm soát về sau đều áp dụng theo ranh giới phòng ban. Một ranh giới rủi ro xuyên suốt nhiều phòng ban sẽ chưa có nhóm để gắn vào cho đến khi bạn tạo thêm. | |

| | **Phân tầng theo mức độ rủi ro** | | Một bộ phận chịu quản lý chặt chẽ cần ít nhất một cơ chế kiểm soát (thường là connector, quản trị hoặc khả năng hiển thị) siết chặt hơn phòng ban mẹ — ranh giới mà chỉ riêng các nhóm theo phòng ban không thể diễn tả được. | | Một số ít nhóm cắt ngang các phòng ban dựa trên mức độ nhạy cảm của công việc. Cơ chế kiểm soát gắn theo mức độ nhạy cảm thay vì phòng ban, nên các kiểm soát thường ngày vốn khác nhau theo từng phòng ban sẽ không có nhóm phù hợp để áp dụng. | |

| | **Phương pháp kết hợp (Hybrid)** | | Các cơ chế kiểm soát thường ngày khớp với cấu trúc phòng ban, nhưng có một ranh giới không nằm gọn trong bất kỳ phòng ban nào. Các công ty cần ranh giới rủi ro thường sẽ chọn mô hình này. | | Dùng nhóm theo phòng ban cho các kiểm soát thường ngày, kết hợp tách riêng một nhóm chuyên biệt tại vị trí có ranh giới. Mỗi cơ chế kiểm soát đều gắn đúng với một nhóm phù hợp — chỉ cần đảm bảo giữ các thành viên được tách riêng nằm ngoài nhóm rộng, vì quy tắc phép hợp không thể thu hồi quyền. | |

## 3 · Nếu bạn thay đổi quyết định này về sau

Bản thân cấu trúc nhóm có rủi ro thay đổi thấp. Bạn có thể thêm nhóm, đổi tên nhóm hoặc thay đổi vai trò gắn với nhóm đó. Điều cần thận trọng chính là phần ánh xạ (mapping): quy tắc quy định rằng tư cách thành viên trong một nhóm IdP sẽ cấp một vai trò tương ứng trên Claude. Một khi ánh xạ đã đi vào hoạt động, việc thay đổi nó sẽ làm thay đổi quyền truy cập của toàn bộ thành viên thuộc phạm vi ánh xạ đó, và để hoàn tác thì bạn phải thực hiện một đợt thay đổi hàng loạt lần thứ hai chứ không thể hoàn tác đơn giản.

## Tài nguyên thiết lập

Sau khi đã chốt phương án, các nhóm và việc gán vai trò sẽ nằm trong Organization settings (Cài đặt tổ chức), còn danh sách thành viên sẽ được đồng bộ từ nhà cung cấp danh tính của bạn.

- **[Quản lý nhóm và giới hạn chi tiêu của nhóm trên gói Enterprise](https://support.claude.com/en/articles/13799932-manage-groups-and-group-spend-limits-on-enterprise-plans)**: cách tạo nhóm và gắn vai trò.

- **[Quản lý vai trò tùy chỉnh trên gói Enterprise](https://support.claude.com/en/articles/13930452-manage-custom-roles-on-enterprise-plans)**: cách định nghĩa vai trò khi các vai trò tích hợp sẵn không phù hợp.

- **[Vai trò và quyền hạn](https://support.claude.com/en/articles/9267276-roles-and-permissions)**: những quyền mà từng vai trò tích hợp sẵn cấp phát, giúp đảm bảo mỗi nhóm giữ đúng vai trò khớp với phạm vi bạn dự định.

- **[Thiết lập quyền dựa trên vai trò trên gói Enterprise](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: cách gắn quyền hạn của một vai trò vào nhóm.

- **[Cách hoạt động của đồng bộ SCIM cho tổ chức Enterprise](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**: cách các nhóm thư mục được đồng bộ luôn giữ danh sách thành viên cập nhật mà không cần bảo trì thủ công.

## Hoạt động bài học

Phác thảo các nhóm của bạn theo quy tắc hợp (union rule): liệt kê từng nhóm và các quyền mà role của nhóm đó cấp, sau đó nêu tên những thành viên hoặc bộ phận chức năng cần được giới hạn chặt chẽ cùng nhóm chuyên biệt áp dụng giới hạn cho họ. Nếu tổ chức có bộ phận chịu quy định quản lý nghiêm ngặt, hãy xác nhận các thành viên trong đó đã được hạn chế quyền đúng mức.

**Nội dung cần trao đổi với đội ngũ quản lý danh tính:** mô hình bạn đã chọn, quy tắc chuyển đổi các nhóm IdP thành nhóm Claude (kèm mọi ngoại lệ), bất kỳ nhóm nào có role khác với custom role tiêu chuẩn của bạn, và nhóm IdP nào ánh xạ sang vai trò Custom. Nếu bạn không trực tiếp phụ trách cấp phép truy cập (provisioning), đây chính là bản tóm tắt yêu cầu để bàn giao cho họ.

→ Ghi lại nội dung này vào tài liệu đồng hành thực hành (work-along companion), mục Lesson 5.

## Tài liệu tải về

- ### Tài liệu đồng hành thực hành (Word)

Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu đồng hành thực hành (PDF)

Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Bài học tiếp theo sẽ đề cập đến việc cấp quyền sử dụng các giao diện Claude nào cho từng nhóm, cách phân giai đoạn cấp quyền truy cập đó, cũng như cách các cấu hình model mặc định — ở cấp độ toàn tổ chức và theo từng role — quyết định model mà mỗi nhóm sẽ sử dụng.
