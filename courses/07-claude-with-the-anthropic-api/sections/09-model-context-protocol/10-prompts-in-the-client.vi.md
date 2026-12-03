# 9.10 — Prompt trong client

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287786
- **Bản tiếng Anh gốc:** [`10-prompts-in-the-client.en.md`](./10-prompts-in-the-client.en.md)

---

Prompts trong MCP định nghĩa một tập hợp các tin nhắn user và assistant mà client có thể sử dụng. Các prompt này cần có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích tổng thể của MCP server.

## Triển khai liệt kê prompt

Bước đầu tiên là triển khai phương thức `list_prompts` trong MCP client của bạn. Phương thức này lấy tất cả các prompt hiện có từ server:

```
async def list_prompts(self) -> list[types.Prompt]:
    result = await self.session().list_prompts()
    return result.prompts
```

Cách triển khai đơn giản này gọi phương thức `list_prompts` của session và trả về mảng prompts từ kết quả.

## Lấy từng prompt cụ thể

Phương thức `get_prompt` lấy một prompt cụ thể cùng các đối số được nội suy vào bên trong. Khi yêu cầu một prompt, bạn cung cấp các đối số để truyền vào hàm prompt dưới dạng keyword arguments:

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
    result = await self.session().get_prompt(prompt_name, args)
    return result.messages
```

Phương thức này trả về các tin nhắn từ kết quả, tạo thành một cuộc hội thoại có thể đưa trực tiếp vào Claude.

## Cách hoạt động của đối số prompt

Khi bạn định nghĩa một hàm prompt ở phía server, hàm đó có thể nhận các tham số. Ví dụ, một prompt định dạng tài liệu có thể yêu cầu tham số `doc_id`:

```
def format_document(doc_id: str):
    # The doc_id gets interpolated into the prompt
