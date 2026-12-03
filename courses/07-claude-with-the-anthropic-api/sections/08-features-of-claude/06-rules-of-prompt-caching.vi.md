# 8.6 — Các quy tắc của prompt caching

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287770
- **Bản tiếng Anh gốc:** [`06-rules-of-prompt-caching.en.md`](./06-rules-of-prompt-caching.en.md)

---

Prompt caching trong Claude hoạt động bằng cách lưu lại kết quả tính toán đã thực hiện trên các tin nhắn của bạn để tái sử dụng cho những request tiếp theo. Điều này giúp các request sau chạy nhanh hơn và tiết kiệm chi phí hơn, nhưng chỉ có tác dụng khi bạn gửi lặp đi lặp lại cùng một nội dung giống hệt nhau.

Quy trình này rất đơn giản: request ban đầu của bạn sẽ ghi phần công việc đã xử lý vào cache, còn các request tiếp theo có thể đọc trực tiếp từ cache đó thay vì phải xử lý lại cùng một nội dung. Cache có thời hạn tồn tại là một giờ, nên tính năng này chỉ hữu ích nếu bạn gửi lặp lại cùng một nội dung trong khoảng thời gian đó.

## Cache Breakpoint

Caching không được bật tự động — bạn cần thêm thủ công các cache breakpoint (điểm ngắt cache) vào những block cụ thể trong tin nhắn của mình. Cơ chế hoạt động như sau:

- Công việc xử lý trên các tin nhắn không được tự động lưu vào cache

- Bạn phải tự thêm một 'cache breakpoint' vào một block

- Toàn bộ phần xử lý cho mọi nội dung đứng trước breakpoint sẽ được lưu vào cache

- Cache chỉ được dùng ở các request tiếp theo nếu phần nội dung tính đến và bao gồm cả breakpoint là giống hệt nhau

Để thêm cache breakpoint, bạn cần dùng cú pháp đầy đủ (longhand) khi viết các text block thay vì cú pháp viết tắt (shorthand):

Cú pháp viết tắt không có chỗ để thêm trường cache control, vì vậy bạn phải dùng định dạng mở rộng với trường `cache_control` được gán giá trị `{"type": "ephemeral"}`.

## Cách Cache Breakpoint hoạt động

Khi bạn đặt một cache breakpoint vào tin nhắn, Claude sẽ lưu vào cache toàn bộ phần công việc xử lý tính đến và bao gồm cả breakpoint đó. Phần nội dung phía sau breakpoint vẫn được xử lý bình thường mà không lưu cache.

Để cache phát huy tác dụng ở các request tiếp theo, nội dung tính đến breakpoint phải giống hệt nhau. Ngay cả những thay đổi nhỏ như thêm từ "please" cũng sẽ làm mất hiệu lực của cache và buộc Claude phải xử lý lại toàn bộ.

## Caching xuyên suốt nhiều tin nhắn

Các cache breakpoint có thể bao phủ nhiều tin nhắn và nhiều loại tin nhắn khác nhau. Nếu bạn đặt breakpoint ở một tin nhắn phía sau, tất cả các tin nhắn trước đó (user, assistant, v.v.) đều sẽ được đưa vào phần nội dung lưu cache.

Điều này đặc biệt hữu ích cho các cuộc hội thoại khi bạn muốn lưu cache toàn bộ ngữ cảnh tính đến một thời điểm nhất định.

## System Prompt và Tool

Bạn không bị giới hạn ở các text block — cache breakpoint còn có thể được thêm vào:

- System prompt

- Định nghĩa tool (tool definition)

- Image block

- Các block tool use và tool result

System prompt và định nghĩa tool là những lựa chọn lý tưởng để cache vì chúng hiếm khi thay đổi giữa các request. Đây thường là phần mang lại nhiều lợi ích nhất từ prompt caching.

## Thứ tự xử lý cache

