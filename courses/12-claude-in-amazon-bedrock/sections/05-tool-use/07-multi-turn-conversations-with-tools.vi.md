# 5.7 — Hội thoại nhiều lượt với tool

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276759
- **Bản tiếng Anh gốc:** [`07-multi-turn-conversations-with-tools.en.md`](./07-multi-turn-conversations-with-tools.en.md)

---

Việc xây dựng các cuộc hội thoại nhiều lượt (multi-turn) có tích hợp tool use đòi hỏi bạn phải xử lý được nhiều kiểu phản hồi khác nhau từ Claude. Khi Claude trả lời, mô hình có thể cần sử dụng một tool hoặc có thể đưa ra câu trả lời trực tiếp. Code của bạn cần xử lý mượt mà cả hai trường hợp này.

## Vấn đề khi tích hợp tool một cách đơn giản

Nếu bạn cứ mặc định thêm kết quả của tool vào mọi cuộc hội thoại, bạn sẽ gặp rắc rối. Khi Claude trả lời một câu hỏi đơn giản như "1+1 bằng mấy?", mô hình không cần dùng bất kỳ tool nào. Nhưng nếu code của bạn lúc nào cũng cố xử lý kết quả tool, bạn sẽ vô tình thêm các tin nhắn rỗng vào lịch sử hội thoại.

Giải pháp là kiểm tra trường `stop_reason` đi kèm trong mỗi phản hồi của Claude. Trường này cho bạn biết lý do Claude dừng sinh nội dung — là do mô hình đã hoàn thành câu trả lời một cách tự nhiên hay vì nó muốn sử dụng một tool.

## Các lý do dừng (Stop Reasons)

Claude có thể dừng vì một số lý do sau:

- `"tool_use"` - Mô hình muốn gọi một tool

- `"end_turn"` - Mô hình đã sinh xong phản hồi

- `"max_tokens"` - Đã chạm giới hạn token đầu ra

- `"stop_sequence"` - Gặp chuỗi dừng (stop sequence) mà bạn đã cung cấp

## Cải thiện hàm chat

Trước tiên, hãy cập nhật hàm chat để trả về nhiều thông tin hơn. Thay vì chỉ trả về riêng lẻ phần văn bản và các parts, hãy trả về một dictionary chứa đầy đủ mọi thứ bạn cần:

```
def chat(messages, tools=None, system=None, **kwargs):
# ... existing code ...

return {
"parts": parts,
"stop_reason": response["stopReason"],
"text": "\n".join([p["text"] for p in parts if "text" in p])
}
```

Cách tiếp cận này trích xuất toàn bộ nội dung văn bản từ các phần của phản hồi, giúp xử lý chắc chắn hơn so với việc mặc định phần đầu tiên luôn là văn bản.

## Xây dựng vòng lặp hội thoại

Tạo một hàm xử lý toàn bộ luồng hội thoại:

```
def run_conversation(messages):
while True:
result = chat(messages, tools=[get_current_datetime_schema])

add_assistant_message(messages, result["parts"])
print(result["text"])

if result["stop_reason"] != "tool_use":
break

tool_result_parts = run_tools(result["parts"])
add_user_message(messages, tool_result_parts)

return messages
```

Vòng lặp này tiếp tục chạy cho đến khi Claude dừng vì một lý do khác ngoài tool use. Ở mỗi lần lặp, hàm sẽ:

- Gửi danh sách tin nhắn hiện tại tới Claude

- Thêm phản hồi của Claude vào lịch sử tin nhắn

- Kiểm tra xem Claude có muốn sử dụng tool hay không

- Nếu có, chạy các tool và thêm kết quả trở lại cuộc hội thoại

- Nếu không, thoát khỏi vòng lặp

## Kiểm thử phần triển khai

Cách làm này xử lý tốt cả những câu hỏi cần dùng tool lẫn những câu hỏi đơn giản:

```
# Tool-requiring question
messages = []
add_user_message(messages, "What time is it?")
run_conversation(messages)

# Simple question
messages = []
add_user_message(messages, "What is 1+1?")
run_conversation(messages)
```

