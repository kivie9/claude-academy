# 11.5 — Agent và công cụ

- **Khóa học:** Claude trên Google Cloud · **Chương 11:** Agent và workflow
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289243
- **Bản tiếng Anh gốc:** [`05-agents-and-tools.en.md`](./05-agents-and-tools.en.md)

---

Các agent đánh dấu một bước chuyển mình so với các workflow có cấu trúc mà chúng ta đã tìm hiểu trước đó. Trong khi workflow phát huy thế mạnh khi bạn đã biết chính xác từng bước cần thực hiện để hoàn thành tác vụ, thì agent lại tỏa sáng khi hướng đi phía trước chưa rõ ràng. Thay vì định nghĩa một trình tự cứng nhắc, bạn giao cho Claude một mục tiêu cùng tập hợp các tool, rồi để Claude tự tìm cách kết hợp chúng nhằm đạt được mục tiêu đề ra.

Sự linh hoạt này khiến các agent trở nên hấp dẫn đối với lập trình viên. Bạn có thể xây dựng một agent một lần, đảm bảo nó hoạt động tương đối ổn định, rồi triển khai để xử lý đa dạng các tác vụ khác nhau. Tuy nhiên, hướng tiếp cận này đi kèm những hạn chế đáng kể về độ tin cậy và chi phí mà chúng ta sẽ tìm hiểu sau.

## Cách công cụ tạo nên Agent

Sức mạnh thực sự của agent nằm ở khả năng kết hợp những tool đơn giản theo những cách đầy bất ngờ. Hãy xem xét bộ tool xử lý ngày giờ cơ bản mà chúng ta đã đề cập trước đó trong khóa học:

- `get_current_datetime` - Trả về ngày và giờ hiện tại

- `add_duration_to_datetime` - Cộng thêm khoảng thời gian vào một ngày cho trước

- `set_reminder` - Tạo lời nhắc cho một thời điểm cụ thể

Mỗi tool khi đứng riêng đều rất đơn giản, nhưng Claude có thể kết hợp chúng để xử lý nhiều yêu cầu đa dạng:

Với câu hỏi "Bây giờ là mấy giờ?", Claude chỉ cần gọi `get_current_datetime`. Với "11 ngày nữa là thứ mấy?", Claude gọi nối tiếp `get_current_datetime` rồi đến `add_duration_to_datetime`. Những yêu cầu phức tạp hơn như "Đặt lời nhắc đi tập gym vào thứ Tư tuần sau" đòi hỏi phải dùng tuần tự cả ba tool.

Claude thậm chí có thể nhận biết khi nào mình cần thêm thông tin. Khi được hỏi "Bảo hành 90 ngày của tôi khi nào hết hạn?", trước tiên Claude sẽ hỏi người dùng xem họ nhận bảo hành từ khi nào, sau đó dùng thông tin đó cùng `add_duration_to_datetime` để tính ra ngày hết hạn.

## Công cụ nên có tính trừu tượng

Điểm mấu chốt để xây dựng agent hiệu quả là cung cấp các công cụ có mức độ trừu tượng hợp lý thay vì các công cụ quá chuyên biệt. Claude Code minh họa hoàn hảo cho nguyên tắc này.

Claude Code có quyền truy cập vào các tool tổng quát và linh hoạt:

- `bash` - Chạy câu lệnh

- `glob` - Tìm kiếm file

- `grep` - Tìm kiếm nội dung trong file

- `read` - Đọc file

- `write` - Tạo file

- `edit` - Chỉnh sửa file

- `webfetch` - Tải nội dung từ một URL

Hãy chú ý đến những gì Claude Code không có — đó là các tool chuyên biệt như "Refactor" (tái cấu trúc mã), "Run Tests" (chạy kiểm thử) hay "Install Dependencies" (cài đặt thư viện phụ thuộc). Thay vào đó, Claude Code tự tìm cách hoàn thành các tác vụ này bằng cách kết hợp những tool cơ bản sẵn có. Để cài đặt các gói phụ thuộc, nó đọc các file của dự án để nắm rõ cấu hình, rồi dùng bash để chạy các lệnh cài đặt phù hợp.

## Thực hành tốt nhất: Cung cấp các tool có mức độ trừu tượng hợp lý

Khi xây dựng agent, hãy tập trung vào những tool mà Claude có thể kết hợp một cách sáng tạo thay vì các tool chỉ giải quyết một bài toán cụ thể. Hãy xét một agent tạo video cho mạng xã hội:

