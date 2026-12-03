# 2.1 — Một hay nhiều tổ chức

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 2:** Cấu trúc & Định danh
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488158
- **Bản tiếng Anh gốc:** [`01-one-organization-or-many.en.md`](./01-one-organization-or-many.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 7 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích **organization** (tổ chức) trong Claude là gì và những gì nằm trong phạm vi của nó

- Quyết định số lượng tổ chức mà công ty bạn sẽ vận hành

- Cân nhắc chi phí khi tách hoặc gộp các tổ chức sau khi các thành viên đã bắt đầu làm việc

- Giải thích cách thành viên được thêm vào tổ chức bạn chọn thông qua cấp phát tài khoản tức thời (just-in-time provisioning) hoặc đồng bộ thư mục (directory sync)

Đây là quyết định đầu tiên trong năm quyết định: Cấu trúc & Danh tính (Structure & Identity). Bạn đã xác nhận các điều kiện tiên quyết. Giờ là lúc đưa ra quyết định làm nền tảng cho mọi quyết định khác: công ty bạn sẽ vận hành bao nhiêu tổ chức Claude. Trước tiên, bạn sẽ xác định rõ khái niệm tổ chức trong Claude Enterprise, sau đó đưa ra lựa chọn cụ thể, và cuối cùng thiết lập cơ chế cấp phát tài khoản (provisioning) — cách các thành viên thực sự được thêm vào tổ chức mà bạn đã chọn.

## Tổ chức là gì

Trong Claude Enterprise, **organization** (tổ chức) là ranh giới bao quanh các thành viên, nhóm (group), thiết lập và dữ liệu của bạn; mỗi hợp đồng với Anthropic sẽ tạo ra ít nhất một tổ chức. Các tổ chức không chia sẻ nội dung với nhau: các **Projects**, cuộc hội thoại, **Artifacts** và **Skills** tùy chỉnh được tạo ở tổ chức này sẽ không thể truy cập từ tổ chức khác, và các thiết lập cấp tổ chức ở nơi này cũng không áp dụng sang nơi khác. Tuy nhiên, các tổ chức có thể dùng chung hệ thống đăng nhập: nhiều tổ chức có thể liên kết dưới một tổ chức mẹ (parent organization) để chia sẻ nhà cung cấp danh tính (identity provider), xác minh tên miền, đăng nhập một lần (SSO) và cơ chế cấp phát tài khoản, trong khi việc thanh toán và theo dõi mức sử dụng vẫn tách biệt theo từng tổ chức. Xem thêm tại [lưu ý về tổ chức mẹ](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning).

Từ đây trở đi, “tổ chức” dùng để chỉ ranh giới đó trong Claude, còn doanh nghiệp nơi bạn làm việc được gọi là “công ty của bạn”.

## Mô hình tổ chức của Pluto

Pluto có năm đơn vị kinh doanh nhưng chỉ có một hợp đồng với Anthropic, một nhà cung cấp danh tính, và không có nhu cầu ngăn cách dữ liệu của bất kỳ đơn vị nào — kể cả đơn vị chịu quản lý chặt chẽ là Payments & Trust — khỏi các đơn vị còn lại, nên họ chỉ vận hành một tổ chức duy nhất. Payments & Trust cần các biện pháp kiểm soát chặt chẽ hơn phần còn lại, và Pluto đáp ứng điều đó bằng nhóm và phân quyền ngay bên trong một tổ chức thay vì tách thành một tổ chức riêng.

Công cụ tương tác bên dưới cho phép bạn thiết lập ba thông số đầu vào theo tình hình thực tế của công ty bạn và minh họa cách thay đổi từng thông số sẽ điều chỉnh khuyến nghị giữa một tổ chức hay nhiều tổ chức.

Một tổ chức là lựa chọn mặc định. **Hãy liệt kê bất kỳ bộ phận nào trong công ty bạn chạm phải điều kiện tách** — mỗi bộ phận đó sẽ trở thành một tổ chức riêng.

Phải ký hợp đồng riêng với Anthropic*một thỏa thuận pháp lý độc lập, không phải trung tâm chi phí (cost center)**

Nhà cung cấp danh tính không thể gộp vào hệ thống đăng nhập chính — một tenant riêng không thể liên kết (federate)**

Phải được cô lập có bằng chứng rõ ràng khỏi phần còn lại — cơ quan quản lý hoặc hợp đồng yêu cầu tách biệt hoàn toàn, không chỉ siết chặt thiết lập*

Tổ chức chính — Tổ chức của bạn — mọi bộ phận không cần tường ngăn riêng

**1** tổ chức — Sao chép vào tài liệu đồng hành của bạn

## 1 · Quyết định của bạn

Công ty bạn sẽ vận hành bao nhiêu tổ chức Claude: một, hay nhiều hơn một?

## 2 · Các lựa chọn bạn có thể đưa ra

| | **Lựa chọn** | | **Khi nào nên chọn** | | **Ý nghĩa và tác động** | |

| | **Một tổ chức Claude Enterprise** | | Khi không có tình huống nào trong ba tình huống bên dưới đúng với công ty của bạn. | | Toàn bộ kiểm soát tập trung ở một nơi, việc phân tách nội bộ do các nhóm đảm nhiệm, và mọi quyết định sau này chỉ cần thực hiện một lần thay vì lặp lại cho từng tổ chức. Hạn mức chi tiêu riêng, thiết lập **Connectors** hoặc chính sách bảo mật chặt chẽ hơn cho một đơn vị đều là việc phân nhóm và phân quyền bên trong cùng một tổ chức — không phải lý do để tách tổ chức. | |

| | **Nhiều tổ chức, tách theo hợp đồng** | | Các đơn vị kinh doanh cần ký hợp đồng riêng với Anthropic, chứ không chỉ tách trung tâm chi phí trên cùng một hóa đơn. | | Vận hành một tổ chức cho mỗi hợp đồng riêng biệt và coi mỗi tổ chức như một đợt triển khai độc lập: năm quyết định sẽ được lặp lại cho từng tổ chức. | |

| | **Nhiều tổ chức, tách theo ranh giới danh tính** | | Bạn vận hành các nhà cung cấp danh tính khác nhau (ví dụ: một đơn vị dùng Okta và đơn vị khác dùng Microsoft Entra ID) mà không thể hợp nhất vào một hệ thống đăng nhập dùng chung. | | Tương tự như trên: mỗi ranh giới danh tính là một tổ chức và được cấu hình độc lập. | |

| | **Nhiều tổ chức, tách theo yêu cầu cô lập dữ liệu** | | Một bộ phận của công ty bắt buộc phải tách biệt hoàn toàn khỏi dữ liệu của bộ phận khác theo quy định pháp lý hoặc hợp đồng. | | Tương tự như trên, với ranh giới được đặt tại đúng vị trí có yêu cầu cô lập, sau khi người phụ trách tuân thủ (compliance owner) xác nhận rằng ranh giới cấp tổ chức đáp ứng được yêu cầu đó. | |

## 3 · Nếu bạn thay đổi quyết định này sau này

Việc gộp hoặc tách hai tổ chức đòi hỏi phải xây dựng lại từ đầu. Vì không có dữ liệu nào đi qua được ranh giới tổ chức, việc tách một tổ chức thành hai đồng nghĩa với việc phải dựng tổ chức thứ hai, xử lý xác minh tên miền cho cả hai bên và cấp phát lại tài khoản cho những thành viên chuyển sang. Gộp hai tổ chức thành một cũng vấp phải rào cản tương tự theo chiều ngược lại. Cả hai đều gây gián đoạn cho những người bị ảnh hưởng, vì vậy hãy cân nhắc kỹ trước khi chốt thay đổi.

Việc bổ sung thêm một tổ chức thứ hai tách biệt về sau sẽ ít tốn kém hơn so với việc tách rời một tổ chức mà bạn đã gộp quá mức ngay từ đầu.

## Tài liệu thiết lập

Khi đã xác định xong ranh giới tổ chức, bạn cần chọn phương thức phù hợp để cấp phát tài khoản thành viên cho tổ chức của mình. Cả hai hướng đều đi qua nhà cung cấp danh tính mà bạn đã thiết lập ở bước điều kiện tiên quyết. Cấp phát tức thời (**Just-in-time provisioning — JIT**) sẽ tự động tạo tài khoản thành viên ngay trong lần đăng nhập đầu tiên của họ. Đồng bộ thư mục (**Directory sync — SCIM**) đẩy sẵn danh sách thành viên cùng thông tin thuộc nhóm của họ từ hệ thống thư mục sang Claude. Nếu chỉ dùng JIT, các nhóm sẽ không tự động đồng bộ; bạn phải tạo và duy trì thủ công, dù vậy quyết định về nhóm ở Bài 5 vẫn không thay đổi ở cả hai cách.

Đồng bộ thư mục tự động hóa cả cấu trúc nhóm lẫn việc cấp phát tài khoản, vì vậy khi nhân sự chuyển đội nhóm trong thư mục, Claude cũng tự động cập nhật theo. Điều này rất quan trọng cho toàn bộ các phần sau bài học này: một cơ chế kiểm soát chỉ chính xác ngang với danh sách thành viên bên dưới nó. Nếu dữ liệu thư mục của bạn vốn đã chuẩn xác, tính năng đồng bộ sẽ giữ cho các nhóm trên Claude luôn khớp với thư mục mà không cần bảo trì thủ công.

- **[Những lưu ý quan trọng trước khi bật SSO và cấp phát JIT/SCIM](https://support.claude.com/en/articles/10276682-important-considerations-before-enabling-single-sign-on-sso-and-jit-scim-provisioning)**: những điều cần kiểm tra trước khi bật tính năng cấp phát tài khoản, bao gồm cả lưu ý về tổ chức mẹ.

- **[Cách đồng bộ SCIM hoạt động đối với các tổ chức Enterprise](https://support.claude.com/en/articles/14499648-how-scim-sync-works-for-enterprise-organizations)**: cách đồng bộ thư mục đưa thông tin thành viên và quyền thành viên nhóm vào tổ chức.

- **[Thiết lập cấp phát JIT hoặc SCIM](https://support.claude.com/en/articles/13133195-set-up-jit-or-scim-provisioning)**: các bước cấu hình cho cả hai phương thức cấp phát tài khoản.

- **[Thiết lập đăng nhập một lần (SSO)](https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso)**: cấu hình SSO mà mỗi tổ chức cần hoàn tất trước khi bật tính năng cấp phát tài khoản.

## Hoạt động trong bài học

Hãy sử dụng công cụ tương tác phía trên làm không gian làm việc của bạn: thiết lập từng thông số trong ba thông số đầu vào theo câu trả lời của công ty bạn và đọc khuyến nghị. Sau đó, quyết định số lượng tổ chức: một hay nhiều, và nếu chọn nhiều tổ chức, hãy xác định thông số nào tạo nên từng ranh giới tách biệt và ranh giới đó nằm ở đâu.

Nếu quyết định này không chỉ do một mình bạn đưa ra (cần sự tham gia của bộ phận pháp chế công ty con, quy định về lưu trú dữ liệu, hoặc đội ngũ quản lý danh tính đang nắm giữ thư mục của bạn), phần tài liệu đồng hành cũng đóng vai trò như bản tóm tắt để bạn gửi cho người phụ trách: bao gồm ba thông số đầu vào ở trên, lựa chọn bạn đề xuất và lý do.

→ Ghi lại nội dung này vào tài liệu đồng hành thực hành (work-along companion), mục Bài 4.

## Tài liệu tải xuống

- ### Tài liệu đồng hành thực hành (Word)

Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu đồng hành thực hành (PDF)

Cùng kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Bài học tiếp theo sẽ trình bày khái niệm nhóm (group), quyền lợi một thành viên nhận được khi thuộc đồng thời hai nhóm (quy tắc hợp — union rule), và cách lựa chọn mô hình phân nhóm phù hợp.
