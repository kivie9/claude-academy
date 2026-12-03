# 2.3 — Chế độ phân quyền

- **Khóa học:** Claude Code thực chiến · **Chương 2:** Cấu hình Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486932
- **Bản tiếng Anh gốc:** [`03-permission-modes.en.md`](./03-permission-modes.en.md)

---

Các chế độ phân quyền (permission mode) cho phép bạn thiết lập một lần những gì Claude được phép chạy mà không cần dừng lại hỏi bạn. Thay vì phải phê duyệt từng hành động một sau mỗi lần nhắc xác nhận, bạn chỉ cần chọn chế độ phù hợp với công việc và để Claude hoạt động ở mức độ tin cậy mà bạn cảm thấy thoải mái.

Bạn đã làm quen với một vài chế độ trong số này. Mỗi lần nhấn shift-tab, bạn sẽ chuyển vòng qua các chế độ: manual, accept edits và plan. Những chế độ đó phục vụ cho công việc thao tác trực tiếp hằng ngày. Các chế độ còn lại là nơi Claude Code thực sự phát huy khả năng tự vận hành hoàn toàn, và lựa chọn tiêu biểu cho trường hợp này là auto.

## Sáu chế độ phân quyền

Dưới đây là danh sách đầy đủ. Mỗi chế độ đặt ra một ranh giới khác nhau giữa những gì được chạy tự do và những gì cần bạn phê duyệt.

- **Manual** chỉ cho phép đọc mà không hỏi xác nhận. Mọi thao tác khác đều phải hỏi bạn trước.

- **Accept edits** tự động chạy các thao tác đọc, chỉnh sửa file và những lệnh bash phổ biến trên hệ thống file mà không cần hỏi. Chế độ này phù hợp khi bạn lặp nhanh trên mã nguồn và sẽ review lại sau.

- **Plan** nghiên cứu và đề xuất thay đổi mà không chỉnh sửa bất kỳ thứ gì. Các thao tác đọc chạy tự do, và khi có sẵn Auto mode, bộ phân loại (classifier) của Auto mode sẽ kiểm tra các lệnh mà Claude dùng để khám phá và cho phép các lệnh được chấp thuận chạy mà không cần hỏi xác nhận.

- **Auto** chấp nhận mọi thao tác, đi kèm một mô hình classifier (bộ phân loại) riêng biệt kiểm tra phần lớn hành động trước khi chúng được thực thi.

- **Don't ask** cho phép đọc file trong các thư mục làm việc của bạn và dùng các tool đã được phê duyệt trước. Bất kỳ thao tác nào cần hỏi xác nhận sẽ tự động bị từ chối.

- **Bypass permissions** bỏ qua mọi bước kiểm tra. Chế độ này tương đương với cờ dangerously-skip-permissions. Chỉ nên chạy chế độ này bên trong container hoặc máy ảo được cô lập.

## Chuyển đổi chế độ bằng shift-tab

Bạn không cần phải ghi nhớ câu lệnh cho từng chế độ. Hãy nhấn shift-tab để chuyển vòng qua các chế độ dùng hằng ngày: manual, accept edits, plan và auto. Thanh trạng thái ở phía dưới luôn hiển thị chế độ hiện tại, giúp bạn liếc nhanh là biết chính xác Claude đang được phép làm gì.

## Cách hoạt động của Auto mode

Auto là chế độ tự vận hành hoàn toàn. Claude tự chạy công việc của mình, nhưng trước khi hầu hết các hành động được thực thi, một mô hình classifier riêng sẽ kiểm tra chúng. Classifier đóng vai trò kiểm soát ý định, theo dõi những bước đi leo thang vượt quá phạm vi những gì bạn thực sự yêu cầu.

Dưới đây là những loại hành động mà classifier được thiết kế để chặn:

- Các thao tác deploy và migration lên môi trường production

- Force push, hoặc pipe trực tiếp mã tải về vào shell

- Gửi dữ liệu nhạy cảm đến các endpoint bên ngoài

- Phá hủy không thể khôi phục những file đã tồn tại trước phiên làm việc

Ngược lại, nó cho qua các tác vụ thường ngày: chỉnh sửa cục bộ trong dự án, cài đặt dependency từ lock file, các yêu cầu chỉ đọc (read-only) và push lên branch của chính bạn.

## Những gì classifier không thể làm

Classifier kiểm tra ý định chứ không kiểm tra tính đúng đắn. Nó không thể phát hiện liệu mã nguồn có thực sự chạy được hay không. Vì vậy, nếu bạn yêu cầu Claude refactor phần xác thực và Claude viết ra đoạn code xác thực bị lỗi, classifier vẫn cho qua, vì code lỗi không đồng nghĩa với nguy hiểm.

Đó là lý do bạn nên kết hợp Auto mode với một stop hook để chạy các bài kiểm thử (test). Hai cơ chế này phối hợp với nhau như sau:

- Auto mode giám sát những gì Claude *đang cố gắng* thực hiện trong lúc chạy.

- Stop hook xác nhận rằng code thực sự chạy được sau khi Claude hoàn tất.

Một bên kiểm soát ý định trước phần lớn các hành động, bên còn lại kiểm soát tính đúng đắn sau đó. Các rào chắn bảo vệ (guardrail) của Auto mode vẫn đang tiếp tục được hoàn thiện, vì vậy hãy kiểm tra tài liệu để xem danh sách chặn và danh sách cho phép hiện hành.

## Don't ask: dành cho các tác vụ chạy không người giám sát

Don't ask là lựa chọn phù hợp mỗi khi không có người túc trực để phê duyệt các yêu cầu xác nhận: chẳng hạn như CI pipeline, tác vụ chạy theo lịch (scheduled job), hay xử lý hàng loạt qua đêm. Claude vẫn chạy những thao tác không cần phê duyệt ở chế độ Manual — như đọc file trong các thư mục làm việc của bạn — cùng với các tool bạn đã phê duyệt trước. Mọi thao tác khác lẽ ra phải hỏi xác nhận sẽ tự động bị từ chối. Đó chính là mục đích cốt lõi: pipeline của bạn vẫn tiếp tục chạy thay vì bị treo chờ một lượt phê duyệt mà không có ai ở đó để nhấn đồng ý.

## Chọn chế độ phù hợp với công việc

Có nhiều chế độ phân quyền khác nhau, và bạn có thể chuyển đổi giữa các chế độ dùng hằng ngày bằng shift-tab. Tóm lại:

- **Auto** là chế độ tự vận hành hoàn toàn. Classifier kiểm tra ý định trước phần lớn các hành động, còn stop hook kiểm tra tính đúng đắn sau khi hoàn tất.

- **Don't ask** phục vụ các pipeline chạy không người giám sát, nơi không có ai để phê duyệt.

- **Bypass permissions** chỉ nên dùng bên trong các container và máy ảo (VM) được cô lập.

Hãy chọn chế độ phù hợp với công việc bạn đang làm và để Claude vận hành ở mức phân quyền tương ứng.
