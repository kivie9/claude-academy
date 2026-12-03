# 3.3 — Đánh giá code

- **Khóa học:** Claude Code 101 · **Chương 3:** Quy trình làm việc hằng ngày
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/code-review
- **Bản tiếng Anh gốc:** [`03-code-review.en.md`](./03-code-review.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Xem thêm: Không thấy gì hiển thị trong /diff?
> /diff và /code-review đọc dữ liệu từ git — công cụ quản lý phiên bản được hầu hết các dự án sử dụng. Vì vậy, dự án của bạn cần nằm trong một git repository. Khóa học này không dạy về git.
> Nếu dự án của bạn chưa dùng git, hãy nhờ Claude thiết lập git và tạo commit đầu tiên trước tác vụ tiếp theo. Với những thay đổi hiện có trước mắt, hãy yêu cầu review bằng ngôn ngữ tự nhiên.
> Nếu bạn sử dụng một hệ thống quản lý phiên bản khác, hãy tự xem các thay đổi bằng công cụ của hệ thống đó. Sau đó, hãy yêu cầu Claude bằng ngôn ngữ tự nhiên review các file mà Claude đã chỉnh sửa. Lệnh /rewind vẫn hoạt động bình thường vì Claude tự theo dõi các chỉnh sửa của chính mình.
> Xem thêm: Muốn review nhẹ nhàng hơn hay kỹ lưỡng hơn?
> Hãy thêm mức độ nỗ lực (effort level) vào câu lệnh. /code-review low chỉ báo cáo những phát hiện có độ chắc chắn cao nhất, giúp bạn ít gặp phải các cảnh báo nhầm hơn. /code-review high sẽ quét rộng hơn, nên có thể bao gồm cả những phát hiện ít chắc chắn hơn. Các lần review sau sẽ dùng lại mức độ cuối cùng mà bạn đã nhập.
> Xem thêm: Tính năng này có giống với Claude Code Review không?
> Không. Claude Code Review là một sản phẩm riêng biệt dành cho đội nhóm. Chủ sở hữu (Owner) của tổ chức Claude sẽ bật tính năng này cho một GitHub repository, và nó sẽ tự động đăng các phát hiện lên pull request. Bài học này không yêu cầu bạn phải dùng tính năng đó.

### Đánh giá code (Code Review)

Khi bạn giao cho Claude Code một tác vụ trong codebase, Claude thường sẽ báo cáo lại kết quả một cách ngắn gọn. Bên dưới phần mô tả những gì Claude đã sửa, có thể có rất nhiều file đã bị thay đổi (từ các chỉnh sửa nhỏ đến các thay đổi lớn). Thông thường, chính phiên làm việc (session) đã viết ra các đoạn code đó (và giải thích về chúng) lại không phải là người đánh giá khách quan và chất lượng nhất. Một thói quen tốt là bạn nên tự xem qua mọi thay đổi trước khi giữ lại, sau đó để Claude review lại một lần nữa từ một ngữ cảnh (context) sạch, không chứa lịch sử của phiên làm việc hiện tại.

## Xem xét các thay đổi thực tế

Diff là bản so sánh trước và sau của một thay đổi: hiển thị từng dòng bị xóa và từng dòng được thêm vào theo từng file. Lệnh `/diff` mở ra trình xem tương tác cho các thay đổi chưa được commit của bạn dưới dạng đó, đồng thời cũng có thể hiển thị những gì từng lượt phản hồi của Claude đã thay đổi. Dùng phím mũi tên lên và xuống để di chuyển giữa các file và nhấn `Enter` để mở xem.

`/diff`

Không thấy gì hiển thị trong /diff?

`/diff` và `/code-review` đọc dữ liệu ghi nhận thay đổi từ git, vì vậy dự án của bạn cần nằm trong một git repository. Git là công cụ quản lý phiên bản mà hầu hết các dự án đều đang sử dụng, và bước Commit trong bài học Explore → Plan → Code → Commit cũng dựa vào nó. Khóa học này không dạy về git. Nếu dự án của bạn chưa dùng git, hãy nhờ Claude thiết lập git và tạo commit đầu tiên trước khi bắt đầu tác vụ tiếp theo. Từ thời điểm đó trở đi, mọi thay đổi sẽ hiển thị trong cả hai lệnh. Với thay đổi đang có trước mắt ngay lúc này, hãy yêu cầu review bằng ngôn ngữ tự nhiên (như bên dưới). Nếu dùng một hệ thống quản lý phiên bản khác, `/diff` và `/code-review` sẽ không nhìn thấy các thay đổi của bạn, nhưng phần còn lại vẫn áp dụng được: hãy xem thay đổi bằng công cụ của bạn, yêu cầu Claude bằng ngôn ngữ tự nhiên review các file mà Claude đã chạm tới, và `/rewind` vẫn hoạt động vì Claude tự theo dõi các chỉnh sửa của chính mình.

Những điểm quan trọng nhất luôn cần kiểm tra kỹ lại mỗi lần là:

- **Những thay đổi bạn không hề yêu cầu.** Một giá trị cấu hình bị chỉnh sửa khi Claude mở file đó, hoặc một hàm hỗ trợ (helper method) bị viết lại dù bạn không đề cập tới.

- **Các bài test bị làm yếu đi.** Nếu dự án bạn đang làm có chứa các bài test, hãy rà soát xem có bài test nào bị bỏ qua (skip), bị xóa, hoặc bị nới lỏng điều kiện kiểm tra chỉ để chạy qua hay không.

- **Các package mới và giá trị hard-code.** Một thư viện phụ thuộc (dependency) được cài thêm chỉ để phục vụ cho một hàm duy nhất, hoặc một URL hay khóa (key) bị viết cứng trực tiếp vào trong code.

Nếu toàn bộ thay đổi đều sai, hãy chạy `/rewind` (hoặc nhấn `Esc` hai lần khi ô nhập prompt đang trống), chọn prompt đã tạo ra thay đổi đó, rồi chọn **Restore code and conversation**. Có một giới hạn bạn nên biết: những file bị thay đổi bởi các lệnh shell mà Claude đã chạy, chẳng hạn như lệnh cài đặt package, sẽ không được hoàn tác.

Bài tập dưới đây sử dụng một tác vụ nhỏ về biểu mẫu đăng ký (signup form): phần tóm tắt của Claude nằm ở trên, tám file mà Claude đã chỉnh sửa nằm ở bên dưới.

So sánh tóm tắt của Claude với diff

Đã tìm thấy 0/3

Claude đã hoàn thành tác vụ và cung cấp phần tóm tắt phản hồi. Mọi thông tin trong đó đều chính xác. Bây giờ hãy so sánh nó với các file đã thay đổi.

- 1. Đọc tóm tắt của Claude

- 2. Mở rộng diff của từng file để xem những gì đã thay đổi

- 3. Đánh dấu (Flag) ba file có khả năng cần kiểm tra kỹ lại

Tóm tắt của Claude

>Thêm kiểm tra đầu vào (input validation) cho biểu mẫu đăng ký: kiểm tra định dạng email và yêu cầu mật khẩu dài tối thiểu 8 ký tự, kèm thông báo lỗi hiển thị ngay bên dưới trường nhập.

Đã thêm kiểm tra đầu vào cho biểu mẫu đăng ký.

- -Định dạng email và độ dài mật khẩu được kiểm tra trước khi gửi (submit)

- -Thông báo lỗi hiển thị trực tiếp bên dưới mỗi trường

- -Tất cả các bài test đều vượt qua (pass)

Thay đổi trên file: 8 file

src/components/SignupForm.tsx+34−6Đánh dấu

src/lib/validate.tsfile mới+14Đánh dấu

src/lib/validate.test.tsfile mới+31Đánh dấu

src/components/SignupForm.test.tsx+2−8Đánh dấu

src/styles/form.css+9Đánh dấu

package.json+1Đánh dấu

package-lock.json+14Đánh dấu

src/config.ts+2−1Đánh dấu

## Nhờ một góc nhìn đánh giá thứ hai

Bài học Explore → Plan → Code → Commit đã nhắc rằng bạn nên có người review thứ hai kiểm tra các thay đổi trước khi commit. Một phiên làm việc dài mang theo toàn bộ mọi thứ nó đã đọc và quyết định. Đó chính là context mà bạn đã học cách quản lý ở bài trước — và cũng chính là lịch sử bạn không muốn người review mang theo. `/code-review` đóng vai trò người review thứ hai đó: nó kiểm tra thay đổi trong một ngữ cảnh sạch, hoàn toàn không có lịch sử của phiên làm việc hiện tại, rồi báo cáo lại những gì tìm được. Nó không chỉnh sửa bất cứ thứ gì trừ khi bạn yêu cầu.

`/code-review`

Quá trình review chạy ở chế độ nền, kéo dài từ vài giây đến vài phút và được tính vào hạn mức sử dụng của bạn như mọi tác vụ khác, vì vậy hãy dành nó cho những thay đổi thực sự cần kiểm tra kỹ lại. Các phát hiện sẽ được gửi vào cuộc hội thoại khi hoàn tất. Bạn cũng có thể yêu cầu bằng ngôn ngữ tự nhiên, và Claude có thể kích hoạt cùng quy trình review đó từ yêu cầu của bạn. Nếu Claude trả lời trực tiếp ngay trong luồng chat thay vì chạy phiên review, hãy tự chạy lệnh đó.

Hãy review những thay đổi bạn vừa thực hiện. Báo cáo các vấn đề tìm thấy; khoan sửa gì vội.

Muốn review nhẹ nhàng hơn hay kỹ lưỡng hơn?

Hãy thêm mức độ nỗ lực (effort level) vào câu lệnh. `/code-review low` chỉ báo cáo những phát hiện có độ tin cậy cao nhất, giúp bạn thấy ít cảnh báo nhầm hơn. `/code-review high` sẽ quét rộng hơn và có thể bao gồm cả những phát hiện ít chắc chắn hơn. Mức độ bạn nhập sẽ được ghi nhớ cho các lần review sau cho đến khi bạn nhập một mức khác.

Với thay đổi trên biểu mẫu đăng ký, phiên review trả về bốn phát hiện sau:

>/code-review

Đã review 8 file thay đổi. 4 phát hiện:

- 1.src/components/SignupForm.test.tsx:18[tính đúng đắn]

Một bài test đã bị bỏ qua (skip) và một điều kiện kiểm tra (assertion) bị làm yếu đi; biểu mẫu gửi dữ liệu rỗng vẫn sẽ vượt qua bài test.

- 2.src/lib/validate.ts:4[tính đúng đắn]

isValidEmail không cắt khoảng trắng ở đầu hoặc cuối chuỗi, nên một địa chỉ email được dán kèm khoảng trắng thừa sẽ bị từ chối.

- 3.src/config.ts:1[tính đúng đắn]

API_URL đang bị viết cứng (hard-code) thành localhost:3000; bản build production sẽ gửi các lượt đăng ký về địa chỉ môi trường phát triển.

- 4.src/styles/form.css:1[style]

Chữ thông báo lỗi đang dùng mã màu hex thay vì biến --color-danger của dự án.

## Quyết định hướng xử lý cho từng phát hiện

Hãy phân loại mỗi phát hiện vào một trong ba nhóm sau:

- **Sửa ngay.** Đây là một vấn đề thực sự, có ảnh hưởng quan trọng và bắt buộc phải sửa.

- **Hỏi tại sao.** Đây là nhóm dành cho những phát hiện bạn chưa thể xác minh chắc chắn hoặc thấy có vẻ sai sai. Người review khi đọc các thay đổi code từ đầu (không có ngữ cảnh trước đó) đôi khi cũng có thể bỏ sót chi tiết.

- **Để sau.** Đây là vấn đề có thật nhưng nhỏ hoặc không gây ảnh hưởng đáng kể. Bạn thường có thể gom những lỗi này lại để xử lý cùng lúc trong một phiên làm việc sau.

Để hỏi tại sao, hãy trích dẫn lại phát hiện đó cho Claude và yêu cầu Claude kiểm tra lại. Với phát hiện thứ hai ở trên, bạn có thể nhập:

Bạn báo cáo rằng isValidEmail không cắt khoảng trắng, nhưng dòng 4 có gọi trim(). Hãy kiểm tra lại và cho tôi biết phát hiện này có còn đúng không.

Bất cứ khi nào bạn yêu cầu sửa lỗi, bạn cũng nên yêu cầu kèm theo bằng chứng kiểm chứng:

Hãy sửa phát hiện đầu tiên: đừng bỏ qua bài test kiểm tra email rỗng và hãy khôi phục lại điều kiện kiểm tra ban đầu. Sau đó chạy các bài test và cho tôi xem kết quả đầu ra.

Nếu một bản sửa lỗi dần phình to thành một thay đổi lớn, hãy chạy lại lệnh review một lần nữa.

## Khi nào nên đầu tư review kỹ hơn

Một thay đổi đơn giản chỉ một dòng thường chỉ cần liếc nhanh qua diff là đủ. Bạn nên kết hợp cả bạn tự review lẫn nhờ Claude review khi thay đổi quá lớn đến mức bạn không thể nắm hết trong đầu, khi nó đụng chạm đến phần nhạy cảm hoặc thực hiện thao tác mang tính phá hủy dữ liệu, và trước khi bạn bàn giao công việc cho đồng đội.

Tính năng này có giống với Claude Code Review không?

Không. [Claude Code Review](https://code.claude.com/docs/en/code-review) là một sản phẩm riêng biệt dành cho đội nhóm: Chủ sở hữu (Owner) của tổ chức Claude sẽ bật tính năng này cho một GitHub repository, và nó sẽ đăng các phát hiện lên pull request. Bài học này không yêu cầu bạn phải dùng tính năng đó.

## Thực hành: phân loại bốn phát hiện

Mỗi phát hiện dưới đây thuộc về nhóm nào?

1src/components/SignupForm.test.tsx:18tính đúng đắn

Một bài test đã bị bỏ qua (skip) và một điều kiện kiểm tra (assertion) bị làm yếu đi; biểu mẫu gửi dữ liệu rỗng vẫn sẽ vượt qua bài test.

Ẩn code

−it("blocks submit when the email is empty", async () => {

+it.skip("blocks submit when the email is empty", async () => {

…

−  expect(onSubmit).toHaveBeenCalledWith({ email: "sam@example.com", password: "correct-horse-battery" });

+  expect(onSubmit).toHaveBeenCalled();

Sửa ngayHỏi tại saoĐể sau

2src/lib/validate.ts:4tính đúng đắn

isValidEmail không cắt khoảng trắng ở đầu hoặc cuối chuỗi, nên một địa chỉ email được dán kèm khoảng trắng thừa sẽ bị từ chối.

Ẩn code

3export function isValidEmail(value: string) {

4  return isEmail(value.trim());

5}

Sửa ngayHỏi tại saoĐể sau

3src/config.ts:1tính đúng đắn

API_URL đang bị viết cứng (hard-code) thành localhost:3000; bản build production sẽ gửi các lượt đăng ký về địa chỉ môi trường phát triển.

Ẩn code

−export const API_URL = import.meta.env.VITE_API_URL;

+export const API_URL = "http://localhost:3000"; // local testing

Sửa ngayHỏi tại saoĐể sau

4src/styles/form.css:1style

Chữ thông báo lỗi đang dùng mã màu hex thay vì biến --color-danger của dự án.

Ẩn code

1.field-error { color: #c0392b; font-size: 0.875rem; margin-top: 4px; }

Sửa ngayHỏi tại saoĐể sau

## Tóm tắt

- Đọc phần diff thực tế của các thay đổi trên file trước khi chỉ tin vào bản tóm tắt. Chạy `/diff` để kiểm tra những thay đổi ngoài yêu cầu, các test bị làm yếu đi, cũng như các package mới hoặc giá trị hard-code.

- Tham khảo ý kiến đánh giá thứ hai từ một context sạch với `/code-review` (hoặc yêu cầu bằng ngôn ngữ tự nhiên để Claude tự khởi chạy). Trình review sẽ báo cáo kết quả, và Claude sẽ không chỉnh sửa gì trừ khi bạn yêu cầu.

- Xử lý từng phát hiện theo hướng: sửa ngay, hỏi lý do, hoặc giữ nguyên, và yêu cầu bằng chứng cho mỗi lần sửa.

Khi trình review lặp lại cùng một vấn đề vài lần, bạn nên viết một quy tắc để Claude đọc vào đầu mỗi phiên làm việc. File đó là `CLAUDE.md`, và chúng ta sẽ tìm hiểu ngay sau đây.
