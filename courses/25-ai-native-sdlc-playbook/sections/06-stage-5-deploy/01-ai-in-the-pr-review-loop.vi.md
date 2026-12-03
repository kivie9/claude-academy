# 6.1 — AI trong vòng lặp review PR

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 6:** Giai đoạn 5: Triển khai
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/ai-in-the-pr-review-loop
- **Bản tiếng Anh gốc:** [`01-ai-in-the-pr-review-loop.en.md`](./01-ai-in-the-pr-review-loop.en.md)

---

Claude vừa thực hiện review vừa tiếp nhận review. Nó rà soát các PR gửi đến theo chính sách của tổ chức và xử lý các bình luận review trên chính những PR do mình tạo. Nhờ đó, kỹ sư có thể tập trung vào hành vi của thay đổi khi review PR — cốt lõi là đánh giá mục đích và mức độ rủi ro.

## Điều gì thay đổi

| Cách truyền thống | Cách tiếp cận AI-native |
| --- | --- |
| Năng lực review được hoạch định dựa trên sức người. Một PR phải chờ người review đọc toàn bộ thay đổi, chất lượng review dao động theo khối lượng công việc của người đó, còn tác giả thì phải đi đôn đốc trong khi backlog ngày càng phình to. | Mọi PR đều đi qua cùng một bộ lượt rà soát đồng nhất, với các phát hiện được xếp hạng theo mức độ nghiêm trọng. Sự tập trung của con người được nâng lên một bậc: xem thay đổi có thực hiện đúng ý đồ của bản kế hoạch hay không và rủi ro có chấp nhận được không. |

## Bắt đầu triển khai

- Điều kiện tiên quyết: Một file `CLAUDE.md` đã được cập nhật từ Giai đoạn 3: Xây dựng (Build), các skill nếu các lượt review cần thực thi các chính sách đã quy định, và các subagent đã được định nghĩa.

