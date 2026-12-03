# 3.12 — Structured data
**Tiêu đề (VI):** Dữ liệu có cấu trúc
- **Khóa học:** Claude on Google Cloud · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data
- **Bản tiếng Anh nguyên gốc:** [`12-structured-data.en.md`](./12-structured-data.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> messages = []
>
> add_user_message(messages, "Generate a very short event bridge rule as json")
> add_assistant_message(messages, "```json")
>
> text = chat(messages, stop_sequences=["```"])
>
> import json
>
> # Parse as JSON to validate and format
> parsed_json = json.loads(text.strip())
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model cập nhật trên Claude Academy:
```python
messages = []

add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])

import json

# Parse as JSON to validate and format
parsed_json = json.loads(text.strip())
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you need Claude to generate structured data like JSON, Python code, or bulleted lists, you'll often run into a common problem: Claude wants to be helpful and add explanatory text around your content. While this is usually great, sometimes you need just the raw data with nothing else.

**VI:** Khi bạn cần Claude tạo dữ liệu có cấu trúc như JSON, mã Python hay danh sách gạch đầu dòng, bạn thường gặp một vấn đề phổ biến: Claude luôn muốn tỏ ra hữu ích bằng cách thêm văn bản giải thích xung quanh nội dung. Điều này thường rất tốt, nhưng đôi khi bạn chỉ cần dữ liệu thô mà không có gì khác.

> **EN:**
> Consider building a web app that generates AWS EventBridge rules. Users enter a description, click generate, and expect to see clean JSON they can immediately copy and use. If Claude returns the JSON wrapped in markdown code blocks with explanatory headers and footers, users can't simply hit "copy all" - they'd have to manually select just the JSON portion.

**VI:** Hãy tưởng tượng bạn đang xây dựng một ứng dụng web giúp tạo các rule cho AWS EventBridge. Người dùng nhập mô tả, nhấn nút tạo và mong đợi nhận được đoạn JSON gọn gàng để sao chép và sử dụng ngay. Nếu Claude trả về JSON được bọc trong code block markdown kèm theo phần mở đầu và kết luận giải thích, người dùng sẽ không thể chỉ nhấn "sao chép tất cả" mà phải tự chọn thủ công đúng phần JSON đó.

> **EN:**
> This pattern shows up whenever you're generating structured data. Claude naturally wants to explain its work, but in many cases, you want only the content you're asking for and nothing else.

**VI:** Tình huống này thường xuyên xảy ra mỗi khi bạn tạo dữ liệu có cấu trúc (structured data). Claude có xu hướng tự nhiên là giải thích những gì nó làm, nhưng trong nhiều trường hợp, bạn chỉ muốn nhận đúng phần nội dung mình yêu cầu và không kèm thêm bất kỳ thứ gì khác.

## Combining Stop Sequences with Assistant Message Prefilling
## Kết hợp Stop Sequence với điền trước tin nhắn Assistant

> **EN:**
> The solution combines two techniques we've covered: stop sequences and assistant message prefilling. Here's how it works in practice:

**VI:** Giải pháp là kết hợp hai kỹ thuật mà chúng ta đã tìm hiểu: stop sequence (chuỗi dừng) và assistant message prefilling (điền trước tin nhắn của assistant). Dưới đây là cách áp dụng trong thực tế:

```
messages = []

add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

> **EN:**
> When you run this code, you get back just the JSON content without any markdown formatting or additional commentary.

**VI:** Khi chạy đoạn mã này, bạn sẽ chỉ nhận lại phần nội dung JSON mà không có định dạng markdown hay lời giải thích nào kèm theo.

## How It Works Behind the Scenes
## Cơ chế hoạt động bên dưới

> **EN:**
> Here's what happens when Claude processes your request:

**VI:** Dưới đây là những gì diễn ra khi Claude xử lý yêu cầu của bạn:

> **EN:**
> - Claude reads your user message and thinks "I need to write a full rule and probably describe it"

**VI:** - Claude đọc tin nhắn người dùng của bạn và nghĩ: "Mình cần viết một rule hoàn chỉnh và có lẽ nên mô tả thêm về nó"

> **EN:**
> - It sees the prefilled assistant message and assumes it already started writing the JSON markdown block

**VI:** - Mô hình nhìn thấy tin nhắn assistant đã được điền trước và hiểu rằng nó đã bắt đầu viết khối markdown JSON rồi

> **EN:**
> - Claude thinks "Oh, I've already started the JSON part, so I just need to write the actual JSON content"

**VI:** - Claude nghĩ: "Ồ, mình đã bắt đầu phần JSON rồi, nên giờ chỉ cần viết nội dung JSON thực tế thôi"

> **EN:**
> - It generates the JSON content

**VI:** - Nó tạo ra phần nội dung JSON

> **EN:**
> - When Claude tries to close the markdown block with `````, it hits the stop sequence and generation stops immediately

**VI:** - Khi Claude cố đóng khối markdown bằng `````, nó chạm đúng stop sequence và quá trình sinh nội dung dừng lại ngay lập tức

> **EN:**
> The result is that you get everything between the prefilled start and the stop sequence - exactly the content you wanted.

**VI:** Kết quả là bạn nhận được toàn bộ phần nằm giữa đoạn mở đầu đã điền trước và stop sequence — chính xác là nội dung bạn mong muốn.

## Cleaning Up the Output
## Làm sạch dữ liệu đầu ra

> **EN:**
> The returned text might have some extra newlines, but you can easily clean this up:

**VI:** Văn bản trả về có thể chứa vài ký tự xuống dòng dư thừa, nhưng bạn có thể dễ dàng xử lý gọn gàng:

```
import json

# Parse as JSON to validate and format
parsed_json = json.loads(text.strip())
```

> **EN:**
> This technique works for any structured data format, not just JSON. Whether you're generating Python code, bulleted lists, or any other specific content format, you can use assistant message prefilling to start the response and stop sequences to end it exactly where you want.

**VI:** Kỹ thuật này hiệu quả với mọi định dạng dữ liệu có cấu trúc, không chỉ riêng JSON. Dù bạn đang tạo mã Python, danh sách gạch đầu dòng hay bất kỳ định dạng nội dung cụ thể nào khác, bạn đều có thể dùng assistant message prefilling để bắt đầu phản hồi và dùng stop sequence để kết thúc đúng tại vị trí mong muốn.

> **EN:**
> This approach gives you precise control over Claude's output format, ensuring your applications get clean, usable data without extra formatting or commentary that might interfere with downstream processing.

**VI:** Cách tiếp cận này mang lại cho bạn khả năng kiểm soát chính xác định dạng đầu ra của Claude, đảm bảo ứng dụng của bạn nhận được dữ liệu sạch, dùng được ngay mà không bị lẫn phần định dạng thừa hay lời bình luận gây ảnh hưởng đến quá trình xử lý tiếp theo.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** stop sequences, and assistant message prefilling can be combined together in a really powerful way. Something that you're probably going to end up doing rather frequently, anytime you need to generate some kind of structured data. So to help you understand how these things work together, we'll me walk you through a really quick example. Let's imagine that we are building a web app like the one you see on the screen. This is a web app that's going to generate event bridge rules based upon some user input. If you're not familiar with them, event bridge rules are used in AWS, they're essentially little JSON snippets. So, user is going to enter in some prompt like this and then click on generate. In chances are, the user is going to want to see some generated rule just up here that they can very easily select right away or click on this little copy button and go use somewhere else. The point there is that part of the critical user experience here is that we want to show just the JSON for the generated rule and nothing else. So if we instead displayed a response that looks like this, it would definitely not be as helpful for our users. We're still generating the rule, but now it also has this header up top and this commentary footer down at the bottom. So now

**VI [00:00]:** stop sequences và việc điền sẵn tin nhắn assistant (assistant message prefilling) có thể kết hợp với nhau theo một cách cực kỳ mạnh mẽ. Đây là điều mà có lẽ bạn sẽ sử dụng rất thường xuyên, bất cứ khi nào cần tạo một dạng dữ liệu có cấu trúc nào đó. Để giúp bạn hiểu cách chúng phối hợp với nhau, hãy cùng mình xem qua một ví dụ thật nhanh. Giả sử chúng ta đang xây dựng một ứng dụng web giống như trên màn hình. Ứng dụng này sẽ tạo ra các rule EventBridge dựa trên dữ liệu người dùng nhập vào. Nếu bạn chưa quen, EventBridge rule được dùng trong AWS và về cơ bản chúng là những đoạn JSON nhỏ. Người dùng sẽ nhập một prompt như thế này rồi nhấn nút generate. Nhiều khả năng người dùng sẽ muốn thấy rule được tạo hiện ngay ở đây để họ có thể dễ dàng chọn nhanh hoặc nhấn vào nút sao chép nhỏ này rồi mang đi dùng ở nơi khác. Điểm quan trọng ở đây là một phần trải nghiệm người dùng cốt lõi đòi hỏi chúng ta chỉ hiển thị duy nhất đoạn JSON cho rule vừa tạo mà không có gì thêm. Vì vậy, nếu thay vào đó chúng ta hiển thị một phản hồi trông như thế này thì chắc chắn sẽ không hữu ích bằng cho người dùng. Chúng ta vẫn tạo ra được rule, nhưng giờ nó lại có thêm phần mở đầu ở phía trên và phần giải thích ở phía dưới. Kết quả là

> **EN [01:04]:** a user can't really use this copy all button. They would have to go in and manually select that JSON right there. So this is an example where we really don't want Claude to be that helpful and explains work. We want just some very particular data and nothing else. Now to be clear, this is not a problem that is just limited to generating JSON. It turns out that any time you are using Claude to generate any kind of structured data. So it could be JSON, or it could be Python, or even just a bulleted list of text items. Claude is very often going to try to insert a header or a footer or some additional kind of commentary. And in many of these scenarios, you don't want that additional commentary. You just want the raw content that you asked Claude to create.

**VI [01:04]:** người dùng không thể dùng nút sao chép tất cả này được nữa. Họ sẽ phải tự tay bôi đen đúng đoạn JSON ở đó. Vậy nên đây là một ví dụ cho thấy chúng ta thực sự không muốn Claude quá nhiệt tình giải thích phần việc của mình. Chúng ta chỉ muốn một dữ liệu rất cụ thể và không có gì khác. Cần nói rõ rằng vấn đề này không chỉ giới hạn ở việc tạo JSON. Thực tế là bất cứ khi nào bạn dùng Claude để tạo một loại dữ liệu có cấu trúc nào đó — có thể là JSON, có thể là mã Python, hoặc thậm chí chỉ là một danh sách văn bản gạch đầu dòng — Claude rất hay cố chèn thêm phần mở đầu, phần kết hoặc vài lời bình luận bổ sung. Và trong nhiều tình huống như vậy, bạn không muốn những lời bình luận thừa đó. Bạn chỉ muốn nội dung thô mà bạn đã yêu cầu Claude tạo ra.

> **EN [01:46]:** So to help keep Claude on track here and only give us the raw content we're asking for and no additional header or footer or commentary or anything like that, we can use our stop sequence in combination with a pre-filled assistant message. Let me show you how. I'm going to go back over to my notebook. I'm going to continue on by making a new cell down here. I'm going to again make a list of messages. I'll add in a user message. I'll say something like generate a very short event bridge rule as JSON. I'll then pass that off like so, and then let's just see what we get with this kind of initial take. So right away, we can see that we do get back some JSON, but it has unfortunately that little back tick, back tick, back tick, JSON right there, and then a matching closing one over there. And just to make sure it's super clear, these back ticks are in place to format this all as markdown.

**VI [01:46]:** Vì vậy, để giữ Claude đi đúng hướng và chỉ trả về phần nội dung thô mà chúng ta yêu cầu, không kèm thêm phần mở đầu, kết thúc hay lời giải thích nào khác, chúng ta có thể kết hợp stop sequence với một tin nhắn assistant được điền trước. Để tôi chỉ cho bạn cách làm. Tôi sẽ quay lại notebook của mình và tiếp tục bằng cách tạo một cell mới ở bên dưới. Tôi sẽ lại tạo một danh sách messages, thêm vào đó một tin nhắn người dùng với nội dung đại loại như tạo một rule EventBridge thật ngắn gọn dưới dạng JSON. Sau đó tôi sẽ truyền nó vào như thế này, rồi hãy cùng xem chúng ta nhận được gì ở lần thử đầu tiên này nhé. Ngay lập tức, có thể thấy chúng ta đã nhận lại được một đoạn JSON, nhưng tiếc là nó lại dính thêm mấy dấu backtick, backtick, backtick, JSON ở ngay đây và một cụm đóng tương ứng ở bên kia. Và để bạn thấy thật rõ ràng, các dấu backtick này được thêm vào nhằm định dạng toàn bộ nội dung đó dưới dạng markdown.

> **EN [02:42]:** So it gets formatted very nicely if you were to render it as markdown text. But in our case, we don't want any of those additional characters. We want just the raw JSON by itself. So to do so, we can do two things. We're going to use both an assistant message and a stop sequence. For right now, we're just going to write out the code to do so. And then I'll show you a diagram that explains how it all works. First, I'm going to pre-fill an assistant message. So let's say add assistant message. And my pre-fill message will be backtick, backtick, backtick, JSON. And then on my chat call, I'll add in stop sequences. And anytime we see a back tick, back tick, back tick, I want to immediately stop generation. So let's now run the cell and see what we get back. Okay, so now we get just the JSON by itself. You will notice that there are some new line characters in here, but that's totally fine. We can very easily remove those extra new lines by just parsing the response as JSON or by doing a strip call. So I could say text is chat. I'll print out text and

**VI [02:42]:** Nhờ vậy nó sẽ được định dạng rất đẹp nếu bạn hiển thị dưới dạng văn bản markdown. Nhưng trong trường hợp của chúng ta, mình không muốn bất kỳ ký tự thừa nào cả. Mình chỉ muốn riêng đoạn JSON thô thôi. Để làm được điều đó, chúng ta có thể kết hợp hai thứ: dùng cả một tin nhắn assistant và một stop sequence. Trước mắt, chúng ta cứ viết code để làm việc đó trước, rồi sau đó mình sẽ cho bạn xem một sơ đồ giải thích cách mọi thứ hoạt động. Đầu tiên, mình sẽ điền sẵn một tin nhắn assistant. Cụ thể là thêm tin nhắn assistant, và nội dung điền sẵn sẽ là backtick, backtick, backtick, json. Sau đó ở lệnh gọi chat của mình, mình sẽ thêm vào stop sequences, sao cho bất cứ khi nào gặp một cụm backtick, backtick, backtick, mình muốn dừng quá trình sinh văn bản ngay lập tức. Giờ hãy chạy cell này và xem chúng ta nhận được gì. Được rồi, giờ chúng ta chỉ nhận lại đúng phần JSON. Bạn sẽ thấy có một vài ký tự xuống dòng trong này, nhưng hoàn toàn không sao cả. Chúng ta có thể dễ dàng loại bỏ những ký tự xuống dòng thừa đó bằng cách parse phản hồi như JSON hoặc gọi hàm strip. Vậy nên mình có thể gán text bằng kết quả chat, in text ra và

> **EN [03:48]:** then on the next cell down, I might import JSON and do a JSON loads with text and strip on text as well. And if I run that, yes, we definitely get back some very well-formatted JSON here that we can access in any way that we expect. All right, so what exactly is going on with the assistant message and the stop sequence? Well, let me show you diagram just to break it all down and make sure it is super clear. So once again, we are doing our user message. We're providing a pre-filled assistant and a stop sequence. Claude is going to take a look at all the different parts of this request. It's going to initially take a look at that user message content and say, all right, it's very clear that I need to write a full rule. And I should probably also describe it.

**VI [03:48]:** sau đó ở cell tiếp theo bên dưới, mình có thể import json rồi gọi json loads với text đã được strip. Và khi mình chạy đoạn đó, đúng vậy, chúng ta chắc chắn nhận lại được một cấu trúc JSON được định dạng rất chuẩn chỉnh, có thể truy cập theo bất kỳ cách nào chúng ta mong muốn. Được rồi, vậy chính xác thì chuyện gì đang diễn ra với tin nhắn assistant và stop sequence? Để mình cho bạn xem một sơ đồ để phân tích chi tiết và đảm bảo mọi thứ thật rõ ràng. Một lần nữa, chúng ta có tin nhắn user, cùng với một tin nhắn assistant được điền sẵn và một stop sequence. Claude sẽ xem xét tất cả các thành phần khác nhau trong request này. Ban đầu, nó nhìn vào nội dung tin nhắn user và nghĩ: được rồi, rõ ràng là mình cần viết một rule đầy đủ, và có lẽ mình cũng nên mô tả thêm về nó.

> **EN [04:33]:** So maybe put on a header and a footer because that's kind of what Claude naturally wants to do. It wants to explain the work that is doing. But then it's going to encounter that assistant message. And just as we learned in the last video, Claude is going to assume that it already wrote that out in its response. So it's going to say, oh, I've already started the JSON part. So now all I have to do is write out the actual JSON. It's then going to write out all of this JSON in the response. And then as it gets to the very end, it's going to naturally want to close off that markdown code block that it thought it created earlier. So Claude is going to want to put in a closing backtick, backtick, backtick. As soon as it does so, however, it's going to encounter the stop sequence, which stops the generation entirely and immediately sends us back the response. So you can really imagine that what's really going on here is we're kind of saying, start with this and with that and just give us everything in between. And that results in us just getting back the part we really care about, just the JSON by itself. And like I mentioned, this is a really powerful technique that we're going to use very often. Anytime

**VI [04:33]:** Vì thế có lẽ nên thêm phần mở đầu và phần kết vì đó vốn là xu hướng tự nhiên của Claude — nó muốn giải thích công việc mà nó đang làm. Nhưng ngay sau đó nó sẽ gặp tin nhắn assistant kia. Và đúng như chúng ta đã học ở video trước, Claude sẽ cho rằng mình đã viết sẵn đoạn đó trong phản hồi rồi. Thế là nó sẽ nghĩ: ồ, mình đã bắt đầu phần JSON rồi, vậy bây giờ việc duy nhất cần làm là viết tiếp nội dung JSON thực sự. Sau đó nó sẽ viết toàn bộ đoạn JSON này vào phần phản hồi. Và khi đi đến tận cuối, theo lẽ tự nhiên nó sẽ muốn đóng khối mã markdown mà nó tưởng mình đã mở trước đó, nên Claude sẽ định thêm cụm backtick, backtick, backtick để đóng lại. Tuy nhiên, ngay khoảnh khắc nó làm vậy, nó sẽ chạm phải stop sequence, thứ sẽ lập tức ngắt hoàn toàn quá trình sinh văn bản và trả phản hồi về cho chúng ta. Vậy nên bạn có thể hình dung những gì thực sự đang diễn ra ở đây giống như chúng ta đang nói: hãy bắt đầu bằng thứ này, kết thúc bằng thứ kia, và chỉ đưa cho tôi mọi thứ nằm ở giữa. Kết quả là chúng ta chỉ nhận về đúng phần mình thực sự quan tâm — duy nhất đoạn JSON. Và như mình đã đề cập, đây là một kỹ thuật rất mạnh mẽ mà chúng ta sẽ dùng rất thường xuyên. Bất cứ khi nào

> **EN [05:37]:** we want to generate some kind of structured data and get just that data with nothing else besides it. And remember, this technique can be used for any kind of structured data. It is not limited just being used on JSON. So anytime we have any kind of very specific content we want to generate and get just that content with no additional commentary on it, we're going to take a look at using assistant message prefilling along with stop sequences.

**VI [05:37]:** chúng ta muốn tạo ra một dạng dữ liệu có cấu trúc nào đó và chỉ nhận về đúng dữ liệu đó mà không kèm theo bất cứ thứ gì khác. Và hãy nhớ rằng, kỹ thuật này có thể áp dụng cho bất kỳ loại dữ liệu có cấu trúc nào, không chỉ giới hạn ở JSON. Vì vậy, bất cứ khi nào có một loại nội dung rất cụ thể cần tạo và bạn chỉ muốn lấy đúng nội dung đó mà không có thêm bình luận nào đi kèm, chúng ta sẽ cùng tìm hiểu cách sử dụng assistant message prefilling (điền trước tin nhắn của trợ lý) kết hợp với stop sequences (chuỗi dừng).
