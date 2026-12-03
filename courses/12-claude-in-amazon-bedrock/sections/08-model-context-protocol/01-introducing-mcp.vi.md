# 8.1 — Giới thiệu về MCP

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276798
- **Bản tiếng Anh gốc:** [`01-introducing-mcp.en.md`](./01-introducing-mcp.en.md)

---

Model Context Protocol (MCP) là một lớp giao tiếp cung cấp ngữ cảnh và các tool cho Claude mà không đòi hỏi bạn phải viết hàng tá mã tích hợp tẻ nhạt. Thay vì tự xây dựng từng hàm tool, MCP chuyển gánh nặng đó sang các server chuyên biệt để xử lý phần việc nặng nhọc.

Khi mới tiếp cận MCP, bạn sẽ thấy các sơ đồ mô tả kiến trúc cơ bản: một MCP Client (server của bạn) kết nối tới các MCP Server chứa tools, prompts và resources. Mỗi MCP Server đóng vai trò là giao diện kết nối với các dịch vụ bên ngoài như GitHub, AWS hoặc cơ sở dữ liệu.

## Vấn đề mà MCP giải quyết

Giả sử bạn đang xây dựng một giao diện chat nơi người dùng có thể hỏi Claude về dữ liệu GitHub của họ — chẳng hạn những câu hỏi như "Có những pull request nào đang mở trên tất cả các repository của tôi?" Để xử lý việc này mà không dùng MCP, bạn sẽ cần tạo tool cho mọi thao tác GitHub muốn hỗ trợ.

GitHub có lượng tính năng đồ sộ — từ repository, pull request, issue, project cho đến nhiều thành phần khác. Xây dựng một tích hợp GitHub hoàn chỉnh đồng nghĩa với việc phải tự viết một số lượng khổng lồ các tool schema và hàm:

Điều này tạo ra rất nhiều mã nguồn mà bạn phải viết, kiểm thử và bảo trì. Đó chính là lúc MCP phát huy tác dụng.

## Cách MCP hoạt động

MCP chuyển gánh nặng định nghĩa và thực thi tool từ server của bạn sang các MCP Server chuyên dụng. Thay vì tự viết toàn bộ các tool GitHub đó, bạn chỉ cần kết nối tới một GitHub MCP Server đã cài đặt sẵn chúng.

MCP Server đóng vai trò như một lớp bọc (wrapper) quanh dịch vụ bên ngoài, cung cấp các tool dựng sẵn để Claude sử dụng. Bạn có thể truy cập toàn bộ các tính năng GitHub đó mà không cần tự viết bất kỳ dòng mã tích hợp nào.

## Các câu hỏi thường gặp

### Ai là người viết các MCP Server?

Ai cũng có thể tạo một bản triển khai MCP Server. Thông thường, chính các nhà cung cấp dịch vụ sẽ tự xây dựng bản triển khai chính thức của họ. Chẳng hạn, AWS có thể phát hành một MCP Server chính thức đi kèm các tool cho nhiều dịch vụ khác nhau của họ.

### Điều này khác gì so với việc gọi API trực tiếp?

Khi gọi trực tiếp API của một dịch vụ, bạn vẫn phải tự viết các tool schema và phần triển khai hàm. MCP Server cung cấp sẵn những tool schema và hàm đã được định nghĩa cho bạn, giúp tiết kiệm thời gian phát triển.

### Chẳng phải MCP cũng giống như tool use sao?

Đây là một hiểu lầm phổ biến. MCP Server và tool use là hai khái niệm bổ trợ cho nhau nhưng khác biệt. Tool use nói về việc Claude gọi các hàm để hoàn thành tác vụ. Còn MCP nói về việc ai là người cung cấp các hàm đó — thay vì bạn tự viết, người khác đã triển khai sẵn chúng trong một MCP Server.

Điểm cốt lõi cần nhớ là MCP Server cung cấp sẵn các tool schema và hàm đã được định nghĩa cho bạn, trong khi dùng tool use trực tiếp đòi hỏi bạn phải tự viết mọi thứ. Cả hai đều liên quan đến việc Claude sử dụng tool, nhưng MCP giúp giảm đáng kể khối lượng công việc phát triển ở phía bạn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong học phần này, chúng ta sẽ tập trung vào Model Context Protocol. MCP là một lớp giao tiếp được thiết kế để cung cấp ngữ cảnh và các tool cho Claude mà không đòi hỏi bạn, với tư cách là lập trình viên, phải viết hàng tá mã nguồn tẻ nhạt. Khi mới bắt đầu với MCP, bạn sẽ rất thường xuyên thấy những sơ đồ trông như thế này. Nó thể hiện hai thành phần chính của MCP là client và server. Bên trong server thường chứa các thành phần gọi là tools, resources và prompts. Ở đây có khá nhiều thuật ngữ, vì vậy để giúp bạn hiểu toàn bộ bức tranh, chúng ta sẽ cùng hình dung rằng mình đang xây dựng một ứng dụng nhỏ và xem MCP khớp vào đó như thế nào.

