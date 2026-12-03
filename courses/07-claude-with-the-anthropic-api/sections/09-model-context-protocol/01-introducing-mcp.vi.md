# 9.1 — Giới thiệu về MCP

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287780
- **Bản tiếng Anh gốc:** [`01-introducing-mcp.en.md`](./01-introducing-mcp.en.md)

---

Model Context Protocol (MCP) là một lớp giao tiếp giúp cung cấp ngữ cảnh và các công cụ cho Claude mà không đòi hỏi bạn phải viết hàng loạt mã tích hợp rườm rà. Hãy hình dung đây là cách chuyển gánh nặng định nghĩa và thực thi công cụ từ server của bạn sang các MCP server chuyên biệt.

Khi mới tiếp xúc với MCP, bạn sẽ thấy các sơ đồ mô tả kiến trúc cơ bản: một MCP Client (server của bạn) kết nối tới các MCP Server chứa các tool, prompt và resource. Mỗi MCP server đóng vai trò như một giao diện trung gian tới một dịch vụ bên ngoài.

## Hiểu về MCP qua một ví dụ thực tế

Giả sử bạn đang xây dựng một giao diện chat nơi người dùng có thể hỏi Claude về dữ liệu GitHub của họ. Một người dùng có thể hỏi: "Có những pull request nào đang mở trên tất cả các repository của tôi?" Để trả lời câu hỏi này, Claude cần các tool để truy cập vào API của GitHub.

Nếu không có MCP, bạn sẽ phải tự tạo toàn bộ các tool tích hợp GitHub. Điều này đồng nghĩa với việc phải viết schema và hàm cho mọi chức năng của GitHub mà bạn muốn hỗ trợ.

## Vấn đề với các hàm tool

GitHub có lượng chức năng đồ sộ — từ repository, pull request, issue, project cho đến rất nhiều thứ khác. Để xây dựng một chatbot GitHub hoàn chỉnh, bạn sẽ phải tự viết một số lượng tool đáng kinh ngạc:

Mỗi tool đều đòi hỏi cả phần định nghĩa schema lẫn phần triển khai hàm. Đây là một lượng lớn mã nguồn mà bạn, với tư cách lập trình viên, phải tự viết, kiểm thử và bảo trì.

## Cách MCP giải quyết vấn đề này

MCP chuyển gánh nặng định nghĩa và thực thi tool từ server của bạn sang các MCP server. Thay vì bạn phải tự viết toàn bộ các tool GitHub đó, chúng được xây dựng và thực thi bên trong một MCP server chuyên biệt.

MCP server đóng vai trò như một lớp bọc (wrapper) quanh các chức năng của GitHub, cung cấp các tool dựng sẵn để bạn sử dụng mà không cần phải tự triển khai.

Các MCP server cung cấp quyền truy cập vào dữ liệu hoặc chức năng do các dịch vụ bên ngoài triển khai. Chúng đóng gói các tích hợp phức tạp thành những thành phần có thể tái sử dụng mà bất kỳ ứng dụng nào cũng có thể kết nối tới.

## Các câu hỏi thường gặp về MCP

### Ai là người viết các MCP Server?

Bất kỳ ai cũng có thể tự tạo một bản triển khai MCP server. Thông thường, chính các nhà cung cấp dịch vụ sẽ phát hành MCP server chính thức của riêng họ. Ví dụ, AWS có thể phát hành một MCP server chính thức tích hợp sẵn các công cụ cho nhiều dịch vụ của họ.

### MCP khác gì so với việc gọi trực tiếp API?

Các MCP server cung cấp sẵn tool schema và hàm đã được định nghĩa cho bạn. Nếu gọi trực tiếp một API, bạn phải tự chịu trách nhiệm viết các định nghĩa tool đó. MCP giúp bạn tiết kiệm toàn bộ công sức triển khai này.

### Chẳng phải MCP chỉ là Tool Use thôi sao?

Đây là một hiểu lầm phổ biến. MCP server và tool use là hai khái niệm bổ trợ cho nhau nhưng khác biệt nhau. MCP giải quyết vấn đề ai là người thực hiện công việc tạo và bảo trì các tool. Với MCP, người khác đã viết sẵn các hàm tool và schema cho bạn — chúng được đóng gói bên trong MCP server.

Điểm mấu chốt là các MCP server cung cấp sẵn những tool schema và hàm đã được định nghĩa cho bạn, giúp loại bỏ nhu cầu phải tự xây dựng và bảo trì các tích hợp phức tạp.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong học phần này, chúng ta sẽ tập trung vào Model Context Protocol. MCP là một tầng giao tiếp được thiết kế để cung cấp ngữ cảnh và các tool cho Claude mà không đòi hỏi bạn — người lập trình viên — phải viết hàng loạt đoạn mã rườm rà. Khi mới bắt đầu với MCP, bạn sẽ rất thường xuyên thấy những sơ đồ trông như thế này. Sơ đồ thể hiện hai thành phần chính của MCP, đó là client và server. Phần server thường chứa một số thành phần bên trong gọi là tool, resource và prompt. Ở đây có khá nhiều thuật ngữ, vì vậy để giúp bạn hiểu toàn bộ khái niệm này, chúng ta sẽ tưởng tượng rằng mình đang xây dựng một ứng dụng nhỏ và xem MCP khớp vào đó như thế nào. Ứng dụng mẫu của chúng ta sẽ lại là một giao diện chat khác, cho phép người dùng trò chuyện với Claude về dữ liệu GitHub của họ.

