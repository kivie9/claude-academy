# 7.6 — Các quy tắc của prompt caching

- **Khóa học:** Claude với Amazon Bedrock · **Chương 7:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276785
- **Bản tiếng Anh gốc:** [`06-rules-of-prompt-caching.en.md`](./06-rules-of-prompt-caching.en.md)

---

Prompt caching trong Claude hoạt động bằng cách lưu lại kết quả tính toán đã thực hiện trên các tin nhắn để tái sử dụng cho những request tiếp theo. Điều này giúp các request sau đó vừa tiết kiệm chi phí hơn vừa thực thi nhanh hơn, nhưng chỉ có tác dụng khi bạn gửi lặp lại cùng một nội dung.

Quy trình này diễn ra theo mô hình hai giai đoạn: request ban đầu sẽ ghi dữ liệu vào cache, còn các request tiếp theo có thể đọc từ cache đó. Cache chỉ tồn tại trong 5 phút, vì vậy tính năng này hữu ích nhất khi bạn gửi lặp lại cùng một nội dung trong một khoảng thời gian ngắn.

## Các Cache Point

Prompt caching không được bật tự động — bạn cần tự thêm các thành phần tin nhắn dạng cache point (điểm lưu cache) để kiểm soát phần nội dung nào được cache. Cache point cho Claude biết cần lưu vào cache toàn bộ kết quả xử lý của mọi nội dung đứng trước điểm đó trong tin nhắn của bạn.

Dưới đây là cách bạn thêm một cache point vào tin nhắn của user:

```
user_message = {
  "role": "user",
  "content": [
    {"text": ""},
    {"cachePoint": {"type": "default"}}
  ]
}
```

Quy tắc cốt lõi là kết quả xử lý của mọi nội dung đứng trước cache point sẽ được lưu vào cache, còn bất kỳ nội dung nào đứng sau cache point sẽ không được lưu.

## Cách hoạt động của Cache Point

Khi bạn gửi một request ban đầu có chứa cache point, Claude sẽ xử lý toàn bộ nội dung và lưu lại kết quả xử lý tính đến cache point đó. Ở các request tiếp theo, nếu nội dung trước cache point hoàn toàn giống nhau, Claude sẽ đọc kết quả đã xử lý trước đó từ cache thay vì xử lý lại từ đầu.

Cache chỉ được sử dụng khi nội dung trước cache point giống hệt hoàn toàn. Ngay cả những thay đổi nhỏ như thêm "Please" vào đầu prompt cũng sẽ khiến cache không thể sử dụng được, buộc Claude phải xử lý lại mọi thứ từ đầu.

## Caching xuyên suốt nhiều tin nhắn

Cache point có thể bao phủ nhiều tin nhắn và thậm chí bao gồm cả các tin nhắn của assistant. Điều này có nghĩa là bạn có thể cache toàn bộ lịch sử hội thoại tính đến một điểm nhất định.

Ví dụ, bạn có thể có một cuộc hội thoại gồm một tin nhắn của user, phản hồi của assistant và một tin nhắn khác của user, với một cache point đặt ở cuối. Toàn bộ kết quả xử lý cho cả chuỗi hội thoại đó sẽ được lưu vào cache và có thể tái sử dụng.

## Độ dài nội dung tối thiểu

Nội dung phải dài tối thiểu 1024 token mới có thể được cache. Đây là tổng số token của tất cả tin nhắn và các thành phần trước cache point mà bạn muốn lưu vào cache.

Một tin nhắn đơn giản như "Hi there!" sẽ không đạt mức tối thiểu 1024 token, nên sẽ không có gì được cache. Nhưng nếu bạn lặp lại "Hi there!" 500 lần, độ dài sẽ vượt quá 1024 token và đủ điều kiện để cache.

## Vị trí đặt Cache Point

Cache point không chỉ giới hạn trong tin nhắn của user. Bạn có thể thêm chúng vào system prompt và các định nghĩa tool — thực tế đây mới là những trường hợp phổ biến nhất để áp dụng caching.

Đối với định nghĩa tool:

```
tools = [
  {"toolSpec": add_duration_to_datetime_schema},
  {"toolSpec": get_current_datetime_schema},
  {"cachePoint": {"type": "default"}}
]
```

Đối với system prompt:

```
system = [
  {"text": "You are a senior software..."},
  {"cachePoint": {"type": "default"}}
]
```