**[00:37]** Ứng dụng mẫu của chúng ta sẽ là một giao diện chat nữa. Nó cho phép người dùng trò chuyện với Claude về dữ liệu GitHub của họ. Vì vậy, nếu người dùng đặt câu hỏi kiểu như tôi đang có những pull request nào đang mở trên tất cả các repository khác nhau của mình, kỳ vọng đặt ra là Claude có thể sẽ dùng một tool để kết nối tới GitHub, truy cập vào tài khoản người dùng và kiểm tra các pull request đang mở, có thể là cả các repository đang mở hay những thông tin khác. Điểm mấu chốt ở đây là có lẽ chúng ta sẽ triển khai việc này bằng một tập hợp các tool. Một điều tôi muốn nhắc nhanh là GitHub có lượng tính năng cực kỳ đồ sộ. Có repository, pull request, issue, project và hàng tá thứ khác. Vì thế, để có một chatbot GitHub hoàn chỉnh, chúng ta sẽ phải tự viết một số lượng tool khổng lồ. Nếu muốn xây dựng ứng dụng mẫu đó, chúng ta sẽ phải gánh trách nhiệm viết toàn bộ các schema và hàm này. Và tất cả những phần mã đó đều là thứ mà bạn và tôi, với vai trò lập trình viên, phải viết, kiểm thử và bảo trì. Đó là rất nhiều công sức, một gánh nặng lớn

**[01:39]** đang đè lên vai chúng ta. Thách thức khiến lập trình viên phải bảo trì một tập tích hợp đồ sộ chính là một trong những khó khăn hàng đầu mà Model Context Protocol hướng tới giải quyết. MCP chuyển gánh nặng định nghĩa và vận hành tool từ server của bạn sang một thành phần khác gọi là MCP server. Như vậy, bạn và tôi sẽ không còn phải tự viết tool ngay tại đây nữa. Thay vào đó, nó được viết và thực thi ở một nơi khác, bên trong MCP server này. Bạn có thể hình dung các MCP server giống như một giao diện kết nối với một dịch vụ bên ngoài nào đó. Chẳng hạn, tôi có thể có một GitHub MCP server cung cấp quyền truy cập vào dữ liệu và tính năng riêng của GitHub, về cơ bản là gói gọn hàng loạt tính năng xoay quanh GitHub và đặt chúng vào bên trong MCP server này dưới dạng một tập các tool.

**[02:24]** Vậy đến đây, chúng ta đã có cái nhìn rất cơ bản về MCP server là gì. Nó cung cấp cho chúng ta quyền truy cập vào một tập hợp tool giúp phơi bày các tính năng liên quan đến một dịch vụ bên ngoài. Và lợi ích ở đây là bạn và tôi không phải tự viết tất cả những tool schema, hàm, v.v. nữa. Khi đã có nền tảng cơ bản này, tôi muốn giải đáp một vài câu hỏi rất phổ biến mà nhiều người thường đặt ra khi mới tìm hiểu về MCP server. Có ba câu hỏi phổ biến dường như lúc nào cũng xuất hiện. Câu hỏi đầu tiên là: ai là người viết các MCP server này? Câu trả lời là bất kỳ ai. Ai cũng có thể tự tạo một bản triển khai MCP server. Tuy nhiên, rất thường xuyên bạn sẽ thấy chính các nhà cung cấp dịch vụ tự làm bản triển khai chính thức của riêng họ. Ví dụ, AWS có thể quyết định phát hành bản triển khai MCP server chính thức của họ, và bên trong đó có rất nhiều loại tool khác nhau sẵn sàng để bạn sử dụng. Câu hỏi phổ biến thứ hai là: việc dùng MCP server khác gì so với việc chỉ gọi trực tiếp API của một dịch vụ? Chà, như chúng ta vừa thấy, nếu muốn gọi trực tiếp một API

**[03:27]** chẳng hạn như GitHub, thì chúng ta sẽ phải tự viết tool này. Và giờ chúng ta có thể gọi trực tiếp GitHub. Vậy chúng ta được lợi gì ở đây? Thực ra, điểm thay đổi duy nhất là giờ chúng ta phải tự mình viết schema và tự triển khai hàm. Vậy nên chỉ bằng cách đưa thêm MCP server vào, chúng ta đã tiết kiệm được một chút thời gian cho bản thân. Câu hỏi phổ biến cuối cùng thực chất giống một lời chỉ trích thường gặp mà bạn sẽ nghe mọi người nói về MCP. Và lời chỉ trích này thường đến từ những người chưa thực sự hiểu rõ bản chất của MCP. Rất hay có trường hợp mọi người nói rằng MCP và tool use là cùng một thứ. Nhưng như tôi vừa trình bày với bạn, MCP server và tool use bổ trợ cho nhau. Chúng là hai thứ khác nhau, nhưng bổ trợ cho nhau.

**[04:14]** Ý tưởng đằng sau MCP là bạn không cần phải tự viết hàm tool và tool schema. Việc đó đã được người khác làm thay cho bạn và gói gọn bên trong MCP server này. Vì thế ở một góc độ nào đó, đúng là chúng có nét tương đồng vì cả hai trường hợp đều nói về tool use. Nhưng MCP server thực chất đang nói về việc ai là người trực tiếp làm phần việc đó. Vậy nên nếu bạn có bắt gặp lời chỉ trích này, một lần nữa, thường là do mọi người chưa hiểu rõ MCP thực sự là gì mà thôi.