- Hạ tầng: Một repo đã cài đặt tích hợp Claude — có thể là dịch vụ được quản lý [Code Review](https://code.claude.com/docs/en/code-review) do Owner của tổ chức Claude bật lên, hoặc claude-code-action chạy trên hệ thống CI của riêng bạn, với các lời gọi model đi qua Amazon Bedrock, Vertex AI của Google Cloud hoặc Microsoft Foundry khi cần (chiến lược CI/CD sẽ trình bày các tùy chọn triển khai). Bạn cũng cần bật bảo vệ nhánh (branch protection) yêu cầu phê duyệt từ code owner, như phần Cân nhắc về quản trị sẽ giải thích.

## Cách thực hiện

- Dịch vụ Code Review được quản lý là cách khởi đầu nhanh nhất. Owner của tổ chức Claude chỉ cần bật dịch vụ và chọn các repository. Hãy chạy review trên CI riêng bằng claude-code-action khi bạn cần kiểm soát pipeline hoặc muốn định tuyến các lời gọi API thông qua hợp đồng cloud của riêng mình (chiến lược CI/CD sẽ đề cập phần thiết lập hạ tầng đó).

- Tech lead viết chính sách review trong file `REVIEW.md` ở thư mục gốc của repo, chia theo các lượt rà soát mà tổ chức quan tâm: lỗi và sai sót logic; bảo mật và lỗ hổng; mức độ tuân thủ spec (`spec.md` từ chiến lược yêu cầu), kế hoạch triển khai (`plan.md` từ chiến lược Plan mode) và các nguyên tắc thiết kế. `REVIEW.md` cũng định nghĩa tiêu chí phân biệt giữa mức Important và Nit, đồng thời nêu rõ những phần cần bỏ qua.

- Tech lead thiết lập ngưỡng can thiệp của con người. Bản thân các phát hiện không tự động phê duyệt hay chặn PR, và quy tắc bảo vệ nhánh vẫn yêu cầu phê duyệt từ code owner. Nếu kỹ sư nền tảng muốn đặt điều kiện chặn merge dựa trên các phát hiện, họ có thể đọc số lượng theo mức độ nghiêm trọng mà check run công bố dưới dạng bảng tổng hợp máy đọc được.

- Khi người review hoặc tác giả gắn thẻ `@claude` trong một bình luận review, Claude sẽ xử lý bình luận đó và push bản sửa lỗi. Luồng thảo luận của PR lưu lại cả yêu cầu lẫn thay đổi đã thực hiện. Vòng lặp sửa lỗi này chạy thông qua claude-code-action. Ở dịch vụ được quản lý, việc bình luận `@claude review` sẽ yêu cầu một lượt review mới. Với các PR do Claude mở, hãy tiến thêm một bước bằng cách để Claude theo dõi PR cho đến khi sẵn sàng merge. Các nhóm thường đóng gói vòng lặp này thành một slash command tùy chỉnh để quét qua các bình luận review chưa giải quyết và các bước kiểm tra bị lỗi trên PR, xử lý chúng và push bản sửa lỗi, cho đến khi PR đạt trạng thái xanh và chỉ còn chờ code owner phê duyệt.

- Các phát hiện từ quá trình review được cập nhật ngược lại vào `CLAUDE.md`. Khi một lỗi bị gắn cờ lần thứ hai trong quá trình review, quy tắc khắc phục sẽ được bổ sung vào `CLAUDE.md` ngay trong lượt review đó; và vì quá trình review có đọc `CLAUDE.md`, lỗi tương tự sẽ bị bắt ngay từ PR tiếp theo trở đi. Quá trình review cũng cảnh báo khi một thay đổi khiến nội dung trong `CLAUDE.md` trở nên lỗi thời.

- Mỗi tháng một lần, tech lead tinh chỉnh cấu hình bằng cách đánh giá các phát hiện để bộ review cải thiện chất lượng và giới hạn số lượng Nit trong `REVIEW.md`. Các đường dẫn mã tự động sinh và những quy tắc mà CI đã kiểm tra sẵn sẽ được loại trừ.

## Minh họa thực tế

`REVIEW.md`:

markdown

```
# Review instructions
## Passes
Run three passes and tag each finding with its pass:
- Bugs: logic errors, broken edge cases, subtle regressions
- Security: injection risks, authentication gaps, PII in logs
- Compliance: the change matches spec.md, plan.md and our design principles
## What Important means here
Reserve Important for findings that would break behavior, leak data
or breach a policy. Style and naming are nits.
## Cap the nits
Report at most five nits per review; summarize the rest as a count.
## Do not report
Generated files under src/gen/ and anything CI already enforces.
```

Ví dụ dưới đây cho thấy danh sách kết quả mà check run liệt kê cho một pull request thêm bảng trạng thái bồi thường vào cổng khách hàng của một công ty bảo hiểm, trong đó `claims-core` là hệ thống nội bộ cũ đứng sau backend của cổng này:

| Mức độ | File:Dòng | Vấn đề |
| --- | --- | --- |
| Important | `portal/src/claims/StatusPanel.tsx:22` | Tuân thủ: panel gọi dữ liệu ở mỗi lần render. `plan.md` quy định phải cache vì claims-core chỉ cho phép tối đa 50 request mỗi giây |
| Important | `claims-api/routes/status.py:31` | Bảo mật: nhánh xử lý lỗi ghi log toàn bộ phản hồi từ claims-core, bao gồm cả `policy_holder_name` |
| Nit | `claims-api/tests/test_status.py:8` | Lỗi: chưa có test bao phủ trường hợp yêu cầu bồi thường ở trạng thái `paid` nhưng không có ngày dự kiến |

Phát hiện đầu tiên chỉ xuất hiện nhờ lượt rà soát tuân thủ có đọc file `plan.md` đã được commit — điều mà một người review chỉ nhìn vào phần diff đơn thuần sẽ không mở ra kiểm tra.

## Cân nhắc về quản trị

Nguyên tắc phân tách nhiệm vụ chỉ được đảm bảo nếu quy tắc bảo vệ nhánh yêu cầu sự phê duyệt của con người. Chỉ đếm số lượng phê duyệt tối thiểu thôi là chưa đủ, vì GitHub có thể tính cả lượt phê duyệt của bot vào con số đó. Vì vậy, hãy yêu cầu review từ [code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners), gán người phụ trách cho mọi đường dẫn và đảm bảo các code owner đó đều là người thật. Ngoài ra, cần tự động hủy các phê duyệt cũ khi có commit mới được push lên, tắt quyền bỏ qua quy tắc (bypass), và tuyệt đối không để agent tiếp cận thông tin xác thực của code owner. Khi các biện pháp này được thiết lập, quyết định phê duyệt luôn đến từ con người dựa trên thông tin từ các phát hiện. Chính sách review trong `REVIEW.md` được áp dụng cho mọi PR, còn các phát hiện, bản sửa lỗi, đánh giá và phê duyệt đều được ghi lại trong lịch sử PR — biến chính PR thành bản lưu kiểm toán (audit record).

## Cách đo lường hiệu quả

- Chỉ số sớm (Leading indicator): Thời gian chờ lượt review đầu tiên — cần giảm xuống còn tính bằng phút — và tỷ lệ bình luận review được giải quyết mà không cần con người chạm vào nhánh, với dữ liệu được lưu trực tiếp trên Git.

- Chỉ số trễ (Lagging indicator): Số lỗi và lỗ hổng bảo mật được phát hiện trước khi merge đối chiếu với số lỗi lọt ra môi trường production, trích xuất từ lịch sử PR và hệ thống theo dõi sự cố.
