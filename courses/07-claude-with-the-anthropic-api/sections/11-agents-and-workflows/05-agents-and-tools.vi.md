# 11.5 — Agent và công cụ

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 11:** Agents và workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287803
- **Bản tiếng Anh gốc:** [`05-agents-and-tools.en.md`](./05-agents-and-tools.en.md)

---

Agent đánh dấu một bước chuyển dịch so với các workflow có cấu trúc mà chúng ta đã làm việc từ đầu đến giờ. Trong khi workflow rất lý tưởng khi bạn biết chính xác các bước cần thiết để hoàn thành một tác vụ, agent lại tỏa sáng khi bạn không chắc các bước đó nên là gì. Thay vì định nghĩa một trình tự cứng nhắc, bạn giao cho Claude một mục tiêu và một tập hợp các công cụ (tools), rồi để nó tự tìm cách kết hợp những công cụ đó nhằm đạt được mục tiêu.

Sự linh hoạt này khiến agent trở nên hấp dẫn để xây dựng các ứng dụng cần xử lý những tác vụ đa dạng, khó lường trước. Bạn có thể tạo một agent một lần, đảm bảo nó hoạt động đủ tốt, rồi triển khai để giải quyết hàng loạt vấn đề khác nhau. Tuy nhiên, sự linh hoạt này đi kèm với những đánh đổi về độ tin cậy và chi phí mà chúng ta sẽ tìm hiểu sau.

## Cách công cụ tạo nên Agent

Sức mạnh thực sự của agent nằm ở khả năng kết hợp các công cụ đơn giản theo những cách không ngờ tới. Hãy xét một bộ công cụ ngày giờ cơ bản:

- `get_current_datetime` - Lấy ngày và giờ hiện tại

- `add_duration_to_datetime` - Cộng thêm khoảng thời gian vào một ngày cho trước

- `set_reminder` - Tạo lời nhắc cho một thời điểm cụ thể

Khi đứng riêng lẻ, các công cụ này có vẻ đơn giản, nhưng Claude có thể nối tiếp chúng lại để xử lý những yêu cầu phức tạp đến bất ngờ:

Với câu hỏi "Bây giờ là mấy giờ?", Claude chỉ cần gọi `get_current_datetime`. Nhưng với câu hỏi "11 ngày nữa là thứ mấy trong tuần?", nó sẽ gọi nối tiếp `get_current_datetime` rồi đến `add_duration_to_datetime`. Còn để đặt lời nhắc đi tập gym vào thứ Tư tuần tới, nó có thể dùng tuần tự cả ba công cụ.

Claude thậm chí có thể nhận biết khi nào mình cần thêm thông tin. Nếu bạn hỏi "Bảo hành 90 ngày của tôi khi nào hết hạn?", nó biết cần hỏi bạn đã mua món đồ đó vào lúc nào trước khi tính toán ngày hết hạn.

## Công cụ nên có tính trừu tượng

Điểm mấu chốt để xây dựng agent hiệu quả là cung cấp các công cụ có mức độ trừu tượng hợp lý thay vì các công cụ quá chuyên biệt. Claude Code minh họa hoàn hảo cho nguyên tắc này.

Claude Code được cấp quyền truy cập vào các công cụ tổng quát, linh hoạt như:

- `bash` - Chạy bất kỳ câu lệnh nào

- `read` - Đọc bất kỳ file nào

- `write` - Tạo bất kỳ file nào

- `edit` - Chỉnh sửa file

- `glob` - Tìm kiếm file

- `grep` - Tìm kiếm nội dung trong file

Đáng chú ý là nó không có những công cụ chuyên biệt kiểu như "refactor code" hay "cài đặt dependencies". Thay vào đó, Claude tự tìm cách sử dụng các công cụ cơ bản để hoàn thành những tác vụ phức tạp này. Tính trừu tượng đó cho phép nó xử lý vô số tình huống lập trình mà các nhà phát triển chưa từng lường trước một cách tường minh.

## Thực hành tốt nhất: Công cụ có thể kết hợp

Khi thiết kế agent, hãy cung cấp những công cụ mà Claude có thể kết hợp theo nhiều cách sáng tạo. Ví dụ, một agent làm video mạng xã hội có thể bao gồm:

