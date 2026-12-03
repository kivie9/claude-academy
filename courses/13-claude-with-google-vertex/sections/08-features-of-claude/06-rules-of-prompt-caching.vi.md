# 8.6 — Các quy tắc của prompt caching

- **Khóa học:** Claude trên Google Cloud · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289194
- **Bản tiếng Anh gốc:** [`06-rules-of-prompt-caching.en.md`](./06-rules-of-prompt-caching.en.md)

---

Prompt caching trong Claude hoạt động bằng cách lưu trữ kết quả xử lý tính toán trên các tin nhắn để có thể tái sử dụng trong những request tiếp theo. Nhờ đó, các request sử dụng nội dung đã cache vừa tiết kiệm chi phí hơn vừa thực thi nhanh hơn.

Quy trình này tuân theo một mô hình đơn giản: request đầu tiên của bạn sẽ ghi dữ liệu vào cache, và các request tiếp theo có thể đọc từ cache đó. Cache tồn tại trong 5 phút, vì vậy tính năng này chỉ hữu ích khi bạn gửi lặp đi lặp lại cùng một nội dung — điều xảy ra rất thường xuyên trong các ứng dụng thực tế.

## Cache Breakpoint

Quá trình xử lý trên các tin nhắn không được cache tự động. Bạn phải thêm thủ công một 'cache breakpoint' (điểm ngắt cache) vào một block. Kết quả xử lý cho toàn bộ nội dung trước điểm ngắt đó sẽ được lưu vào cache, và cache này chỉ được sử dụng cho các request tiếp theo nếu toàn bộ nội dung tính đến hết breakpoint là hoàn toàn giống hệt nhau.

Khi cần thêm cache breakpoint, bạn phải sử dụng dạng đầy đủ (longhand) để viết text block thay vì dạng rút gọn (shorthand). Dưới đây là sự khác biệt:

```
// Shorthand - can't add cache breakpoints
user_message = {
  "role": "user",
  "content": "Hi there!"
}

// Longhand - required for cache breakpoints
user_message = {
  "role": "user",
  "content": [
    {
      "type": "text",
      "text": "",
      "cache_control": {
        "type": "ephemeral"
      }
    }
  ]
}
```

## Cách Cache Breakpoint hoạt động

Cache breakpoint có phạm vi trải dài qua nhiều tin nhắn và cũng có thể cache cả tin nhắn của assistant. Khi bạn đặt một breakpoint, mọi thứ tính đến vị trí đó đều được đưa vào cache. Hãy nhớ rằng, nội dung phải hoàn toàn giống hệt nhau thì mới sử dụng được cache!

Trong một request tiếp theo, Claude sẽ đọc phần xử lý trước đó từ cache thay vì xử lý lại từ đầu:

## Vị trí đặt Breakpoint

Bạn không bị giới hạn ở các text block! Bạn có thể thêm cache breakpoint vào system prompt và tool definition (định nghĩa công cụ). Thực tế, đây là những vị trí được cache phổ biến nhất vì chúng hiếm khi thay đổi giữa các request.

```
// Tool definitions with cache breakpoint
tools = [
  add_duration_to_datetime_schema,
  get_current_datetime_schema,
  {
    "name": "set_reminder",
    "description": "Sets a reminder...",
    "input_schema": { ... },
    "cache_control": {"type": "ephemeral"}
  }
]

// System prompt with cache breakpoint
system = [
  {
    "type": "text",
    "text": "You are a senior software...",
    "cache_control": {"type": "ephemeral"}
  }
]
```

## Thứ tự xử lý cache

Ở tầng bên dưới, các tool, system prompt và tin nhắn sẽ được ghép lại theo đúng thứ tự đó khi đưa vào Claude. Điều này ảnh hưởng trực tiếp đến cách các cache breakpoint của bạn hoạt động.

Bạn có thể thêm tối đa tổng cộng bốn cache breakpoint. Nếu bạn đặt một breakpoint ở tool cuối cùng, mọi thứ tính đến tool đó sẽ được cache, nhưng system prompt và các tin nhắn thì không. Điều này giúp bạn kiểm soát chi tiết những gì được cache dựa trên các phần hay thay đổi trong ứng dụng của mình.

## Độ dài nội dung tối thiểu

Nội dung phải có độ dài tối thiểu 1024 token mới có thể được cache (tổng số token của tất cả các tin nhắn/block bạn muốn cache). Một tin nhắn đơn giản như "Hi there!" sẽ không đạt ngưỡng này, nhưng nếu bạn lặp lại đoạn văn bản đó 500 lần, bạn sẽ có đủ số token để cache.

Chìa khóa để sử dụng prompt caching hiệu quả là xác định những phần ít thay đổi trong request của bạn — thường là system prompt và tool definition — rồi đặt breakpoint một cách hợp lý nhằm tối đa hóa tỷ lệ trúng cache (cache hit) và giảm thiểu việc xử lý lại.