Ở phía hậu trường, Claude xử lý các thành phần trong request của bạn theo một thứ tự cụ thể: tool trước, tiếp theo là system prompt, rồi mới đến các tin nhắn. Hiểu rõ thứ tự này sẽ giúp bạn đặt breakpoint hiệu quả hơn.

Bạn có thể thêm tối đa tổng cộng bốn cache breakpoint. Ví dụ, bạn có thể cache phần tool, sau đó thêm một breakpoint khác ở lưng chừng lịch sử hội thoại. Cách này giúp bạn linh hoạt quyết định phần nào được cache khi các phần khác nhau trong request thay đổi.

## Độ dài nội dung tối thiểu

Việc caching có một ngưỡng tối thiểu: nội dung phải dài ít nhất 1024 token mới được lưu vào cache. Đây là tổng số token của toàn bộ các tin nhắn và block bạn muốn cache, chứ không tính riêng lẻ từng block.

Một tin nhắn đơn giản như "Hi there!" sẽ không đạt ngưỡng này, nhưng nếu bạn nhân bản nội dung đó lên 500 lần (hoặc có một prompt thực sự dài), nó sẽ vượt quá 1024 token và đủ điều kiện để được cache.

Chìa khóa để sử dụng prompt caching hiệu quả là xác định được những phần nào trong request giữ nguyên qua nhiều lần gọi và đặt breakpoint một cách có chiến lược nhằm tối đa hóa khả năng tái sử dụng, đồng thời giảm thiểu việc làm mất hiệu lực cache.

---

## Phụ đề / Lời giảng Video

**[00:00]** Giờ khi đã nắm được phần lý thuyết, chúng ta sẽ cùng tìm hiểu cách prompt caching trong Claude thực sự hoạt động như thế nào. Ý tưởng cốt lõi của prompt caching hoàn toàn giống với những gì ta đã trao đổi ở video trước. Chúng ta sẽ gửi một request ban đầu tới Claude. Claude sẽ thực hiện việc xử lý tin nhắn ban đầu đó, rồi lưu toàn bộ phần công việc xử lý ấy vào một bộ nhớ cache tạm thời. Sau đó, nếu bạn gửi một request tiếp theo tại một thời điểm nào đó trong tương lai với nội dung tin nhắn giống hệt như vậy, thì thay vì phải xử lý lại tin nhắn đó từ đầu, Claude sẽ tìm vào trong cache, lấy ra phần công việc đã lưu sẵn và nạp lại. Cần nói rõ là phần công việc được lưu trong cache không tồn tại mãi mãi. Nó chỉ được giữ ở đó trong vòng một giờ. Bạn sẽ thấy prompt caching hữu ích nhất mỗi khi bạn phải gửi lặp đi lặp lại cùng một nội dung cho Claude hết lần này đến lần khác, bởi vì về bản chất đây là một quy trình gồm hai giai đoạn. Chúng ta phải thực hiện request ban đầu để ghi dữ liệu vào cache, và chỉ những request tiếp theo mới có thể tận dụng được phần công việc đã xử lý trước đó. Hệ thống caching này không được bật mặc định trên Claude. Thay vào đó, để bật

