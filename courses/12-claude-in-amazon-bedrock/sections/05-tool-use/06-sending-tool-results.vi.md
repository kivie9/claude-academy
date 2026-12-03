# 5.6 — Gửi kết quả tool

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276760
- **Bản tiếng Anh gốc:** [`06-sending-tool-results.en.md`](./06-sending-tool-results.en.md)

---

Giờ đây chúng ta đã đến bước cuối cùng trong quy trình tool use. Sau khi chạy các tool và nhận được kết quả, bạn cần gửi toàn bộ thông tin đó lại cho Claude để mô hình có thể đưa ra phản hồi hoàn chỉnh cho người dùng.

Quy trình này rất đơn giản: lấy toàn bộ các phần tool result đã tạo, đóng gói chúng vào một user message, rồi gửi lại toàn bộ lịch sử hội thoại cho Claude cùng với các tool schema ban đầu.

## Thêm Assistant Message

Trước tiên, bạn cần đảm bảo lịch sử hội thoại đã đầy đủ. Sau phản hồi ban đầu của Claude kèm yêu cầu tool use, hãy thêm phản hồi đó vào lịch sử tin nhắn bằng `add_assistant_message()`.

Việc này đảm bảo luồng hội thoại được đầy đủ: câu hỏi của người dùng → yêu cầu tool từ assistant → kết quả tool → phản hồi cuối cùng của assistant.

## Chạy Tool và Tạo Tool Result

Hàm `run_tools()` sẽ xử lý tất cả các yêu cầu tool use từ phản hồi của Claude và tạo ra các phần tool result đúng định dạng. Mỗi tool result bao gồm:

- Tool use ID (khớp với yêu cầu ban đầu)

- Kết quả đầu ra thực tế sau khi chạy tool

- Trạng thái cho biết thành công hay lỗi

Hàm này xử lý trơn tru cả trường hợp chạy tool thành công lẫn khi xảy ra lỗi, đóng gói mọi thứ theo đúng cấu trúc JSON mà Claude mong đợi.

## Thêm Tool Result vào Cuộc hội thoại

Khi đã có các tool result, bạn thêm chúng vào cuộc hội thoại bằng `add_user_message()`:

```
add_user_message(messages, run_tools(parts))
```

Thao tác này tạo ra một user message chứa toàn bộ các phần tool result. Lúc này, cuộc hội thoại đã có đầy đủ các lượt trao đổi cần thiết để Claude đưa ra phản hồi cuối cùng.

## Lần gọi cuối tới Claude

Bước cuối cùng là gửi toàn bộ dữ liệu lại cho Claude. Bước này đòi hỏi hai thành phần quan trọng:

- Toàn bộ lịch sử tin nhắn (user → assistant → user)

- Các tool schema ban đầu

```
text, parts = chat(messages, tools=[get_current_datetime_schema])
```

Việc truyền kèm các tool schema là cực kỳ quan trọng. Nếu thiếu chúng, Claude sẽ bị bối rối trước các tham chiếu tool trong lịch sử hội thoại và không hiểu `get_current_datetime` thực sự làm gì.

## Thành công

Khi mọi thứ hoạt động chính xác, Claude sẽ nhận được các tool result và có thể đưa ra phản hồi đầy đủ, có căn cứ. Trong ví dụ này, Claude đã lấy được thời gian hiện tại và trình bày lại thành một câu trả lời tự nhiên: "The current date and time is 2025-04-03, 12:54:00."

Điều này chứng tỏ việc tích hợp tool đã hoạt động đúng cách. Dù Claude biết ngày hiện tại, mô hình không có quyền truy cập thông tin thời gian thực như giờ chính xác ngay lúc đó — và đó chính xác là dữ liệu mà tool của bạn đã cung cấp.

Chu trình tool use hoàn chỉnh giờ đã vận hành trơn tru: Claude yêu cầu một tool, bạn thực thi nó, trả về kết quả, và Claude kết hợp thông tin đó vào phản hồi cuối cùng gửi cho người dùng.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta cùng chuyển sang bước cuối cùng nhé. Mình sẽ lấy danh sách các phần tool result vừa tạo, đưa tất cả vào một user message, rồi gửi toàn bộ lịch sử hội thoại đó cho Claude. Giờ hãy quay lại notebook và kiểm tra nhanh phần này. Trước hết, mình sẽ cuộn lên ô code ngay phía trên. Ở đây, chúng ta đã gọi hàm chat và nhận về danh sách các part, nhưng thực tế lại chưa hề thêm chúng vào lịch sử tin nhắn. Nói cách khác, hiện tại phần hội thoại này chưa nằm trong danh sách messages của chúng ta. Mình sẽ sửa nhanh chỗ này bằng cách thêm một lệnh add assistant message và truyền vào danh sách các part đó.

**[00:41]** Sau đó mình sẽ chạy lại ô code đó. Rồi, tiếp theo mình kéo xuống dưới. Trong ô code mà chúng ta vừa thao tác lúc nãy, có một lời gọi tới run tools. Thật ra để nguyên cũng không sao, nhưng mình chỉ thêm nó vào để debug thôi. Vì vậy mình sẽ xóa lời gọi đó đi cho code gọn gàng hơn. Tiếp theo ở bên dưới, mình sẽ kiểm tra lại messages để xác nhận rằng đúng là đã có user message ban đầu cùng với phản hồi tiếp theo của assistant chứa yêu cầu tool use. Nó nằm ngay đây rồi. Như vậy là ổn rồi đấy. Bước tiếp theo, mình sẽ thêm một ô code mới và gọi add user message.

**[01:21]** Và vào danh sách messages, mình sẽ truyền kết quả của run tools với toàn bộ các part nhận được từ phản hồi ban đầu. Đây chính là bước thực thi tất cả các tool riêng lẻ đó. Nó sẽ tạo ra danh sách các phần tool result, và chúng ta sẽ đưa hết vào lịch sử hội thoại bên trong một user message. Một lần nữa, mình sẽ chạy ô code này và in ra messages. Giờ thì bạn có thể thấy chúng ta đã có đầy đủ user, assistant và user. Bên trong assistant là các yêu cầu tool use, còn bên trong user message là các phản hồi tool result. Vậy việc cuối cùng chúng ta cần làm chỉ là lấy danh sách messages này và gửi toàn bộ cho Claude.

**[02:01]** Mình sẽ thêm một ô code nữa ở dưới đây. Mình sẽ lấy text và parts bằng cách gọi chat với messages. Và khi thực hiện lượt gọi tiếp theo này, chúng ta bắt buộc phải truyền kèm toàn bộ các tool schema ban đầu nữa. Nếu không có các tool schema đó, Claude sẽ bị bối rối và kiểu như: khoan đã, tôi vừa thử gọi một tool tên là getCurrentDateTime, nhưng định nghĩa thực sự của nó đâu rồi? Vì vậy, chúng ta cần đảm bảo truyền lại đúng danh sách schema đó — chính là đoạn này đây. Mình sẽ sao chép nó và đảm bảo đã thêm vào đầy đủ. Cuối cùng, mình sẽ in text ra, chạy ô code này và xem kết quả nhận được là gì.

**[02:44]** Và tuyệt vời, nó đã hoạt động rồi! Mình đã in ra được ngày và giờ hiện tại. Như chúng ta đã nói ngay từ đầu chuỗi video này, Claude vốn đã biết ngày hiện tại rồi, nhưng không biết giờ hiện tại. Và đây chính là bằng chứng cho thấy tool của chúng ta đang hoạt động hoàn toàn chính xác. Chúng ta chắc chắn 100% đã lấy được thông tin giờ đưa vào câu trả lời.