Các tool hiệu quả cho agent này có thể bao gồm:

- `bash` - Cho phép sử dụng FFMPEG để xử lý video

- `generate_image` - Tạo hình ảnh từ text prompt

- `text_to_speech` - Chuyển văn bản thành âm thanh

- `post_media` - Đăng tải nội dung lên mạng xã hội

Bộ tool này hỗ trợ tốt cả những tương tác đơn giản lẫn phức tạp. Người dùng có thể yêu cầu "Hãy tạo và đăng một video về lập trình Python", và agent sẽ tự động xử lý toàn bộ quy trình. Hoặc quá trình tương tác có thể mang tính phối hợp chặt chẽ hơn:

Người dùng có thể nói "Tôi muốn bạn làm một video về Python, nhưng trước tiên tôi muốn chọn một hình ảnh mở đầu cho video." Agent có thể tạo ra một ảnh mẫu, đưa cho người dùng xem để duyệt, rồi mới tiếp tục tạo video sau khi được xác nhận.

Sự linh hoạt này hình thành một cách tự nhiên khi bạn chọn đúng mức độ trừu tượng cho các tool của mình. Mỗi tool cần đủ tổng quát để hữu ích trong nhiều ngữ cảnh khác nhau, nhưng cũng đủ cụ thể để hoàn thành công việc có giá trị khi kết hợp với các tool khác.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã xem qua một số workflow khác nhau, bây giờ chúng ta sẽ chuyển hướng và bắt đầu thảo luận về agent. Cách dễ nhất để hiểu agent là bạn hãy nhớ lại workflow, cụ thể là khi nào chúng ta thực sự dùng đến chúng. Workflow hiệu quả nhất khi chúng ta biết chính xác chuỗi các bước cần thiết để hoàn thành một tác vụ nào đó. Ngược lại, agent lại hiệu quả hơn khi chúng ta không thực sự biết rõ cần những bước nào. Vì vậy trong những tình huống này, chúng ta giao cho Claude một tác vụ cùng một tập hợp các công cụ. Sau đó, chúng ta để Claude tự lập kế hoạch hoàn thành tác vụ bằng những công cụ đã cho. Chính sự linh hoạt của agent khiến chúng trở nên rất hấp dẫn khi xây dựng ứng dụng. Ý tưởng ở đây là bạn có thể tạo ra một agent, đảm bảo nó hoạt động đủ tốt, và sau đó agent đó có thể giải quyết rất nhiều tác vụ khác nhau. Tuy nhiên, cách tiếp cận này cũng có một số nhược điểm lớn mà chúng ta sẽ bàn kỹ hơn ngay sau đây. Một khía cạnh then chốt của agent là khả năng sử dụng các công cụ theo nhiều cách kết hợp khác nhau.

**[00:50]** Để giúp bạn hiểu rõ điều này, hãy nhớ lại một ví dụ trước đó mà chúng ta đã cùng đi qua trong khóa học, nơi chúng ta kết hợp ba tool khác nhau. Chúng ta đã tạo ra các tool như Get Current Date Time, Add Duration to Date Time và Set Reminder. Bản chất mỗi tool này đều khá đơn giản, nhưng Claude lại có thể kết hợp chúng theo nhiều cách khá bất ngờ để hoàn thành đa dạng các tác vụ mà có lẽ chúng ta chưa từng dự tính trước. Để tôi chỉ cho bạn một vài ví dụ. Ở phía bên trái của sơ đồ này, tôi có một số tác vụ mẫu mà chúng ta có thể đưa cho Claude cùng với ba tool đó. Còn ở phần bên phải là chuỗi các tool call khác nhau mà Claude có thể thực hiện để hoàn thành tác vụ được giao. Chẳng hạn, nếu chúng ta hỏi Claude bây giờ là mấy giờ, rất đơn giản, Claude chỉ cần tự gọi mỗi tool Get Current Date Time rồi trả lời câu hỏi. Nếu chúng ta hỏi Claude 11 ngày nữa là thứ mấy trong tuần, trước tiên Claude có thể gọi Get Current Date Time, sau đó gọi tiếp Add Duration to Date Time.