- `bash` - Truy cập FFMPEG để xử lý video

- `generate_image` - Tạo hình ảnh từ prompt

- `text_to_speech` - Chuyển văn bản thành âm thanh

- `post_media` - Đăng tải nội dung lên các nền tảng mạng xã hội

Bộ công cụ này cho phép thực hiện cả những workflow đơn giản (tạo và đăng một video) lẫn những trải nghiệm mang tính tương tác cao hơn, nơi agent có thể tạo một ảnh mẫu trước, xin xác nhận của người dùng, rồi mới tiếp tục tạo video.

Agent có thể điều chỉnh cách tiếp cận dựa trên phản hồi và sở thích của người dùng — điều rất khó đạt được với một workflow cứng nhắc. Chính sự linh hoạt này giúp agent trở nên mạnh mẽ khi xây dựng các ứng dụng linh động, phản hồi tốt theo người dùng.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã xem qua một số workflow khác nhau, bây giờ chúng ta sẽ chuyển hướng và bắt đầu thảo luận về agent. Cách dễ nhất để hiểu agent là bạn hãy nhớ lại workflow, cụ thể là khi nào chúng ta thực sự dùng đến chúng. Workflow hiệu quả nhất khi chúng ta biết chính xác chuỗi các bước cần thiết để hoàn thành một tác vụ nào đó. Ngược lại, agent lại hiệu quả hơn khi chúng ta không thực sự biết rõ cần những bước nào. Vì vậy trong những tình huống này, chúng ta giao cho Claude một tác vụ cùng một tập hợp các công cụ. Sau đó, chúng ta để Claude tự lập kế hoạch hoàn thành tác vụ bằng những công cụ đã cho. Chính sự linh hoạt của agent khiến chúng trở nên rất hấp dẫn khi xây dựng ứng dụng. Ý tưởng ở đây là bạn có thể tạo ra một agent, đảm bảo nó hoạt động đủ tốt, và sau đó agent đó có thể giải quyết rất nhiều tác vụ khác nhau. Tuy nhiên, cách tiếp cận này cũng có một số nhược điểm lớn mà chúng ta sẽ bàn kỹ hơn ngay sau đây. Một khía cạnh then chốt của agent là khả năng sử dụng các công cụ theo nhiều cách kết hợp khác nhau.

**[00:50]** Để giúp bạn hiểu rõ điều này, tôi muốn bạn nhớ lại một ví dụ trước đó trong khóa học này, nơi chúng ta đã ghép ba công cụ khác nhau lại với nhau. Chúng ta đã tạo các công cụ như Get Current Date Time, Add duration to Date Time và Set Reminder. Bản chất mỗi công cụ này đều khá đơn giản, nhưng Claude lại có thể kết hợp chúng theo nhiều cách khá bất ngờ để hoàn thành hàng loạt tác vụ khác nhau mà có thể chúng ta chưa hề tính trước. Để tôi chỉ cho bạn vài ví dụ. Ở phía bên trái của sơ đồ này, tôi có một vài tác vụ mẫu mà chúng ta có thể đưa cho Claude cùng với ba công cụ đó. Còn ở phần bên phải là chuỗi các tool call khác nhau mà Claude có thể thực hiện để hoàn thành từng tác vụ. Chẳng hạn, nếu chúng ta hỏi Claude bây giờ là mấy giờ, rất đơn giản, Claude chỉ cần tự gọi công cụ get current date time và trả lời câu hỏi. Nếu chúng ta hỏi Claude 11 ngày nữa là thứ mấy trong tuần, nó có thể gọi get current date time trước rồi sau đó gọi add duration to date time.