**[01:03]** tính năng caching, chúng ta phải thêm thủ công một cache breakpoint vào một block bên trong một trong các tin nhắn của mình. Và tôi đã minh họa một ví dụ về điều đó ở phía bên phải trong tin nhắn user mẫu này. Như vậy, tất cả những gì chúng ta cần làm để bật caching là đưa vào trường cache control nhỏ đó. Và có rất nhiều quy tắc xoay quanh việc trường cache control này thực sự làm gì. Nhưng trước khi đi sâu vào các quy tắc đó và giải thích cặn kẽ mọi thứ đang diễn ra, tôi muốn chia sẻ với bạn một mẹo nhỏ giúp công việc của bạn nhẹ nhàng hơn một chút. Xuyên suốt khóa học này, chúng ta đã rất thường xuyên dùng một cú pháp viết tắt (shorthand) để viết các text block. Tôi đang hiển thị cách đó ở phía bên trái. Đây là một tin nhắn user đang sử dụng cú pháp viết tắt để định nghĩa một text block. Nếu có một tin nhắn user chỉ chứa một đoạn văn bản ngắn, ta có thể gán trực tiếp một chuỗi ký tự vào trường `content`. Tuy nhiên còn một cách khác để viết text block, và tôi đang minh họa cách viết thay thế này ở phía bên phải. Phương pháp thay thế này là viết ra trường `content`, gán cho nó một danh sách (list), rồi đặt bên trong đó một dictionary có trường `type` là `text` cùng một trường `text` chứa nội dung văn bản thực tế của bạn. Trước giờ chúng ta chưa thực sự dùng đến dạng viết đầy đủ (longhand) này, nhưng

**[02:07]** nếu bạn muốn sử dụng cache control, muốn bật tính năng prompt caching này, bạn bắt buộc phải viết các trường văn bản này ở dạng đầy đủ. Nhờ vậy bạn mới có thể thêm được trường cache control vào. Nói cách khác, chúng ta cần một chỗ để viết trường cache control, và ở phía bên phải đây, chúng ta có chỗ để đặt nó. Nếu dùng dạng viết tắt thì không có chỗ nào để gắn nó vào cả. Khi chúng ta thêm một breakpoint vào một block, toàn bộ nội dung trong cả request sẽ được lưu vào cache tính đến và bao gồm cả breakpoint đó. Vì thế trong kịch bản này, nếu ta gửi một request như thế này trong đó block đầu tiên có một breakpoint, Claude sẽ thực hiện một lượng công việc xử lý đoạn văn bản ngay tại đây, tạo ra một phần kết quả xử lý nhất định. Vì text block này có gắn breakpoint nên phần công việc này sẽ được lưu vào bên trong cache.

**[02:49]** Nhưng phần công việc phía sau này nằm sau breakpoint, nên nó sẽ không được lưu vào cache. Nếu sau đó chúng ta gửi một request tiếp theo, Claude sẽ kiểm tra trong cache và thấy rằng đã có sẵn phần công việc xử lý xong cho block đầu tiên này. Nhờ đó nó sẽ lấy phần công việc ấy ra dùng và tiết kiệm được một phần công sức. Một điều cần lưu ý là request tiếp theo của chúng ta phải có nội dung giống hệt nhau xuyên suốt cho đến hết breakpoint đó. Chẳng hạn, ngay tại text block ban đầu có gắn breakpoint này, nếu ta chỉ thêm vào mỗi từ "please" thôi, nội dung sẽ không còn giống hệt nữa, và phần công việc trước đó sẽ không được lấy ra dùng từ cache. Thay vào đó, Claude sẽ phải xử lý lại toàn bộ block này cùng mọi nội dung đứng trước nó. Các cache breakpoint có thể kéo dài qua nhiều tin nhắn và nhiều block khác nhau. Ví dụ, nếu ta gửi một tin nhắn user, rồi một tin nhắn assistant, rồi thêm một tin nhắn user nữa, và tin nhắn cuối cùng này có một block gắn breakpoint, thì mọi thứ tính đến và bao gồm cả block ngay tại đây đều sẽ được lưu vào cache. Như vậy có thể hình dung toàn bộ công việc xử lý cả ba tin nhắn đó sẽ được lưu vào bên trong cache. Sau đó, khi chúng ta gửi request tiếp theo, miễn là mọi thứ