**[00:45]** Vì vậy, nếu người dùng hỏi một câu như tôi đang có những pull request nào mở trên tất cả các repository khác nhau của mình, kỳ vọng là Claude có thể sẽ dùng một tool để kết nối tới GitHub, truy cập vào tài khoản của người dùng, và xem họ có những pull request nào đang mở, hoặc các repository đang mở hay bất cứ thông tin nào khác. Điểm mấu chốt ở đây là chúng ta sẽ triển khai tính năng này bằng cách sử dụng một tập hợp các tool. Có một điều tôi muốn nhắc nhanh là GitHub có một lượng chức năng khổng lồ: từ repository, pull request, issue, project cho đến hàng tá thứ khác. Vì thế, để có một chatbot GitHub hoàn chỉnh, chúng ta thực sự phải viết một số lượng tool cực kỳ lớn. Nếu muốn xây dựng ứng dụng mẫu đó, chúng ta sẽ phải gánh trách nhiệm viết toàn bộ các schema và hàm này. Tất cả đều là mã nguồn mà tôi và bạn, với tư cách lập trình viên, phải tự viết, kiểm thử và bảo trì. Đó là rất nhiều công sức, một gánh nặng lớn đặt lên vai chúng ta. Thách thức buộc lập trình viên phải tự bảo trì một tập hợp lớn các tích hợp chính là một trong những khó khăn hàng đầu mà Model Context Protocol hướng tới giải quyết. MCP

**[01:50]** chuyển gánh nặng định nghĩa và chạy tool từ server của bạn sang một thứ khác gọi là MCP server. Nhờ vậy, tôi và bạn không còn phải tự viết tool ngay tại đây nữa. Thay vào đó, nó được viết và thực thi ở một nơi khác bên trong MCP server này. Bạn thực sự có thể xem các MCP server giống như một giao diện tới một dịch vụ bên ngoài nào đó. Chẳng hạn, tôi có thể có một GitHub MCP server cung cấp quyền truy cập vào dữ liệu và chức năng do riêng GitHub cung cấp — về cơ bản là gói gọn hàng loạt chức năng xoay quanh GitHub và đưa vào trong MCP server này dưới dạng một tập hợp các tool. Vậy là đến đây, chúng ta đã có cái nhìn rất cơ bản về MCP server là gì. Nó cấp cho chúng ta quyền truy cập vào một tập hợp các tool phơi bày chức năng liên quan đến một dịch vụ bên ngoài. Và lợi ích ở đây là tôi và bạn không phải tự viết tất cả các tool schema và hàm khác nhau đó nữa. Giờ khi đã có hiểu biết cơ bản này, tôi muốn giải đáp một số câu hỏi rất phổ biến mà nhiều người thường có khi mới tìm hiểu về MCP server. Có ba câu hỏi phổ biến dường như lúc nào cũng được đặt ra. Câu hỏi phổ biến

**[02:53]** đầu tiên là: ai là người viết các MCP server này? Câu trả lời là bất kỳ ai. Bất kỳ ai cũng có thể tạo ra một bản triển khai MCP server. Nhưng rất thường xuyên, bạn sẽ thấy các nhà cung cấp dịch vụ tự tạo bản triển khai chính thức của riêng họ. Ví dụ, AWS có thể quyết định phát hành bản triển khai MCP server chính thức của riêng mình, và bên trong đó có sẵn rất nhiều tool khác nhau để bạn sử dụng. Câu hỏi phổ biến thứ hai là: việc dùng một MCP server khác gì so với việc chỉ gọi trực tiếp API của dịch vụ đó? Như chúng ta vừa thấy, nếu muốn gọi trực tiếp một API, chẳng hạn như GitHub, thì chúng ta sẽ phải tự viết tool này.

**[03:33]** Và giờ chúng ta có thể gọi trực tiếp GitHub. Vậy chúng ta được lợi gì ở đây? Thực ra, điểm thay đổi duy nhất là bây giờ chúng ta phải tự viết schema và tự triển khai hàm. Vì vậy, chỉ bằng cách thêm MCP server vào, chúng ta đã tiết kiệm được cho mình khá nhiều thời gian. Câu hỏi phổ biến cuối cùng thực chất giống một lời chỉ trích thường gặp hơn mà bạn sẽ thấy mọi người nhắm vào MCP. Và lời chỉ trích này thường đến từ những người chưa thực sự hiểu rõ bản chất của MCP. Rất nhiều lần bạn sẽ thấy mọi người nói MCP và tool use là cùng một thứ. Nhưng như tôi vừa trình bày với bạn, MCP server và tool use bổ trợ cho nhau. Chúng là hai thứ khác nhau, nhưng bổ sung cho nhau. Ý tưởng đằng sau MCP là bạn không phải tự viết hàm tool và tool schema. Việc đó đã được một ai khác làm sẵn cho bạn và được đóng gói bên trong MCP server này. Vậy nên ở một mức độ nào đó, đúng là chúng hơi giống nhau vì cả hai trường hợp đều nói về tool use, nhưng MCP server thực chất nói về việc ai là người làm phần việc thực tế. Vì thế nếu bạn từng bắt gặp lời chỉ trích này, một lần nữa, nguyên nhân thường là do

**[04:38]** mọi người chưa thực sự hiểu rõ bản chất của MCP là gì.
