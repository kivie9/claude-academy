# 9.10 — Prompt trong client

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289209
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

Phương thức `get_prompt` thú vị hơn vì nó xử lý việc nội suy đối số (argument interpolation). Khi yêu cầu một prompt cụ thể, chúng ta truyền các đối số để đưa vào hàm prompt. Ví dụ, nếu server của chúng ta có prompt "format" yêu cầu tham số `doc_id`, ta cung cấp giá trị đó trong dictionary đối số:

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
result = await self.session().get_prompt(prompt_name, args)
return result.messages
```

Phương thức này trả về các tin nhắn tạo thành một cuộc hội thoại sẵn sàng để đưa trực tiếp cho Claude.

## Cách hoạt động của đối số prompt

Khi bạn định nghĩa một hàm prompt trong MCP server, mọi tham số đều trở thành biến nội suy. Dictionary đối số mà bạn truyền vào `get_prompt` sẽ cung cấp giá trị cho các tham số này. Sau đó, server tạo ra prompt hoàn chỉnh với các giá trị của bạn được thay thế vào đúng vị trí.

## Kiểm thử phần triển khai

Sau khi triển khai, bạn có thể kiểm thử các prompt thông qua CLI. Khi bạn gõ dấu gạch chéo (/), các prompt khả dụng sẽ hiển thị dưới dạng lệnh. Khi chọn một prompt như "format", hệ thống sẽ yêu cầu bạn chọn giá trị cho các đối số bắt buộc (chẳng hạn như chọn một tài liệu để định dạng). Sau đó, hệ thống sẽ:

- Truy xuất prompt đã được nội suy với các đối số của bạn

- Gửi prompt hoàn chỉnh đó tới Claude

- Claude thực thi mọi tool call cần thiết để đáp ứng yêu cầu

- Trả về kết quả đã được định dạng

## Prompt trong thực tế

Các prompt định nghĩa những tập hợp tin nhắn user và assistant có thể tái sử dụng mà client có thể gọi. Chúng cần có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích của MCP server. Hãy xem chúng như các quy trình làm việc (workflow) dựng sẵn, kết hợp các tool và resource của server để hoàn thành những tác vụ cụ thể.

Hệ thống prompt tạo ra sự tách biệt rõ ràng giữa logic của prompt (được định nghĩa trên server) và phần thực thi (do client và Claude đảm nhiệm). Điều này giúp bạn dễ dàng xây dựng các quy trình nhiều bước phức tạp mà người dùng có thể kích hoạt chỉ bằng những lệnh đơn giản.

---

## Phụ đề / Lời giảng Video

**[00:00]** Nhiệm vụ lớn cuối cùng của chúng ta là triển khai một số chức năng bên trong MCP client để liệt kê tất cả các prompt khác nhau được định nghĩa trong MCP server, đồng thời lấy một prompt cụ thể với một số biến được nội suy vào bên trong. Vậy trước tiên hãy triển khai `list_prompts`. Tôi sẽ xóa comment và thay bằng `result` bằng `await self.session.list_prompts`, rồi trả về `result.prompts`. Cơ bản là xong phần đó. Tiếp theo là `get_prompt`. Nói rõ hơn thì khi lấy một prompt riêng lẻ, chúng ta sẽ nhận một số đối số. Các đối số này cuối cùng sẽ xuất hiện bên trong hàm prompt của chúng ta. Chẳng hạn, trong phần định dạng tài liệu ngay đây, chúng ta kỳ vọng nhận một ID tài liệu. Trong dictionary `args` này, kỳ vọng sẽ có một key là ID tài liệu, và giá trị đó sẽ được truyền vào hàm tương ứng ở bên này. Sau đó, giá trị đó sẽ được nội suy vào chính prompt. Vì vậy, bên trong hàm `get_prompt`, tôi sẽ lấy kết quả từ `self.session`, gọi `get`

**[01:03]** `prompt`. Tôi sẽ truyền vào tên prompt — tức tên của prompt tôi muốn lấy. Sau đó tôi truyền các đối số vào, rồi trả về `result.messages`. Đó là các tin nhắn trả về; chúng tạo thành một dạng hội thoại để chúng ta đưa trực tiếp vào Claude. Và thế là xong. Đó là tất cả những gì ta cần làm cho client. Giờ thì chúng ta có thể kiểm thử tính năng này ngay trong CLI. Tôi sẽ chuyển sang cửa sổ kia và chạy lại dự án. Bây giờ nếu tôi gõ dấu gạch chéo (`/`) ở đây, tôi sẽ thấy mình có thể truy cập lệnh `format` này. Thực chất `format` chính là tên của prompt mà chúng ta sắp gọi. Nếu tôi chọn lệnh đó rồi nhấn phím cách, hệ thống sẽ yêu cầu chọn một trong các tài liệu khác nhau, và ta sẽ chọn `plan.md`. Tôi nhấn Enter.

**[01:48]** Và sau đó, chúng ta lấy toàn bộ prompt đó — thực chất chỉ là một tin nhắn user duy nhất — rồi đưa trực tiếp vào Claude. Lúc này Claude đã có hướng dẫn để định dạng lại một tài liệu sang cú pháp Markdown, đồng thời cũng được cung cấp ID của tài liệu mà ta muốn định dạng lại. Vì vậy, việc đầu tiên Claude cần làm ở đây là lấy nội dung của tài liệu đó bằng cách sử dụng tool Git document. Cuối cùng, Claude sẽ phản hồi lại bằng phiên bản Markdown của tài liệu này. Đây chính là tài liệu với đầy đủ cú pháp Markdown bên trong. Được rồi, vì mọi thứ có vẻ hoạt động trơn tru, hãy cùng tóm tắt nhanh về prompt để chắc chắn rằng bạn hiểu rõ bản chất của chúng. Chúng ta bắt đầu bằng việc viết và đánh giá một prompt có liên quan đến mục đích của MCP server. Trong trường hợp của chúng ta, ta đang xây dựng một document server, nên việc có chức năng viết lại tài liệu theo một phong cách khác nghe rất hợp lý.

**[02:41]** Khi đã hoàn thiện prompt, chúng ta sẽ định nghĩa một prompt bên trong MCP server. Sau đó, client của chúng ta có thể yêu cầu prompt đó vào bất kỳ lúc nào. Khi yêu cầu prompt, chúng ta sẽ truyền vào một số lượng đối số nhất định, và chúng sẽ được cung cấp cho hàm tạo prompt ngay tại đây dưới dạng keyword arguments. Tiếp theo, hàm của chúng ta có thể tận dụng các keyword arguments đó ngay bên trong chính prompt.
