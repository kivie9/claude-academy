# 6.6 — Gửi kết quả tool

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287752
- **Bản tiếng Anh gốc:** [`06-sending-tool-results.en.md`](./06-sending-tool-results.en.md)

---

00:00

09:22

Sau khi Claude yêu cầu một tool call, bạn cần thực thi hàm đó và gửi lại kết quả. Bước này hoàn tất quy trình tool use bằng cách cung cấp cho Claude thông tin mà nó đã yêu cầu.

## Chạy hàm tool

Khi Claude phản hồi bằng một tool use block, bạn trích xuất các tham số đầu vào và gọi hàm của mình. Dưới đây là cách truy cập các tham số của tool:

```
response.content[1].input
```

Thao tác này trả về một dictionary chứa các đối số mà Claude muốn truyền vào hàm của bạn. Vì hàm của bạn nhận keyword arguments (đối số từ khóa) thay vì một dictionary, bạn hãy dùng cú pháp giải nén (unpacking) của Python:

```
get_current_datetime(**response.content[1].input)
```

## Tool Result Block

Sau khi chạy hàm tool, bạn cần gửi lại kết quả cho Claude bằng một tool result block. Block này nằm bên trong một user message (tin nhắn người dùng) và cho Claude biết điều gì đã xảy ra khi bạn thực thi tool.

Tool result block có một số thuộc tính quan trọng:

- tool_use_id - Phải khớp với id của block ToolUse tương ứng với ToolResult này

- content - Kết quả đầu ra khi chạy tool của bạn, được tuần tự hóa (serialize) thành một chuỗi

- is_error - True nếu có lỗi xảy ra

## Xử lý nhiều Tool Call

Claude có thể yêu cầu nhiều tool call trong cùng một phản hồi. Ví dụ, nếu người dùng hỏi "10 + 10 bằng bao nhiêu và 30 + 30 bằng bao nhiêu?", Claude có thể phản hồi bằng hai block ToolUse riêng biệt.

Mỗi tool call có một ID duy nhất, và bạn phải đối khớp các ID này khi gửi lại kết quả. Điều này đảm bảo Claude biết kết quả nào tương ứng với yêu cầu nào, ngay cả khi các kết quả được gửi về theo thứ tự khác.

## Xây dựng yêu cầu tiếp theo

Yêu cầu tiếp theo bạn gửi cho Claude phải bao gồm toàn bộ lịch sử hội thoại cùng với kết quả tool mới. Cấu trúc như sau:

```
messages.append({
"role": "user",
"content": [{
"type": "tool_result",
"tool_use_id": response.content[1].id,
"content": "15:04:22",
"is_error": False
}]
})
```

Lịch sử tin nhắn đầy đủ lúc này bao gồm:

- Tin nhắn gốc của người dùng (user message)

- Tin nhắn của assistant kèm theo tool use block

- Tin nhắn của user kèm theo tool result block

## Gửi yêu cầu cuối cùng

Khi gửi yêu cầu tiếp theo, bạn vẫn phải đính kèm tool schema ngay cả khi không kỳ vọng Claude thực hiện thêm tool call nào nữa. Claude cần schema này để hiểu các tham chiếu đến tool trong lịch sử hội thoại của bạn.

```
client.messages.create(
model=model,
max_tokens=1000,
messages=messages,
tools=[get_current_datetime_schema]
)
```

Sau đó, Claude sẽ phản hồi bằng một tin nhắn cuối cùng kết hợp kết quả của tool thành câu trả lời tự nhiên cho người dùng. Quy trình tool use đến đây là hoàn tất - bạn đã giúp Claude truy cập được thông tin thời gian thực thông qua hàm tùy chỉnh của mình.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta chuyển sang bước bốn, nơi bạn chạy hàm tool mà Claude yêu cầu thực thi. Nhớ lại ở bước trước, chúng ta nhận được một phản hồi từ Claude có chứa tool use block. Hãy in nhanh nó ra trong notebook nhé. Quay lại đây, chúng ta có biến response này, mình sẽ xuống dưới, tạo một cell mới và in response ra. Bên trong này, chúng ta nhận được một message có thuộc tính content, và block thứ hai trong danh sách đó là một tool use block. Để truy cập block này, mình sẽ lấy response content ở vị trí 1. Bên trong đó có một trường input. Đây chính là phần đầu vào hay các đối số mà Claude yêu cầu chúng ta truyền vào hàm get current date time. Vậy để lấy được dictionary đó, chúng ta nối thêm .input.