---

## Phụ đề / Lời giảng Video

**[00:00]** Giờ thì chúng ta đã hiểu về mặt lý thuyết, tiếp theo bạn sẽ tìm hiểu cách prompt caching trong Claude hoạt động thực tế. Ý tưởng cốt lõi của prompt caching giống hệt những gì đã trao đổi ở video trước. Bạn sẽ gửi một request ban đầu tới Claude. Claude sẽ thực hiện quá trình xử lý trên tin nhắn đầu tiên đó, rồi lưu toàn bộ kết quả xử lý vào một bộ nhớ cache tạm thời. Sau đó, nếu bạn gửi một request tiếp theo vào một thời điểm nào đó và đính kèm chính xác hoàn toàn cùng một nội dung tin nhắn đó, thay vì phải xử lý lại từ đầu, Claude sẽ tra cứu trong cache, tìm kết quả đã lưu sẵn và tải lên dùng lại. Cần lưu ý rõ là dữ liệu xử lý được lưu trong cache không tồn tại mãi mãi mà chỉ được giữ lại trong vòng 5 phút. Bạn sẽ thấy prompt caching hữu ích nhất mỗi khi cần gửi lặp đi lặp lại cùng một nội dung tới Claude nhiều lần, bởi cơ chế này thực chất là một quy trình gồm hai giai đoạn. Bạn phải gửi request ban đầu để ghi dữ liệu vào cache, và sau đó các request tiếp theo mới có thể tận dụng phần xử lý đã được thực hiện trước đó. Hệ thống cache này không được bật mặc định trong Claude. Thay vào đó, để bật

**[01:03]** tính năng caching, bạn phải thêm thủ công một cache breakpoint vào một block bên trong một trong các tin nhắn của mình. Tôi đã minh họa điều đó ở phía bên phải trong ví dụ về tin nhắn người dùng (user message) này. Vì vậy, tất cả những gì bạn cần làm để bật caching là thêm trường cache control nhỏ này vào. Có khá nhiều quy tắc xoay quanh cách hoạt động thực sự của phần cache control đó. Nhưng trước khi đi sâu vào các quy tắc và giải thích chi tiết điều gì đang diễn ra, tôi muốn chia sẻ với bạn một mẹo nhỏ giúp mọi thứ dễ dàng hơn. Xuyên suốt khóa học này, chúng ta đã rất thường xuyên dùng một cách viết rút gọn (shorthand) cho các text block, như phần hiển thị ở bên trái. Đây là một user message đang dùng dạng rút gọn để định nghĩa text block: nếu user message chỉ chứa một đoạn văn bản đơn giản, bạn có thể gán trực tiếp một chuỗi ký tự vào trường content. Tuy nhiên, vẫn có một cách khác để viết text block, được hiển thị ở phía bên phải. Cách thay thế này là khai báo trường content, gán cho nó một danh sách (list), và bên trong đặt một dictionary có type là text cùng với trường text chứa nội dung văn bản thực tế của bạn. Cho đến giờ, chúng ta chưa thực sự sử dụng

**[02:06]** dạng viết đầy đủ (long-hand) đó. Nhưng nếu muốn sử dụng cache control và bật tính năng prompt caching này, bạn bắt buộc phải viết các trường văn bản này theo dạng đầy đủ để có thể gắn thêm trường cache control vào. Nói cách khác, bạn phải có chỗ để khai báo cache control. Ở ví dụ bên phải, bạn có sẵn vị trí để đặt trường đó; còn nếu dùng dạng rút gọn, sẽ không có chỗ nào để thêm vào. Khi bạn thêm một breakpoint vào một block, toàn bộ nội dung trong cả request tính đến và bao gồm cả breakpoint đó sẽ được cache lại. Vì vậy trong tình huống này, nếu bạn gửi một request có breakpoint đặt ở block đầu tiên, Claude sẽ xử lý đoạn văn bản ở đây và tạo ra kết quả xử lý tương ứng. Do text block này có breakpoint nên kết quả xử lý đó sẽ được lưu vào cache. Ngược lại, phần xử lý phía sau nằm sau breakpoint nên sẽ không được cache. Khi bạn gửi một request tiếp theo sau đó, Claude sẽ kiểm tra cache, thấy rằng block đầu tiên này đã được xử lý sẵn rồi, nên sẽ lấy kết quả đó ra dùng lại để tiết kiệm công sức tính toán. Một điều bạn cần ghi nhớ là request tiếp theo phải có nội dung giống hệt nhau

