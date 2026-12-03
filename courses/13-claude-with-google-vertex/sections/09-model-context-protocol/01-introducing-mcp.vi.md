# 9.1 — Giới thiệu về MCP

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289201
- **Bản tiếng Anh gốc:** [`01-introducing-mcp.en.md`](./01-introducing-mcp.en.md)

---

Model Context Protocol (MCP) là một lớp giao tiếp cung cấp ngữ cảnh và các tool cho Claude mà không đòi hỏi bạn phải viết hàng tá mã tích hợp tẻ nhạt. Thay vì tự xây dựng từng hàm tool, MCP chuyển gánh nặng đó sang các server chuyên biệt để xử lý phần việc nặng nhọc.

Khi mới tiếp cận MCP, bạn sẽ thấy các sơ đồ mô tả kiến trúc cơ bản: một MCP Client (server của bạn) kết nối tới các MCP Server chứa tools, prompts và resources. Mỗi MCP Server đóng vai trò là giao diện kết nối với các dịch vụ bên ngoài như GitHub, AWS hoặc cơ sở dữ liệu.

## Vấn đề mà MCP giải quyết

Giả sử bạn đang xây dựng một giao diện chat cho phép người dùng hỏi Claude về dữ liệu GitHub của họ. Người dùng có thể hỏi: "Hiện có những pull request nào đang mở trên tất cả các repository của tôi?" Để trả lời câu hỏi này, Claude cần các tool có thể truy cập vào API của GitHub.

GitHub có khối lượng tính năng đồ sộ — từ repository, pull request, issue, project cho đến nhiều tính năng khác. Để xử lý toàn bộ các tính năng này của GitHub, bạn sẽ phải tự tạo một số lượng khổng lồ các tool schema và hàm:

Điều này đồng nghĩa với việc bạn phải viết, kiểm thử và bảo trì rất nhiều code cho các hàm như:

- `get_repos()`

- `list_repos()`

- `create_repos()`

- `search_issues()`

- `update_issue()`

- `create_issue()`

- `get_issue()`

- `create_file()`

## MCP thay đổi điều này như thế nào

MCP chuyển gánh nặng định nghĩa và thực thi tool từ server của bạn sang các MCP Server. Thay vì bạn phải tự viết tất cả những tool tích hợp GitHub đó, một bên khác sẽ tạo sẵn một MCP Server cho GitHub chứa đầy đủ các tool và hàm cần thiết.

MCP Server đóng vai trò như một lớp bọc (wrapper) quanh dịch vụ bên ngoài, cung cấp các tool dựng sẵn để bạn dùng ngay. Lúc này, server của bạn trở thành một MCP Client kết nối tới các server chuyên biệt đó.

## Ai là người tạo các MCP Server

Bất kỳ ai cũng có thể triển khai một MCP Server. Thông thường, chính các nhà cung cấp dịch vụ sẽ phát hành phiên bản MCP chính thức của họ. Chẳng hạn, AWS có thể tung ra MCP Server chính thức đi kèm các tool cho nhiều dịch vụ khác nhau của mình.

Bạn cũng có thể tự tạo MCP Server riêng để bọc quyền truy cập vào bất kỳ dịch vụ nào bạn cần tích hợp.

## Các câu hỏi thường gặp

Việc dùng MCP Server khác gì so với việc gọi trực tiếp API của một dịch vụ?

MCP Server cung cấp các tool schema và hàm đã được định nghĩa sẵn cho bạn. Nếu gọi API trực tiếp, bạn sẽ phải tự viết toàn bộ các định nghĩa tool đó. MCP giúp bạn tiết kiệm công sức triển khai này.

Chẳng phải MCP Server và tool use là cùng một thứ sao?

Đây là một hiểu lầm khá phổ biến. MCP Server và tool use là hai khái niệm bổ trợ cho nhau nhưng khác biệt. MCP Server cung cấp các tool schema và hàm được dựng sẵn, trong khi tool use đề cập đến cách Claude thực sự gọi các tool đó. Nói cách khác, MCP giải quyết vấn đề ai là người chịu trách nhiệm tạo và bảo trì phần triển khai của các tool.

Lợi ích cốt lõi là MCP Server cho phép bạn tiếp cận các tích hợp phức tạp mà không cần tự xây dựng và bảo trì toàn bộ phần code đó. Bạn vẫn tận dụng được sức mạnh của tool use nhưng với chi phí phát triển thấp hơn nhiều.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong học phần này, chúng ta sẽ tập trung vào Model Context Protocol. MCP là một tầng giao tiếp được thiết kế để cung cấp ngữ cảnh và các tool cho Claude mà không đòi hỏi bạn — người lập trình viên — phải viết hàng loạt đoạn mã rườm rà. Khi mới bắt đầu với MCP, bạn sẽ rất thường xuyên thấy những sơ đồ trông như thế này. Sơ đồ thể hiện hai thành phần chính của MCP, đó là client và server. Phần server thường chứa một số thành phần bên trong gọi là tool, resource và prompt. Ở đây có khá nhiều thuật ngữ, vì vậy để giúp bạn hiểu toàn bộ khái niệm này, chúng ta sẽ tưởng tượng rằng mình đang xây dựng một ứng dụng nhỏ và xem MCP khớp vào đó như thế nào. Ứng dụng mẫu của chúng ta sẽ lại là một giao diện chat khác, cho phép người dùng trò chuyện với Claude về dữ liệu GitHub của họ.