Đây là những cơ hội caching mang lại nhiều giá trị nhất vì system prompt và danh sách tool hiếm khi thay đổi giữa các request, khiến chúng trở thành lựa chọn lý tưởng để cache.

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã nắm được phần lý thuyết, chúng ta sẽ tìm hiểu cách prompt caching hoạt động thực tế với Claude. Ý tưởng cốt lõi của prompt caching hoàn toàn giống với những gì chúng ta đã thảo luận ở video trước. Bạn gửi một request ban đầu đến Claude. Claude sẽ thực hiện xử lý trên tin nhắn ban đầu đó, rồi lưu toàn bộ kết quả xử lý vào một bộ nhớ cache tạm thời. Sau đó, nếu bạn gửi một request tiếp theo tại một thời điểm nào đó và vẫn gửi kèm chính xác cùng một tin nhắn y hệt như vậy, thay vì phải xử lý lại toàn bộ tin nhắn đó từ đầu, Claude sẽ tra cứu trong cache, tìm lại kết quả đã lưu sẵn và nạp lên dùng lại. Cần lưu ý rõ rằng phần kết quả đã lưu vào cache này không tồn tại mãi mãi.

**[00:38]** Nó chỉ được lưu trong đó 5 phút thôi. Bạn sẽ thấy prompt caching hữu ích nhất mỗi khi bạn gửi lặp đi lặp lại cùng một nội dung cho Claude hết lần này đến lần khác, vì đây thực chất là một quy trình gồm hai giai đoạn. Bạn phải gửi request ban đầu để ghi dữ liệu vào cache, và sau đó các request tiếp theo mới có thể tận dụng kết quả đã được xử lý trước đó. Để bật và kiểm soát prompt caching, bạn sẽ sử dụng một loại thành phần tin nhắn mới gọi là cache point. Mặc định, Claude không bật sẵn prompt caching. Bạn phải tự thêm loại thành phần mới này vào các tin nhắn của mình. Có thể bạn còn nhớ những loại thành phần khác mà chúng ta đã từng đề cập, như thành phần văn bản (text part), thành phần hình ảnh (image part), v.v. Vậy thì đây cũng chỉ là một loại thành phần tin nhắn nữa mà bạn cần nắm rõ.

**[01:23]** Khi bạn đưa một cache point vào bên trong tin nhắn, bạn đang báo cho Claude biết rằng bạn muốn lưu vào cache toàn bộ kết quả xử lý của tất cả phần văn bản tính đến điểm đó trong tin nhắn. Nghe mô tả suông thế này khá rối, nên như thường lệ, để mình minh họa nhanh cho bạn bằng một sơ đồ. Giả sử bạn gửi một request ban đầu tới Claude gồm một text part, tiếp theo là một cache point, rồi đến một text part khác. Như bình thường, vì đây là request đầu tiên nên Claude sẽ tốn công xử lý cả text part thứ nhất lẫn text part thứ hai. Chúng ta sẽ hình dung phần công việc đó bằng ô này và ô này. Vì bạn đặt cache point ở giữa hai phần này nên mọi thứ đứng trước cache point sẽ được lưu vào cache. Nói cách khác, phần xử lý ở đây sẽ được cache lại. Ngược lại, mọi thứ đứng sau cache point, tức là phần ở đây, sẽ không được lưu vào cache. Sau đó, nếu bạn gửi một request tiếp theo trong đó text part ban đầu giống hệt với nội dung bạn đã gửi trước đó...

**[02:21]** ...thì đây là chính xác text part đó nằm phía trên cache point. Thay vì cố xử lý lại đoạn văn bản đó lần nữa, Claude sẽ kiểm tra xem trong cache đã có sẵn dữ liệu lưu trữ chưa. Trong trường hợp này là có, nên nó sẽ tái sử dụng phần kết quả ngay tại đây. Claude sẽ không tìm trong cache xem các text part khác đã từng được xử lý hay chưa, vì tất cả chúng đều nằm sau cache point. Một điểm mấu chốt bạn cần hiểu ở đây là hệ thống caching chỉ hoạt động khi mọi thứ đứng trước cache point đều giống hệt nhau. Chẳng hạn trong ví dụ này, trước cache point có một text part ghi chính xác là hãy tóm tắt đoạn văn bản dài này và theo sau là nội dung văn bản cần tóm tắt.