**[03:53]** tính đến và bao gồm cả breakpoint đó là giống hệt nhau, phần xử lý sẽ được lấy ra từ cache. Và một lần nữa, chúng ta sẽ tiết kiệm được một phần công sức xử lý. Chúng ta không bị giới hạn ở việc chỉ thêm điểm cache vào các text block. Chúng ta cũng có thể thêm chúng vào hầu hết mọi loại block khác, chẳng hạn như image block, tool use hoặc tool result. Ngoài ra, ta cũng có thể thêm các điểm này vào tool schema và system prompt nữa. Tôi đã minh họa ví dụ cho cả hai trường hợp đó ở phía bên phải. Bạn sẽ rất thường xuyên bật caching cho các tool và cả system prompt của mình. Bởi vì thực tế cho thấy với đa số ứng dụng — không phải tất cả, nhưng với rất nhiều ứng dụng — system prompt và danh sách tool của bạn thường không thay đổi. Vì vậy, đây là những vị trí lý tưởng để đặt cache breakpoint.

**[04:33]** Tổng cộng, chúng ta có thể gắn breakpoint vào tool schema, system prompt và các message block. Lưu ý rằng đây không phải là ba hệ thống cache tách biệt nhau. Để tôi chỉ cho bạn thấy chính xác ý của điều này là gì. Bất cứ khi nào bạn truyền vào các tool, system prompt và danh sách message, ở phía hậu trường, tất cả chúng đều được ghép lại với nhau khi đưa vào Claude, và chúng được ghép theo đúng thứ tự cụ thể đó: đầu tiên là các tool, tiếp theo là system prompt, và cuối cùng là danh sách message của bạn. Vì vậy, nếu bạn đặt một cache breakpoint ở tool cuối cùng, mọi thứ tính đến và bao gồm cả tool cuối cùng đó sẽ được đưa vào cache. Nhưng system prompt và danh sách message của bạn thì sẽ không được cache. Do đó, nếu sau đó chúng ta gửi một request tiếp theo và thay đổi assistant message ngay tại đó thì cũng hoàn toàn ổn. Chúng ta vẫn tiết kiệm được một phần công sức xử lý vì danh sách tool đã được cache từ trước. Điều cuối cùng tôi muốn nhắc nhanh là chúng ta có thể thêm nhiều cache breakpoint khác nhau, tối đa là bốn điểm. Chẳng hạn, tôi có thể quyết định thêm một cache breakpoint ở tool schema cuối cùng được truyền vào, rồi thêm một cache breakpoint khác ở assistant message bên dưới đây. Nếu sau đó tôi gửi một request tiếp theo và thay đổi user message ở bên dưới

**[05:36]** này thì cũng không vấn đề gì. Chúng ta sẽ tiết kiệm được công sức xử lý lại toàn bộ danh sách tool, system prompt và cả user message nữa. Tương tự, nếu chúng ta thay đổi user message đầu tiên, thì phần cache cho mọi thứ bên dưới đây sẽ bị mất hiệu lực (invalidate), nhưng phần cache cho danh sách tool của chúng ta vẫn hoạt động. Vì vậy, chúng ta rất thường xuyên thêm nhiều cache breakpoint khác nhau khi phù hợp. Chúng ta có thể quyết định cache toàn bộ danh sách tool, system prompt và có thể là một số lượng message nhất định nữa. Việc đặt các breakpoint này chính xác ở đâu thực chất tùy thuộc vào từng ứng dụng cụ thể của bạn. Điều cuối cùng tôi muốn chia sẻ với bạn là việc caching có yêu cầu độ dài nội dung tối thiểu. Cụ thể, để cache một lượng nội dung nào đó, chúng ta phải cache ít nhất 1.024 token. Trong ví dụ ở góc trên bên phải, tôi đặt một cache breakpoint trên một message chỉ có đoạn chữ "hi there". Đoạn này chắc chắn chưa dài tới 1.024 token, nên nội dung này sẽ không được ghi vào cache. Nhưng nếu tôi lấy text block đó và nhân bản lên 500 lần, lúc này có lẽ tôi đã có hơn 1.024 token, nên toàn bộ danh sách các block khác nhau này sẽ được đưa vào cache.
