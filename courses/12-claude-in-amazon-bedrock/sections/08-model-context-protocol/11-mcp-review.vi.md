# 8.11 — Ôn tập MCP

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276794
- **Bản tiếng Anh gốc:** [`11-mcp-review.en.md`](./11-mcp-review.en.md)

---

Giờ đây khi bạn đã xây dựng xong MCP server, hãy cùng điểm lại ba primitive (thành phần cơ bản) cốt lõi của server và tìm hiểu khi nào nên dùng từng loại. Điểm mấu chốt cần nhớ là mỗi primitive được điều khiển bởi một thành phần khác nhau trong kiến trúc ứng dụng của bạn.

## Tools: Do model kiểm soát

Tools được kiểm soát hoàn toàn bởi Claude. Model AI sẽ tự quyết định khi nào cần gọi các hàm này, và kết quả trả về được Claude sử dụng trực tiếp để hoàn thành tác vụ.

Hãy sử dụng tools khi bạn muốn bổ sung thêm khả năng cho Claude. Ví dụ, nếu bạn yêu cầu Claude tính căn bậc hai của 3 bằng JavaScript, Claude sẽ tự động quyết định gọi một tool thực thi JavaScript để đưa ra câu trả lời.

Quyết định sử dụng tool hoàn toàn do mô hình điều khiển (model-controlled) — Claude tự nhận thấy mình cần thực thi mã nguồn và chọn tool phù hợp mà không cần bất kỳ chỉ dẫn nào từ ứng dụng hay người dùng.

## Resources: Do ứng dụng kiểm soát

Resources được điều khiển bởi mã nguồn ứng dụng của bạn. Ứng dụng quyết định khi nào cần lấy dữ liệu từ resource và sử dụng dữ liệu đó như thế nào, thường là phục vụ cho giao diện người dùng (UI) hoặc bổ sung ngữ cảnh cho cuộc hội thoại.

Hãy sử dụng resources khi bạn cần đưa dữ liệu vào ứng dụng của mình. Các ví dụ phổ biến bao gồm:

- Điền các tùy chọn tự động hoàn thành (autocomplete) trong UI

- Lấy danh sách tài liệu để hiển thị trong trình chọn tệp

- Bổ sung ngữ cảnh vào tin nhắn trước khi gửi tới Claude

Trên giao diện web của Claude, tính năng "Add from Google Drive" thể hiện rất rõ điều này. Ứng dụng lấy danh sách các tài liệu hiện có để hiển thị trên UI, sau đó chèn nội dung của tài liệu được chọn vào ngữ cảnh cuộc trò chuyện.

## Prompts: Do người dùng kiểm soát

Prompts được điều khiển bởi người dùng. Họ quyết định thời điểm kích hoạt các quy trình làm việc (workflow) được định nghĩa sẵn thông qua các thao tác trực tiếp như nhấp nút, chọn mục trong menu hoặc sử dụng slash command.

Hãy sử dụng prompts khi bạn muốn triển khai các quy trình làm việc định sẵn để người dùng dễ dàng truy cập. Trên giao diện của Claude, bạn sẽ thấy các nút quy trình ngay bên dưới ô nhập chat giúp người dùng nhanh chóng bắt đầu các tác vụ quen thuộc như viết lách, học tập hoặc lập trình.

## Lựa chọn thành phần phù hợp

Khi xây dựng MCP server, hãy cân nhắc xem ai là người cần điều khiển từng phần chức năng:

- Cần mở rộng khả năng cho Claude? Hãy dùng tools

- Cần đưa dữ liệu vào UI của ứng dụng? Hãy dùng resources

- Cần cung cấp cho người dùng các quy trình định sẵn? Hãy dùng prompts

Đây là những nguyên tắc tổng quát giúp bạn lựa chọn đúng primitive dựa trên trường hợp sử dụng cụ thể của mình. Mỗi loại phục vụ một tầng khác nhau trong kiến trúc ứng dụng: tools phục vụ mô hình, resources phục vụ ứng dụng và prompts phục vụ người dùng.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã hoàn thành xong dự án của mình, nhưng trước khi chuyển sang phần tiếp theo, tôi muốn điểm lại nhanh ba primitive của server mà chúng ta đã học: tools, resources và prompts. Cụ thể, tôi muốn nhấn mạnh một điểm thú vị ở mỗi thành phần này, đó là phần nào trong ứng dụng thực sự chịu trách nhiệm chạy từng thành phần? Nói cách khác, trong một ứng dụng thông thường, ai thực sự là người vận hành chúng và ai là đối tượng hưởng lợi từ chúng? Trước hết, tools được điều khiển bởi mô hình (model-controlled). Điều này có nghĩa là chính Claude chịu trách nhiệm hoàn toàn trong việc quyết định khi nào cần chạy một tool cụ thể. Còn resources được điều khiển bởi ứng dụng (app-controlled), tức là một đoạn mã chạy bên trong ứng dụng của bạn sẽ quyết định khi nào cần dữ liệu do một resource cung cấp.

