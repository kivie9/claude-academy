# 9.11 — Ôn tập MCP

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289205
- **Bản tiếng Anh gốc:** [`11-mcp-review.en.md`](./11-mcp-review.en.md)

---

Giờ khi đã xây dựng xong MCP server, hãy cùng điểm lại ba primitive (thành phần cơ bản) cốt lõi và hiểu khi nào nên dùng từng loại. Điểm mấu chốt là nắm được ai là bên kiểm soát mỗi primitive và chúng phục vụ mục đích gì trong ứng dụng của bạn.

## Tools: Do model kiểm soát

Tools được kiểm soát hoàn toàn bởi Claude. Model AI sẽ tự quyết định khi nào cần gọi các hàm này, và kết quả trả về được Claude sử dụng trực tiếp để hoàn thành tác vụ.

Hãy dùng tools khi bạn muốn cung cấp thêm năng lực cho Claude. Ví dụ: nếu bạn yêu cầu Claude tính căn bậc hai của 3 bằng JavaScript, Claude sẽ tự động quyết định sử dụng một tool thực thi JavaScript để đưa ra câu trả lời chính xác.

## Resources: Do ứng dụng kiểm soát

Resources được điều khiển bởi mã nguồn ứng dụng của bạn. Ứng dụng quyết định khi nào cần lấy dữ liệu từ resource và sử dụng dữ liệu đó như thế nào, thường là phục vụ cho giao diện người dùng (UI) hoặc bổ sung ngữ cảnh cho cuộc hội thoại.

Hãy sử dụng resources khi bạn cần đưa dữ liệu vào ứng dụng của mình. Các ví dụ phổ biến bao gồm:

- Điền các tùy chọn tự động hoàn thành (autocomplete) trong UI

- Bổ sung ngữ cảnh vào tin nhắn trước khi gửi tới Claude

- Hiển thị danh sách các tài liệu hoặc tệp tin hiện có

Trong dự án của chúng ta, chúng ta đã dùng resources để lấy các gợi ý tự động hoàn thành (autocomplete) và bổ sung thêm ngữ cảnh cho prompt.

## Prompts: Do người dùng kiểm soát

Prompts được kích hoạt bởi thao tác của người dùng. Người dùng quyết định khi nào chạy các quy trình (workflow) định sẵn này thông qua tương tác UI như nhấn nút, chọn từ menu, hoặc gõ slash command.

Hãy dùng prompts cho các luồng công việc mà người dùng có thể chủ động kích hoạt theo nhu cầu. Chúng rất phù hợp cho:

- Các mẫu câu mở đầu hội thoại được định nghĩa sẵn

- Các mẫu tác vụ phổ biến

- Các luồng công việc chuyên biệt được tối ưu cho những trường hợp sử dụng cụ thể

## Ví dụ thực tế

Bạn có thể thấy cả ba primitive này hoạt động ngay trên giao diện chính thức của Claude. Các nút gợi ý mở đầu hội thoại bên dưới ô nhập chat là ví dụ về prompts — những luồng công việc do người dùng kiểm soát để bắt đầu các tương tác đã được định nghĩa sẵn.

Tùy chọn "Add from Google Drive" (Thêm từ Google Drive) minh họa cách resources hoạt động. Khi bạn nhấp vào nút này, ứng dụng sẽ lấy danh sách tài liệu của bạn và hiển thị chúng trên UI. Đây là hành vi do ứng dụng kiểm soát nhằm phục vụ giao diện.

Khi bạn yêu cầu Claude thực hiện phép tính hoặc chạy mã nguồn, đó là lúc tools phát huy tác dụng. Claude tự động quyết định sử dụng các tool sẵn có như thực thi JavaScript để trả về kết quả chính xác.

## Lựa chọn thành phần phù hợp

Dưới đây là hướng dẫn chọn nhanh:

- Cần mở rộng khả năng cho Claude? Hãy dùng tools

- Cần dữ liệu cho UI hoặc ngữ cảnh của ứng dụng? Hãy dùng resources

- Muốn cung cấp các luồng công việc định nghĩa sẵn cho người dùng? Hãy dùng prompts

Hãy nhớ rằng đây là những nguyên tắc tổng quát giúp bạn chọn hướng tiếp cận phù hợp cho nhu cầu cụ thể của mình. Mỗi primitive phục vụ một phần khác nhau trong hệ sinh thái ứng dụng của bạn — tools phục vụ mô hình, resources phục vụ ứng dụng, và prompts phục vụ người dùng.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã hoàn thành dự án rồi, nhưng trước khi đi tiếp, tôi muốn ôn lại nhanh ba server primitive (thành phần cơ bản của máy chủ) mà chúng ta vừa học: tools, resources và prompts. Đặc biệt, tôi muốn nhấn mạnh một điểm thú vị về từng thành phần này. Cụ thể là: phần nào của ứng dụng thực sự chịu trách nhiệm chạy từng thành phần? Nói cách khác, trong một ứng dụng điển hình, ai là người thực sự kích hoạt từng thứ này và ai là người hưởng lợi từ chúng? Trước hết, ta có thể nói rằng tools được kiểm soát bởi model (model-controlled). Điều này có nghĩa là chỉ mình Claude chịu trách nhiệm quyết định khi nào cần chạy một tool nhất định. Resources lại được kiểm soát bởi ứng dụng (app-controlled). Nói cách khác, một đoạn mã chạy bên trong ứng dụng của bạn sẽ quyết định rằng nó cần một số dữ liệu do resource cung cấp. Chính mã nguồn ứng dụng của bạn sẽ quyết định thực thi resource và sử dụng dữ liệu trả về theo một cách nào đó, chẳng hạn như hiển thị dữ liệu đó trên UI. Trong trường hợp của chúng ta, ta truy xuất một resource rồi dùng dữ liệu đó trong UI để cung cấp danh sách các tùy chọn tự động hoàn thành (autocomplete). Ta cũng truy xuất một resource để bổ sung ngữ cảnh cho prompt. Cả hai việc đó đều thực chất là mã nguồn phía ứng dụng do bạn và tôi viết ra để