**[01:42]** Nếu chúng ta yêu cầu Claude đặt lời nhắc đi tập gym vào thứ Tư tuần sau, trước tiên Claude có thể xác định ngày hiện tại trong tuần, cộng thêm một khoảng thời gian vào đó, rồi gọi Set Reminder cho ngày cụ thể ấy. Cuối cùng, Claude cũng có thể tự nhận ra khi nào mình cần thêm thông tin để gọi tool thành công. Vì vậy, nếu người dùng hỏi: bảo hành 90 ngày của tôi khi nào hết hạn? Thực tế đâu có gì đảm bảo rằng người dùng bắt đầu nhận bảo hành từ hôm nay. Do đó, Claude có thể hỏi người dùng thêm một chút thông tin trước, cụ thể là thời điểm họ thực sự nhận bảo hành. Khi người dùng cung cấp thông tin đó, Claude mới gọi Add Duration to Date Time và tính ra thời điểm bảo hành hết hạn. Đây đều là những ví dụ cho thấy cách Claude có thể lấy một tập hợp tool và kết hợp chúng một cách khéo léo để giải quyết một tác vụ cho trước. Và điều này dẫn chúng ta đến bài học quan trọng đầu tiên về agent: tập hợp tool mà chúng ta cung cấp cho một agent cần có mức độ trừu tượng hợp lý. Một ví dụ tuyệt vời giúp bạn hiểu rõ tôi thực sự muốn nói gì về tính trừu tượng ở đây là quay lại nhìn vào Claude Code, cụ thể là một số tool được cung cấp cho nó.

**[02:44]** Claude Code chỉ được cấp quyền truy cập vào một tập rất nhỏ các công cụ trừu tượng. Khi nói trừu tượng, ý tôi là mang tính tổng quát, chung chung hoặc có mục đích khá mở. Chúng không hề bị chuyên biệt hóa quá mức theo bất kỳ cách nào. Vì thế Claude Code có các công cụ như Bash để chạy câu lệnh, web fetch để tải nội dung từ URL, write để tạo file, vân vân. Và Claude Code có thể tự tìm cách chỉnh sửa cũng như thêm tính năng vào một codebase sẵn có theo những cách thực sự ấn tượng bằng cách kết hợp các công cụ khác nhau này lại. Claude Code không có các công cụ siêu chuyên biệt chỉ làm đúng một việc cụ thể trong một kịch bản duy nhất. Ví dụ, ở phía bên phải của sơ đồ này là tất cả những công cụ mà Claude Code rõ ràng không hề có. Chẳng hạn như không có công cụ refactor nào có thể tự động refactor cả một file một cách thần kỳ.

**[03:29]** Thay vào đó, Claude Code phải tự tìm cách tận dụng các tool ở phía bên trái để thực hiện refactor mã nguồn. Tương tự, cũng không hề có tool cài đặt thư viện phụ thuộc nào cả. Thay vào đó, Claude Code cần đọc các file để nắm cấu hình dự án rồi chạy tool Bash để thực thi câu lệnh phù hợp nhằm cài đặt các gói phụ thuộc. Bài học chúng ta có thể rút ra từ đây là bất cứ khi nào tạo một agent, chúng ta cần đảm bảo cung cấp các tool có mức độ trừu tượng hợp lý để Claude có thể tự xâu chuỗi chúng lại nhằm đạt được mục tiêu đề ra. Chẳng hạn, nếu quay lại ví dụ xây dựng một agent tạo video cho mạng xã hội, chúng ta có thể cung cấp cho nó bốn tool khác nhau. Một tool có thể là Bash, cho phép truy cập vào FFmpeg — một CLI tool phổ biến dùng để tạo video từ các hình ảnh, video, văn bản hay âm thanh đầu vào. Chúng ta cũng có thể cấp cho nó tool Generate Image và tool text-to-speech để hỗ trợ quá trình tạo video, rồi cuối cùng là tool Post Media để lấy nội dung vừa tạo và đăng tải lên tài khoản mạng xã hội. Claude có thể sử dụng

**[04:31]** bộ công cụ đó theo những cách khá bất ngờ. Chẳng hạn, nó sẽ cho phép một luồng xử lý như bạn thấy ở phía bên trái, nơi người dùng có thể trò chuyện với agent của chúng ta và yêu cầu tạo rồi đăng một video về lập trình Python. Tuy nhiên, bộ công cụ này cũng có thể mở ra những tương tác linh hoạt hơn với người dùng. Ví dụ, ở phía bên phải, người dùng có thể yêu cầu một video, nhưng trước tiên lại nhờ agent tạo một ảnh bìa mẫu để dùng trong video đó. Khi ấy, agent của chúng ta có thể tạo ảnh trước, hiển thị cho người dùng, nhận sự chấp thuận của người dùng, rồi mới tiến hành quy trình tạo video.