```

Khi client gọi `get_prompt`, dictionary đối số cần chứa các key như mong đợi. MCP server sẽ truyền chúng dưới dạng keyword arguments vào hàm prompt, cho phép chèn nội dung động vào template của prompt.

## Kiểm thử prompt trong CLI

Sau khi triển khai, bạn có thể kiểm thử các prompt thông qua giao diện dòng lệnh (CLI). Khi bạn gõ dấu gạch chéo (`/`), các prompt khả dụng sẽ xuất hiện dưới dạng lệnh. Khi chọn một prompt, hệ thống có thể yêu cầu bạn chọn từ các tùy chọn có sẵn (như ID tài liệu), sau đó prompt hoàn chỉnh sẽ được gửi tới Claude.

Quy trình hoạt động như sau:

- Người dùng chọn một prompt (như "format")

- Hệ thống yêu cầu nhập các đối số bắt buộc (như tài liệu nào cần định dạng)

- Prompt được gửi tới Claude cùng các giá trị đã nội suy

- Sau đó, Claude có thể sử dụng các tool để lấy thêm dữ liệu và hoàn thành tác vụ

## Các thực hành tốt nhất cho prompt

Khi tạo prompt cho MCP server của bạn:

- Đảm bảo chúng phù hợp với mục đích của server

- Kiểm thử kỹ lưỡng trước khi triển khai

- Sử dụng hướng dẫn rõ ràng, cụ thể

- Thiết kế để phối hợp tốt với các tool bạn có sẵn

- Cân nhắc những đối số mà người dùng sẽ cần cung cấp

Prompt giúp thu hẹp khoảng cách giữa chức năng được định nghĩa sẵn và nhu cầu động của người dùng, mang lại cho Claude điểm khởi đầu có cấu trúc cho các tác vụ phức tạp mà vẫn duy trì tính linh hoạt thông qua việc tham số hóa.

---

## Phụ đề / Lời giảng Video

**[00:00]** Nhiệm vụ lớn cuối cùng của chúng ta là triển khai một số chức năng bên trong MCP client để liệt kê tất cả các prompt khác nhau được định nghĩa trong MCP server, đồng thời lấy một prompt cụ thể với một số biến được nội suy vào bên trong. Vậy trước tiên hãy triển khai `list_prompts`. Tôi sẽ xóa comment và thay bằng `result` bằng `await self.session.list_prompts`, rồi trả về `result.prompts`. Cơ bản là xong phần đó. Tiếp theo là `get_prompt`. Nói rõ hơn thì khi lấy một prompt riêng lẻ, chúng ta sẽ nhận một số đối số. Các đối số này cuối cùng sẽ xuất hiện bên trong hàm prompt của chúng ta. Chẳng hạn, trong phần định dạng tài liệu ngay đây, chúng ta kỳ vọng nhận một ID tài liệu. Trong dictionary `args` này, kỳ vọng sẽ có một key là ID tài liệu, và giá trị đó sẽ được truyền vào hàm tương ứng ở bên này. Sau đó, giá trị đó sẽ được nội suy vào chính prompt. Vì vậy, bên trong hàm `get_prompt`, tôi sẽ lấy kết quả từ `self.session`, gọi `get`

**[01:03]** `prompt`. Tôi sẽ truyền vào tên prompt — tức tên của prompt tôi muốn lấy. Sau đó tôi truyền các đối số vào, rồi trả về `result.messages`. Đó là các tin nhắn trả về; chúng tạo thành một dạng hội thoại để chúng ta đưa trực tiếp vào Claude. Và thế là xong. Đó là tất cả những gì ta cần làm cho client. Giờ thì chúng ta có thể kiểm thử tính năng này ngay trong CLI. Tôi sẽ chuyển sang cửa sổ kia và chạy lại dự án. Bây giờ nếu tôi gõ dấu gạch chéo (`/`) ở đây, tôi sẽ thấy mình có thể truy cập lệnh `format` này. Thực chất `format` chính là tên của prompt mà chúng ta sắp gọi. Nếu tôi chọn lệnh đó rồi nhấn phím cách, hệ thống sẽ yêu cầu chọn một trong các tài liệu khác nhau, và ta sẽ chọn `plan.md`. Tôi nhấn Enter.

**[01:48]** Sau đó, chúng ta lấy toàn bộ prompt đó — thực chất chỉ là một tin nhắn user duy nhất — và đưa thẳng vào Claude. Giờ đây Claude đã có hướng dẫn để định dạng lại một tài liệu sang cú pháp Markdown, đồng thời cũng được cung cấp ID của tài liệu cần định dạng lại. Vì vậy, việc đầu tiên Claude cần làm là đi lấy nội dung của tài liệu đó, và nó sẽ thực hiện điều này bằng cách sử dụng tool Git document. Cuối cùng, Claude sẽ phản hồi lại bằng phiên bản Markdown của tài liệu này. Đây chính là tài liệu với đầy đủ cú pháp Markdown bên trong. Được rồi, vì có vẻ mọi thứ hoạt động ổn thỏa, hãy cùng tóm tắt nhanh về prompt và đảm bảo chúng ta hiểu rõ bản chất của chúng. Chúng ta bắt đầu bằng việc viết và đánh giá một prompt có mức độ liên quan nhất định đến mục đích của MCP server. Trong trường hợp của chúng ta, chúng ta đang làm một server tài liệu, nên việc có chức năng viết lại tài liệu theo một phong cách khác cũng khá hợp lý.

**[02:41]** Khi đã hoàn thiện prompt, chúng ta sẽ định nghĩa một prompt bên trong MCP server. Sau đó, client của chúng ta có thể yêu cầu prompt đó vào bất kỳ lúc nào. Khi yêu cầu prompt, chúng ta sẽ truyền vào một số lượng đối số nhất định, và chúng sẽ được cung cấp cho hàm tạo prompt ngay tại đây dưới dạng keyword arguments. Tiếp theo, hàm của chúng ta có thể tận dụng các keyword arguments đó ngay bên trong chính prompt.