**[03:10]** xuyên suốt cho đến tận breakpoint đó. Chẳng hạn, với text block ban đầu có gắn breakpoint này, nếu bạn chỉ cần thêm vào cụm từ "please do it", nội dung đó sẽ không còn giống hệt nữa. Khi đó, kết quả trong cache sẽ không được dùng lại, mà thay vào đó Claude sẽ phải xử lý lại toàn bộ block này cùng tất cả nội dung trước nó. Các cache breakpoint có thể trải dài qua nhiều tin nhắn và nhiều block khác nhau. Ví dụ, nếu bạn gửi một tin nhắn user, tiếp theo là một tin nhắn assistant, rồi lại một tin nhắn user nữa, và tin nhắn cuối cùng có một block gắn breakpoint, thì mọi thứ tính đến và bao gồm cả block này sẽ đều được cache. Bạn có thể hình dung toàn bộ kết quả xử lý cho cả ba tin nhắn đó sẽ được lưu vào trong cache. Sau đó, khi bạn gửi request tiếp theo, miễn là mọi thứ tính đến hết breakpoint đó giống hệt nhau, kết quả xử lý sẽ được lấy ra từ cache và một lần nữa giúp tiết kiệm đáng kể công sức xử lý. Ngoài ra, bạn không bị giới hạn chỉ được thêm cache breakpoint vào các text block, mà còn có thể gắn chúng lên hầu hết các loại block khác, chẳng hạn như image block, tool use hoặc tool result.

**[04:11]** Chúng ta cũng có thể thêm các cache breakpoint này vào tool schema và system prompt, như hai ví dụ tôi minh họa ở phía bên phải. Thông thường, bạn sẽ rất hay bật caching cho cả các tool lẫn system prompt của mình. Bởi vì trên thực tế, đối với phần lớn ứng dụng — dù không phải tất cả — system prompt và danh sách tool thường không thay đổi, nên đây là những vị trí rất lý tưởng để đặt cache breakpoint. Tổng cộng, chúng ta có thể áp dụng breakpoint cho tool schema, system prompt và các khối tin nhắn. Tuy nhiên, đây không phải là ba hệ thống cache tách biệt. Hãy để tôi giải thích rõ hơn ý này. Mỗi khi bạn truyền vào các tool, system prompt và tin nhắn, ở phía sau hậu trường, tất cả chúng sẽ được ghép lại với nhau khi đưa vào Claude theo đúng thứ tự cụ thể đó: đầu tiên là các tool, tiếp theo là system prompt, và sau đó là danh sách tin nhắn của bạn. Vì vậy, nếu bạn đặt một cache breakpoint ở tool cuối cùng, mọi thứ tính đến hết tool cuối cùng đó sẽ được cache, còn system prompt và danh sách tin nhắn sẽ không được cache. Do đó, nếu sau đó chúng ta gửi một yêu cầu tiếp theo và thay đổi tin nhắn của assistant ngay tại đó thì hoàn toàn không sao cả. Chúng ta vẫn

**[05:15]** tiết kiệm được một phần công xử lý vì danh sách tool đã được cache từ trước. Điều tiếp theo tôi muốn đề cập nhanh là chúng ta có thể thêm nhiều cache breakpoint khác nhau, tối đa lên đến bốn breakpoint. Vì vậy, tôi có thể chọn đặt một cache breakpoint ở tool schema cuối cùng được truyền vào, rồi đặt thêm một cache breakpoint nữa ở tin nhắn của assistant bên dưới này. Nếu sau đó tôi gửi một yêu cầu tiếp theo và thay đổi tin nhắn của người dùng ở bên dưới này thì cũng không vấn đề gì. Chúng ta sẽ không phải tốn công xử lý lại toàn bộ danh sách tool, prompt của assistant và cả tin nhắn của người dùng nữa. Tương tự, nếu chúng ta thay đổi tin nhắn người dùng đầu tiên, phần cache cho mọi thứ bên dưới sẽ bị vô hiệu hóa, nhưng cache cho danh sách tool vẫn hoạt động bình thường.

**[05:54]** Do đó, chúng ta sẽ rất thường xuyên thêm nhiều cache breakpoint khác nhau khi phù hợp. Chúng ta có thể chọn cache toàn bộ danh sách tool, system prompt và có thể cả một số lượng tin nhắn nhất định nữa. Việc đặt các breakpoint này ở chính xác vị trí nào hoàn toàn phụ thuộc vào ứng dụng cụ thể của bạn. Điều cuối cùng tôi muốn chia sẻ với bạn là có một độ dài nội dung tối thiểu để thực hiện caching. Cụ thể, để cache một lượng nội dung nào đó, chúng ta phải cache ít nhất 1.024 token. Trong ví dụ ở góc trên bên phải, tôi đặt một cache breakpoint cho một tin nhắn chỉ chứa đoạn văn bản "hi there". Đoạn này chắc chắn chưa tới 1.024 token, nên nội dung này sẽ không được ghi vào cache. Nhưng nếu tôi lấy khối văn bản đó và nhân bản lên 500 lần, lúc này có lẽ tôi đã có hơn 1.024 token, vì vậy toàn bộ danh sách các khối này sẽ được cache.
