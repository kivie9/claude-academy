# 2.2 — Skill kiểm chứng

- **Khóa học:** Claude Code thực chiến · **Chương 2:** Cấu hình Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-code-in-action/486930
- **Bản tiếng Anh gốc:** [`02-verification-skills.en.md`](./02-verification-skills.en.md)

---

Khi dự án lớn dần, bạn bắt đầu nhận ra những công việc giống hệt nhau cứ lặp đi lặp lại. Bạn đã biết skill là cách hiệu quả để tự động hóa các tác vụ lặp lại. Trong bài học này, chúng ta sẽ tìm hiểu một công việc cụ thể mà skill phát huy tác dụng rất tốt: tự kiểm chứng thành quả công việc của bạn. Nếu chỉ chọn một skill đáng xây dựng đầu tiên, thì chính là skill này.

## Tại sao nên xây dựng skill kiểm chứng đầu tiên

Hãy nghĩ về cách bạn thường kiểm tra công việc của Claude. Bạn yêu cầu Claude refactor (tái cấu trúc) một đoạn mã, Claude làm xong, rồi bạn phải tự nhớ để kiểm tra lại. Có thể bạn bảo Claude chạy test. Có thể bạn tự đọc diff. Vấn đề là việc kiểm tra lại phụ thuộc vào việc bạn có nhớ để yêu cầu hay không. Chỉ cần bỏ qua bước đó một lần là code lỗi sẽ lọt qua ngay.

Một skill kiểm chứng sẽ loại bỏ sự phụ thuộc đó. Cách hoạt động của nó như sau. Bạn yêu cầu Claude refactor một thứ gì đó. Khi hoàn tất, thay đổi đó khớp với phần mô tả của skill nên skill sẽ tự động kích hoạt. Từ đó, nó sẽ:

- Chạy toàn bộ test suite.

- Đọc phần diff.

- Kiểm tra để đảm bảo không có test nào bị nới lỏng chỉ để chạy qua.

- Báo cáo đạt hay không đạt, kèm theo bằng chứng cụ thể.

Toàn bộ luồng này tự chạy mà bạn không cần phải nhắc. Chính phần mô tả của skill sẽ kích hoạt nó, và một khi đã kích hoạt, nó luôn đi qua đúng các bước như nhau mỗi lần.

Hãy chú ý bước kiểm tra cuối trong chuỗi đó. Chỉ chạy test và thấy kết quả xanh thôi là chưa đủ. Một bài test có thể bị âm thầm nới lỏng để luôn vượt qua bất kể đúng sai. Vì vậy, skill cần đọc diff và xác nhận rằng các bài test không bị làm yếu đi. "Hoàn thành" không có nghĩa là "code trông có vẻ ổn" chỉ qua việc đọc diff. Hoàn thành nghĩa là các cổng kiểm tra (gate) đều đã được chạy, được quan sát trực tiếp và kết quả được nêu rõ ràng.

Mô hình tương tự này áp dụng được cho mọi quy trình mà nhóm bạn lặp đi lặp lại. Danh sách kiểm tra trước khi phát hành. Quy trình migration. Bước kiểm tra trước khi tạo PR. Nguyên tắc chung là: nếu bạn đã phải gõ cùng một chỉ dẫn nhiều bước đến lần thứ hai, hãy biến nó thành một skill.

## Thư mục skill có thể chứa nhiều thứ hơn là chỉ dẫn

Một skill không chỉ là một file `SKILL.md` đơn lẻ. Thư mục chứa nó có thể lưu thêm các thành phần khác, và đây chính là điều giúp skill trở nên hữu ích cho việc kiểm chứng.

- Đặt một file `reference.md` cạnh `SKILL.md` để chứa tài liệu chi tiết, rồi dẫn link tới đó từ `SKILL.md`. Claude chỉ đọc file này khi cần đến thông tin chuyên sâu đó. Nhờ vậy, file chính của bạn luôn gọn gàng.

- Bạn cũng có thể đặt script vào trong thư mục đó. Claude sẽ thực thi chúng thay vì nạp toàn bộ nội dung script vào context. Điều đó có nghĩa là một skill có thể mang theo bộ công cụ riêng, chẳng hạn như file `check.sh` chạy tất cả các bước kiểm tra.

Điểm cốt lõi cần nhớ: hãy giữ cho chính file `SKILL.md` thật tinh gọn. Đẩy những phần nặng (các giải thích dài dòng và script thực thi) sang các file phụ bên cạnh. File tinh gọn mô tả việc cần làm, còn các file phụ nắm giữ chiều sâu kiến thức và công cụ.

## Nơi đặt chỉ dẫn nào phụ trách loại quy tắc nào

Đến đây, bạn đã có ba nơi khác nhau để đặt chỉ dẫn và rất dễ nhầm lẫn giữa chúng. Dưới đây là cách phân biệt nhanh để bạn dùng cho đúng.

Những quy ước áp dụng xuyên suốt mọi lúc, chẳng hạn như quy tắc đặt tên hay vị trí lưu file, thuộc về file `CLAUDE.md`. Các quy trình và tài liệu tham khảo gắn với một loại tác vụ cụ thể thuộc về một skill.

Vẫn còn trường hợp thứ ba. Một quy tắc mà Claude tuyệt đối không được phép bỏ qua phải đặt trong hook, chứ không phải hai nơi trên. Lý do là `CLAUDE.md` và skill đều là những chỉ dẫn để Claude tuân theo, còn hook là mã thực thi thực sự chạy. Nếu việc bỏ qua quy tắc là không thể chấp nhận, đừng phó mặc nó cho việc tuân thủ chỉ dẫn.

## Tóm tắt

Một skill là một thư mục chứa file `SKILL.md` bên trong: gồm tên, phần mô tả dùng để kích hoạt, và chính quy trình thực hiện. Chỉ phần mô tả được nạp vào context cho đến khi skill thực sự cần dùng, nên việc đóng gói mọi quy trình bạn thường lặp lại gần như không tốn thêm chi phí.

Hãy bắt đầu với việc kiểm chứng. Xây dựng skill đó, đưa nó vào thư mục `.claude/skills` của dự án, và từ giờ cả nhóm đều thừa hưởng cùng một quy trình chuẩn. Công việc của mọi người đều được kiểm tra theo cùng một cách, hoàn toàn tự động, mà không ai phải tự nhớ để nhắc nữa.
