# 5.2 — Hàm công cụ (Tool functions)

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757
- **Bản tiếng Anh gốc:** [`02-tool-functions.en.md`](./02-tool-functions.en.md)

---

Việc xây dựng các tool cho Claude đòi hỏi phải giải quyết một số thách thức không dễ nhận ra ngay từ đầu. Khi muốn Claude đặt lời nhắc cho các ngày trong tương lai, bạn sẽ nhanh chóng nhận ra rằng dù Claude biết ngày hiện tại, nhưng nó không phải lúc nào cũng biết chính xác giờ giấc, gặp khó khăn với các phép tính ngày tháng phức tạp và không có cơ chế tích hợp sẵn nào để thực sự tạo lời nhắc.

Giải pháp là tạo các tool tùy chỉnh để xử lý từng tác vụ cụ thể này. Đối với một hệ thống nhắc nhở, bạn sẽ cần ba tool riêng biệt: một tool để lấy ngày giờ hiện tại, một tool để cộng thêm khoảng thời gian vào ngày, và tool thứ ba để thực sự đặt lời nhắc.

## Tại sao bài toán này lại thách thức

Claude có một số hạn chế khi xử lý các tác vụ liên quan đến thời gian:

- Claude có thể biết ngày hiện tại, nhưng không biết chính xác thời gian

- Claude không phải lúc nào cũng thực hiện tốt phép cộng thời gian, đặc biệt là khi tính xa nhiều ngày trong tương lai

- Claude không biết cách đặt lời nhắc

## Các Tool Bạn Cần

Để giải quyết những vấn đề này, bạn sẽ tạo ba tool chuyên biệt:

- Lấy ngày giờ hiện tại — Claude cần biết chính xác ngày và giờ hiện tại

- Cộng thêm khoảng thời gian vào ngày giờ - Claude chưa xử lý hoàn hảo các phép cộng ngày giờ

- Đặt lời nhắc - Cần có cách để thiết lập lời nhắc

## Cách Tool Function Hoạt Động

Hệ thống tool tuân theo một luồng xử lý cụ thể giữa server của bạn và Claude. Bạn viết các hàm để Claude có thể gọi khi cần thêm thông tin, sau đó Claude sẽ nhận kết quả để xây dựng câu trả lời.

Quy trình này gồm nhiều bước: viết tool function, tạo đặc tả JSON schema, gọi Claude kèm theo schema đó, chạy tool khi Claude yêu cầu và trả kết quả lại cho Claude.

## Viết Tool Function

Tool function là các hàm Python thông thường được thực thi khi Claude quyết định rằng nó cần thêm thông tin để hỗ trợ người dùng. Dưới đây là cách viết các hàm này một cách hiệu quả:

### Các Thực Hành Tốt Nhất

- Đặt tên tham số rõ ràng, có tính mô tả (điều này sẽ rất quan trọng ở các bước sau)

- Kiểm tra tính hợp lệ của dữ liệu đầu vào và ném ra lỗi nếu không đạt

- Trả về thông báo lỗi có ý nghĩa — Claude sẽ thử gọi lại hàm của bạn lần thứ hai nếu gặp lỗi

## Tạo Tool Đầu Tiên Của Bạn

Hãy bắt đầu với tool đơn giản nhất — lấy ngày và giờ hiện tại. Hàm này nhận vào một tham số định dạng ngày và trả về dấu thời gian (timestamp) hiện tại:

```
from datetime import datetime, timedelta

def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
return datetime.now().strftime(date_format)
```

Hàm này khá đơn giản nhưng tuân thủ đầy đủ các nguyên tắc cốt lõi: có tên gọi mang tính mô tả, nhận một tham số được đặt tên rõ ràng kèm giá trị mặc định hợp lý, và trả về đúng kết quả như cam kết.

## Đặc Tả JSON Schema

Khi đã có hàm, bạn cần viết một JSON Schema để mô tả hàm đó cho Claude. Schema này cho Claude biết hàm yêu cầu những tham số nào, đồng thời giúp mô hình hiểu khi nào và làm thế nào để sử dụng tool.

JSON Schema phục vụ hai mục đích: giúp Claude hiểu các tham số mà hàm của bạn yêu cầu, và đây không chỉ là một khái niệm dành riêng cho LLM — JSON Schema được sử dụng rộng rãi để kiểm tra tính hợp lệ của dữ liệu trong nhiều ngữ cảnh lập trình khác nhau. Có rất nhiều công cụ trực tuyến hỗ trợ bạn tạo các schema này.