**[00:45]** Vì vậy, nếu người dùng hỏi một câu như tôi đang có những pull request nào mở trên tất cả các repository khác nhau của mình, kỳ vọng là Claude có thể sẽ dùng một tool để kết nối tới GitHub, truy cập vào tài khoản của người dùng, và xem họ có những pull request nào đang mở, hoặc các repository đang mở hay bất cứ thông tin nào khác. Điểm mấu chốt ở đây là chúng ta sẽ triển khai tính năng này bằng cách sử dụng một tập hợp các tool. Có một điều tôi muốn nhắc nhanh là GitHub có một lượng chức năng khổng lồ: từ repository, pull request, issue, project cho đến hàng tá thứ khác. Vì thế, để có một chatbot GitHub hoàn chỉnh, chúng ta thực sự phải viết một số lượng tool cực kỳ lớn. Nếu muốn xây dựng ứng dụng mẫu đó, chúng ta sẽ phải gánh trách nhiệm viết toàn bộ các schema và hàm này. Tất cả đều là mã nguồn mà tôi và bạn, với tư cách lập trình viên, phải tự viết, kiểm thử và bảo trì. Đó là rất nhiều công sức, một gánh nặng lớn đặt lên vai chúng ta. Thách thức buộc lập trình viên phải tự bảo trì một tập hợp lớn các tích hợp chính là một trong những khó khăn hàng đầu mà Model Context Protocol hướng tới giải quyết. MCP

**[01:50]** chuyển gánh nặng định nghĩa và chạy tool từ server của bạn sang một thứ khác gọi là MCP server. Nhờ vậy, tôi và bạn không còn phải tự viết tool ngay tại đây nữa. Thay vào đó, nó được viết và thực thi ở một nơi khác bên trong MCP server này. Bạn thực sự có thể xem các MCP server giống như một giao diện tới một dịch vụ bên ngoài nào đó. Chẳng hạn, tôi có thể có một GitHub MCP server cung cấp quyền truy cập vào dữ liệu và chức năng do riêng GitHub cung cấp — về cơ bản là gói gọn hàng loạt chức năng xoay quanh GitHub và đưa vào trong MCP server này dưới dạng một tập hợp các tool. Vậy là đến đây, chúng ta đã có cái nhìn rất cơ bản về MCP server là gì. Nó cấp cho chúng ta quyền truy cập vào một tập hợp các tool phơi bày chức năng liên quan đến một dịch vụ bên ngoài. Và lợi ích ở đây là tôi và bạn không phải tự viết tất cả các tool schema và hàm khác nhau đó nữa. Giờ khi đã có hiểu biết cơ bản này, tôi muốn giải đáp một số câu hỏi rất phổ biến mà nhiều người thường có khi mới tìm hiểu về MCP server. Có ba câu hỏi phổ biến dường như lúc nào cũng được đặt ra. Câu hỏi phổ biến

**[02:53]** đầu tiên là: ai là người viết các MCP server này? Câu trả lời là bất kỳ ai. Bất kỳ ai cũng có thể tạo ra một bản triển khai MCP server. Nhưng rất thường xuyên, bạn sẽ thấy các nhà cung cấp dịch vụ tự tạo bản triển khai chính thức của riêng họ. Ví dụ, AWS có thể quyết định phát hành bản triển khai MCP server chính thức của riêng mình, và bên trong đó có sẵn rất nhiều tool khác nhau để bạn sử dụng. Câu hỏi phổ biến thứ hai là: việc dùng một MCP server khác gì so với việc chỉ gọi trực tiếp API của dịch vụ đó? Như chúng ta vừa thấy, nếu muốn gọi trực tiếp một API, chẳng hạn như GitHub, thì chúng ta sẽ phải tự viết tool này.

**[03:33]** Và giờ chúng ta có thể gọi trực tiếp GitHub. Vậy chúng ta được lợi gì ở đây? Thực ra, điểm thay đổi duy nhất là bây giờ chúng ta phải tự viết schema và tự triển khai hàm. Vì vậy, chỉ bằng cách thêm MCP server vào, chúng ta đã tiết kiệm được cho mình khá nhiều thời gian. Câu hỏi phổ biến cuối cùng thực chất giống một lời chỉ trích thường gặp hơn mà bạn sẽ thấy mọi người nhắm vào MCP. Và lời chỉ trích này thường đến từ những người chưa thực sự hiểu rõ bản chất của MCP. Rất nhiều lần bạn sẽ thấy mọi người nói MCP và tool use là cùng một thứ. Nhưng như tôi vừa trình bày với bạn, MCP server và tool use bổ trợ cho nhau. Chúng là hai thứ khác nhau, nhưng bổ sung cho nhau. Ý tưởng đằng sau MCP là bạn không phải tự viết hàm tool và tool schema. Việc đó đã được một ai khác làm sẵn cho bạn và được đóng gói bên trong MCP server này. Vậy nên ở một mức độ nào đó, đúng là chúng hơi giống nhau vì cả hai trường hợp đều nói về tool use, nhưng MCP server thực chất nói về việc ai là người làm phần việc thực tế. Vì thế nếu bạn từng bắt gặp lời chỉ trích này, một lần nữa, nguyên nhân thường là do

**[04:38]** mọi người chưa thực sự hiểu rõ bản chất của MCP là gì.
