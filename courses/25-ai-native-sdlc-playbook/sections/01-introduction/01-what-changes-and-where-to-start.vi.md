# 1.1 — Những gì thay đổi và nên bắt đầu từ đâu

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 1:** Giới thiệu
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/introduction
- **Bản tiếng Anh gốc:** [`01-what-changes-and-where-to-start.en.md`](./01-what-changes-and-where-to-start.en.md)

---

Các tổ chức đã bắt đầu sử dụng AI để viết code với tốc độ không tưởng so với một năm trước, nhưng các quy trình xoay quanh việc viết code đó lại chưa thay đổi theo kịp.

Vòng đời phát triển phần mềm (SDLC) là quy trình đưa phần mềm từ ý tưởng đến môi trường production. Hầu hết các tổ chức đều vận hành một phiên bản nào đó gồm sáu giai đoạn tương tự nhau: lập kế hoạch, thiết kế, xây dựng, kiểm thử, triển khai và bảo trì phần mềm.

## Những chuyển dịch cốt lõi

Bảng dưới đây làm nổi bật hai thái cực giữa SDLC truyền thống và SDLC thuần AI (AI-native SDLC) với sự hỗ trợ của Claude. Phần lớn các tổ chức hiện nằm ở đâu đó giữa hai cột này.

| Giai đoạn | SDLC truyền thống | AI-native SDLC |\n| --- | --- | --- |\n| Lập kế hoạch (Plan) | Yêu cầu được thu thập qua hội đồng, chắt lọc qua các buổi workshop và quy trình ký duyệt, rồi viết tay thành tài liệu | Claude tổng hợp các vấn đề cốt lõi trực tiếp từ nguồn dữ liệu và ghi lại trong `intent.md` — tệp vừa dễ đọc với con người vừa giúp máy thực thi trực tiếp được |\n| Thiết kế (Design) | Tài liệu đặc tả do chuyên viên phân tích viết, sau đó được nhà thiết kế phân tích lại | Yêu cầu và thiết kế được nén gọn vào một phiên làm việc cùng agent, tuân theo các tiêu chuẩn được mã hóa thành skill và quản lý phiên bản trong Git |\n| Xây dựng (Build) | Test và code được viết thủ công, còn tài liệu chỉ được bổ sung sau khi phần phát triển chính đã hoàn tất | Test và code do AI tạo ra, còn tri thức tổ chức được duy trì dưới dạng các tệp `CLAUDE.md` và skill có quản lý phiên bản để máy đọc hiểu được |\n| Kiểm thử (Test) | Các cổng kiểm soát QA đặt tại ranh giới giữa các giai đoạn | Các eval liên tục được đan xen xuyên suốt quá trình triển khai |\n| Triển khai (Deploy) | Con người rà soát từng dòng code, và việc quản trị diễn ra theo các chu kỳ review nhưng thường thiếu nhất quán | Nhiều lớp review tự động bằng agent, còn review của con người chỉ dành riêng cho code quan trọng hoặc chịu quy định chặt chẽ. Quản trị được thực thi ngay khi AI hành động, với các hook đóng vai trò cổng phê duyệt |\n| Bảo trì (Maintain) | Con người theo dõi môi trường production để phát hiện lỗi | Các agent giám sát trực tiếp các bản triển khai đang chạy. Mọi vi phạm dải kiểm soát (control band) đều được chẩn đoán và ghi ngược lại vào vòng lặp dưới dạng một tệp `intent.md` mới |

Con người vẫn chịu trách nhiệm giải trình cho mọi quyết định đòi hỏi sự phán đoán.

Có hai thuật ngữ trong bảng trên sẽ xuất hiện xuyên suốt tài liệu này. `intent.md` là một tệp ngắn được quản lý phiên bản, nêu rõ mục tiêu mong muốn, lý do và các ràng buộc đi kèm. Dải kiểm soát (control band) là khoảng giá trị cho phép xung quanh mức bình thường của một chỉ số trên production.

## Cách các play hoạt động

Các **play** (phương thức hành động) là phần cốt lõi của bộ cẩm nang này và được nhóm thành sáu giai đoạn phi tuyến tính (Plan, Design, Build, Test, Deploy, Maintain), cùng nhau bao phủ trọn vẹn vòng đời phát triển phần mềm.

Mỗi play bao gồm:

- Những gì thay đổi

- Cách bắt đầu

- Các bước triển khai cụ thể

- Các cân nhắc về quản trị

- Cách đo lường mức độ hiệu quả

Mỗi play đều nêu rõ các điều kiện tiên quyết trong mục "Prerequisites" (Điều kiện tiên quyết), được minh họa trực quan hơn qua biểu đồ phụ thuộc.

![Dependency graph of the twelve plays in five rows. Row 1, no prerequisites: Capture intent, CLAUDE.md, Skills, Feedback loop, Hooks, Plan mode. Row 2: Subagents (needs CLAUDE.md; the feedback loop helps), Evals (needs CLAUDE.md and the feedback loop). Row 3: Requirements and design (needs Capture intent and Skills), PR review (needs Evals and Subagents; Skills help). Row 4: CI/CD (needs PR review and Hooks). Row 5: Closing the loop (needs CI/CD and Capture intent). CLAUDE.md helps Skills but is not required.](/assets/media/ac5eed93671e2e848b24a89be351114f6bdec5c6546a4cfeb27115e6e3daf80c.png)

Biểu đồ phụ thuộc giữa các play. Các play ở hàng trên cùng không có điều kiện tiên quyết; mũi tên nét liền trỏ đến những play xây dựng dựa trên nó, còn mũi tên nét đứt mang nghĩa hỗ trợ nhưng không bắt buộc.

## Chọn play đầu tiên của bạn

Các play được thiết kế theo dạng mô-đun, vì vậy tổ chức có thể chọn ưu tiên chuyển đổi những giai đoạn khác nhau vào các thời điểm khác nhau tùy theo nhu cầu riêng.

Sáu play ở hàng trên cùng trong biểu đồ trên không có điều kiện tiên quyết nào:

- Plan: Ghi lại dưới dạng intent.md

- Build: Dùng Claude Code Plan mode làm điểm khởi đầu mặc định

- Build: Tệp CLAUDE.md

- Build: Dùng skill làm tri thức tổ chức

- Test: Tạo vòng phản hồi (feedback loop) cho Claude

- Deploy: Dùng hook làm cổng phê duyệt

Nếu bạn chưa chắc nên chọn gì, hãy bắt đầu với Tệp CLAUDE.md (The CLAUDE.md). Play này chỉ cần một repository, Claude Code và một kỹ sư am hiểu codebase, đồng thời các play về subagent và eval cũng được xây dựng dựa trên nền tảng này.