**[00:38]** Chính mã nguồn ứng dụng của bạn sẽ quyết định gọi một resource và sử dụng dữ liệu trả về theo cách nào đó, chẳng hạn như hiển thị dữ liệu đó trên UI. Trong dự án của chúng ta, chúng ta đã lấy một resource rồi dùng dữ liệu đó trong UI để cung cấp danh sách các tùy chọn tự động hoàn thành (autocomplete). Chúng ta cũng lấy một resource để bổ sung cho một prompt; cả hai việc đó đều nằm trong phần mã ứng dụng do chính chúng ta viết và ghép nối lại. Và cuối cùng, prompts được điều khiển bởi người dùng (user-controlled), tức là người dùng quyết định khi nào một prompt sẽ chạy. Người dùng có thể kích hoạt prompt bằng cách nhấp vào một thành phần trên UI, như nút bấm hay mục menu, hoặc sử dụng một slash command, giống như cách chúng ta đã làm.

**[01:20]** Lý do tôi nhấn mạnh yếu tố điều khiển từng thành phần này là để giúp bạn hình dung rõ mục đích sử dụng của chúng. Vì vậy, nếu bạn cần bổ sung khả năng cho Claude, rất có thể bạn sẽ muốn triển khai các tools bên trong MCP server của mình hoặc sử dụng tools từ một server khác thông qua MCP client. Nếu bạn muốn đưa dữ liệu vào ứng dụng để hiển thị nội dung trên UI hoặc các mục đích tương tự, thì bạn nên dùng resource. Và nếu bạn muốn triển khai một dạng quy trình làm việc định sẵn, hãy nghĩ đến prompts. Giờ đây, bạn có thể thấy ví dụ thực tế của tất cả những ý tưởng này ngay trong giao diện chính thức của Claude tại Claude.ai.

**[01:58]** Đây là giao diện hiện tại mà tôi đang thấy. Bạn sẽ để ý ngay bên dưới ô nhập chat chính có một số nút ở đây. Nếu tôi nhấp vào một nút rồi chọn một trong các ví dụ này, bạn sẽ thấy tôi được đưa ngay vào một cuộc trò chuyện. Đây chính là một thao tác do người dùng điều khiển. Tôi, với tư cách người dùng, đã quyết định khởi chạy quy trình cụ thể này và đang sử dụng một prompt có lẽ đã được viết sẵn từ trước và được tối ưu hóa theo cách nào đó. Vì vậy, để triển khai danh sách các nút đó, chúng ta có thể xây dựng một loạt prompts khác nhau bên trong MCP server. Tương tự, nếu tôi quay lại và nhấp vào thẻ nhỏ ở đây — nút dấu cộng — bạn sẽ thấy tôi có một nút thêm từ Google Drive.

**[02:39]** Tôi sẽ không nhấp vào đó vì nó sẽ hiển thị một số tài liệu nội bộ của tôi. Nhưng nếu nhấp vào nút đó, tôi sẽ thấy các tài liệu mà mình có thể thêm vào cuộc trò chuyện này làm ngữ cảnh. Việc biết cần hiển thị những tài liệu nào trong danh sách đó, rồi mỗi khi tôi nhấp vào một tài liệu thì tự động chèn nội dung của nó vào ngữ cảnh cuộc trò chuyện, tất cả đều là mã nguồn của ứng dụng. Chỉ có ứng dụng mới cần biết danh sách tài liệu để hiển thị ở đây, và một lần nữa, đây là những thành phần gắn trực tiếp với UI. Vì thế, để triển khai phần liệt kê tài liệu từ Google Drive đó, tôi sẽ nghĩ đến việc cài đặt một resource bên trong MCP server. Cuối cùng, giả sử tôi nhập một tin nhắn vào cuộc trò chuyện kiểu như: căn bậc hai của 3 là bao nhiêu, hãy dùng JavaScript để tính giá trị đó, rồi gửi đi.

**[03:22]** Rõ ràng tôi đang kỳ vọng Claude sẽ thực thi một đoạn mã JavaScript nào đó, việc này nhiều khả năng được thực hiện thông qua một tool. Trong trường hợp này, quyết định dùng tool hoàn toàn do mô hình điều khiển (model-controlled). Chính mô hình đã quyết định sử dụng một tool thực thi JavaScript. Để triển khai tính năng tương tự trong một MCP server, đúng như bạn đoán đấy, chúng ta sẽ cung cấp một tool. Như vậy, tổng cộng chúng ta có ba server primitive khác nhau, và mỗi loại được thiết kế để phục vụ một phần riêng biệt trong tổng thể ứng dụng của bạn: tools thường phục vụ mô hình, resources thường phục vụ ứng dụng và prompts phục vụ người dùng.

**[04:02]** Và một lần nữa, đây chỉ là những hướng dẫn ở mức tổng quan. Lý do tôi đề cập đến chúng chỉ là để giúp bạn hình dung khi nào nên sử dụng từng primitive tùy thuộc vào giải pháp mà bạn đang xây dựng.
