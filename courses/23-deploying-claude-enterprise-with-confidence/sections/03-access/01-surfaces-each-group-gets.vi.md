# 3.1 — Các surface mỗi nhóm được cấp

- **Khóa học:** Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn · **Chương 3:** Quyền truy cập
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488161
- **Bản tiếng Anh gốc:** [`01-surfaces-each-group-gets.en.md`](./01-surfaces-each-group-gets.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 12 phút*

Sau bài học này, bạn sẽ có thể:

- Thiết lập model mặc định và mức giới hạn effort, ở cấp độ tổ chức và theo từng role

- Cấp một surface cho nhóm thông qua các role của nhóm đó

- Quyết định nhóm nào được nhận những surface nào và thời điểm triển khai theo từng giai đoạn

Đây là quyết định thứ hai trong năm quyết định: Quyền truy cập (Access). Bạn đã tạo xong các nhóm. Bây giờ, bạn cần cấp cho họ quyền truy cập vào các surface (bề mặt làm việc) khác nhau của Claude. Một surface là nơi thành viên của bạn sử dụng Claude, và hợp đồng Claude Enterprise của bạn có thể bao gồm nhiều surface (ví dụ: Claude chat, Claude Cowork, Claude Code, Claude for Microsoft 365).

Theo hầu hết hợp đồng Claude Enterprise, mọi surface nằm trong phạm vi hợp đồng đều sẵn sàng để tổ chức của bạn bật lên. Ai được phép sử dụng sẽ phụ thuộc vào role của họ: thành viên dùng các role tích hợp sẵn (built-in role) sẽ nhận được mọi surface đang bật; thành viên dùng Custom role chỉ nhận được surface khi bạn cấp quyền. Công việc của bạn là quyết định ai nhận được gì và vào lúc nào, sao cho mỗi surface đến đúng nhóm vào thời điểm chiến lược triển khai yêu cầu, thay vì bật tất cả cùng một lúc. Trước khi đưa ra quyết định đó, có hai cơ chế bạn cần nắm: cách quyền truy cập được cấp tới một nhóm và các model vận hành những surface này.

## Cách quyền truy cập được cấp

Có hai lớp quyết định xem một nhóm có thể sử dụng surface hay không, và cả hai đều phải cho phép.

- **Công tắc toàn tổ chức là mức trần:** mỗi surface đều có một công tắc bật/tắt chung cho toàn bộ tổ chức. Tắt nghĩa là không ai có quyền dùng, bất kể role của họ cho phép những gì.

- **Quyền cấp theo role quyết định ai được truy cập bên dưới mức trần đó:** một khi surface đã được bật trên toàn tổ chức, bạn cấp surface đó cho các role gắn với những nhóm cần sử dụng. Gắn surface vào role của một nhóm thì mọi thành viên dùng Custom role trong nhóm đó sẽ nhận được surface (Bài 5); nếu không gắn vào role, nhóm đó sẽ không có quyền truy cập vào surface.

Tiện ích tương tác bên dưới minh họa chuỗi luồng từ đầu đến cuối: thành viên được đưa vào một nhóm, và chính role được áp dụng cho nhóm đó sẽ bật quyền truy cập cho họ.

### Thành viên

Mọi người tham gia vào nhóm theo hai cách: đồng bộ từ nhà cung cấp danh tính (SCIM) của bạn, hoặc do quản trị viên thêm vào.

Nhóm

## Platform

MMaya qua đồng bộ SCIM PPriya được quản trị viên thêm 5 người khác, qua đồng bộ SCIM

Họ chưa thể sử dụng gì

### Role

Mang các quyền:**Chat · Cowork · Claude Code**

**Áp dụng cho Platform

Tất cả bảy thành viên của Platform đều đang dùng Custom role**, nên khi chưa được cấp quyền qua role, nhóm này chỉ đơn thuần tập hợp người dùng lại: chưa ai trong số họ dùng được gì cả. Hãy bật role lên.

Claude Code nhận quyền theo cơ chế tương tự mọi surface khác: bật cho toàn tổ chức, sau đó gắn vào role của các nhóm sử dụng nó. Vì chạy trực tiếp bên trong môi trường kỹ thuật của bạn, Claude Code còn đi kèm một cấu hình ranh giới mà các surface khác không có.

Những ranh giới này nằm trong phần managed settings (cài đặt được quản lý) của Claude Code, thường do trưởng nhóm nền tảng (platform lead) hoặc trưởng nhóm kỹ thuật — người nắm rõ các repository của từng đội — thiết lập thay vì bạn. Do đó, khi cấp Claude Code cho một nhóm, bạn quyết định nhóm nào được dùng, còn trưởng nhóm nền tảng sẽ cấu hình những file, câu lệnh và đích mạng (network destination) nào Claude Code được phép tiếp cận ở từng nhóm. Các managed settings này cũng có thể cố định model mặc định cho Claude Code, dù danh sách model khả dụng vẫn do trang Models trong phần cài đặt tổ chức của bạn quản lý.

## Models: các cuộc trò chuyện của một nhóm chạy trên model nào

Mỗi cuộc trò chuyện mới đều bắt đầu trên một model mặc định ở mọi surface hỗ trợ tính năng này, và bạn là người kiểm soát model mặc định đó. Ngay từ đầu, hệ thống tuân theo mặc định của Anthropic — mặc định này tự động cập nhật khi có model mới ra mắt hoặc model cũ ngừng hoạt động. Ở những sản phẩm không hỗ trợ model bạn chọn, sản phẩm đó sẽ tự lùi về model được khuyến nghị.

Để tự thiết lập mặc định, hãy chọn một model mặc định cho tổ chức:

- Lựa chọn này được giữ nguyên qua các đợt phát hành model mới cho đến khi bạn thay đổi. Owner, Primary Owner hoặc một custom role có quyền Identity & Access có thể thiết lập nó.

- Thành viên vẫn có thể chuyển đổi model trong cuộc trò chuyện riêng của họ. Lựa chọn đó được giữ sang cuộc trò chuyện tiếp theo cho đến khi bạn thay đổi model mặc định của tổ chức — thao tác này sẽ đặt lại các lựa chọn cá nhân đó.

- Một custom role có thể có model mặc định riêng, ghi đè lên mặc định của tổ chức đối với các thành viên thuộc role đó.

- Bên cạnh model mặc định, đối với toàn tổ chức hoặc từng role, bạn có thể đặt mức effort (mức độ nỗ lực suy luận) mặc định, và một thiết lập beta sẽ khởi chạy mọi cuộc trò chuyện mới theo đúng các giá trị mặc định đó.

Bạn cũng có thể giới hạn những model mà thành viên được phép sử dụng và mức effort tối đa họ có thể chọn. Effort là mức độ công sức mà model bỏ ra cho một câu trả lời; effort càng cao thì càng tốn nhiều token. Cả hai giới hạn này hoạt động ở hai cấp độ. Ở cấp tổ chức, bạn bật hoặc tắt từng model cho tất cả mọi người và đặt mức trần effort cho từng model áp dụng chung cho mọi thành viên; không một custom role nào được phép vượt quá mức trần đó của model. Ở cấp độ từng role, bạn có thể thu hẹp hơn nữa: chỉ cấp cho một custom role một tập con các model để thành viên chỉ thấy các model đó trong bộ chọn (các model Haiku luôn khả dụng và không thể tắt), đồng thời đặt mức trần effort cao nhất họ được chọn trên từng model. Giới hạn ở cấp role chỉ áp dụng cho Custom role (Bài 5). Bạn có thể tham khảo tài liệu về [lựa chọn giữa các model](https://academy.claude.com/tutorials/choosing-the-right-claude-model) và [effort của model](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat) trên Claude Academy.

Có hai lý do chính để bạn cập nhật model mặc định hoặc giới hạn model cho tổ chức của mình:

- **Chi phí:** Các model tiêu thụ token khác nhau nên chi phí vận hành cũng khác nhau. Model có năng lực cao nhất thường là lựa chọn đắt đỏ nhất nếu dùng cho các công việc thường ngày. Bài viết trên trung tâm trợ giúp về [cách hoạt động của giới hạn sử dụng và độ dài](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) giải thích sự khác biệt của các giới hạn này theo từng gói và từng model. Vì phần lớn thành viên chạy luôn model họ thấy khi bắt đầu tác vụ mới, model mặc định sẽ điều hướng phần lớn chi phí của bạn, còn giới hạn model giúp khống chế mức chi tiêu tối đa của một nhóm trên mỗi lượt tương tác. Bài 10 sẽ đi sâu hơn vào cả hai cơ chế này như những đòn bẩy kiểm soát chi phí.

- **Mức độ phù hợp với tác vụ:** Chẳng hạn, các đội lập trình có thể tận dụng nhiều hơn từ model mạnh nhất làm điểm xuất phát, trong khi một đội chỉ soạn thảo văn bản thông thường có thể không cần tới mức năng lực đó. Model mặc định được thiết lập theo từng role để mỗi nhóm bắt đầu trên model phù hợp với công việc của mình, còn giới hạn model giữ cho những model đắt đỏ không xuất hiện trong bộ chọn của các nhóm không thu được lợi ích đáng kể từ chúng.

## Các surface của Pluto

Pluto cấp Claude chat và Claude Cowork cho mọi nhóm, vì mục tiêu của công ty là phổ cập việc sử dụng hằng ngày trên diện rộng. Claude Code được cấp cho Engineering và Platform — những bộ phận có công việc hằng ngày là viết code. Payments-eng phải chờ trước khi nhận Claude Code cho tới khi hệ thống báo cáo khả năng hiển thị (visibility reporting) của Pluto được triển khai xong, qua đó giữ nguyên ràng buộc của Pluto là không để phát sinh cảnh báo leo thang bảo mật từ Payments & Trust. Các surface còn lại được đưa vào theo từng nhóm khi công việc thực sự cần tới.

Tiện ích tương tác bên dưới sẽ điền dần vào bảng ma trận của Pluto theo từng bước (các surface phổ thông trước, sau đó đến các surface chuyên biệt) và dừng lại ở quyền cấp chưa thể bật lên kèm theo lý do.

**Đi qua từng bước trong kế hoạch của Pluto** và quan sát xem những surface nào được bật lên cho những nhóm nào.

| | Nhóm | | Chat | | Claude Cowork | | Claude Code | | Claude for Microsoft 365 | |

| | Đơn vị kinh doanh Retail | | tắt | | tắt | | tắt | | tắt | |

| | Đơn vị kinh doanh B2B | | tắt | | tắt | | tắt | | tắt | |

| | Đơn vị kinh doanh được quản lý chặt Payments & Trust | | tắt | | tắt | | tắt | | tắt | |

| | Đơn vị kinh doanh Platform | | tắt | | tắt | | tắt | | tắt | |

| | Đơn vị kinh doanh Ops | | tắt | | tắt | | tắt | | tắt | |

| | Nhóm liên đơn vị Engineering | | tắt | | tắt | | tắt | | tắt | |

| | Nhóm tách riêng payments-eng thuộc Engineering | | tắt | | tắt | | tắt | | tắt | |

BậtTắtBị chặn — di chuột để xem lý do

Mọi thứ đều bắt đầu ở trạng thái tắt.

Quay lạiTiếp theo

## 1 · Quyết định của bạn

Mỗi nhóm nhận được những surface nào và bạn triển khai chúng theo lộ trình khi nào?

## 2 · Các lựa chọn bạn có thể cân nhắc

Quyết định này dựa trên đánh giá thực tế hơn là một quy tắc máy móc. Có hai yếu tố chính cần cân nhắc:

- **Liệu surface đó có làm thay đổi công việc hằng ngày của nhóm hay không:** hãy cấp quyền dựa trên những gì nhóm thực sự cần và sẽ sử dụng, chứ không phải dựa trên những gì hợp đồng của bạn tình cờ có sẵn.

- **Liệu mục tiêu triển khai của bạn có đòi hỏi giữ lại một surface hay không:** chẳng hạn như chạy thử nghiệm (pilot) Claude với một nhóm trước khi mở quyền cho thành viên, hoặc chờ hoàn tất một bước rà soát trước khi cấp surface cho nhóm.

| | **Lựa chọn** | | **Khi nào bạn nên chọn** | | **Ý nghĩa và tác động** | |

| | **Diện rộng trước, chuyên biệt khi cần** | | Mục tiêu triển khai của bạn không đòi hỏi phải giữ lại surface nào, và chỉ công việc hằng ngày của một số nhóm mới cần tới các surface chuyên biệt. | | Cấp các surface đa dụng ở nơi phần lớn thành viên nhận được giá trị đầu tiên; giữ lại các surface chuyên biệt giúp bạn tránh phải cấu hình ranh giới cho những nhóm sẽ chẳng bao giờ dùng đến chúng. | |

| | **Thử nghiệm trước, mở rộng sau** | | Mục tiêu triển khai của bạn yêu cầu thử nghiệm Claude với một nhóm trước khi cấp quyền truy cập cho các thành viên. | | Chỉ cấp các giao diện cho nhóm thử nghiệm và mở rộng dần từ đó. Những gì bạn rút ra từ giai đoạn thử nghiệm sẽ định hình quá trình triển khai diện rộng; các nhóm khác sẽ chờ đến khi mục tiêu triển khai cho phép mở rộng. | |

| | **Triển khai theo giai đoạn sau khi xét duyệt** | | Một ràng buộc (nửa sau trong mục tiêu triển khai của bạn) đòi hỏi một nhóm phải chờ đến khi hoàn tất xét duyệt mới được dùng một giao diện. | | Quyền truy cập chỉ đơn giản được mở theo giai đoạn sau khi xét duyệt hoàn tất; khi đó nhóm mới nhận được giao diện — ràng buộc vẫn được giữ nguyên trong thời gian nhóm chờ đợi. | |

## 3 · Nếu bạn thay đổi điều này về sau

Cấp thêm giao diện về sau rất đơn giản: đó chỉ là một thiết lập vai trò (role) mà bạn có thể bổ sung bất cứ lúc nào. Chiều ngược lại mới tốn kém — thu hồi quyền: một nhóm đã xây dựng quy trình làm việc dựa trên giao diện đó sẽ mất đi công cụ họ đang phụ thuộc ngay giữa lúc làm việc, và việc thu hồi sẽ trở thành một thay đổi mà bạn phải đứng ra xử lý cùng các thành viên đó.

## Tài nguyên thiết lập

Sau khi đã đưa ra quyết định, bạn sẽ cấp quyền từng giao diện thông qua các vai trò (role) trong tổ chức. Với bất kỳ nhóm nào được cấp Claude Code, hãy phối hợp ngay với trưởng nhóm nền tảng (platform lead) để cấu hình giới hạn phạm vi sẵn sàng ngay khi quyền truy cập được mở.

- **[Thiết lập quyền theo vai trò trên các gói Enterprise](https://support.claude.com/en/articles/13930458-set-up-role-based-permissions-on-enterprise-plans)**: cách cấp giao diện cho một nhóm thông qua vai trò của nhóm đó.

- **[Quản lý quyền truy cập model cho tổ chức](https://support.claude.com/en/articles/15694740-manage-model-access-for-your-organization)**: quyền truy cập model và mức giới hạn effort (mức độ suy luận) trên toàn tổ chức, thiết lập tương ứng theo từng vai trò, cùng phạm vi sản phẩm chịu ảnh hưởng.

- **[Thiết lập model mặc định cho tổ chức](https://support.claude.com/en/articles/15330088-set-a-default-model-for-your-organization)**: model mặc định và mức effort mặc định của tổ chức, model mặc định theo từng vai trò, và cách cùng một thiết lập mặc định có thể ánh xạ sang các model khác nhau tùy giao diện.

- **[Lựa chọn giữa các model](https://academy.claude.com/tutorials/choosing-the-right-claude-model)**: hướng dẫn chọn model từ Claude Academy.

- **[Mức effort của model](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat)**: hướng dẫn về các mức effort từ Claude Academy.

- **[Cách hoạt động của giới hạn sử dụng và độ dài](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)**: sự khác biệt về giới hạn theo gói dịch vụ và model.

- **[Thiết lập quản lý tập trung cho Claude Code (managed settings)](https://code.claude.com/docs/en/managed-settings)**: cấu hình giới hạn phạm vi do trưởng nhóm nền tảng phụ trách.

## Hoạt động bài học

Với từng nhóm của bạn, hãy đánh dấu các giao diện được cấp ngay từ ngày đầu tiên, các giao diện sẽ triển khai theo giai đoạn sau đó, kèm theo lý do. Liệt kê riêng mọi nhóm được cấp Claude Code: quyền truy cập này luôn đi kèm một đầu việc cấu hình giới hạn phạm vi cho trưởng nhóm nền tảng.

**Thông tin cần trao đổi với trưởng nhóm nền tảng và người phụ trách ngân sách:** với trưởng nhóm nền tảng, hãy cung cấp danh sách các nhóm được cấp Claude Code và phạm vi mã nguồn mà từng nhóm tiếp xúc; với người phụ trách ngân sách, hãy báo trước nếu bạn thiết lập model mặc định theo từng vai trò, vì đó là điểm khởi đầu của các cấu hình chi phí (Bài 10).

→ Ghi lại nội dung này vào tài liệu thực hành đi kèm (work-along companion), mục Bài 6.

## Tài liệu tải xuống

- ### Tài liệu thực hành đi kèm (Word)

Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai mà bạn sẽ điền qua từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

- ### Tài liệu thực hành đi kèm (PDF)

Cũng là kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## Tiếp theo là gì

Các nhóm của bạn đã có thể truy cập vào các giao diện của mình. Câu hỏi tiếp theo là Claude có thể truy cập những gì thay mặt họ: đó là các connector cho phép Claude đọc dữ liệu và thao tác trên các công cụ của tổ chức. Bài học tiếp theo sẽ đề cập đến ba lớp kiểm soát quyết định một connector có hoạt động với thành viên hay không, cùng một tùy chọn đáng cân nhắc cho từng công cụ: chỉ đọc (read-only) hay đọc-ghi (read-write).
