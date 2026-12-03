# 2.10 — Structured data
**Tiêu đề (VI):** Dữ liệu có cấu trúc
- **Khóa học:** Claude with Amazon Bedrock · **Chương 2:** Working with the API
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data
- **Bản tiếng Anh nguyên gốc:** [`10-structured-data.en.md`](./10-structured-data.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> # EventBridge Rule
> ```json
> {
>   "source": ["aws.ec2"],
>   "detail-type": ["EC2 Instance State-change Notification"],
>   "detail": {"state": ["running"]}
> }
> ```
> This rule captures EC2 instance state changes when instances start running or stop.
>
> messages = []
> add_user_message(messages, "Generate a very short event bridge rule as json")
> add_assistant_message(messages, "```json")
>
> text = chat(messages, stop_sequences=["```"])
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model đã cập nhật trên Claude Academy:
```python
# EventBridge Rule
```json
{
  "source": ["aws.ec2"],
  "detail-type": ["EC2 Instance State-change Notification"],
  "detail": {"state": ["running"]}
}
```
This rule captures EC2 instance state changes when instances start running or stop.

messages = []
add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you need Claude to generate structured data like JSON, Python code, or bulleted lists, you'll often run into a common problem: Claude wants to be helpful and add explanatory text, headers, or markdown formatting around your content. This extra commentary breaks the user experience when you just need the raw data.

**VI:** Khi bạn cần Claude tạo dữ liệu có cấu trúc như JSON, mã Python hay danh sách gạch đầu dòng, bạn sẽ thường gặp một vấn đề phổ biến: Claude luôn muốn hỗ trợ tận tình bằng cách thêm văn bản giải thích, tiêu đề hoặc định dạng markdown xung quanh nội dung của bạn. Phần chú thích thêm này sẽ làm hỏng trải nghiệm người dùng khi bạn chỉ cần dữ liệu thô.

> **EN:**
> Consider building a web app that generates AWS EventBridge rules. Users enter a description, click generate, and expect to see clean JSON they can immediately copy and use. If Claude returns the JSON wrapped in markdown code blocks with explanatory text, users can't simply copy the entire response - they have to manually select just the JSON portion.

**VI:** Hãy tưởng tượng bạn đang xây dựng một ứng dụng web tạo các rule cho AWS EventBridge. Người dùng nhập mô tả, nhấn nút tạo và kỳ vọng thấy đoạn JSON sạch để có thể sao chép và sử dụng ngay. Nếu Claude trả về JSON được bọc trong các khối mã markdown kèm theo văn bản giải thích, người dùng không thể chỉ sao chép toàn bộ phản hồi — họ phải tự tay chọn riêng phần JSON.

## The Problem with Default Responses
## Vấn đề với phản hồi mặc định

> **EN:**
> By default, Claude tends to format structured output like this:

**VI:** Mặc định, Claude có xu hướng định dạng đầu ra có cấu trúc như thế này:

```
# EventBridge Rule
```json

> **EN:**
> {
>   "source": ["aws.ec2"],
>   "detail-type": ["EC2 Instance State-change Notification"],
>   "detail": {"state": ["running"]}
> }

**VI:** {
  "source": ["aws.ec2"],
  "detail-type": ["EC2 Instance State-change Notification"],
  "detail": {"state": ["running"]}
}

```
This rule captures EC2 instance state changes when instances start running or stop.
```

> **EN:**
> While this is great for documentation, it's problematic when you need just the JSON for programmatic use.

**VI:** Mặc dù cách này rất hữu ích cho việc viết tài liệu, nhưng lại gây rắc rối khi bạn chỉ cần phần JSON để xử lý bằng code.

## The Solution: Assistant Message Prefilling + Stop Sequences
## Giải pháp: Điền sẵn tin nhắn Assistant (Prefilling) + Stop Sequences

> **EN:**
> You can combine assistant message prefilling with stop sequences to get exactly the content you want. Here's how it works:

**VI:** Bạn có thể kết hợp việc điền sẵn tin nhắn assistant (assistant message prefilling) với các chuỗi dừng (stop sequences) để lấy chính xác nội dung mình muốn. Cách hoạt động như sau:

```
messages = []
add_user_message(messages, "Generate a very short event bridge rule as json")
add_assistant_message(messages, "```json")

text = chat(messages, stop_sequences=["```"])
```

> **EN:**
> This technique works by:

**VI:** Kỹ thuật này hoạt động theo cơ chế:

> **EN:**
> - Prefilling the assistant message with the opening markdown delimiter

**VI:** - Điền sẵn (prefill) tin nhắn assistant bằng dấu phân cách mở đầu của markdown

> **EN:**
> - Setting a stop sequence to halt generation when Claude tries to close the code block

**VI:** - Thiết lập stop sequence để dừng quá trình sinh nội dung khi Claude cố đóng khối mã

> **EN:**
> - Capturing only the content between these delimiters

**VI:** - Chỉ lấy phần nội dung nằm giữa các dấu phân cách này

## How It Works Behind the Scenes
## Cơ chế hoạt động bên dưới

> **EN:**
> When Claude receives your request, it sees the prefilled assistant message and assumes it already started writing the JSON code block. Instead of adding its own header and opening delimiter, Claude jumps straight to generating the actual JSON content.

**VI:** Khi nhận được yêu cầu của bạn, Claude sẽ thấy tin nhắn assistant đã được điền sẵn và cho rằng nó đã bắt đầu viết khối mã JSON rồi. Thay vì tự thêm tiêu đề và dấu phân cách mở đầu, Claude sẽ đi thẳng vào việc tạo nội dung JSON thực tế.

> **EN:**
> When Claude finishes the JSON and naturally wants to close the markdown code block with `````, the stop sequence immediately halts generation and returns the response. You get just the JSON content with no extra formatting.

**VI:** Khi Claude viết xong JSON và theo tự nhiên muốn đóng khối mã markdown bằng `````, stop sequence sẽ lập tức dừng quá trình sinh nội dung và trả về phản hồi. Bạn chỉ nhận được đúng nội dung JSON mà không có bất kỳ định dạng thừa nào.

## Processing the Results
## Xử lý kết quả

> **EN:**
> The returned text might contain some newline characters, but you can easily clean this up:

**VI:** Văn bản trả về có thể chứa một số ký tự xuống dòng, nhưng bạn có thể dễ dàng làm sạch chúng:

```
import json

# Parse as JSON to validate and format
parsed_data = json.loads(text.strip())

# Or just strip whitespace for other data types
clean_text = text.strip()
```

## Beyond JSON
## Mở rộng ngoài JSON

> **EN:**
> This technique isn't limited to JSON generation. You can use it for any structured data where you want just the content without Claude's natural tendency to add explanatory text:

**VI:** Kỹ thuật này không chỉ giới hạn ở việc tạo JSON. Bạn có thể áp dụng nó cho bất kỳ loại dữ liệu có cấu trúc nào mà bạn chỉ muốn lấy phần nội dung, loại bỏ xu hướng tự nhiên thích thêm văn bản giải thích của Claude:

> **EN:**
> - Python code snippets

**VI:** - Các đoạn mã Python

> **EN:**
> - Bulleted lists

**VI:** - Danh sách gạch đầu dòng

> **EN:**
> - CSV data

**VI:** - Dữ liệu CSV

> **EN:**
> - Configuration files

**VI:** - Các tệp cấu hình

> **EN:**
> - Any format where clean, copyable output matters

**VI:** - Bất kỳ định dạng nào cần đầu ra sạch sẽ, dễ sao chép

> **EN:**
> The key is identifying what delimiters Claude would naturally use around your content type, then prefilling the opdelimiter and stopping at the closing one. This gives you precise control over the output format while leveraging Claude's natural formatting instincts.

**VI:** Điểm mấu chốt là xác định được dấu phân cách mà Claude sẽ tự nhiên sử dụng xung quanh loại nội dung của bạn, sau đó điền sẵn dấu phân cách mở đầu và dừng lại ở dấu phân cách đóng. Cách này giúp bạn kiểm soát chính xác định dạng đầu ra trong khi vẫn tận dụng được bản năng định dạng tự nhiên của Claude.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** stop sequences, and Assistant message prefilling can be combined together in a really powerful way, something that you're probably going to end up doing rather frequently anytime you need to generate some kind of structured data. So to help you understand how these things work together, let me walk you through a really quick example. Let's imagine that we are building a web app like the one you see on the screen. This is a web app that's going to generate event bridge rules based upon some user input. If you're not familiar with them, event bridge rules are used in AWS, they're essentially little JSON snippets. So user is going to enter in some prompt like this and then click on generate. And chances are the user is going to want to see some generated rule just appear that they can very easily select right away or click on this little copy button and go use somewhere else. The point there is that part of the critical user experience here is that we want to show just the JSON for the generated rule and nothing else. So if we instead displayed a response that looks like this, it would definitely not be as helpful for our users.

**VI [00:00]:** stop sequences và kỹ thuật điền sẵn tin nhắn Assistant (Assistant message prefilling) có thể được kết hợp với nhau một cách cực kỳ mạnh mẽ — đây là điều bạn có thể sẽ dùng rất thường xuyên mỗi khi cần tạo một loại dữ liệu có cấu trúc nào đó. Để giúp bạn hiểu rõ cách hai cơ chế này phối hợp với nhau, hãy cùng mình xem qua một ví dụ rất nhanh. Hãy tưởng tượng chúng ta đang xây dựng một ứng dụng web giống như trên màn hình. Đây là một ứng dụng web giúp tạo các rule cho EventBridge dựa trên dữ liệu người dùng nhập vào. Nếu bạn chưa quen, EventBridge rule được dùng trong AWS và về cơ bản chúng là các đoạn JSON nhỏ. Người dùng sẽ nhập một prompt như thế này rồi nhấn nút tạo (generate). Và nhiều khả năng người dùng sẽ muốn thấy rule được tạo hiện ra để họ có thể dễ dàng chọn ngay hoặc nhấn vào nút sao chép nhỏ này rồi mang đi dùng ở nơi khác. Điểm quan trọng ở đây là một phần trải nghiệm người dùng cốt lõi là chúng ta chỉ muốn hiển thị đúng phần JSON của rule vừa tạo chứ không có gì khác. Vì vậy, nếu chúng ta hiển thị một phản hồi trông như thế này thì chắc chắn sẽ không hữu ích bằng cho người dùng của mình.

> **EN [00:57]:** We're still generating the rule, but now it also has this header up top and this commentary footer down at the bottom. So now a user can't really use this copy all button. They would have to go in and manually select that JSON right there. So this is an example where we really don't want Claude to be that helpful and explain its work. We want just some very particular data and nothing else. Now to be clear, this is not a problem that is just limited to generating JSON. It turns out that anytime you are using Claude to generate any kind of structured data. So it could be JSON or it could be Python or even just a bulleted list of text items. Claude is very often going to try to insert a header or a footer or some additional kind of commentary.

**VI [00:57]:** Chúng ta vẫn tạo ra được rule đó, nhưng giờ nó lại có thêm phần tiêu đề ở trên cùng và đoạn chú thích ở dưới cùng. Lúc này người dùng không thể thực sự sử dụng nút sao chép tất cả (copy all) được nữa. Họ sẽ phải tự vào bôi đen thủ công đúng đoạn JSON đó. Đây là một ví dụ cho thấy đôi khi chúng ta thực sự không muốn Claude quá nhiệt tình giải thích phần việc của mình. Chúng ta chỉ muốn nhận về một dữ liệu rất cụ thể và không có gì khác. Nói rõ hơn, đây không phải là vấn đề chỉ gặp riêng khi tạo JSON. Thực tế là bất cứ khi nào bạn dùng Claude để tạo bất kỳ loại dữ liệu có cấu trúc nào — có thể là JSON, có thể là mã Python, hay thậm chí chỉ là một danh sách văn bản gạch đầu dòng — Claude rất thường hay cố chèn thêm tiêu đề, phần kết hoặc một số lời bình luận bổ sung.

> **EN [01:39]:** And in many of these scenarios, you don't want that additional commentary. You just want the raw content that you asked Claude to create. So to help keep Claude on track here and only give us the raw content that we're asking for and no additional header or footer or commentary or anything like that, we can use our stop sequence in combination with a pre-filled assistant message. Let me show you how. I'm going to go back over to my notebook. I'm going to continue on by making a new cell down here. I'm going to again make a list of messages. I'll add in a user message and I'll say something like generate a very short event bridge rule as JSON. I'll then pass that off like so. And then let's just see what we get with this kind of initial take. So right away, we can see that we do get back some JSON, but it has unfortunately that little back tick back tick back tick back tick JSON right there and then a matching closing one over there. And just to make sure it's super clear, these back ticks are in place to

**VI [01:39]:** Và trong nhiều tình huống như vậy, bạn không muốn những lời bình luận thừa thãi đó. Bạn chỉ muốn nội dung thô mà bạn đã yêu cầu Claude tạo ra. Vì thế, để giữ Claude đi đúng hướng và chỉ trả về đúng nội dung thô mà chúng ta yêu cầu, không kèm tiêu đề, phần kết hay bình luận gì thêm, chúng ta có thể kết hợp stop sequence với một tin nhắn assistant được điền sẵn. Hãy để mình chỉ cho bạn cách làm. Mình sẽ quay lại notebook của mình và tiếp tục bằng cách tạo một cell mới ở bên dưới. Mình sẽ tạo lại một danh sách các tin nhắn, thêm vào một tin nhắn người dùng và nói đại loại như: hãy tạo một EventBridge rule rất ngắn dưới dạng JSON. Sau đó mình truyền nó vào như thế này. Hãy cùng xem chúng ta nhận được gì ở lần thử đầu tiên này nhé. Ngay lập tức, chúng ta thấy mình nhận về một đoạn JSON, nhưng tiếc là nó có thêm dấu backtick backtick backtick json ở đầu và một dấu đóng tương ứng ở cuối. Và để đảm bảo thật rõ ràng, các dấu backtick này được đặt vào để

> **EN [02:40]:** format this all as markdown. So it gets formatted very nicely if you were to render it as markdown text. But in our case, we don't want any of those additional characters. We want just the raw JSON by itself. So to do so, we can do two things. We're going to use both an assistant message and a stop sequence. For right now, we're just going to write out the code to do so. And then I'll show you a diagram that explains how it all works. First, I'm going to pre -fill an assistant message. So let's say add assistant message. And my pre-filled message will be back tick back tick back tick JSON. And then on my chat call, I'll add in stop sequences. And anytime we see a back tick back tick back tick, I want to immediately stop generation. So let's now run the cell and see what we get back.

**VI [02:40]:** định dạng toàn bộ nội dung này thành markdown. Nhờ vậy nó sẽ hiển thị rất đẹp nếu bạn render nó dưới dạng văn bản markdown. Nhưng trong trường hợp của chúng ta, chúng ta không muốn bất kỳ ký tự thừa nào trong số đó. Chúng ta chỉ muốn đúng phần JSON thô mà thôi. Để làm được điều đó, chúng ta có thể thực hiện hai việc: sử dụng đồng thời một tin nhắn assistant và một stop sequence. Ngay bây giờ, chúng ta sẽ viết mã để thực hiện điều đó trước, rồi mình sẽ cho bạn xem một sơ đồ giải thích cách mọi thứ hoạt động. Đầu tiên, mình sẽ điền sẵn một tin nhắn assistant. Ta gọi hàm thêm tin nhắn assistant, và tin nhắn điền sẵn của mình sẽ là ba dấu backtick kèm chữ json (```json). Tiếp theo, trong lệnh gọi chat, mình sẽ thêm vào stop_sequences, và bất cứ khi nào thấy ba dấu backtick (```), mình muốn dừng quá trình sinh nội dung ngay lập tức. Bây giờ hãy chạy cell này và xem chúng ta nhận lại được gì.

> **EN [03:28]:** Okay, so now we get just the JSON by itself. You will notice that there are some new line characters in here, but that's totally fine. We can very easily remove those extra new lines by just parsing the response as JSON, or by doing a strip call. So I could say text is chat, I'll print out text. And then on the next cell down, I might import JSON. And do a JSON loads with text and strip on text as well. And if I run that, yes, we definitely get back some very well formatted JSON here that we can access in any way that we expect. All right, so what exactly is going on with the assistant message and the stop sequence?

**VI [03:28]:** Được rồi, bây giờ chúng ta chỉ nhận được đúng phần JSON thôi. Bạn sẽ thấy có một vài ký tự xuống dòng ở đây, nhưng điều đó hoàn toàn bình thường. Chúng ta có thể dễ dàng loại bỏ các dòng trống thừa đó bằng cách parse phản hồi dưới dạng JSON, hoặc gọi hàm strip. Chẳng hạn mình có thể gán text bằng kết quả của chat, rồi in text ra. Sau đó ở cell tiếp theo bên dưới, mình có thể import thư viện json và gọi json.loads với text cùng strip trên text. Và khi mình chạy đoạn mã đó, đúng vậy, chúng ta chắc chắn nhận lại được một cấu trúc JSON được định dạng rất chuẩn chỉnh mà ta có thể truy cập theo đúng cách mong đợi. Rồi, vậy thực chất điều gì đang diễn ra với tin nhắn assistant và stop sequence?

> **EN [04:11]:** Well, let me show you a diagram just to break it all down and make sure it is super clear. So once again, we are doing our user message, we're providing a pre-filled assistant and a stop sequence. So when you send this all into bedrock, Claude is going to take a look at all the different parts of this request. It's going to initially take a look at that user message content and say, all right, it's very clear that I need to write a full rule. And I should probably also describe it. So maybe put on a header and a footer. Because that's kind of what Claude naturally wants to do. It wants to explain the work that is doing. But then it's going to encounter that assistant message. And just as we learned in the last video, Claude is going to assume that it already wrote that out in its response. So it's going to say, Oh, I've already started the JSON part. So now all I have to do is write out the actual JSON. It's then going to write out all of this JSON in the response.

**VI [04:11]:** Hãy để mình cho bạn xem một sơ đồ để phân tích chi tiết mọi thứ và đảm bảo thật dễ hiểu nhé. Một lần nữa, chúng ta gửi tin nhắn người dùng, cung cấp một tin nhắn assistant điền sẵn và một stop sequence. Khi bạn gửi tất cả những thứ này lên Bedrock, Claude sẽ xem xét tất cả các thành phần khác nhau trong yêu cầu. Ban đầu, nó sẽ đọc nội dung tin nhắn người dùng và nghĩ rằng: được rồi, rất rõ ràng là mình cần viết một rule hoàn chỉnh, và có lẽ mình cũng nên mô tả nó nữa, vậy nên thêm vào một tiêu đề và một phần kết chẳng hạn — bởi đó là điều Claude thường tự nhiên muốn làm, nó muốn giải thích công việc mà nó đang thực hiện. Nhưng sau đó nó sẽ bắt gặp tin nhắn assistant điền sẵn kia. Và đúng như chúng ta đã học ở video trước, Claude sẽ cho rằng mình đã viết sẵn phần đó trong phản hồi rồi. Thế là nó sẽ tự nhủ: Ồ, mình đã bắt đầu phần JSON rồi, vậy nên giờ mình chỉ việc viết tiếp phần JSON thực tế thôi. Sau đó nó sẽ viết toàn bộ đoạn JSON này vào trong phản hồi.

> **EN [05:01]:** And then as it gets to the very end, it's going to naturally want to close off that markdown code block that it thought it created earlier. So Claude is going to want to put in a closing, back tick, back tick, back tick. As soon as it does so, however, it's going to encounter the stop sequence, which stops the generation entirely and immediately sends us back the response. So you can really imagine that what's really going on here is we're kind of saying start with this and with that and just give us everything in between. And that results in us just getting back the part we really care about, just the JSON by itself. And like I mentioned, this is a really powerful technique that we're going to use very often anytime we want to generate some kind of structured data and get just that data with nothing else besides it. And remember, this technique can be used for any kind of structured data. It is not limited just being used on JSON. So anytime we have any kind of very specific content we want to generate and get just that content with no additional commentary on it, we're going to take a look at using assistant message pre-filling along with stop sequences.

**VI [05:01]:** Và rồi khi đến đoạn cuối cùng, theo tự nhiên nó sẽ muốn đóng khối mã markdown mà nó nghĩ là mình đã mở trước đó. Vì vậy Claude sẽ định đặt vào chuỗi đóng gồm ba dấu backtick. Tuy nhiên, ngay khi nó vừa làm thế, nó sẽ chạm phải stop sequence, làm dừng hoàn toàn quá trình sinh nội dung và lập tức trả phản hồi về cho chúng ta. Bạn có thể hình dung những gì thực sự diễn ra ở đây giống như việc chúng ta nói: hãy bắt đầu bằng cái này, kết thúc bằng cái kia, và chỉ đưa cho tôi mọi thứ nằm ở giữa thôi. Kết quả là chúng ta chỉ nhận lại được đúng phần mình thực sự quan tâm — chỉ duy nhất phần JSON. Và như mình đã đề cập, đây là một kỹ thuật thực sự mạnh mẽ mà chúng ta sẽ dùng rất thường xuyên bất cứ khi nào muốn tạo dữ liệu có cấu trúc và chỉ lấy đúng dữ liệu đó mà không kèm bất cứ thứ gì khác. Và hãy nhớ rằng, kỹ thuật này có thể áp dụng cho bất kỳ loại dữ liệu có cấu trúc nào, chứ không chỉ giới hạn ở JSON. Vì vậy, bất cứ khi nào bạn có một nội dung rất cụ thể muốn tạo và chỉ muốn lấy đúng nội dung đó mà không có bình luận thừa đi kèm, hãy nghĩ đến việc kết hợp điền sẵn tin nhắn assistant cùng với stop sequences nhé.
