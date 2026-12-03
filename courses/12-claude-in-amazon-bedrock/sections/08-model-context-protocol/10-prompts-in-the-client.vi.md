# 8.10 — Prompt trong client

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276795
- **Bản tiếng Anh gốc:** [`10-prompts-in-the-client.en.md`](./10-prompts-in-the-client.en.md)

---

Bước cuối cùng trong việc xây dựng MCP client là triển khai tính năng prompt. Tính năng này cho phép chúng ta liệt kê tất cả các prompt hiện có từ server và lấy một prompt cụ thể đã được nội suy biến vào bên trong.

## Triển khai liệt kê prompt

Phương thức `list_prompts` khá đơn giản. Chúng ta gọi phương thức liệt kê prompt của session và trả về danh sách prompt đó:

```
async def list_prompts(self) -> list[types.Prompt]:
    result = await self.session().list_prompts()
    return result.prompts
```

## Lấy từng prompt cụ thể

Phương thức `get_prompt` thú vị hơn vì nó xử lý việc nội suy đối số. Khi yêu cầu một prompt cụ thể, chúng ta truyền vào các đối số để đưa vào hàm prompt. Ví dụ, nếu server có một prompt "format" nhận tham số `doc_id`, giá trị đó sẽ được truyền qua và nội suy trực tiếp vào văn bản prompt thực tế.

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
    result = await self.session().get_prompt(prompt_name, args)
    return result.messages
```

Phương thức này trả về các tin nhắn tạo thành một cuộc hội thoại sẵn sàng để đưa trực tiếp cho Claude.

## Kiểm thử prompt trong thực tế

Khi bạn chạy client và gõ dấu gạch chéo xuôi, bạn sẽ thấy các prompt hiện có dưới dạng lệnh. Khi chọn một prompt như "format", hệ thống sẽ nhắc bạn chọn trong số các tài liệu hiện có. Sau đó hệ thống sẽ:

- Lấy prompt đã được nội suy ID tài liệu

- Đưa trực tiếp prompt đó cho Claude dưới dạng tin nhắn người dùng

- Claude nhận được cả chỉ dẫn lẫn ID tài liệu

- Claude sử dụng các tool hiện có để lấy nội dung tài liệu

- Claude phản hồi lại kết quả đã được định dạng lại

## Cách thức hoạt động của prompt

Các prompt định nghĩa một tập hợp tin nhắn của người dùng và trợ lý để client có thể sử dụng. Những prompt này nên có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích chung của MCP server của bạn.

Quy trình thực hiện là:

- Viết và đánh giá một prompt phù hợp với mục đích của MCP server

- Định nghĩa prompt bên trong MCP server bằng decorator `@mcp.prompt`

- Client của bạn có thể yêu cầu prompt đó bất kỳ lúc nào

- Khi yêu cầu prompt, cung cấp các đối số để truyền dưới dạng keyword arguments cho hàm prompt

- Hàm sẽ sử dụng các đối số đó để tùy chỉnh nội dung prompt

Hệ thống này tạo ra các prompt tham số hóa có thể tái sử dụng và chia sẻ qua nhiều client cũng như tình huống sử dụng khác nhau, giúp MCP server của bạn linh hoạt và mạnh mẽ hơn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Nhiệm vụ lớn cuối cùng của chúng ta là triển khai một số tính năng bên trong MCP client, cho phép liệt kê tất cả các prompt khác nhau được định nghĩa trong MCP server, đồng thời lấy một prompt cụ thể với các biến được nội suy vào bên trong. Vậy trước tiên hãy triển khai list prompts. Tôi sẽ xóa phần comment và thay bằng result là await self session list prompts, rồi trả về result.props, và thế là gần như xong. Tiếp theo là get prompt. Để nói rõ hơn, khi lấy một prompt riêng lẻ, chúng ta sẽ nhận được một số đối số. Những đối số này cuối cùng sẽ xuất hiện bên trong hàm prompt của chúng ta. Ví dụ, ngay trong phần format document ở đây, chúng ta kỳ vọng sẽ nhận được một document ID.

**[00:43]** Bên trong dictionary này, kỳ vọng sẽ có một khóa document ID để truyền vào hàm tương ứng ở đây, và sau đó giá trị đó sẽ được nội suy vào chính prompt. Vì vậy, bên trong hàm get prompt, tôi sẽ lấy result từ self session, gọi get prompt. Tôi sẽ truyền vào tên prompt — tức là tên của prompt tôi muốn lấy — rồi truyền vào các đối số, sau đó tôi sẽ trả về result.messages. Đó chính là các tin nhắn trả về. Chúng tạo thành một dạng hội thoại mà chúng ta muốn đưa trực tiếp cho Claude.

**[01:18]** Và thế là xong. Đó là tất cả những gì chúng ta cần làm cho client. Giờ thì chúng ta có thể kiểm thử tính năng này ngay bên trong CLI. Tôi sẽ chuyển sang cửa sổ kia và chạy lại dự án. Bây giờ nếu tôi gõ dấu gạch chéo ở đây, tôi sẽ thấy mình có thể truy cập lệnh format này. Thực chất format chính là tên của prompt mà chúng ta sắp gọi. Vì vậy, nếu tôi chọn nó rồi nhấn phím cách, hệ thống sẽ yêu cầu tôi chọn một trong các tài liệu khác nhau. Chọn plan.MD, tôi nhấn Enter, và sau đó chúng ta lấy toàn bộ prompt đó — thực chất chỉ là một tin nhắn người dùng duy nhất — rồi đưa trực tiếp cho Claude.

**[01:54]** Lúc này Claude đã có chỉ dẫn để định dạng lại một tài liệu sang cú pháp Markdown. Nó cũng đã được cung cấp ID của tài liệu mà chúng ta muốn định dạng lại. Vì vậy, việc đầu tiên nó cần làm ở đây là đi lấy nội dung của tài liệu đó, và nó sẽ làm điều này bằng cách sử dụng tool get document. Cuối cùng, Claude sẽ phản hồi với phiên bản Markdown của tài liệu này. Đây là tài liệu với rất nhiều cú pháp Markdown bên trong. Được rồi, vì mọi thứ có vẻ đã hoạt động ổn thỏa, hãy cùng tóm tắt nhanh về prompt và đảm bảo chúng ta hiểu rõ bản chất của chúng. Chúng ta bắt đầu bằng việc viết ra và đánh giá một prompt có liên quan đến mục đích của MCP server.

**[02:32]** Trong trường hợp của chúng ta, chúng ta đang xây dựng một document server. Vì vậy, việc có tính năng hoặc gì đó liên quan đến viết lại tài liệu theo một phong cách khác nghe rất hợp lý. Sau khi đã hoàn thiện prompt, chúng ta sẽ định nghĩa một Sonnet bên trong MCP server rồi client của chúng ta có thể yêu cầu prompt đó bất kỳ lúc nào. Khi yêu cầu prompt, chúng ta sẽ truyền vào một số đối số để cung cấp cho hàm tạo prompt ngay tại đây dưới dạng keyword arguments. Và sau đó hàm của chúng ta có thể sử dụng các keyword arguments đó ngay bên trong chính prompt.
