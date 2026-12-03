# 4.1 — Dùng Plan mode của Claude Code làm điểm khởi đầu mặc định

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 4:** Giai đoạn 3: Xây dựng
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode
- **Bản tiếng Anh gốc:** [`01-claude-code-plan-mode-as-the-default-starting-point.en.md`](./01-claude-code-plan-mode-as-the-default-starting-point.en.md)

---

Các kỹ sư bắt đầu phiên làm việc Claude Code trong Plan mode, đưa cho Claude tệp `spec.md` đã được phê duyệt từ Giai đoạn 2: Design, rồi để Claude đặt câu hỏi trao đổi và tinh chỉnh kế hoạch qua nhiều vòng lặp cho đến khi họ hài lòng.

## Điểm thay đổi

| Cách làm truyền thống | Cách làm AI-native |
| --- | --- |
| Kỹ sư đọc tài liệu thiết kế rồi bắt tay vào viết code ngay. Cách triển khai thay đổi — cụ thể đến từng tệp và từng bài test — chỉ nằm trong đầu kỹ sư hoặc cùng lắm là trong một bình luận trên ticket. Không ai khác có thể review trước. Thứ đầu tiên người review nhìn thấy là phần diff đã hoàn thiện, và đến lúc đó thì việc sửa lại rất mất thời gian. | Công việc bắt đầu bằng một bản kế hoạch văn bản do Claude tạo ra trong Plan mode — nơi Claude có thể đọc toàn bộ codebase mà không làm thay đổi bất kỳ thứ gì. Kỹ sư chỉnh sửa lại kế hoạch trước khi viết code, và phiên bản được duyệt sẽ được commit thành tệp `plan.md` để các giai đoạn sau đối chiếu. |

## Bắt đầu triển khai

- Điều kiện tiên quyết: Tài liệu đặc tả ý định (`intent.md` hoặc `spec.md`) nếu có, và có thêm tệp `CLAUDE.md` sẽ rất hữu ích.

- Hạ tầng: Claude Code có quyền truy cập vào repository.

## Cách thực hiện

- Kỹ sư bắt đầu phiên làm việc với Claude ở chế độ Plan mode.

- Kỹ sư cung cấp cho Claude `intent.md` và `spec.md`, đồng thời yêu cầu lập một kế hoạch triển khai nêu rõ các tệp cần thay đổi, thứ tự thực hiện công việc và các bài test dùng để kiểm chứng.

- Chất vấn kế hoạch bằng cách hỏi xem thay đổi này có thể làm hỏng những phần nào, bước nào tiềm ẩn rủi ro cao nhất và những phương án nào khác mà Claude đã chọn bỏ qua.

- Lặp lại quá trình tinh chỉnh cho đến khi một kỹ sư chưa từng xem qua cuộc hội thoại vẫn có thể triển khai thay đổi chỉ dựa vào bản kế hoạch đó.

- Commit bản kế hoạch đã được phê duyệt dưới tên `plan.md`. Bản kế hoạch này sẽ trở thành một phần của nhật ký kiểm toán (audit trail), và quy trình review PR (Stage 5: Deploy) sẽ đối chiếu phần diff cuối cùng với nó.

- Chấp nhận kế hoạch và để Claude triển khai. Với một kế hoạch chặt chẽ, quá trình triển khai thường hoàn tất chỉ trong một lượt.

- Khi quá trình triển khai đi chệch khỏi kế hoạch ban đầu, hãy cập nhật `plan.md` ngay trong cùng một commit. Cân nhắc sử dụng hook để bắt buộc đồng bộ giữa hai bên.

## Minh họa thực tế

Bản kế hoạch dưới đây dành cho một thay đổi tại một công ty bảo hiểm: bổ sung một bảng hiển thị trạng thái yêu cầu bồi thường (claim) trên cổng thông tin khách hàng. Bảng này gọi đến backend của cổng thông tin là `claims-api`, vốn đọc dữ liệu từ `claims-core` — một hệ thống nội bộ cũ hơn.

`plan.md`:

markdown

```
# Plan: claims status self-service (from intent.md and spec.md)

## Files that change

portal/src/claims/StatusPanel.tsx (new), claims-api/routes/status.py, claims-api/tests/test_status.py

## Order of work

1. Add the status endpoint behind existing auth (R1, R2, R3).
2. Panel against the endpoint, with the 60-second cache (R1, R4).
3. Wire into the portal nav.

## Risks

The claims-core API rate-limits at 50 rps; the panel must cache (spec concern 3).

## Proof

test_status.py covers the four claim states (R2) and fails on any extra field (R3); screenshot matches the approved mock.
```

R1 đến R4 là các yêu cầu được đánh số trong `spec.md`, còn concern 3 là một rủi ro đã được `spec.md` gắn cờ cảnh báo. Vì bản kế hoạch có trích dẫn trực tiếp các mục này, người review có thể đối chiếu kế hoạch với tài liệu đặc tả theo từng dòng.

## Lưu ý về quản trị