**[01:02]** kết nối mọi thứ lại với nhau. Và cuối cùng, prompts thực chất được kiểm soát bởi người dùng (user-controlled). Tức là người dùng sẽ quyết định khi nào một prompt được chạy. Người dùng có thể bắt đầu gọi một prompt bằng cách nhấp vào một thành phần UI nào đó, như nút bấm hay tùy chọn trong menu, hoặc sử dụng một slash command — giống như cách chúng ta đã làm. Lý do tôi nhấn mạnh yếu tố kiểm soát từng thành phần này là để giúp bạn hình dung rõ mục đích của chúng. Vì vậy, nếu bạn cần bổ sung khả năng cho Claude, có thể bạn sẽ muốn triển khai một số tools bên trong MCP server của mình hoặc sử dụng tools từ một server khác thông qua MCP client. Nếu bạn muốn đưa dữ liệu vào ứng dụng để hiển thị nội dung trên UI hoặc các mục đích tương tự, có thể bạn nên dùng resource. Còn nếu bạn muốn triển khai một quy trình làm việc định sẵn (predefined workflow), có thể bạn sẽ muốn tìm đến prompts. Bạn có thể thấy ví dụ cho tất cả những ý tưởng này ngay trong giao diện chính thức của Claude tại Claude.ai. Đây là giao diện hiện tại trên màn hình của tôi. Bạn sẽ để ý thấy ngay bên dưới ô nhập chat chính có một vài nút bấm ở đây. Nếu

**[02:05]** tôi nhấp vào một nút, rồi nhấp tiếp vào một trong các ví dụ này, bạn sẽ thấy tôi được đưa thẳng vào một cuộc trò chuyện. Đây chính là một hành động do người dùng kiểm soát. Với tư cách là người dùng, tôi đã quyết định khởi chạy quy trình cụ thể này và đang sử dụng một prompt có lẽ đã được viết sẵn từ trước cũng như đã được tối ưu hóa theo cách nào đó. Vì vậy, để triển khai danh sách các nút bấm ngay tại đây, có thể chúng ta sẽ muốn xây dựng một loạt prompts khác nhau bên trong một MCP server. Tương tự, nếu tôi quay lại và nhấp vào thẻ nhỏ ở đây — nút dấu cộng — bạn sẽ thấy tôi có nút thêm từ Google Drive. Tôi sẽ không nhấp vào đó vì nó sẽ hiển thị một số tài liệu nội bộ của tôi. Nhưng nếu nhấp vào nút đó, tôi sẽ thấy một số tài liệu mà mình có thể thêm vào cuộc trò chuyện này làm context.

**[02:48]** Việc xác định cần hiển thị những tài liệu nào trong danh sách đó, rồi mỗi khi tôi nhấp vào một tài liệu thì tự động chèn nội dung của nó vào ngữ cảnh của cuộc trò chuyện này — tất cả đều là mã nguồn phía ứng dụng. Vì vậy, chỉ có ứng dụng mới cần biết danh sách tài liệu cần hiển thị ở đây. Và một lần nữa, đây là những thành phần liên quan trực tiếp đến UI. Do đó, để triển khai tính năng liệt kê tài liệu từ Google Drive, tôi có thể sẽ cân nhắc cài đặt một resource bên trong MCP server. Cuối cùng, nếu tôi nhập vào khung chat một tin nhắn kiểu như 3 bình phương là bao nhiêu, hãy dùng JavaScript để tính giá trị rồi gửi đi, rõ ràng tôi đang kỳ vọng Claude thực thi một đoạn mã JavaScript theo cách nào đó, và việc này nhiều khả năng sẽ thông qua một tool. Trong trường hợp này, quyết định dùng tool hoàn toàn do mô hình kiểm soát. Chính mô hình là bên đã quyết định sử dụng một tool thực thi JavaScript. Để triển khai một tính năng như vậy bên trong MCP server, đúng như bạn đoán, chúng ta sẽ muốn cung cấp một tool.

**[03:45]** Tóm lại, đó là ba server primitive khác nhau của chúng ta. Và mỗi loại thực sự được thiết kế để phục vụ một phần riêng biệt trong tổng thể ứng dụng của bạn. Chúng ta có tools nhìn chung sẽ phục vụ mô hình, resources nhìn chung sẽ phục vụ ứng dụng, và prompts sẽ phục vụ người dùng. Một lần nữa, đây là những nguyên tắc ở mức tổng quát. Lý do tôi đề cập đến chúng là để giúp bạn hình dung rõ hơn khi nào nên dùng từng primitive này, tùy thuộc vào thứ bạn đang xây dựng.