**[00:43]** Lúc này khi bạn thêm .input vào, có thể bạn sẽ thấy một lỗi kiểu dữ liệu (type error) ở đây. Chúng ta sẽ tạm bỏ qua các lỗi kiểu trong video này và sẽ quay lại sửa toàn bộ ngay sau đây rất nhanh thôi. Nhưng mình nói trước để bạn biết, nếu thấy lỗi kiểu dữ liệu nào trong video này thì hoàn toàn bình thường nhé. Cứ tạm bỏ qua chúng lúc này. Bây giờ mục tiêu của chúng ta là lấy dictionary này và truyền vào hàm get current date time. Chỉ có một điểm cần lưu ý ở đây: hãy nhớ rằng hàm get current date time mà chúng ta định nghĩa ở phía trên không nhận vào một dictionary, mà nhận một keyword argument là date format. Do đó, để chuyển dictionary đó thành danh sách các keyword arguments và truyền vào hàm, đây là cách chúng ta sẽ làm: mình sẽ gọi hàm get current date time với dấu ** (star star) cùng với response content ở vị trí 1 chấm input.

**[01:25]** Và bây giờ khi chạy đoạn mã đó, mình sẽ nhận lại ngày giờ hiện tại theo thời gian thực. Ở chỗ mình hiện tại là 2 giờ 41 phút hoặc 14:41. Ngoài lỗi kiểu dữ liệu cần sửa lại sau, bước vừa rồi hóa ra khá đơn giản phải không. Bây giờ hãy chuyển sang bước năm. Ở bước năm, chúng ta sẽ gửi một yêu cầu tiếp theo (follow-up request) lại cho Claude. Yêu cầu này sẽ bao gồm toàn bộ lịch sử hội thoại của chúng ta. Tức là sẽ có tin nhắn gốc của người dùng, tin nhắn của assistant mà chúng ta vừa xử lý có chứa tool use block, và giờ chúng ta sẽ nối thêm vào cuối cùng một tin nhắn người dùng nữa. Tin nhắn người dùng này sẽ chứa một loại block mới mà chúng ta chưa từng thấy trước đây, gọi là tool result block. Để mình giải thích cách hoạt động của block này. Tool result block sẽ được đặt bên trong một tin nhắn người dùng. Tool result sẽ chứa kết quả của việc chạy một tool. Về cơ bản, chúng ta lấy bất cứ kết quả nào trả về từ hàm tool vừa gọi và đưa ngược lại cho Claude. Tool result block sẽ có một vài key khác nhau bên trong, và điều quan trọng là bạn phải hiểu chính xác từng key này dùng để làm gì.

**[02:22]** Key đầu tiên có lẽ là thứ khó hiểu nhất: tool use ID. Hãy để mình giải thích thật nhanh tool use ID là gì. Bạn hãy thử tưởng tượng trong giây lát rằng chúng ta tạo một tool mới tên là calculator, dùng để tính giá trị một biểu thức toán học. Sau đó giả sử người dùng gửi vào một tin nhắn kiểu như: 10 cộng 10 bằng bao nhiêu? Và 30 cộng 30 bằng bao nhiêu? Trong trường hợp này, Claude có thể muốn thực hiện hai lệnh gọi riêng biệt tới tool calculator: một lần để tính 10 cộng 10 và lần thứ hai để tính 30 cộng 30. Để làm vậy, Claude sẽ phản hồi bằng một tin nhắn của assistant có nhiều tool use block bên trong. Chúng ta có thể có tool use block thứ nhất ở đây với biểu thức cần tính là 10 cộng 10, và ở block thứ hai là biểu thức 30 cộng 30. Sau đó chúng ta sẽ thực thi tool calculator hai lần, một lần cho biểu thức này và một lần cho biểu thức kia. Tiếp theo, chúng ta gửi một yêu cầu tiếp theo lại cho Claude. Trong yêu cầu tiếp theo đó, chúng ta sẽ thêm một tin nhắn người dùng chứa hai tool result block riêng biệt: tool result một và tool result hai. Lúc này khi chúng ta gửi lại cho Claude, Claude cần xác định được kết quả nào thuộc về

