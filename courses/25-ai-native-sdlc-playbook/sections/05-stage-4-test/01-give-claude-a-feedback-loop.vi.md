# 5.1 — Tạo vòng lặp phản hồi cho Claude

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 5:** Giai đoạn 4: Kiểm thử
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop
- **Bản tiếng Anh gốc:** [`01-give-claude-a-feedback-loop.en.md`](./01-give-claude-a-feedback-loop.en.md)

---

Luôn cung cấp cho Claude một cách để tự xác minh công việc của mình, dù là chạy test, build hay so sánh ảnh chụp màn hình (screenshot diff). Một phiên làm việc sẽ tự kiểm tra kết quả và tự sửa lỗi trước khi kỹ sư xem đến.

Không nên nhầm lẫn feedback loop (vòng lặp phản hồi) với subagent xác minh (Giai đoạn 3: Build). Feedback loop chạy xuyên suốt toàn bộ tác vụ với số lần lặp tùy theo yêu cầu công việc. Ngược lại, subagent xác minh là một cách đóng gói bước kiểm tra cuối cùng bằng cách chạy một context window (cửa sổ ngữ cảnh) mới hoàn toàn khi phiên làm việc cho rằng tác vụ đã xong. Nhờ vậy, kết quả đánh giá không bị chi phối bởi các giả định đã tạo ra đoạn code đó.

## Điều gì thay đổi

| Truyền thống | AI-native |
| --- | --- |
| Tín hiệu cho biết code hoạt động đến rất muộn: CI mất vài phút sau, tester mất vài ngày sau, production mất vài tuần sau. Khi agent là bên viết code, tín hiệu muộn đồng nghĩa với việc con người phải tự kiểm tra toàn bộ đầu ra và chính người đó trở thành điểm nghẽn. | Phiên làm việc được trang bị cách tự kiểm tra công việc của mình trước khi con người xem qua: chạy test, chạy build, chụp ảnh màn hình. Claude lặp lại cho đến khi các bước kiểm tra đạt yêu cầu, nhờ đó phần việc đến tay kỹ sư đã vượt qua bước kiểm tra này. Việc thiết lập vòng lặp thuộc trách nhiệm của kỹ sư điều hành phiên làm việc, và các bước dưới đây được viết dành cho họ. |

## Bắt đầu

- Điều kiện tiên quyết: Không có.

- Hạ tầng: Một bộ test (test suite) và quy trình build có thể chạy cục bộ, mỗi thứ chỉ bằng một câu lệnh. Đối với công việc về UI, việc giúp Claude nhìn thấy kết quả là rất quan trọng, thông qua công cụ trình duyệt hoặc tiện ích chụp màn hình được kết nối qua MCP.

## Cách thực hiện

- Nếu việc kiểm tra hiện tại đòi hỏi một chuỗi nhiều câu lệnh cùng các kiến thức về môi trường, hãy gói gọn chúng vào một target duy nhất như `make test` hoặc `npm test` và trả về mã thoát khác 0 (non-zero) khi thất bại.

- Trong mục Commands của `CLAUDE.md`, hãy liệt kê từng câu lệnh kèm theo ví dụ về đầu ra đạt chuẩn.

- Đặt ra mục tiêu rõ ràng và có thể định lượng để Claude tự kiểm tra mà không cần hỏi lại bạn, ví dụ: "Tất cả các bài test trong `test_status.py` đều pass", "ảnh chụp màn hình khớp với bản mock đính kèm", hoặc "endpoint trả về mã 200 kèm trường dữ liệu mới".

- Khi sửa lỗi (bug fix), hãy viết bài test bị fail trước. Yêu cầu Claude tái hiện lỗi đó dưới dạng một bài test, chạy nó và xác nhận nó fail đúng với lý do bạn dự đoán. Hãy commit bài test đó. Chỉ sau bước này mới yêu cầu Claude sửa code để bài test pass mà không được chỉnh sửa bài test, kết hợp với hook khóa file test ở bước cuối để thực thi giới hạn này. Một bài test đã tồn tại trước khi sửa lỗi và agent không thể viết lại chính là bằng chứng cho thấy lỗi đã được khắc phục.