Với các câu hỏi về thời gian, Claude sẽ sử dụng tool datetime. Còn với các câu hỏi toán học, mô hình sẽ trả lời trực tiếp mà không thực hiện bất kỳ tool call nào. Vòng lặp hội thoại sẽ tự động thích ứng dựa trên stop reason của Claude.

Mẫu thiết kế này mở rộng rất tốt khi bạn bổ sung thêm nhiều tool — cùng một vòng lặp đó có thể xử lý mọi tổ hợp giữa tool use và phản hồi trực tiếp, giúp hệ thống AI hội thoại của bạn ổn định và tự nhiên hơn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Tiếp theo, tôi muốn hướng dẫn bạn cách duy trì một cuộc hội thoại kéo dài nhiều lượt có tích hợp tool use. Bạn sẽ thấy tôi đã thu gọn cell chứa phần triển khai `run_tools` để màn hình dễ theo dõi hơn một chút. Như chúng ta đã thấy ở cuối video trước, hiện tại mọi thứ đều hoạt động ổn thỏa, nhưng hãy để ý điều gì xảy ra nếu tôi thay đổi câu truy vấn ban đầu ngay tại đây, ví dụ chuyển sang hỏi "1 cộng 1 bằng mấy?". Khi chạy thử, tôi nhận được phản hồi rất nhanh. Sau đó tôi thêm kết quả chạy tool vào messages rồi in messages ra, hãy xem chuyện gì xảy ra. Trong tình huống này, chúng ta nhận được phản hồi từ assistant mà không hề có bất kỳ yêu cầu tool use nào. Thế là chúng ta đã vô tình chèn thêm một tin nhắn hoàn toàn trống rỗng ngay tại đây.

**[00:43]** Để duy trì được một cuộc hội thoại dài có sử dụng tool, điều chúng ta thực sự nên làm là kiểm tra stop reason đi kèm trong response. Hãy nhớ rằng bất cứ khi nào nhận được phản hồi từ Claude, phản hồi đó luôn có một stop reason, và chúng ta nên dựa vào giá trị này để quyết định xem có cần xử lý yêu cầu tool use nào hay không. Vậy nên hãy cùng refactor lại một chút ngay trong notebook này. Trước hết, tôi sẽ dọn dẹp code một chút: tìm đoạn hội thoại ví dụ ở đây và xóa cell đó đi, rồi xóa luôn cell ví dụ này và cell này nữa.

**[01:19]** Tiếp theo, tôi sẽ kéo lên trên cùng nơi chúng ta định nghĩa các hàm hỗ trợ, trong đó có hàm chat. Trước đó chúng ta đã refactor nhẹ để hàm này luôn trả về text và parts, nhưng giờ tôi muốn trả về thêm cả stop reason. Tất nhiên ta có thể thêm một phần tử nữa vào kiểu trả về nhiều giá trị ngay đây, kiểu như thêm stop reason vào, nhưng làm vậy sẽ bắt đầu hơi khó thao tác. Vì thế tôi sẽ thay đổi cấu trúc trả về của hàm chat một chút. Đầu tiên, tôi xóa text ở chỗ đó đi, vẫn giữ lại parts, và bây giờ tôi sẽ trả về một dictionary có chứa danh sách parts.

**[02:00]** Tôi sẽ trả về thêm stop reason lấy từ `response.stopReason` với chữ R viết hoa, và tôi vẫn trả về text đồng thời nhân tiện sửa lại phần xử lý text một chút. Bạn thấy đấy, trước đây chúng ta luôn cố truy cập vào phần tử đầu tiên của tin nhắn và mặc định rằng nó luôn là một phần tử văn bản. Điều đó không phải lúc nào cũng đúng. Để khắc phục, tôi sẽ duyệt qua danh sách parts, tìm tất cả các phần chứa văn bản rồi ghép toàn bộ lại với nhau. Cụ thể là dùng ký tự xuống dòng để join trên một comprehension lấy text của từng phần tử trong parts nếu có text trong đó như thế này.

