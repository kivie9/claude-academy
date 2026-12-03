# 6.5 — Xử lý message block

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287757
- **Bản tiếng Anh gốc:** [`05-handling-message-blocks.en.md`](./05-handling-message-blocks.en.md)

---

00:00

05:44

Khi làm việc với tính năng tool của Claude, bạn sẽ gặp một dạng cấu trúc phản hồi mới, khác với các phản hồi văn bản đơn giản trước đây. Thay vì chỉ trả về một text block duy nhất, giờ đây Claude có thể trả về các multi-block message (tin nhắn nhiều block) chứa cả văn bản lẫn thông tin sử dụng tool.

## Thực hiện các API call có bật tool

Để cho phép Claude sử dụng tool, bạn cần truyền thêm tham số `tools` vào lời gọi API. Dưới đây là cách cấu trúc request:

```
messages = []
messages.append({
"role": "user",
"content": "What is the exact time, formatted as HH:MM:SS?"
})

response = client.messages.create(
model=model,
max_tokens=1000,
messages=messages,
tools=[get_current_datetime_schema],
)
```

Tham số `tools` nhận vào một danh sách các JSON schema mô tả những hàm có sẵn mà Claude có thể gọi.

## Hiểu về các multi-block message

Khi Claude quyết định sử dụng một tool, nó sẽ trả về một assistant message với nhiều block trong danh sách content. Đây là một thay đổi đáng kể so với các phản hồi chỉ có văn bản đơn thuần mà bạn đã làm việc trước đây.

Một multi-block message thường bao gồm:

- Text Block - Đoạn văn bản dễ đọc dành cho người dùng, giải thích Claude đang làm gì (chẳng hạn như "Tôi có thể giúp bạn xem thời gian hiện tại. Hãy để tôi tìm thông tin đó cho bạn")

- ToolUse Block - Chỉ dẫn cho mã nguồn của bạn về việc cần gọi tool nào và sử dụng các tham số gì

ToolUse block bao gồm:

- Một ID để theo dõi tool call