### Các Thực Hành Tốt Nhất Cho Schema

- Giải thích rõ tool làm gì, khi nào nên dùng và trả về kết quả gì

- Viết phần mô tả dài khoảng 3 đến 4 câu

- Cung cấp mô tả chi tiết cho từng tham số

Sau khi đã viết xong tool function và định nghĩa schema, bạn đã sẵn sàng tích hợp nó với Claude để bắt đầu xây dựng những tương tác AI tinh vi hơn, có khả năng xử lý các tác vụ thực tế như đặt lời nhắc.

#### Tải xuống

- [001_tools.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757) *(tải từ trang bài học)*

- [002_tools_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Để tìm hiểu sâu hơn về tool, chúng ta sẽ đặt ra một mục tiêu nhỏ. Đây sẽ là một dự án nhỏ mà ta triển khai bên trong Jupyter Notebook. Chúng ta sẽ thử dạy Claude cách đặt lời nhắc cho một thời điểm nào đó trong tương lai. Điều này đòi hỏi ta phải triển khai một vài tool khác nhau. Hiện tại, chúng ta sẽ chỉ tập trung vào từng tool một, nhưng bạn cần lưu ý rằng cuối cùng ta sẽ phải làm việc với nhiều tool cùng lúc. Cụ thể, mình muốn có thể gửi cho Claude một tin nhắn đại loại như: "đặt lời nhắc cho lịch hẹn bác sĩ của tôi, vào thứ Năm tuần sau." Và mình muốn Claude phản hồi lại kiểu như: "Được rồi, tôi sẽ nhắc bạn vào thời điểm đó." Mới nhìn qua tác vụ này, bạn có thể nghĩ nó rất dễ, nhưng thực tế lại có nhiều thách thức khác nhau mà chúng ta cần giải quyết, và ta sẽ xử lý tất cả chúng thông qua việc sử dụng tool.

**[00:47]** Cụ thể là, Claude có biết ngày hiện tại. Nói cách khác, nếu bạn mở một prompt ngay lúc này và hỏi hôm nay là ngày nào, nó sẽ cho bạn câu trả lời chính xác tuyệt đối. Tuy nhiên, Claude không phải lúc nào cũng biết chính xác thời gian trong ngày. Vì vậy, nếu ta yêu cầu Claude làm một việc như "đặt lời nhắc sau 24 giờ nữa, và kỳ vọng nó đúng từng giờ sau 24 tiếng", Claude sẽ không thực sự biết 24 giờ nữa là lúc nào vì nó không biết giờ hiện tại. Thứ hai, Claude không phải lúc nào cũng xử lý hoàn hảo phép cộng theo thời gian. Chẳng hạn nếu mình hỏi 379 ngày kể từ ngày 13 tháng 1 năm 1973 là ngày nào, Claude thường sẽ trả lời đúng, nhưng đôi khi nó vẫn tính sai phép cộng đó.

**[01:32]** Và cuối cùng, Claude hoàn toàn không biết đặt lời nhắc nghĩa là làm gì. Nó không có cơ chế cho việc đó. Về mặt khái niệm thì nó hiểu đặt lời nhắc là gì, nhưng bên trong Claude hoàn toàn không có cơ chế nào để thiết lập lời nhắc trong tương lai cả. Để giải quyết từng vấn đề này, chúng ta sẽ tạo một tool chuyên biệt cho mỗi vấn đề. Ở đây ta có ba vấn đề, nên ta sẽ tạo ba tool riêng biệt, làm từng cái một. Dưới đây là nhiệm vụ của từng tool. Đầu tiên, chúng ta sẽ bắt đầu với một tool rất đơn giản, công việc duy nhất của nó là lấy ngày giờ hiện tại, tức là bao gồm cả ngày và giờ hiện tại. Tool thứ hai mà chúng ta sẽ tạo có nhiệm vụ cộng thêm một khoảng thời gian vào ngày giờ. Điều này cho phép ta thực hiện những yêu cầu như lấy ngày hiện tại cộng thêm 20 ngày để xem kết quả là ngày nào.

**[02:18]** Và cuối cùng, chúng ta cũng sẽ tạo một tool đặt lời nhắc nữa. Tool đầu tiên mà chúng ta sẽ tạo và kiểm thử là tool lấy ngày giờ hiện tại. Có nhiều bước khác nhau để tạo nên một tool như vậy và mình đã liệt kê tất cả ở ngay đầu sơ đồ này. Bước một ngay lúc này là viết ra một tool function. Nếu quay lại sơ đồ mà chúng ta đã xem trước đó, hiện tại ta đang ở bước viết một hàm sẽ được gọi trên server của chúng ta vào một thời điểm nào đó. Đối với các tool function này, chúng ta sẽ viết một hàm Python thông thường và nó sẽ được gọi tự động khi cần.

**[02:57]** Có một số thực hành tốt nhất xoay quanh các hàm này mà chúng ta sẽ đi sâu ngay sau đây. Nhưng ngay bây giờ, hãy chuyển sang Jupyter Notebook để bắt đầu viết hàm `get current date time` này. Và nhắc lại là việc xây dựng hàm này sẽ rất dễ dàng thôi. Được rồi, quay lại đây nào. Mình đang ở trong một notebook mới đặt tên là `001 tools`. Trong này có rất nhiều đoạn code quen thuộc. Mình thực sự khuyên bạn nên tải bản sao hoặc phiên bản khởi đầu (starter) của notebook này về, vì mình đã thêm sẵn một hàm khá dài ở bên dưới để giúp chúng ta tiết kiệm rất nhiều thời gian. Hàm đó có tên là `add duration to date`.

**[03:33]** Đây sẽ là một trong những hàm quan trọng của chúng ta ở phần sau. Nhưng như bạn thấy đấy, nó chứa rất nhiều code nên mình không muốn bạn phải tự tay viết lại toàn bộ. Vì vậy hãy nhớ tải phiên bản khởi đầu của notebook này về nhé. Bây giờ mình sẽ thêm một cell mới và lập tức bắt đầu triển khai tool function của chúng ta. Đây là hàm sẽ được gọi tự động vào một thời điểm nào đó. Mình sẽ đặt tên hàm là `get current date time`. Hàm sẽ nhận vào một tham số là `date format` và mình sẽ gán cho nó giá trị mặc định là phần trăm Y hoa, phần trăm m thường, phần trăm D.

**[04:14]** Và thêm một chút nữa: phần trăm H hoa, phần trăm M hoa, phần trăm S hoa. Sau đó ở bên trong hàm, mình sẽ trả về kết quả từ `datetime.now().strftime` và truyền vào chuỗi `date format` đó. Tiếp theo, mình sẽ kiểm thử nhanh bằng cách gọi hàm `current date time`. Và đúng như mong đợi, kết quả ngày giờ đã hiện ra. Bất cứ khi nào viết các tool function như thế này, có một vài thực hành tốt nhất mà mình rất khuyên bạn nên áp dụng; đầu tiên và quan trọng nhất là hãy đặt tên tham số thật rõ ràng và có tính mô tả. Sau này bạn sẽ thấy bước này quan trọng đến mức nào.

**[04:55]** Thứ hai, nếu có thể, hãy kiểm tra tính hợp lệ (validate) của các đầu vào truyền vào hàm và phát sinh lỗi nếu chúng không hợp lệ. Chẳng hạn với ví dụ get weather ở phía bên phải, nếu nhận được một vị trí trống — tức chỉ là một chuỗi rỗng — thì đó có lẽ là một nhầm lẫn. Chúng ta không thể thực sự lấy thông tin thời tiết cho một vị trí không xác định được. Vì vậy, chúng ta nên phát sinh lỗi ngay lập tức và thông báo rằng xin lỗi, vị trí không được để trống. Trong trường hợp cụ thể với hàm get current date time, chúng ta có thể chỉ cần kiểm tra đầu vào định dạng ngày để đảm bảo nó là một chuỗi (string). Nhưng ngoài ra, về mặt kỹ thuật, bạn có thể truyền vào bất kỳ chuỗi nào ở đây và mọi thứ vẫn sẽ hoạt động ổn thỏa. Và có những kịch bản mà bạn sẽ muốn cho phép các chuỗi như thế.

**[05:34]** Vì vậy, tôi sẽ hơi e ngại việc cố gắng kiểm tra quá chặt chẽ chuỗi đầu vào trong trường hợp cụ thể này. Vậy là chúng ta đã hoàn thành hàm tool đầu tiên của mình. Hãy quay lại ngay sau ít phút để tìm hiểu cách viết một đặc tả JSON schema nhằm mô tả hàm tool này.