**[03:27]** yêu cầu nào. Chúng ta có yêu cầu một và yêu cầu hai, rồi kết quả một và kết quả hai. Claude không muốn chỉ dựa vào việc chúng được sắp xếp theo đúng thứ tự như nhau. Thay vào đó, nó sử dụng các ID. Vì vậy trong tool use ban đầu, chúng ta có một ID ở trên này là AB3, và ở block thứ hai có ID là PO9. Trong yêu cầu tiếp theo gửi lại cho Claude, chúng ta cần đảm bảo các ID đặt ở dưới này khớp với kết quả đầu ra tương ứng. Nói cách khác, PO9 gắn với 30 cộng 30 thì ở dưới này chúng ta phải gắn P09 với 60. Tương tự, AB3 gắn với 10 cộng 10 thì ở dưới chúng ta cũng gắn AB3 với đầu ra là 20. Đó chính là vai trò của tool use ID: nó giúp gắn kết các yêu cầu tool use với đầu ra tool result. Thuộc tính khác ở đây mà bạn cần biết là content — tức là bất kỳ kết quả đầu ra nào bạn nhận được từ hàm tool. Ngay cả khi hàm tool của bạn trả về một số, một dictionary hay một list, bạn vẫn phải chuyển nó thành chuỗi, thường là bằng cách chuyển sang chuỗi JSON thuần túy. Và cuối cùng, tùy chọn, chúng ta có thể

**[04:30]** thêm vào trường is_error nữa. Nếu có bất kỳ sự cố nào xảy ra khi chạy hàm tool, bạn sẽ đặt giá trị này thành true. Mặc định nó luôn là false. Giờ khi đã hiểu rõ hơn về tool result block rồi, mình muốn nhắc nhanh lại bước tiếp theo chúng ta cần làm. Chúng ta vừa nhận được một tin nhắn từ assistant của Claude yêu cầu chạy một tool. Chúng ta biết đó là yêu cầu chạy tool vì bên trong có chứa một tool use block. Sau đó chúng ta đã thực thi tool với các đối số được cung cấp. Vậy nên giờ đã có kết quả của hàm tool, chúng ta cần gửi một yêu cầu tiếp theo lại cho Claude. Trong yêu cầu này, chúng ta sẽ đưa vào toàn bộ lịch sử tin nhắn: gồm tin nhắn gốc của người dùng, tin nhắn của assistant có chứa tool use block bên trong, và giờ chúng ta nối thêm một tin nhắn nữa — một tin nhắn người dùng có chứa tool result block.

**[05:16]** Đó chính là phần chúng ta vừa thảo luận — chính là khối ngay tại đây. Bên trong tool result block (khối kết quả công cụ) này sẽ chứa kết quả của lời gọi hàm thực tế. Giờ hãy quay lại notebook của chúng ta, lấy danh sách messages và thêm một user message mới có chứa tool result block ở bên trong. Được rồi, quay lại notebook, tôi sẽ lấy danh sách messages của mình, sau đó thêm vào một message mới có role là `user`, cùng với một danh sách `content` chỉ chứa đúng một block là tool result block. Chúng ta sẽ đặt `type` của nó là `tool_result`, và `tool use ID` khớp với ID của tool use block ngay tại đây. Để truy cập vào ID đó, chúng ta sẽ tham chiếu tới `response content 1.ID`.