- Tên hàm cần gọi (chẳng hạn như "get_current_datetimarameters được định dạng dưới dạng dictionary

- Giá trị chỉ định loại là "tool_use"

## Quản lý lịch sử hội thoại với Multi-Block Message

Hãy nhớ rằng Claude không tự lưu lịch sử hội thoại — bạn cần tự quản lý phần này. Khi làm việc với các phản hồi sử dụng tool, bạn phải giữ nguyên toàn bộ cấu trúc content, bao gồm tất cả các block.

Dưới đây là cách nối (append) một assistant message có nhiều block vào lịch sử hội thoại đúng cách:

```
messages.append({
"role": "assistant",
"content": response.content
})
```

Cách làm này giữ lại cả text block lẫn tool use block — điều rất quan trọng để duy trì ngữ cảnh hội thoại khi bạn thực hiện các lời gọi API tiếp theo.

## Luồng sử dụng tool hoàn chỉnh

Quy trình sử dụng tool diễn ra theo các bước sau:

- Gửi user message kèm theo tool schema tới Claude

- Nhận assistant message chứa text block và tool use block

- Trích xuất thông tin tool và thực thi hàm tương ứng

- Gửi kết quả của tool trở lại cho Claude cùng với toàn bộ lịch sử hội thoại

- Nhận phản hồi cuối cùng từ Claude

Mỗi bước đều đòi hỏi xử lý cẩn thận cấu trúc tin nhắn để đảm bảo Claude có đầy đủ ngữ cảnh cần thiết nhằm đưa ra câu trả lời chính xác.

## Cập nhật các hàm trợ giúp (Helper Function)

Nếu bạn đang sử dụng các hàm trợ giúp như `add_user_message()` và `add_assistant_message()`, bạn sẽ cần cập nhật chúng để xử lý nội dung nhiều block. Phiên bản hiện tại có thể chỉ hỗ trợ một text block đơn lẻ, nhưng giờ đây chúng cần đáp ứng được cấu trúc content phức tạp hơn có chứa cả các tool use block.

Việc xử lý multi-block message này là yếu tố thiết yếu để xây dựng các ứng dụng ổn định, có thể tích hợp mượt mà khả năng dùng tool của Claude mà vẫn duy trì đúng luồng hội thoại.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sang bước ba, chúng ta sẽ gọi Claude kèm theo JSON schema này và một user message. Từ server của mình, chúng ta sẽ gửi một request tới Claude giống như trước đây, nhưng lần này sẽ đính kèm thêm tool schema này. Điều này giúp Claude hiểu rằng nó có sẵn một tool để sử dụng. Hãy quay lại notebook và thử tự tay tạo request này mà không dùng bất kỳ hàm trợ giúp nào mà chúng ta đã viết trước đó, chẳng hạn như hàm chat. Được rồi, quay lại đây, tôi sẽ kéo xuống và tạo một cell mới. Tôi sẽ khởi tạo một danh sách messages rỗng. Tôi sẽ tự thêm (append) vào đó một tin nhắn mới với role là user và nội dung là câu hỏi về thời gian chính xác được định dạng theo giờ, phút, giây. Tiếp theo bên dưới, tôi sẽ gọi hàm client.messages.create. Để nhận response từ client.messages.create, tôi sẽ chỉ định model, max tokens, danh sách messages, và giờ chúng ta cũng muốn truyền thêm

**[01:04]** JSON schema này để báo cho Claude biết nó có sẵn một tool để dùng. Để làm vậy, chúng ta sẽ truyền thêm tham số từ khóa tools. Tham số này là một danh sách chứa tất cả các đặc tả JSON schema khác nhau mà chúng ta đã tạo. Tại thời điểm này, chúng ta mới chỉ tạo một schema duy nhất tên là Get Current Daytime Schema. Vậy nên ta sẽ lấy nó và đặt vào ngay đây. Sau đó, tôi sẽ in response ra ở dòng cuối cùng, rồi cùng chạy thử xem chuyện gì xảy ra nhé. Chúng ta sẽ nhận lại được một response message có cấu trúc hơi khác so với những gì từng thấy trước đây. Tất cả những tin nhắn trước đây chúng ta nhận được đều có trường content là một danh sách và bên trong chỉ có một text block. Như tôi đã đề cập nhiều lần trước đó, bên trong text block chính là phần văn bản mà ta thực sự muốn hiển thị cho người dùng. Nhưng giờ đây khi sử dụng tool, danh sách content này sẽ hơi khác một chút. Bạn có thể nhận thấy bên trong danh sách content có một block thứ hai gọi là tool use block. Đây là toàn bộ cấu trúc đó. Để tôi cho bạn xem một sơ đồ minh họa để phần này thật sự rõ ràng nhé.

**[02:03]** Được rồi, đây là lần đầu tiên chúng ta làm việc với một multi-block message. Hãy nhớ rằng một tin nhắn có thể là assistant message hoặc user message. Thông thường chúng ta sẽ có một đoạn văn bản được lưu bên trong tin nhắn, và đó là những gì ta vẫn luôn thấy trước đây. Nhưng ngoài văn bản thuần túy, còn có những loại dữ liệu khác có thể được lưu bên trong một tin nhắn. Khi Claude quyết định sử dụng một tool, nó rất thường gửi trả về một assistant message chứa cả text block lẫn tool use block. Text block dùng để lưu đoạn văn bản hiển thị cho người dùng, giúp họ hiểu chuyện gì đang diễn ra. Trong trường hợp này, text block có thể chứa nội dung như: "Tôi có thể giúp bạn tìm thời gian hiện tại. Hãy để tôi tìm thông tin đó cho bạn." Và bên cạnh text block này là tool use block.

**[02:45]** Tool use block này là dấu hiệu cho bạn và tôi — với tư cách là lập trình viên — biết rằng Claude muốn sử dụng một tool. Tool use block sẽ liệt kê tên của hàm tool mà nó muốn gọi. Trong trường hợp này, Claude muốn gọi hàm Get Current Daytime mà chúng ta đã viết. Ngoài ra, nó cũng cung cấp các đầu vào, hay nói cách khác là các đối số (argument) mà chúng ta cần truyền vào hàm đó. Vì vậy, bước tiếp theo trong toàn bộ quy trình này là tìm đúng tool và thực thi nó. Nhưng trước đó, có một điểm rất quan trọng mà chúng ta cần xử lý liên quan đến việc danh sách content có nhiều block bên trong. Đây là một lời nhắc nhanh dành cho bạn: tại thời điểm này, chúng ta đã gửi một request từ server tới Claude, trong request đó có một user message duy nhất kèm theo một tool schema. Chúng ta đã nhận được phản hồi trả về, và bên trong phản hồi này là assistant message với hai block riêng biệt trong danh sách content: một text block và một tool use block. Bây giờ, có một điều tôi muốn nhắc lại về Claude: hãy nhớ rằng Claude không lưu trữ bất kỳ lịch sử tin nhắn hay thông tin nào về cuộc hội thoại bạn đang thực hiện.

**[03:46]** Nếu bạn muốn duy trì cuộc hội thoại hoặc lịch sử trao đổi với Claude, bạn phải tự quản lý việc đó. Điều này có nghĩa là sau khi lấy tool use block và gọi hàm thực tế, cuối cùng chúng ta cần gửi phản hồi lại cho Claude. Và khi làm vậy, đây là phần cốt lõi: chúng ta phải đảm bảo gửi kèm toàn bộ lịch sử hội thoại giống như cách vẫn làm xuyên suốt khóa học. Chúng ta đã biết cách thực hiện điều này rồi. Điểm khác biệt duy nhất lần này là chúng ta cần xử lý đúng các tin nhắn có thể chứa nhiều block bên trong. Hãy để tôi chỉ cho bạn cách làm thủ công trước. Sau đó một chút trong phần này, chúng ta sẽ quay lại các hàm trợ giúp — cụ thể là add_user_message và add_assistant_message — để cập nhật sao cho chúng hỗ trợ các tin nhắn có nhiều block bên trong, vì hiện tại chúng mới chỉ hỗ trợ một text block đơn lẻ. Được rồi, để quản lý các tin nhắn này, tôi sẽ quay xuống code cell cuối cùng nơi chúng ta đang nhận response. Tôi sẽ lấy response đó và đảm bảo nối (append) một assistant message mới vào danh sách messages. Vậy nên tôi sẽ xóa phần in response ở đó đi và viết messages

**[04:49]** .append. Mình sẽ thêm một role mới là assistant. Sau đó, phần content sẽ chính là danh sách các content block từ response mà chúng ta vừa nhận lại. Vì vậy, tất cả những gì chúng ta cần làm là đưa response.content vào. Xong rồi đấy. Giờ nếu mình in messages ra và chạy lại cell, chúng ta sẽ thấy kết quả có phần user. Đó chính là tin nhắn ban đầu của chúng ta ngay tại đây. Giờ chúng ta đã có tin nhắn assistant. Và bên trong đó có một text block cùng với tool use block. Như vậy, giờ đây chúng ta đang xây dựng lịch sử hội thoại theo thời gian một cách chính xác bằng việc đưa vào tất cả các block khác nhau từ mọi tin nhắn đang thu thập được. Một lần nữa, mình chỉ muốn nhắc bạn rằng cuối cùng chúng ta sẽ vẫn phải quay lại hai hàm hỗ trợ add user message và add assistant message để cập nhật chúng, giúp xử lý được nhiều block như thế này.