Quá trình review thiết kế diễn ra trước khi bất kỳ dòng code nào được sinh ra — thời điểm mà việc điều chỉnh hướng đi vẫn chỉ đơn giản là sửa một tài liệu. Bản thân Plan mode đã tự động thực thi quy tắc này, vì Claude không thể chỉnh sửa tệp cho đến khi kỹ sư chấp nhận kế hoạch. Bản kế hoạch cùng các phiên bản chỉnh sửa đều được lưu nhật ký kèm theo thông tin người phê duyệt. Những thay đổi thông thường sẽ do kỹ sư trực tiếp duyệt, còn bất kỳ thay đổi nào được tổ chức xếp vào nhóm rủi ro cao hơn sẽ được chuyển lên tech lead hoặc architect.

## Cách đo lường

- Chỉ số dẫn dắt (Leading indicator): Tỷ lệ các thay đổi được merge ngay từ lượt triển khai đầu tiên, và khoảng thời gian từ lúc kế hoạch được duyệt đến khi PR được merge với đầy đủ dữ liệu cần thiết trong metadata của PR.

- Chỉ số trễ (Lagging indicator): Số vòng lặp phải làm lại (rework) trên mỗi thay đổi — cũng lấy từ metadata của PR — và tần suất phần diff sau khi merge vẫn khớp với tệp `plan.md` đã commit.

## Claude Code ở chế độ Auto mode

Claude Code cũng có thể chạy ở chế độ [Auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode), trong đó kỹ sư tinh chỉnh và phê duyệt kế hoạch, sau đó Claude sẽ áp dụng từng thay đổi mà không cần hỏi xác nhận cho mỗi lần chỉnh sửa. Khi các cơ chế bảo vệ (guardrails) từ những bước thực hành sau đã hoàn thiện (tệp `CLAUDE.md` được tinh chỉnh tốt, các skill mã hóa quy chuẩn, các hook chặn hành động không an toàn và một bộ test suite mà Claude có thể tự chạy), Auto mode sẽ trở thành lựa chọn mặc định cho các công việc thường nhật: có `spec.md` chặt chẽ, phạm vi ảnh hưởng (blast radius) nhỏ và phần code đã được bao phủ bởi test.

Trọng tâm lúc này chuyển từ việc người dùng ngồi theo dõi agent chỉnh sửa và duyệt từng hành động sang việc review các tài liệu đầu ra (artifacts) sau những phiên tự hành kéo dài hơn. Hơn nữa, Auto mode cho phép chạy song song trên quy mô cá nhân lẫn cả nhóm khi kết hợp với worktrees, và đóng vai trò nền tảng để vận hành SDLC tự chủ cũng như khép kín vòng lặp như được mô tả trong Stage 6: Maintain.

## Hệ thống cũ và nguồn chân lý duy nhất (source of truth)

Các quy trình SDLC hiện có nhiều khả năng đã theo dõi sẵn các artifact, chỉ là không lưu dưới dạng tệp Markdown. Các hạng mục công việc có thể nằm trên Jira, yêu cầu nghiệp vụ nằm trong công cụ tích hợp sẵn khả năng truy vết tuân thủ quy định, thiết kế nằm trên Figma, và việc phê duyệt thay đổi do một hội đồng kiểm soát thay đổi đảm nhận. Những hệ thống này rất khó thay thế vì kiểm toán viên và cơ quan quản lý đã công nhận chúng, đồng thời các nhóm khác cũng đang phụ thuộc vào chúng; do đó quy trình SDLC theo hướng AI-native cần thích nghi xung quanh hạ tầng hiện hữu. Với mỗi artifact mà quy trình tạo ra, cần chỉ định một hệ thống làm nguồn chân lý duy nhất (source of truth), còn các hệ thống khác chỉ lưu bản sao hoặc liên kết.

Bạn có thể thiết lập các mô hình cấu hình dưới đây để đảm bảo có một nguồn chân lý duy nhất, với lựa chọn linh hoạt tùy theo từng loại artifact:

- Lấy repository làm nguồn chân lý. Các artifact Markdown là bản ghi có thẩm quyền cao nhất, còn hệ thống cũ sẽ tham chiếu đến các tệp nằm trong commit. Đây có thể là một trong những cấu hình gọn gàng nhất đối với các tổ chức lấy kỹ thuật làm trọng tâm, vì toàn bộ bản ghi đều nằm chung trong một công cụ với một nguồn thời gian chuẩn duy nhất.

- Lấy hệ thống cũ làm nguồn chân lý. Jira, ServiceNow hoặc công cụ quản lý yêu cầu nắm giữ bản ghi chính thức, còn các artifact Markdown đóng vai trò bản sao làm việc. Claude sẽ đọc bản ghi ở đầu phiên và ghi kết quả ngược trở lại thông qua trình kết nối Model Context Protocol (MCP) ngay trong chính phiên tạo ra bản spec hoặc bản kế hoạch.

- Liên kết chéo làm tiêu chuẩn tối thiểu. Mọi artifact đều ghi chú ID của bản ghi tương ứng, và mọi bản ghi trên hệ thống cũ đều chứa commit SHA của tệp Markdown. Phương án liên kết này là điểm khởi đầu phù hợp khi mới chuyển đổi sang SDLC theo hướng AI-native, vì lúc này vẫn tồn tại song song hai nguồn chân lý.

Cả hệ thống cũ lẫn hệ thống AI-native ưu tiên Markdown đều có thể cùng tồn tại, miễn là có liên kết giữa hai bên hoặc một bên được xác định rõ là nguồn chân lý duy nhất.