**[02:42]** Được rồi, giờ chúng ta đã có danh sách parts, có text và có stop reason. Thực ra đến đây ta có thể trả về luôn toàn bộ đối tượng response, nhưng việc tiền xử lý như thế này giúp mọi thứ gọn gàng hơn hẳn. Giờ tôi chạy lại cell đó, rồi để tôi cho bạn xem cách chúng ta dùng hàm chat vừa cải tiến này. Tôi sẽ thêm một khối code mới ở bên dưới, và bên trong đó chúng ta sẽ viết một hàm mới để xử lý hội thoại nhiều lượt có liên quan đến tool use. Tôi đặt tên hàm mới là run conversation. Hàm này nhận vào một danh sách messages, bên trong tôi dùng vòng lặp while True, và gán result bằng kết quả gọi hàm chat với danh sách messages cùng danh sách các tool của tôi.

**[03:31]** Hiện tại chúng ta mới chỉ có một tool schema duy nhất là schema lấy ngày giờ hiện tại. Sau đó tôi sẽ thêm tin nhắn của assistant vào messages với parts từ kết quả. Đây chính là bước chúng ta gom toàn bộ các phần tool use và cả các phần văn bản nếu có để lưu vào lịch sử tin nhắn dưới dạng tin nhắn của assistant. Tiếp theo, tôi in ra phần text nhận được từ kết quả để tiện theo dõi diễn biến cuộc hội thoại. Nếu stop reason của kết quả khác tool use, tôi sẽ break để thoát khỏi vòng lặp while.

**[04:14]** Nói cách khác, nếu mô hình không yêu cầu gọi tool, điều đó có nghĩa là cuộc hội thoại đã dừng vì một lý do khác và chúng ta không cần tiếp tục chạy trong vòng lặp while này nữa. Ngược lại, nếu vòng lặp vẫn tiếp tục, tức là mô hình đang cần chạy một số tool. Vì vậy tôi sẽ lấy các phần kết quả của tool bằng cách gọi run tools, truyền các parts đó vào, rồi thêm kết quả này vào messages như một tin nhắn từ phía user. Chỉ vậy thôi. Từ giờ mỗi khi chạy hàm này, ta chỉ cần truyền vào một danh sách messages và sẽ nhận lại được kết quả.

**[04:50]** Nếu có nhu cầu gọi tool nào, hàm sẽ thực thi và tiếp tục quay lại trong vòng lặp while cho đến khi nhận được một phản hồi cuối cùng không còn yêu cầu tool use nữa. Ở cuối hàm, bên ngoài vòng lặp while, tôi sẽ return messages. Giờ tôi chạy cell này và cùng kiểm thử ở bên dưới. À nhầm, trước hết mình cần tạo danh sách messages đã. Tôi sẽ thêm một tin nhắn của user với nội dung "Bây giờ là mấy giờ?" rồi gọi run conversation với danh sách messages đó.

**[05:32]** Giờ hãy chạy thử để xem hoạt động ra sao nhé, chúng ta sẽ thấy cuộc hội thoại diễn tiến từng bước khi Claude xử lý yêu cầu. Rồi, kết quả đây: đầu tiên mô hình trả lời là "Tôi có thể giúp bạn xem giờ hiện tại, để tôi dùng tool kiểm tra giúp bạn". Sau đó tôi nhận được thời gian hiện tại, và bên dưới là toàn bộ log tin nhắn — bạn hoàn toàn có thể rà soát lại để kiểm chứng thứ tự các tin nhắn đã chuẩn xác chưa. Chúng ta có tin nhắn ban đầu của user, tiếp theo là yêu cầu tool use, rồi kết quả tool được gửi ngược lại cho Claude, và cuối cùng là một tin nhắn từ assistant không yêu cầu thêm tool nào nữa. Điểm hay của cách tiếp cận này là nó cũng hỗ trợ cực kỳ mượt mà những câu hỏi không hề cần dùng đến tool.

**[06:12]** Chẳng hạn nếu tôi hỏi "1 cộng 1 bằng mấy?", gần như ngay lập tức chúng ta sẽ nhận được câu trả lời, và đúng như thế thật. Tuyệt vời! Việc cuối cùng chúng ta cần làm để hoàn thiện phần này là bổ sung thêm nhiều tool, bởi hiện tại mới chỉ có một tool lấy giờ hiện tại thì chưa thực sự hữu ích lắm — chúng ta sẽ thêm nốt những mảnh ghép cuối cùng đó ngay sau đây.