- Đối với công việc về UI, hãy khép kín vòng lặp bằng bước kiểm tra trực quan. Cung cấp cho Claude công cụ trình duyệt hoặc chụp màn hình, đưa cho nó bản mock và để nó tự lặp lại quy trình: triển khai, chụp màn hình, đối chiếu và điều chỉnh. Hai hoặc ba vòng lặp là điều bình thường, và kết quả sẽ cải thiện qua từng vòng.

- Biến việc xác minh thành một phần của định nghĩa "hoàn thành". Chỉ dẫn này được đặt trong `CLAUDE.md`: "Chạy test trước khi báo cáo tác vụ đã hoàn tất và hiển thị kết quả đầu ra."

- Cuối cùng, bản thân vòng lặp cũng cần được bảo vệ, vì một agent đang sửa code không được phép làm suy yếu bước kiểm tra chính đoạn code đó. Một hook chặn việc chỉnh sửa các file test trong tác vụ sửa lỗi sẽ giải quyết việc này. Phương án thay thế là kiểm tra diff trong quá trình review và từ chối mọi thay đổi có đụng chạm đến file test.

## Minh họa thực tế

Khối xác minh trong `CLAUDE.md`:

markdown

```
## Verifying your work

- Build: make build (must finish with "Build succeeded")
- Test: make test (all green; never skip or delete a failing test)
- Lint: make lint (zero warnings)

Run all three before reporting any task complete, and paste the output.
If a test fails, fix the code, not the test.
```

## Các yếu tố về quản trị

- Những gì được thực thi bắt buộc: Xác minh trước khi báo cáo tác vụ hoàn tất và chặn agent chỉnh sửa file test trong quá trình sửa lỗi; cả hai đều được triển khai dưới dạng hook khi tổ chức muốn đảm bảo tính tuân thủ.

- Bằng chứng là gì: Kết quả đầu ra nguyên văn của `make test`, log quá trình build, hoặc bản so sánh ảnh chụp màn hình (screenshot diff) do Claude trực tiếp chạy và dán vào, nhờ đó bằng chứng đến từ chính bộ công cụ (toolchain).

- Nơi lưu nhật ký (log): Trong bản ghi phiên làm việc (session transcript) và trong phần check run của pull request (PR), nơi cả người review lẫn kiểm toán viên sau này đều có thể xem được. Theo mặc định, dữ liệu xuất qua OpenTelemetry sẽ lược bỏ prompt, phản hồi và đầu ra của tool. Nếu hệ thống giám sát (observability stack) của tổ chức cũng cần những bằng chứng đó, hãy xem lại [cài đặt ghi nhật ký nội dung](https://code.claude.com/docs/en/monitoring-usage#security-and-privacy), lưu ý rằng tùy chọn này có thể ghi lại dữ liệu nhạy cảm và cắt bớt đầu ra quá dài.

- Ai là người phê duyệt: Chủ sở hữu code (code owner) trực tiếp review PR; họ có thể tập trung vào mục đích thay đổi và rủi ro vì các bằng chứng kiểm tra kỹ thuật đã được đính kèm sẵn.

## Cách đo lường hiệu quả

- Chỉ số dẫn dắt (leading indicator): Tỷ lệ chạy CI thành công ngay lần đầu đối với các thay đổi do agent viết — chỉ số mà hệ thống CI vốn đã hỗ trợ sẵn.

- Chỉ số trễ (lagging indicator): Thời gian review trung bình trên mỗi PR (lấy từ metadata của PR) — con số này sẽ giảm xuống khi các bài test bắt đầu phát hiện được những lỗi mà trước đây người review phải tự tìm — cùng với tỷ lệ lỗi sau thay đổi (change failure rate) lấy từ hệ thống theo dõi sự cố.