**[06:06]** Và khi thêm dòng đó vào, tôi lại gặp một lỗi type error nữa. Hãy nhớ rằng hiện tại chúng ta tạm chấp nhận các lỗi type error này — cứ bỏ qua trước và sẽ sửa lại ngay sau đây. Tiếp theo, tôi sẽ thêm phần `content`. Đây sẽ là kết quả từ việc gọi hàm của tôi ngay tại đây. Vì vậy, tôi sẽ gán kết quả khi gọi hàm get current datetime cho biến `result`, rồi chạy lại cell đó. Sau đó, tôi sẽ truyền `result` vào phần `content`. Và cuối cùng, khi chạy hàm này thì không có lỗi nào xảy ra, nên tôi sẽ đặt `is error` là `false` — thực ra không bắt buộc vì đó là giá trị mặc định, nhưng tôi vẫn cứ thêm vào. Được rồi, giờ chúng ta đã cập nhật xong danh sách messages, tôi sẽ in danh sách này ra chỉ để chắc chắn mình đang làm đúng mọi thứ. Vậy là bây giờ chúng ta đã có toàn bộ lịch sử hội thoại ở đây: yêu cầu ban đầu của người dùng, yêu cầu sử dụng công cụ từ phía Claude, và bây giờ là user message mới được nối thêm vào với tool result block bên trong. Việc cuối cùng bạn cần làm là lấy danh sách messages này và gửi nó

**[07:08]** trở lại cho Claude. Tôi sẽ thêm một code cell khác ở phía dưới cùng đây, và một lần nữa gọi hàm tạo message của Claude (`messages.create`) với `model`, `max_tokens` và danh sách `messages`. Lưu ý rằng mỗi khi gửi một yêu cầu tiếp theo (follow-up request) có chứa tool use, chúng ta cũng cần gửi kèm tool schema ban đầu. Dù có thể ở bước này chúng ta sẽ không gọi thêm công cụ nào nữa, chúng ta vẫn phải cho Claude biết về sự tồn tại của công cụ này vì nó đang được tham chiếu bên trong cả tool use block lẫn tool result block ngay tại đây. Vì vậy, hãy đảm bảo vẫn truyền vào danh sách `tools`, tức là danh sách chứa `get current date time schema`. Vậy là xong, giờ hãy chạy cell này và chúng ta sẽ thấy phản hồi cuối cùng từ Claude. Đây rồi, phản hồi cuối cùng của chúng ta đã hiện ra: một text block thông báo thời gian hiện tại là 15:04.

**[08:01]** Vậy là chúng ta đã thực hiện thành công một tool call và đi trọn vẹn cả quy trình. Hãy cùng ôn lại thật nhanh nhé. Mọi thứ bắt đầu từ việc chúng ta viết một hàm công cụ (tool function), sau đó viết một tool schema để mô tả hàm đó. Mục đích của tool schema là giúp Claude hiểu được những công cụ nào đang sẵn có và cách để gọi chúng. Từ bước đó trở đi, chúng ta phải gửi kèm tool schema này trong mọi yêu cầu mà mình tạo ra — đó là lý do tôi hiển thị nó ngay tại đây và cả ở dưới đây nữa. Khi Claude phản hồi lại, nó trả về một assistant message gồm hai block riêng biệt bên trong: một text block ngay tại đây và một tool use block ở đây. Text block dùng để hiển thị cho người dùng, giúp họ hiểu chuyện gì đang diễn ra. Còn tool use block chứa thông tin về công cụ mà Claude muốn gọi, bao gồm tên công cụ cùng các đối số đầu vào cho công cụ đó. Sau đó, trên server của mình, chúng ta thực thi hàm công cụ rồi gửi một yêu cầu tiếp theo trở lại cho Claude. Yêu cầu tiếp theo này bao gồm toàn bộ lịch sử hội thoại cùng với danh sách các tool schema. Message cuối cùng trong yêu cầu là một user message có chứa tool result block. Tool

**[09:04]** result block được dùng để thông báo cho Claude về kết quả sau khi chạy một hàm công cụ nào đó. Bên trong block này, chúng ta đã đưa vào thời gian hiện tại — chính là thông tin mà Claude đang thực sự yêu cầu. Sau đó, Claude gửi lại cho chúng ta kết quả cuối cùng, chỉ là một assistant message với duy nhất một text block, và nó đã sử dụng dữ liệu đầu vào mà chúng ta cung cấp thông qua tool result block này.
