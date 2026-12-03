# 6.1 — Khả năng giám sát: những gì bạn có thể đo lường

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 6:** Giám sát
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488169
- **Bản tiếng Anh gốc:** [`01-visibility-what-you-can-measure.en.md`](./01-visibility-what-you-can-measure.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 11 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích được những gì Compliance API ghi lại, những gì nó không ghi, và sự khác biệt giữa nó với audit log (nhật ký kiểm toán) và tính năng xuất toàn bộ dữ liệu

- Quyết định xem có nên định tuyến dữ liệu xuất OpenTelemetry tới hệ thống observability của bạn để bổ sung góc độ vận hành cho Compliance API hay không

- Lựa chọn thời hạn lưu trữ (retention window) phù hợp với chính sách dữ liệu hiện có của bạn và đề xuất sử dụng inference hook cho những nội dung hoàn toàn không nên gửi tới Claude

Đây là quyết định thứ năm trong năm quyết định: Khả năng giám sát (Visibility). Bạn đã thiết lập xong chi phí cho đợt triển khai của mình. Bài học này trình bày về khả năng giám sát: ba thành phần chính (Compliance API, OpenTelemetry và thời hạn lưu trữ) cùng một quyết định trong số đó rất khó đảo ngược.

## Mục đích của khả năng giám sát

Bốn quyết định đầu tiên bạn đưa ra dùng để cấu hình cách Claude hoạt động. Khả năng giám sát là cách bạn xác định xem các cấu hình đó có đang phát huy hiệu quả hay không. Khả năng giám sát cũng giúp bạn trả lời các câu hỏi cụ thể sau khi sự việc xảy ra dựa trên bằng chứng xác thực: Những thành viên nào đã thao tác với một tài khoản cụ thể? Claude đã tạo ra nội dung gì trong một cuộc hội thoại nhạy cảm? Cuộc hội thoại đó được lưu giữ trong bao lâu? Những câu trả lời này chỉ có thể lấy từ các bản ghi mà bạn đã chủ động lưu lại trước đó.

Đó là lý do bạn cần thiết lập khả năng giám sát trước khi cấp quyền truy cập cho các thành viên, chứ không phải sau đó: khoảng thời gian từ lúc truy cập lần đầu đến ngày bạn bật tính năng ghi nhận sẽ để lại những khoảng trống trong bản ghi mà sau này không thể bù đắp được. Ba thành phần mang lại phạm vi bao phủ cho bạn gồm: Compliance API (nội dung hội thoại kèm theo các sự kiện audit log), OpenTelemetry (tình trạng vận hành của các bề mặt sử dụng) và chính sách lưu trữ (thời gian lưu giữ nội dung). Một phần dữ liệu trong bản ghi đó chỉ được thu thập khi Compliance API đang bật: các sự kiện trên activity feed (bảng tin hoạt động) và bản ghi phiên làm việc (transcript) trên máy của thành viên, chẳng hạn như Cowork và Claude Code.

## Compliance API: bản ghi nội dung hội thoại của bạn

Compliance API là bản ghi chứa nội dung. Nó bao phủ Claude chat và mở rộng sang các phiên Cowork và Claude Code dựa trên Compliance Access Key cùng các thiết lập hiện có của tổ chức bạn, nên không cần tích hợp thêm gì khác. Hãy kiểm tra các gói dịch vụ hỗ trợ tính năng này trong [bài viết về Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api) trên trung tâm trợ giúp, và xem phiên của những ứng dụng nào được ghi lại trong mục [Retrieve session transcripts](https://platform.claude.com/docs/en/manage-claude/compliance-sessions) trên Claude Platform Docs. API này chứa các sự kiện activity feed, dữ liệu trò chuyện và nội dung tệp, nhờ vậy nó có thể trả lời “đã nói những gì” và “đã chia sẻ những gì”, chứ không chỉ “ai đã đăng nhập lúc nào”. Việc dữ liệu này có đáp ứng một yêu cầu pháp lý hay quy định cụ thể nào không sẽ do bộ phận pháp chế và tuân thủ của bạn quyết định. Hãy tích hợp nó với các công cụ CASB, DLP, eDiscovery và SIEM mà bạn đang vận hành — nhiều nhà cung cấp trong số đó đã xây dựng sẵn tích hợp trên nền Compliance API, được liệt kê trong bài viết [Bắt đầu với các tích hợp Claude Compliance API](https://support.claude.com/en/articles/15167101-get-started-with-claude-compliance-api-integrations).

Compliance API rất dễ bị nhầm lẫn với hai loại bản ghi khác:

- **Audit log chỉ chứa metadata.** Chúng ghi lại các sự kiện (ai đã làm gì, vào lúc nào: thao tác của quản trị viên và thành viên) mà không lưu prompt hay câu trả lời (completion). Compliance API cũng bao gồm cả các sự kiện audit log, nên một bản ghi có thể chứa cả hai, nhưng việc phân biệt vẫn rất quan trọng: khi ai đó yêu cầu xem nội dung, chỉ cung cấp metadata là không đúng trọng tâm.

- **Xuất toàn bộ dữ liệu (Full data exports) là một chức năng riêng biệt của Primary Owner**, dùng để trích xuất toàn bộ dữ liệu của tổ chức cùng lúc thay vì rà soát theo từng trường hợp cụ thể.

Primary Owner là người bật Compliance API. Phạm vi (scope) của các access key được xác định ngay khi tạo: key của Primary Owner có thể bao phủ mọi tổ chức trực thuộc tổ chức mẹ, trong khi key của Owner chỉ bao phủ riêng tổ chức của Owner đó. Primary Owner cũng có thể tạo một key giới hạn phạm vi cho một tổ chức đơn lẻ (tổ chức con trực thuộc tổ chức mẹ), chứ không bắt buộc phải bao phủ toàn bộ cấp tổ chức mẹ — phạm vi là lựa chọn cho từng key tại thời điểm tạo, chứ không cố định theo vai trò. Quyết định quan trọng tiếp theo là ai sẽ đọc dữ liệu đó: một bản ghi không có ai kiểm tra thì thực chất không phải là một biện pháp kiểm soát. Nhiều công ty đã có sẵn nơi tập trung log bảo mật (như hệ thống SIEM hoặc điểm thu thập trung tâm của bộ công cụ bảo mật) cùng người phụ trách rà soát chúng. Hãy định tuyến Compliance API về đó, và Claude sẽ trở thành một nguồn dữ liệu nữa trong quy trình rà soát vốn đã vận hành sẵn.

## OpenTelemetry: cách các bề mặt sử dụng đang vận hành

Tính năng xuất OpenTelemetry gửi dữ liệu telemetry (đo lường từ xa) về vận hành tới hệ thống observability của bạn: bao gồm các mẫu hình sử dụng và hiệu năng, và trên một số bề mặt là cả nội dung hội thoại. Claude Code có tùy chọn đăng ký (opt-in) được ghi rõ trong tài liệu để ghi log prompt nếu đội ngũ kỹ thuật của bạn bật nó lên; theo mặc định, telemetry của nó chỉ là dữ liệu vận hành. Trong các phiên bản Claude Desktop hiện tại, dữ liệu xuất của Cowork chỉ mang metadata: văn bản prompt, phản hồi của Claude và đầu vào của tool mặc định bị tắt, và chính sách thiết bị otlpContentCapture sẽ bật chúng lên. Một số phiên bản cũ hơn sẽ gửi cả nội dung đó trừ khi chính sách được đặt thành chỉ gửi metadata (xem [Giám sát Cowork](https://claude.com/docs/cowork/monitoring) để biết cách cấu hình), và phần metadata luôn bao gồm địa chỉ email của thành viên cùng đường dẫn các thư mục họ kết nối, vì vậy hãy lọc bỏ chúng tại collector nếu tổ chức của bạn yêu cầu. Hãy xem OpenTelemetry là dữ liệu cho biết “hệ thống đang chạy thế nào”, đóng vai trò bổ trợ cho góc nhìn “nội dung đã trao đổi là gì” của Compliance API, và mang tính tùy chọn: bản ghi đáng tin cậy cho nội dung là Compliance API, chứ không phải telemetry. Nếu đội ngũ nền tảng (platform team) của bạn đã vận hành sẵn một hệ thống observability, đây chỉ là một tác vụ định tuyến dành cho họ.

## Thời hạn lưu trữ (Retention): nội dung được giữ lại trong bao lâu

Thời hạn lưu trữ (retention) là khoảng thời gian nội dung hội thoại được giữ lại trước khi bị xóa. Nếu giữ ở mức mặc định, nội dung sẽ được lưu giữ vô thời hạn cho đến khi bạn hoặc thành viên của bạn xóa đi. Ngược lại, nếu bạn thiết lập một khung thời gian lưu trữ tùy chỉnh, nội dung sẽ tự động bị xóa theo lịch của bạn, và đối với đoạn chat nằm trong một Project, thời hạn của Project sẽ được áp dụng thay cho thời hạn của đoạn chat. Để biết khi nào bộ đếm thời gian lưu trữ bắt đầu tính và những gì khung thời gian tùy chỉnh không bao phủ, hãy xem bài viết [kiểm soát lưu trữ dữ liệu tùy chỉnh](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans) và, nếu tổ chức của bạn sử dụng trải nghiệm Claude hợp nhất, hãy xem [bài viết hướng dẫn thiết lập của nó](https://support.claude.com/en/articles/17444462-set-up-and-manage-the-new-unified-claude-experience-for-your-enterprise-organization). Khung thời gian tùy chỉnh ngắn nhất là 30 ngày. Thiết lập này không có tùy chọn lưu trữ bằng không (zero-retention).

Các sự kiện trên activity feed và bản ghi phiên làm việc truy xuất qua Compliance API tuân theo mô hình lưu trữ riêng:

- Activity feed: sáu năm, bất kể khung thời gian bạn thiết lập là bao lâu.

- Bản ghi phiên làm việc từ xa (các phiên Cowork được khởi tạo trên claude.ai bản web hoặc di động, chạy trên đám mây trong các môi trường do Anthropic quản lý, cùng mỗi lần chạy của tác vụ Cowork theo lịch trên đám mây): sáu năm, trừ khi thành viên xóa phiên đó sớm hơn.

- Bản ghi phiên làm việc cục bộ từ Cowork và Claude Code: áp dụng khung thời gian tùy chỉnh của bạn nếu bạn đặt một khoảng hữu hạn, hoặc sáu năm nếu bạn không đặt; tại các tổ chức đã bật chế độ sẵn sàng tuân thủ HIPAA (HIPAA readiness), thời hạn là 30 ngày kể từ lúc ghi nhận, ngay cả khi khung thời gian tùy chỉnh của bạn dài hơn.

Nội dung chat, tệp và Project tuân theo khung thời gian bạn thiết lập, vì vậy một khung thời gian ngắn sẽ giới hạn cả những gì thành viên giữ lại được lẫn những gì Compliance API có thể trả về.

Thời hạn lưu trữ là thiết lập áp dụng trên toàn tổ chức, vì vậy hãy lựa chọn con số này đối chiếu với chính sách quản trị dữ liệu mà công ty bạn đã có cho loại nội dung tương ứng, đồng thời trao đổi với người phụ trách chính sách đó để được phê duyệt trước khi cài đặt. Nếu một bộ phận chịu sự quản lý nghiêm ngặt cần thời hạn ngắn hơn mức các bộ phận còn lại trong tổ chức mong muốn, toàn bộ tổ chức sẽ phải áp dụng chung thời hạn ngắn hơn đó — vì vậy hãy nêu rõ sự đánh đổi này với các đội ngũ bị ảnh hưởng để họ nắm được.

Một đề xuất đáng đưa vào cuộc trao đổi đó là inference hook: mọi prompt từ Claude chat, Cowork và Claude Code sẽ đi qua một máy chủ do đội ngũ bảo mật hoặc nhà cung cấp của họ vận hành để đưa ra quyết định cho phép hay từ chối trước khi Claude trả lời, nhờ vậy những nội dung hoàn toàn không nên gửi tới Claude sẽ bị chặn ngay từ cửa vào thay vì phải xử lý bằng chính sách lưu trữ sau khi sự việc đã xảy ra. Bài viết [Tổng quan về Inference hooks](https://support.claude.com/en/articles/16059458-inference-hooks-overview) trên trung tâm trợ giúp trình bày rõ chúng là gì và ai có quyền bật tính năng này.

Tiện ích tương tác bên dưới minh họa cách mỗi quyết định này ảnh hưởng đến khả năng bạn trả lời các câu hỏi về dữ liệu của mình sau khi sự việc đã xảy ra.

**Hãy tắt thử một nguồn dữ liệu** và quan sát xem những câu hỏi nào bạn sẽ không còn trả lời được nữa.

Audit log Ai đã làm gì, vào lúc nào. Chỉ chứa metadata; các sự kiện của nó cũng đi qua Compliance API. Luôn bật

Compliance API Nội dung phiên làm việc của Chat, Cowork và Claude Code. Primary Owner là người bật tính năng này; các access key được phân chia phạm vi. **

Xuất dữ liệu OpenTelemetry Cách Cowork và Claude Code đang vận hành. Các phiên bản Claude Desktop hiện tại chỉ gửi metadata của Cowork, bao gồm email thành viên và đường dẫn thư mục, trừ khi có thiết lập trên thiết bị bổ sung thêm nội dung; trên các bản triển khai chính chủ (first-party deployments), một số phiên bản cũ hơn có gửi prompt, phản hồi và đầu vào của tool, trừ khi thiết lập đó được đặt thành [] (chỉ metadata) trên phiên bản có hỗ trợ. Claude Code chỉ ghi log prompt khi bật tùy chọn tham gia (opt-in).

Thời hạn lưu trữ (Retention window) Nội dung còn được giữ lại trong bao lâu tính từ hiện tại. Mặc định: không giới hạn. 90 ngày 6 tháng Không giới hạn

Ai đã thay đổi thiết lập lưu trữ vào quý trước và vào thời điểm nào?

Nhật ký kiểm tra (Audit log) Có thể trả lời

Thứ Ba tuần trước, Cowork có bị chậm đối với một nhóm người dùng nào đó không?

OpenTelemetry Có thể trả lời

Chính xác thì Claude đã nói gì trong cuộc trò chuyện của một thành viên cách đây hai ngày**?

Compliance API Có thể trả lời

Cơ quan quản lý yêu cầu trích xuất một cuộc trò chuyện từ **năm tháng trước**.

Thời hạn lưu trữ ≥ 5 tháng Compliance API Có thể trả lời

Bộ phận Pháp chế cần một tệp dự án do thành viên tải lên **mười tháng trước**.

Thời hạn lưu trữ ≥ 10 tháng Compliance API Có thể trả lời

Một kỹ sư đã nhập gì vào Claude Code vào tháng trước?

Compliance API Có thể trả lời

## Khả năng giám sát tại Pluto

Primary Owner (Chủ sở hữu chính) của Pluto đã bật Compliance API trước khi triển khai đại trà và định tuyến dữ liệu đó vào quy trình rà soát bảo mật mà Pluto đang vận hành sẵn, nhờ vậy một người rà soát được chỉ định sẽ đọc dữ liệu này như một phần của quy trình hiện có. Các phiên làm việc của Cowork và Claude Code đều nằm trong phạm vi bao phủ của Compliance API, còn dữ liệu telemetry vận hành của chúng được xuất sang hệ thống observability mà đội Platform đang vận hành. Và vì bộ phận Payments & Trust yêu cầu thời hạn lưu trữ ngắn hơn mức các đơn vị khác lựa chọn, người phụ trách rủi ro đã đặt thời hạn lưu trữ cho toàn tổ chức theo con số ngắn hơn đó. Người rà soát sẽ kéo bất kỳ dữ liệu nào Pluto cần giữ quá thời hạn đó về kho lưu trữ riêng của Pluto trước khi dữ liệu bị xóa, vì Compliance API không thể trả về các cuộc trò chuyện, tệp tin hoặc bản ghi phiên cục bộ (local session transcript) đã bị chính sách lưu trữ xóa bỏ.

## 1 · Quyết định của bạn

Bạn sẽ đặt thời hạn lưu trữ là bao lâu, và liệu Compliance API có được bật cũng như định tuyến tới một người rà soát hay không?

## 2 · Các lựa chọn dành cho bạn

| Lựa chọn | Khi nào nên chọn | Ý nghĩa và tác động |\n| --- | --- | --- |\n| Theo chính sách dữ liệu hiện có, bật Compliance API | Mặc định. Bạn đã có chính sách quản trị dữ liệu cho nhóm nội dung này và có quy trình rà soát bảo mật/tuân thủ do một người rà soát được chỉ định vận hành sẵn. | Thời hạn lưu trữ được đặt theo đúng quy định hiện có trong chính sách quản trị dữ liệu của bạn cho nhóm nội dung này. Compliance API được bật và định tuyến vào quy trình rà soát bạn đang chạy sẵn. |\n| Trạng thái dữ liệu chịu quản lý (Regulated posture), bắt buộc kỳ vọng Compliance API | Bạn xử lý dữ liệu chịu sự điều chỉnh của quy định pháp lý. | Compliance API chuyển từ tùy chọn sang mặc định cần có. Thời hạn lưu trữ thường được thiết lập trên toàn tổ chức dựa trên các nghĩa vụ pháp lý và hợp đồng thay vì chính sách dữ liệu chung — quyết định này thuộc về người phụ trách rủi ro. Toàn bộ tổ chức sẽ áp dụng con số của nhóm chịu quản lý. |\n| Tắt Compliance API, ghi nhận rõ điều kiện kích hoạt | Chưa có quy trình rà soát nào và cũng chưa có kế hoạch xây dựng. | Tạm thời tắt Compliance API và ghi lại bằng văn bản điều kiện để bật nó lên trong tương lai. Lưu ý rằng khi chưa bật, mọi câu hỏi về giai đoạn đó sẽ không có sự kiện trên activity feed hay bản ghi phiên cục bộ để truy xuất. |

Nếu một phần dữ liệu của công ty bạn bắt buộc phải tách biệt hoàn toàn khỏi phần còn lại, đó không phải là thiết lập về thời hạn lưu trữ: đó là bài toán tách tổ chức riêng (separate-organization) từ Bài 4, vì vậy hãy đưa vấn đề đó quay lại bài học trước thay vì cố gắng giải quyết tại đây.

## 3 · Nếu bạn thay đổi thiết lập này sau này

Compliance API và OpenTelemetry là các công tắc bật/tắt và đích xuất dữ liệu mà bạn có thể thay đổi bất cứ lúc nào, dù bất kỳ khoảng thời gian nào tắt Compliance API cũng sẽ để lại khoảng trống dữ liệu tương tự như việc bật muộn. Thời hạn lưu trữ lại mang bản chất khác: bạn có thể chỉnh thông số này thoải mái, nhưng nội dung đã bị xóa thì không thể khôi phục lại. Việc rút ngắn thời hạn lưu trữ về sau sẽ xóa sạch lịch sử mà các thành viên đã tạo ra theo thiết lập cũ. Do đó, hãy thống nhất dứt điểm thời hạn này một lần, trước khi các thành viên tích lũy công việc dưới một con số mà sau này bạn lại muốn thay đổi.

## Tài liệu thiết lập

Khi bạn đã chốt quyết định, thời hạn lưu trữ và Compliance API được thiết lập trong phần cài đặt tổ chức (Organization settings), và Primary Owner sẽ là người bật Compliance API.

- **[Configure custom data retention controls for Enterprise plans](https://support.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans)**: thiết lập thời hạn lưu trữ trên toàn tổ chức.

- **[Access the Compliance API](https://support.claude.com/en/articles/13015708-access-the-compliance-api)**: kích hoạt bản ghi dữ liệu và định tuyến vào quy trình rà soát bạn đang vận hành sẵn.

- **[Access audit logs](https://support.claude.com/en/articles/9970975-access-audit-logs)**: bản ghi các hành động của quản trị viên và thành viên, được trích xuất qua Compliance API song song với bản ghi cuộc trò chuyện.

- **[View usage analytics for Team and Enterprise plans](https://support.claude.com/en/articles/12883420-view-usage-analytics-for-team-and-enterprise-plans)**: cách đọc chỉ số mức độ tiếp nhận sử dụng (Bài 12).

- **[Cowork monitoring](https://claude.com/docs/cowork/monitoring)**: dữ liệu xuất của Cowork bao gồm những gì, và thiết lập trên thiết bị quyết định xem dữ liệu đó có bao gồm prompt, phản hồi và đầu vào của tool hay không.

- **[Monitoring](https://code.claude.com/docs/en/monitoring-usage)**: bật và cấu hình xuất dữ liệu OpenTelemetry cho Claude Code.

- **[Inference hooks overview](https://support.claude.com/en/articles/16059458-inference-hooks-overview)**: đề xuất cơ chế kiểm duyệt cho phép hoặc từ chối (allow-or-deny gate) trước khi trả lời đối với những nội dung hoàn toàn không được phép gửi tới Claude.

- **[Get started with Claude Compliance API integrations](https://support.claude.com/en/articles/15167101-get-started-with-claude-compliance-api-integrations)**: các tích hợp CASB, DLP, eDiscovery và SIEM mà các nhà cung cấp đã xây dựng trên nền tảng Compliance API.

## Hoạt động bài học

Đây là một trong hai quyết định thường cần chuyển lên cấp trên phê duyệt, vì vậy mục tương ứng trong tài liệu hướng dẫn thực hành (work-along companion) cũng kiêm luôn bản tóm tắt để bạn gửi cho người phụ trách khả năng giám sát (visibility owner) đã xác định ở Bài 2. Trưởng bộ phận quản lý rủi ro (risk lead) sẽ là người đưa ra quyết định cho phần này. Hãy tổng hợp bản tóm tắt theo bốn phần:

- Ba thành phần (nội dung cuộc trò chuyện, telemetry vận hành, thời hạn lưu trữ), quy trình tương ứng tại công ty bạn mà từng thành phần sẽ kết nối vào, và người chịu trách nhiệm cho quy trình đó. Bất kỳ thành phần nào chưa có quy trình sẵn đều đồng nghĩa với việc bạn sẽ phải xây dựng quy trình rà soát từ đầu. Hãy gắn cờ cảnh báo trước khi triển khai, vì đây là hạng mục mất nhiều thời gian thiết lập nhất.

- Thời hạn lưu trữ bạn đề xuất và chính sách hiện có tương ứng với mức đó.

- Đề xuất của bạn về Compliance API, kèm tên người sẽ đọc dữ liệu này.

- Nơi dữ liệu telemetry được gửi về.

**Những gì cần gửi cho người phụ trách khả năng giám sát**: ba thành phần trên, đề xuất thời hạn lưu trữ, đề xuất về Compliance API kèm người sẽ đọc dữ liệu, và đích lưu trữ telemetry. Hãy chuyển bản tổng hợp này cho người phụ trách bạn đã chỉ định ở Bài 2 và ghi lại quyết định của họ khi có phản hồi.

→ Ghi lại nội dung này vào tài liệu hướng dẫn thực hành (work-along companion), mục Bài 11.

## Tài liệu tải xuống

- ### Tài liệu hướng dẫn thực hành (Word)\n Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền dần qua từng bài học.

[Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu hướng dẫn thực hành (PDF)\n Cùng bản kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp.

[Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Giờ đây bạn đã có thể chứng minh những gì đã diễn ra. Còn việc đợt triển khai có *phát huy hiệu quả* hay không lại là một câu hỏi khác với câu trả lời khác: đó là các tín hiệu về mức độ tiếp nhận sử dụng (adoption) mà hệ thống phân tích báo cáo lại, được đối chiếu với mục tiêu triển khai bạn đã đặt ra ở Bài 1. Bài học tiếp theo sẽ hướng dẫn bạn cách đọc các chỉ số này, những điểm dễ gây hiểu lầm và cách đặt mục tiêu tiến độ để gắn mốc thời gian cụ thể cho mục tiêu của bạn.