**[01:42]** Nếu chúng ta yêu cầu Claude đặt lời nhắc đi tập gym vào thứ Tư tuần tới, trước tiên Claude có thể xác định hôm nay là thứ mấy, cộng thêm một khoảng thời gian vào đó, rồi đặt lời nhắc cho đúng ngày đó. Cuối cùng, Claude cũng có thể tự nhận ra khi nào nó cần thêm thông tin để gọi một công cụ cho chính xác. Ví dụ, nếu người dùng hỏi: gói bảo hành 90 ngày của tôi khi nào hết hạn? Thực tế đâu có gì đảm bảo rằng người dùng vừa nhận bảo hành vào hôm nay. Vì vậy Claude có thể hỏi thêm người dùng một chút thông tin trước, cụ thể là họ bắt đầu nhận bảo hành từ lúc nào. Khi người dùng cung cấp thông tin đó, Claude mới gọi add duration to date time để tính xem bảo hành sẽ hết hạn vào lúc nào. Tất cả đều là những ví dụ cho thấy Claude có thể lấy một tập hợp công cụ và kết hợp chúng lại theo cách thú vị để giải quyết một tác vụ cho trước. Và điều này dẫn chúng ta đến bài học lớn đầu tiên về agent: bộ công cụ chúng ta cung cấp cho một agent cần có mức độ trừu tượng hợp lý. Một ví dụ tuyệt vời để giúp bạn hiểu rõ tôi thực sự muốn nói gì với từ "trừu tượng" là quay lại nhìn vào Claude Code, cụ thể là một số công cụ được cung cấp cho nó.

**[02:44]** Claude Code chỉ được cấp quyền truy cập vào một tập rất nhỏ các công cụ trừu tượng. Khi nói trừu tượng, ý tôi là mang tính tổng quát, chung chung hoặc có mục đích khá mở. Chúng không hề bị chuyên biệt hóa quá mức theo bất kỳ cách nào. Vì thế Claude Code có các công cụ như Bash để chạy câu lệnh, web fetch để tải nội dung từ URL, write để tạo file, vân vân. Và Claude Code có thể tự tìm cách chỉnh sửa cũng như thêm tính năng vào một codebase sẵn có theo những cách thực sự ấn tượng bằng cách kết hợp các công cụ khác nhau này lại. Claude Code không có các công cụ siêu chuyên biệt chỉ làm đúng một việc cụ thể trong một kịch bản duy nhất. Ví dụ, ở phía bên phải của sơ đồ này là tất cả những công cụ mà Claude Code rõ ràng không hề có. Chẳng hạn như không có công cụ refactor nào có thể tự động refactor cả một file một cách thần kỳ.

**[03:29]** Thay vào đó, Claude Code phải tự tìm cách sử dụng các công cụ ở phía bên trái để refactor một đoạn mã. Tương tự, cũng không có công cụ cài đặt dependencies. Thay vào đó, Claude Code cần đọc các file để hiểu cấu hình dự án rồi dùng công cụ bash để chạy câu lệnh phù hợp nhằm cài đặt dependencies. Bài học chúng ta rút ra được từ đây là bất cứ khi nào tạo một agent, chúng ta cần đảm bảo cung cấp các công cụ đủ trừu tượng để Claude có thể tự xoay xở ghép nối chúng lại nhằm đạt được mục tiêu đề ra. Chẳng hạn, nếu quay lại ví dụ xây dựng một agent tạo video mạng xã hội, chúng ta có thể cung cấp cho nó bốn công cụ khác nhau. Một công cụ có thể là Bash, giúp nó truy cập được FFmpeg — một công cụ CLI phổ biến dùng để tạo video từ ảnh, video, văn bản hoặc âm thanh đầu vào, vân vân. Chúng ta cũng có thể cấp cho nó công cụ generate image, công cụ text to speech để hỗ trợ quá trình tạo video, và cuối cùng là công cụ post media để lấy nội dung vừa tạo ra và đăng lên tài khoản mạng xã hội. Claude có thể sử dụng

**[04:31]** bộ công cụ đó theo những cách khá bất ngờ. Chẳng hạn, nó sẽ cho phép một luồng xử lý như bạn thấy ở phía bên trái, nơi người dùng có thể trò chuyện với agent của chúng ta và yêu cầu tạo rồi đăng một video về lập trình Python. Tuy nhiên, bộ công cụ này cũng có thể mở ra những tương tác linh hoạt hơn với người dùng. Ví dụ, ở phía bên phải, người dùng có thể yêu cầu một video, nhưng trước tiên lại nhờ agent tạo một ảnh bìa mẫu để dùng trong video đó. Khi ấy, agent của chúng ta có thể tạo ảnh trước, hiển thị cho người dùng, nhận sự chấp thuận của người dùng, rồi mới tiến hành quy trình tạo video.