**[02:59]** Nếu thay vào đó bạn gửi một request tiếp theo mà text part chỉ khác đi một chút, ví dụ thêm chữ "please" thành "please summarize this long text", thì text part này lúc này đã khác rồi. Vì vậy Claude sẽ không sử dụng kết quả đã cache mà nó tạo ra trước đó nữa. Thay vào đó, Claude sẽ bỏ qua cache và thực hiện phân tích mới hoặc xử lý lại toàn bộ từ đầu trên text part hoàn toàn mới mà nó chưa từng thấy này. Điều tiếp theo bạn cần nắm là cache point không bị giới hạn trong chỉ một tin nhắn đơn lẻ hay một text part duy nhất. Chúng có thể được dùng để lưu kết quả xử lý trên nhiều tin nhắn khác nhau, nhiều thành phần khác nhau, kể cả các tin nhắn của assistant. Ví dụ, nếu bạn gửi một request ban đầu như hình bạn thấy ở đây, với cache point đặt tận phía dưới cùng, Claude sẽ xử lý tất cả các text part trải dài qua toàn bộ các tin nhắn đứng trước đó. Chúng ta sẽ có các kết quả xử lý trung gian như thế này, và rồi Claude sẽ lưu toàn bộ phần đó vào cache.

**[03:52]** Rồi nếu bạn gửi tiếp một tin nhắn khác với các text part giống hệt nhau xuyên suốt tin nhắn của user, tin nhắn của assistant và tin nhắn của user, bạn sẽ tái sử dụng được cache này. Đây là request tiếp theo của bạn. Một lần nữa, mọi thứ trước cache point đều giống hệt, nên bạn sẽ dùng lại được toàn bộ công việc đã xử lý trước đó. Trước khi đi tiếp, có hai ý nhỏ rất nhanh nữa mà mình muốn chia sẻ với bạn về prompt caching. Thứ nhất, Claude yêu cầu một lượng nội dung tối thiểu để thực hiện lưu cache. Phải có ít nhất 1024 token nội dung nằm trước cache point thì Claude mới thực sự cache kết quả xử lý. Vì vậy, trong ví dụ đầu tiên ở trên, nội dung duy nhất nằm trước cache point chỉ là một tin nhắn văn bản đơn lẻ ghi Haiku. Chắc chắn đoạn đó không dài tới 1024 token.

**[04:37]** Vì vậy trong trường hợp này, chúng ta sẽ không ghi bất kỳ nội dung nào vào cache. Nhưng ở phía dưới đây, nếu tôi có chuỗi Haiku, Haiku, Haiku lặp lại khoảng 500 lần, phần nội dung đó có lẽ sẽ vượt quá 1024 token. Khi đó, kết quả xử lý của tất cả các phần văn bản khác nhau ở đây sẽ được đưa vào cache, và chúng ta có thể tái sử dụng cache này trong các request tiếp theo. Một điều quan trọng khác về prompt caching mà tôi muốn bạn nắm rõ là chúng ta không chỉ bị giới hạn ở việc cache các phần của message. Chúng ta còn có thể đặt các cache point cho danh sách định nghĩa tool — tức là danh sách schema thực tế mà chúng ta truyền vào — cũng như đặt cache point cho cả system prompt. Ví dụ, khi truyền vào một danh sách tool, phần đặc tả tool thực tế với toàn bộ mã JSON có thể trở nên khá dài và chúng đều được tính vào ngân sách token của mỗi request. Vì vậy, khi truyền danh sách tool, chúng ta có thể đưa vào tất cả các đặc tả JSON schema khác nhau, rồi đặt một cache point ngay sau đó.

**[05:31]** Chúng ta cũng có thể làm điều tương tự đối với system message. Chúng ta có thể truyền vào một phần văn bản chứa system prompt thực tế muốn cache, và ngay sau đó là một cache point. Mặc dù tôi nhắc đến ý tưởng cache tool schema và system prompt ở gần cuối video này, nhưng trên thực tế đây lại là một trong những chỗ phổ biến nhất để bạn triển khai prompt caching. Bởi vì trong thực tế, việc thay đổi danh sách tool hay thậm chí là system prompt giữa các request là khá hiếm. Vì chúng ta rất thường xuyên thực hiện các request với cùng một danh sách tool và system prompt giống hệt nhau, nên bạn sẽ rất thường xuyên muốn đặt cache point ở những vị trí này.

**[06:08]** Được rồi, giờ khi đã nắm vững toàn bộ phần lý thuyết về prompt caching, đã đến lúc bắt tay vào thực hành bằng cách viết code thực tế. Hãy cùng quay lại trong video tiếp theo và thử nghiệm prompt caching bên trong một Jupyter notebook nhé.
