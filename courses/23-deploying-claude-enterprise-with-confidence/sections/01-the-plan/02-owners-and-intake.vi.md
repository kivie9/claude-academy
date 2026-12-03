# 1.2 — Người phụ trách và khảo sát đầu vào

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 1:** Bản kế hoạch
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488155
- **Bản tiếng Anh gốc:** [`02-owners-and-intake.en.md`](./02-owners-and-intake.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 6 phút*

Sau bài học này, bạn sẽ có thể:

- Nêu tên hai quyết định thường cần chuyển cấp vượt ngoài phạm vi của Owner

- Xác định đúng người phụ trách cho từng quyết định tại công ty của bạn

- Đọc hiểu kết quả khảo sát đầu vào để biết những quyết định nào cần được chú ý đặc biệt tại công ty của bạn

Bạn đã nắm được năm quyết định cùng khung định hướng tổng thể. Trước khi đưa ra bất kỳ quyết định nào, bạn sẽ chỉ định người phụ trách cho từng quyết định, sau đó thực hiện một khảo sát đầu vào để gắn cờ những quyết định cần chú ý đặc biệt tại công ty của bạn. Một quyết định không có người phụ trách là một trong những nguyên nhân nhanh nhất khiến quá trình triển khai bị đình trệ.

## Ai là người phụ trách một quyết định

Tùy thuộc vào quy mô và chiến lược triển khai của công ty, một người có thể phụ trách nhiều quyết định trong số này, hoặc mỗi quyết định sẽ có một người phụ trách khác nhau. Chức danh giữa các công ty quá khác biệt nên không thể dùng làm chuẩn, và một số vai trò trong số này trước đây thậm chí chưa từng tồn tại: có thể công ty bạn chưa từng có vai trò “người phụ trách chi tiêu Claude”. Thay vào đó, hãy dựa vào các đặc điểm mà vai trò đó đòi hỏi — những gì người phụ trách phải chịu trách nhiệm giải trình và có quyền cam kết.

| | **Quyết định** | | **Người quyết định: cần tìm ai** | | **Họ cần gì từ bạn** | |

| | **Cấu trúc & Danh tính (tổ chức và nhóm)** | | • Owner (bạn)• Những người vận hành nhà cung cấp danh tính (IdP), chẳng hạn như Okta, Microsoft Entra ID hoặc Google Workspace• Những người hiểu rõ thư mục (directory) của bạn có thể biểu diễn những gì, chẳng hạn như bộ phận vận hành IT | | Cấu trúc nhóm bạn đề xuất và các nhóm thư mục làm nền tảng cho cấu trúc đó. | |

| | **Quyền truy cập (surfaces và Connectors)** | | • Owner (bạn)• Những người dẫn dắt hoặc tiên phong thúc đẩy các nhóm sử dụng Claude và hiểu rõ công việc hằng ngày cũng như công cụ của họ• Những người chịu trách nhiệm về rủi ro dữ liệu và có thẩm quyền phê duyệt quyền truy cập Connector | | Nhóm nào được cấp những surfaces (nền tảng sử dụng) và Connectors nào, thứ tự các giai đoạn triển khai, cùng quy trình làm việc đằng sau mỗi lần cấp quyền ghi. | |

| | **Quản trị (tùy chỉnh)** | | • Owner (bạn)• Những người phụ trách quản lý thay đổi và đào tạo kích hoạt (enablement), chẳng hạn như AI Center of Excellence, cùng với trưởng bộ phận bảo mật nếu định hướng này không chỉ do một mình bạn quyết định | | Các phương án định hướng quản trị và yêu cầu của từng phương án đối với thành viên. | |

| | **Chi tiêu (hạn mức và chuyển cấp)** | | • Owner (bạn)• Những người có thể cam kết ngân sách cho đợt triển khai này, chẳng hạn như đối tác tài chính hoặc lãnh đạo điều hành phụ trách khoản mục ngân sách đó | | Các mức trần chi tiêu bạn đề xuất và bức tranh nhu cầu sử dụng đằng sau các mức trần đó. | |

| | **Khả năng quan sát & lưu trữ (đo lường và thời gian lưu giữ)** | | • Owner (bạn)• Những người chịu trách nhiệm về rủi ro dữ liệu, chẳng hạn như bảo mật, pháp chế hoặc tuân thủ, bất kể chức năng đó nằm ở bộ phận nào trong công ty bạn | | Các tùy chọn hiện có, đề xuất của bạn và chi phí để thay đổi từng tùy chọn. | |

Bảng trên là hướng dẫn xác định những ai cần tham gia vào các quyết định này, không phải quy tắc cứng nhắc. Nếu một quyết định chưa có người phụ trách rõ ràng, hãy mang cột đặc điểm vai trò đến gặp người điều hành bộ phận gần nhất với mảng đó và trao đổi xem ai nên đảm nhận trách nhiệm này. Trong năm quyết định, thường có hai quyết định thuộc về người khác ngoài bạn: Chi tiêu thuộc về người cam kết ngân sách, và Khả năng quan sát & lưu trữ thuộc về người chịu trách nhiệm về rủi ro dữ liệu.

## Các người phụ trách tại Pluto

| | **Quyết định** | | **Người phụ trách tại Pluto** | | **Lý do được chọn** | |

| | **Cấu trúc & Danh tính** | | Trưởng bộ phận IT (giữ vai trò Owner của Pluto) | | Vận hành nhà cung cấp danh tính của Pluto và nắm rõ thư mục có thể biểu diễn những gì | |

| | **Quyền truy cập** | | Trưởng bộ phận IT, cùng trưởng bộ phận rủi ro mảng Payments & Trust phê duyệt mọi quyền Connector có khả năng ghi | | Cùng người phụ trách mảng thư mục và đăng nhập; một Connector có quyền ghi sẽ làm tăng rủi ro dữ liệu, nên trưởng bộ phận rủi ro đồng phê duyệt các quyền cấp đó | |

| | **Quản trị** | | Trưởng nhóm AI Center of Excellence (CoE), với trưởng bộ phận IT nắm giữ các thiết lập kỹ thuật phía sau | | CoE phụ trách quản lý thay đổi và đào tạo kích hoạt — cách các tùy chỉnh được lan tỏa chính là chức năng của họ | |

| | **Chi tiêu** | | Người được CFO ủy quyền | | Nắm giữ khoản mục ngân sách dùng cho đợt triển khai | |

| | **Khả năng quan sát & lưu trữ** | | Trưởng bộ phận rủi ro mảng Payments & Trust | | Chịu trách nhiệm về rủi ro dữ liệu theo các quy định tài chính áp dụng cho Pluto | |

## Hoạt động bài học

Tiện ích tương tác bên dưới là bảng câu hỏi khảo sát đầu vào: tiện ích này hỏi về cơ cấu công ty, hệ thống thư mục, các công việc chịu sự điều chỉnh quy định và phạm vi ủy quyền của bạn, từ đó gắn cờ những quyết định cần chú ý đặc biệt tại công ty kèm lý do cho từng cờ. Các quyết định đã được sắp xếp sẵn theo đúng thứ tự cần thực hiện, và bạn có thể sao chép kết quả vào tài liệu đồng hành (companion).

**Trả lời thông tin về tổ chức của bạn.** Mỗi câu trả lời sẽ tác động đến năm quyết định bên dưới; những quyết định mà câu trả lời của bạn cho thấy có mức độ rủi ro hoặc phức tạp cao hơn sẽ được gắn cờ kèm lý do.

Những bộ phận nào tham gia vào đợt triển khai đầu tiên của bạn?

Chọn tất cả các mục phù hợp. Thêm bất kỳ bộ phận nào còn thiếu trong danh sách.

Kỹ thuậtSản phẩmThiết kếDữ liệu / Phân tíchIT / Bảo mậtVận hànhKinh doanhTiếp thịHỗ trợ khách hàngTài chínhPháp chếNhân sựBan điều hành

Thêm

Đã có cá nhân được chỉ định chịu trách nhiệm về rủi ro dữ liệu (bảo mật, tuân thủ hoặc pháp chế) chưa?

CóKhôngChưa chắc

Ai là người vận hành nhà cung cấp danh tính và cấp phát tài khoản (provisioning) của bạn?

Tôi hoặc nhóm của tôiMột nhóm khácChưa có ai được chỉ định

Có bộ phận nào xử lý dữ liệu hoặc công việc thuộc diện quản lý theo quy định không?

Bất kỳ dữ liệu hay công việc nào thuộc phạm vi của các tiêu chuẩn/quy định như HIPAA hoặc SOC 2.

CóKhông

Đã có người phụ trách ngân sách được chỉ định có quyền cam kết chi tiêu cho đợt triển khai này chưa?

CóKhông

Một hợp đồng doanh nghiệp và một nhà cung cấp danh tính, hay nhiều hơn một?

Mỗi loại mộtNhiều hơn một

Năm quyết định của bạnTrả lời để xem kết quả phân tích

Cấu trúc & Danh tínhTrả lời ở trên

Quyền truy cập (surfaces và Connectors)Trả lời ở trên

Quản trị (tùy chỉnh)Trả lời ở trên

Chi tiêuTrả lời ở trên

Khả năng quan sát & lưu trữTrả lời ở trên

Sao chép cho tài liệu đồng hành

→ Ghi lại nội dung này vào tài liệu đồng hành thực hành, mục Lesson 2.

## Tài liệu tải xuống

- ### Tài liệu đồng hành thực hành (Word)

Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền theo từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu đồng hành thực hành (PDF)

Cùng kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Trong bài học tiếp theo, bạn sẽ hoàn tất phần nền tảng cuối cùng: nơi bạn sẽ làm việc, các vai trò kiểm soát quyền truy cập vào thiết lập tổ chức, sáu điều kiện tiên quyết cần xác nhận trước quyết định đầu tiên và việc xác minh chủ quyền tên miền (domain claiming).
