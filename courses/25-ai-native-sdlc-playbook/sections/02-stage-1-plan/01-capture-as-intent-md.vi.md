# 2.1 — Ghi nhận dưới dạng intent.md

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 2:** Giai đoạn 1: Lập kế hoạch
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/capture-intent
- **Bản tiếng Anh gốc:** [`01-capture-as-intent-md.en.md`](./01-capture-as-intent-md.en.md)

---

Tệp `intent.md` — điểm khởi đầu của quy trình phát triển phần mềm — có thể bắt nguồn từ nhiều hướng khác nhau: một người nảy ra ý tưởng, một ticket được tạo, hoặc một sự cố được phát hiện qua cảnh báo (xem Giai đoạn 6: Bảo trì).

Khi một người có ý tưởng, họ sẽ cùng Claude thảo luận và tạo ra một bản đặc tả sơ bộ (proto-spec) ở định dạng Markdown. Trong quy trình SDLC truyền thống, cũng chính người đó sau đó phải thuyết phục một thành viên trong nhóm sản phẩm cùng viết hoặc viết hộ bản mô tả ý tưởng này.

Bản proto-spec do Claude tạo ra dễ đọc đối với con người, được quản lý phiên bản và có thể đưa ngay vào giai đoạn tiếp theo. Bản proto-spec này được lưu thành tệp `intent.md`.

Dù intent xuất phát từ một sự kiện kích hoạt (event trigger) hay từ một cá nhân, các bước áp dụng vẫn như nhau: product owner sẽ xem xét và chỉnh sửa tệp `intent.md` do agent viết trước khi commit.

## Điểm thay đổi

| Truyền thống | AI-native |\n| --- | --- |\n| Một ý tưởng phải đi qua các mục backlog, user story, story point và các buổi refinement trước khi có người bắt tay vào làm. Quyền sở hữu bị chuyển giao qua từng bước bàn giao, khiến thứ đến tay đội ngũ kỹ thuật đã sai khác đi nhiều bước so với ý định ban đầu của người đề xuất. | Người đề xuất brainstorm cùng Claude và ghi kết quả thành `intent.md` — một bản proto-spec được diễn đạt theo đúng ngôn từ của chính họ. Tài liệu này nêu rõ mong muốn là gì, lý do tại sao và các ràng buộc đi kèm. Các quy trình lặp lại được mã hóa thông qua các skill. |

## Bắt đầu triển khai

- Điều kiện tiên quyết: Không có.

- Hạ tầng: Quyền truy cập Claude cho những người không phải kỹ sư (claude.ai hoặc Cowork); một mẫu `intent.md` đã thống nhất; một nơi lưu trữ chung có quản lý phiên bản cho intent mà product owner theo dõi. Với một sản phẩm đơn lẻ, nơi lưu trữ đơn giản nhất là thư mục `intent/` trong repository của sản phẩm. Cách bố trí này giúp chuỗi tài liệu nằm ngay cạnh phần mã nguồn được tạo ra từ nó. Chỉ nên tốn công tạo một repository riêng cho intent khi intent trải rộng trên nhiều repository, còn trong monorepo thì đó chỉ là một thư mục. Phần Hệ thống cũ (Legacy systems) trong Giai đoạn 3: Xây dựng sẽ giải thích cách nơi lưu trữ này liên kết với Jira hoặc công cụ quản lý yêu cầu đang lưu giữ hồ sơ hiện tại.

Đây là công việc thiết lập một lần dành cho nhóm platform hoặc nhóm kỹ thuật. Một thành viên kỹ thuật cần dựng nơi lưu trữ intent và phân quyền ghi vào đó, vì sẽ có nhiều người đóng góp từ khắp tổ chức.

Khi repository đã sẵn sàng, những người đóng góp chưa có kinh nghiệm với Git không cần thao tác Git trực tiếp. Thay vào đó, một connector kết nối với hệ thống quản lý phiên bản (chẳng hạn GitHub) sẽ cho phép Claude thay mặt họ commit các tệp Markdown ngay từ claude.ai hoặc Cowork.

## Cách thực hiện

- Người đề xuất mô tả vấn đề với Claude bằng chính ngôn từ của họ: những gì hiện tại chưa làm được, ai là đối tượng chịu tác động từ ý tưởng này, trạng thái tốt hơn trông như thế nào, hoặc những gì nằm ngoài phạm vi. Không cần dùng ngôn ngữ trang trọng hay quy chuẩn.

- Thảo luận cho đến khi ý tưởng trở nên cụ thể. Claude sẽ đặt những câu hỏi như một chuyên viên phân tích: phạm vi, người dùng, các ràng buộc và tiêu chí thành công.

- Yêu cầu Claude viết kết quả thành tệp `intent.md` theo mẫu của tổ chức — mẫu này có thể được đóng gói thành một skill do thành viên kỹ thuật thiết lập và được trưởng nhóm phê duyệt. Nội dung có thể bao gồm vấn đề cần giải quyết, kết quả đề xuất, người dùng và hệ thống bị ảnh hưởng, các ràng buộc và những câu hỏi còn bỏ ngỏ.

- Người đề xuất chỉnh sửa lại bất kỳ điểm nào Claude hiểu chưa đúng.

- Commit tệp `intent.md` vào nơi lưu trữ chung. Thông tin tác giả và dấu thời gian sẽ được ghi lại vào lịch sử, và product owner sẽ tiếp nhận ý tưởng từ đây.

## Ví dụ minh họa

`intent.md`:

markdown

```
# Intent: claims status self-service
Author: J. Ortiz (claims operations). Status: draft.
## Problem
Customers phone the contact center to ask where their claim is.
Handlers spend roughly a third of call time on status-only queries.
## Proposed outcome
Customers see claim status, next step and expected date in the portal.
## Affected users and systems
Claims handlers, portal team, claims-core API.
## Constraints
No new PII in the portal session. Existing authentication only.
## Open questions
Do third-party loss adjusters need access too?
```

## Lưu ý về quản trị

Bằng chứng kiểm soát chính là tệp `intent.md` đã được commit, trong đó ghi rõ tác giả, dấu thời gian và toàn bộ lịch sử chỉnh sửa được lưu trong lịch sử Git của nơi lưu trữ intent. Product owner là người phê duyệt, và quyết định chấp nhận hay từ chối để đưa intent sang Giai đoạn 2: Thiết kế sẽ được ghi nhận dưới dạng hành động merge hoặc review đóng lại.

## Cách đo lường

- Chỉ số dẫn dắt (Leading indicator): Thời gian từ cuộc hội thoại đầu tiên đến khi `intent.md` được commit, trích xuất từ lịch sử Git của nơi lưu trữ intent (nơi ghi nhận tác giả và dấu thời gian). Kỳ vọng là khoảng thời gian này sẽ rút ngắn từ chu kỳ thu thập và tinh chỉnh yêu cầu kéo dài nhiều tuần xuống còn tính bằng giờ.

- Chỉ số trễ (Lagging indicator): Tỷ lệ tiếp nhận (survival rate), tức tỷ lệ các tệp `intent.md` được product owner chấp nhận đưa vào Giai đoạn 2: Thiết kế thay vì đóng lại. Quyết định chấp nhận hoặc từ chối được ghi nhận qua thao tác merge tệp hoặc review đóng. Ngoài ra, hãy đếm số lần chỉnh sửa đối với `intent.md` phát sinh sau commit `spec.md` đầu tiên cho cùng một thay đổi.
