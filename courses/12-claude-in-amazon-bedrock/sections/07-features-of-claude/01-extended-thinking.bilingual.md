# 7.1 — Extended thinking
**Tiêu đề (VI):** Extended thinking
- **Khóa học:** Claude with Amazon Bedrock · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788
- **Bản tiếng Anh nguyên gốc:** [`01-extended-thinking.en.md`](./01-extended-thinking.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Extended thinking is Claude's advanced feature that gives the model time to reason through complex problems before generating a final response. Think of it as Claude's internal monologue - you can see how it approaches your problem step by step.

**VI:** Extended thinking là tính năng nâng cao của Claude, cho phép mô hình có thời gian suy luận qua các vấn đề phức tạp trước khi tạo ra câu trả lời cuối cùng. Bạn có thể hình dung đây như lời độc thoại nội tâm của Claude — giúp bạn thấy cách mô hình tiếp cận vấn đề từng bước một.

## How Extended Thinking Works
## Cách thức hoạt động của Extended Thinking

> **EN:**
> When you enable extended thinking, Claude's response includes two parts instead of one:

**VI:** Khi bạn bật extended thinking, phản hồi của Claude sẽ gồm hai phần thay vì một:

> **EN:**
> - Reasoning Content Part - Claude's internal thinking process

**VI:** - Reasoning Content Part — Quá trình suy nghĩ bên trong của Claude

> **EN:**
> - Text Part - The final response you actually wanted

**VI:** - Text Part — Phản hồi cuối cùng mà bạn thực sự mong muốn

> **EN:**
> The reasoning content shows you exactly how Claude breaks down your problem, what it considers, and how it arrives at its final answer. This transparency can be incredibly valuable for understanding and debugging complex tasks.

**VI:** Nội dung suy luận cho bạn thấy chính xác cách Claude phân tách vấn đề, những yếu tố nó cân nhắc và cách nó đi đến câu trả lời cuối cùng. Tính minh bạch này cực kỳ hữu ích để hiểu rõ và gỡ lỗi các tác vụ phức tạp.

## Trade-offs to Consider
## Những đánh đổi cần cân nhắc

> **EN:**
> Extended thinking comes with clear benefits and costs:

**VI:** Extended thinking đi kèm với những lợi ích và chi phí rõ ràng:

> **EN:**
> - Better accuracy on complex tasks

**VI:** - Độ chính xác cao hơn ở các tác vụ phức tạp

> **EN:**
> - Higher cost - you pay for all thinking tokens

**VI:** - Chi phí cao hơn — bạn phải trả tiền cho toàn bộ thinking token

> **EN:**
> - Increased latency - thinking takes time

**VI:** - Độ trễ tăng lên — quá trình suy nghĩ cần thời gian

> **EN:**
> The key decision point is simple: use your evaluations. If you've already optimized your prompt but still aren't getting the accuracy you need, that's when extended thinking becomes worth considering.

**VI:** Nguyên tắc quyết định rất đơn giản: hãy dựa vào các bài eval (đánh giá) của bạn. Nếu bạn đã tối ưu hóa prompt nhưng vẫn chưa đạt được độ chính xác mong muốn, đó chính là lúc nên cân nhắc sử dụng extended thinking.

## The Signature System
## Hệ thống chữ ký (Signature)

> **EN:**
> One important detail you'll notice immediately is the cryptographic signature attached to reasoning content:

**VI:** Một chi tiết quan trọng bạn sẽ nhận thấy ngay là chữ ký mật mã được đính kèm vào nội dung suy luận:

> **EN:**
> This signature ensures you can't modify the thinking text. If you want to include Claude's previous reasoning in a follow-up conversation, the signature verifies the content hasn't been tampered with. This prevents potential safety issues from modified reasoning text.

**VI:** Chữ ký này đảm bảo bạn không thể chỉnh sửa nội dung suy nghĩ. Nếu muốn đưa phần suy luận trước đó của Claude vào một cuộc hội thoại tiếp nối, chữ ký sẽ xác minh rằng nội dung này chưa bị can thiệp. Điều này giúp ngăn ngừa các rủi ro an toàn tiềm ẩn từ việc thay đổi văn bản suy luận.

## Redacted Content
## Nội dung bị ẩn (Redacted Content)

> **EN:**
> Sometimes Claude's thinking gets flagged by safety systems. When this happens, you'll receive a `redactedContent` field instead of readable thinking text:

**VI:** Đôi khi quá trình suy nghĩ của Claude bị các hệ thống an toàn gắn cờ. Khi điều này xảy ra, bạn sẽ nhận được trường `redactedContent` thay vì văn bản suy nghĩ có thể đọc được:

> **EN:**
> The redacted content is encrypted but still functional - you can pass it back to Claude in future conversations without losing context. It's just not readable to you as a developer.

**VI:** Nội dung bị ẩn này đã được mã hóa nhưng vẫn hoạt động bình thường — bạn có thể truyền ngược lại cho Claude trong các cuộc hội thoại sau mà không làm mất ngữ cảnh. Chỉ là bạn với tư cách lập trình viên sẽ không đọc được nó.

## Implementation
## Triển khai

> **EN:**
> To enable extended thinking, you need to modify your API call with two parameters:

**VI:** Để bật extended thinking, bạn cần điều chỉnh lời gọi API của mình với hai tham số:

```
additional_model_fields["thinking"] = {
    "type": "enabled",
    "budget_tokens": thinking_budget
}
```

> **EN:**
> The `thinking_budget` controls how many tokens Claude can spend on reasoning. The minimum is 1024 tokens, but you might need more for complex problems. Like everything else with Claude, use your evaluations to find the right budget for your use case.

**VI:** Tham số `thinking_budget` kiểm soát số lượng token tối đa mà Claude có thể dùng cho việc suy luận. Mức tối thiểu là 1024 token, nhưng bạn có thể cần nhiều hơn cho các bài toán phức tạp. Giống như mọi thứ khác khi làm việc với Claude, hãy dùng các bài eval để tìm ra mức ngân sách phù hợp cho trường hợp sử dụng của bạn.

> **EN:**
> Here's how the updated chat function looks:

**VI:** Dưới đây là hàm chat sau khi được cập nhật:

```
def chat(
    messages,
    system=None,
    temperature=1.0,
    stop_sequences=[],
    tools=None,
    tool_choice="auto",
    text_editor=None,
    thinking=False,
    thinking_budget=1024
):
```

## Testing Your Implementation
## Kiểm thử phần triển khai của bạn

> **EN:**
> When building applications that handle extended thinking, you'll want to test both normal reasoning content and redacted content scenarios. There's actually a special test string that forces Claude to return redacted content - useful for making sure your code handles both cases properly.

**VI:** Khi xây dựng các ứng dụng xử lý extended thinking, bạn nên kiểm thử cả kịch bản có nội dung suy luận bình thường lẫn kịch bản có nội dung bị ẩn. Thực tế có một chuỗi kiểm thử đặc biệt giúp buộc Claude trả về nội dung bị ẩn — rất hữu ích để đảm bảo mã của bạn xử lý đúng cả hai trường hợp.

> **EN:**
> The most important takeaway about extended thinking is that the decision to use it should always be data-driven. Run your evaluations first, optimize your prompts, and only then consider extended thinking if you need that extra boost in accuracy for complex tasks.

**VI:** Điểm quan trọng nhất cần nhớ về extended thinking là quyết định sử dụng nó phải luôn dựa trên dữ liệu thực tế. Hãy chạy các bài eval trước, tối ưu prompt của bạn, và chỉ khi đó mới cân nhắc đến extended thinking nếu bạn cần tăng thêm độ chính xác cho các tác vụ phức tạp.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_thinking_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788) *(tải từ trang bài học)*

**VI:** - [001_thinking_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788) *(tải từ trang bài học)*

> **EN:**
> - [001_thinking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788) *(tải từ trang bài học)*

**VI:** - [001_thinking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276788) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's examine one of Claude's more advanced features known as extended thinking. Extended thinking gives Claude time to reason about the user's query before generating a final response. In many chat UIs, this will be displayed as a separate thinking process, which the user can optionally look at to get a better idea of how Claude is approaching their problem. In general, enabling extended thinking will allow Claude to tackle more complex tasks with greater accuracy, but there are some big trade-offs here. You are charged for tokens generated by Claude during the thinking phase, and the phase itself takes some amount of time to complete. So with increased intelligence comes increased cost and there's increased latency as well.

**VI [00:00]:** Hãy cùng tìm hiểu một trong những tính năng nâng cao hơn của Claude có tên là extended thinking. Extended thinking cho Claude thời gian để suy luận về truy vấn của người dùng trước khi tạo câu trả lời cuối cùng. Trong nhiều giao diện chat, phần này sẽ được hiển thị như một quá trình suy nghĩ riêng biệt, nơi người dùng có thể tùy chọn xem qua để hiểu rõ hơn cách Claude tiếp cận vấn đề của họ. Nhìn chung, việc bật extended thinking sẽ giúp Claude xử lý các tác vụ phức tạp với độ chính xác cao hơn, nhưng đi kèm với đó là một số đánh đổi lớn. Bạn sẽ bị tính phí cho các token do Claude tạo ra trong giai đoạn suy nghĩ, và bản thân giai đoạn này cũng mất một khoảng thời gian để hoàn thành. Vì vậy, sự gia tăng trí thông minh đi đôi với chi phí cao hơn và độ trễ cũng tăng theo.

> **EN [00:41]:** Now, a common issue around extended thinking is deciding when to enable it, and the answer to this is really simple. You're going to rely on your prompt evals. So you're going to write out a prompt, you're going to run an eval on it, and if the accuracy is not where you want it to be, and you've already spent some good amount of effort on improving your prompt in the first place, that is when you would want to consider enabling extended thinking. Now, the use of extended thinking is really straightforward. Remember, when we normally use Claude, we send over a user message that might contain a text part, and then we're going to get back an assistant message that contains a text part as well.

**VI [00:41]:** Một vấn đề phổ biến xoay quanh extended thinking là quyết định khi nào nên bật nó, và câu trả lời thực ra rất đơn giản. Bạn sẽ dựa vào các bài prompt eval của mình. Cụ thể, bạn viết một prompt, chạy eval trên đó, và nếu độ chính xác chưa đạt mức bạn mong muốn dù bạn đã đầu tư kha khá công sức để cải thiện prompt ngay từ đầu, thì đó là lúc bạn nên cân nhắc bật extended thinking. Việc sử dụng extended thinking thực chất rất trực quan. Hãy nhớ lại rằng khi dùng Claude theo cách thông thường, chúng ta gửi một user message có thể chứa một text part, rồi nhận lại một assistant message cũng chứa một text part.

> **EN [01:18]:** When we start to enable extended thinking, the response we get back is going to contain a new part type. And we have not seen before. It's called the reasoning content part. Inside of this part is going to be the text that was generated while Claude was thinking. There's something really interesting about this reasoning content part that I want to show you right away, because you're going to see it really quickly as soon as you start writing out some code and making requests with extended thinking. So this kind of interesting thing is the signature. So on the right hand side, I've got an example of an assistant message that includes a reasoning content part and a text part as well. Inside the reasoning content part, you'll notice that there is something called a signature.

**VI [01:18]:** Khi bắt đầu bật extended thinking, phản hồi nhận về sẽ chứa một loại phần nội dung mới mà chúng ta chưa từng thấy trước đây. Nó được gọi là reasoning content part. Bên trong phần này sẽ là văn bản được tạo ra trong lúc Claude đang suy nghĩ. Có một điểm rất thú vị về reasoning content part này mà tôi muốn chỉ cho bạn ngay, vì bạn sẽ thấy nó rất nhanh ngay khi bắt đầu viết code và gửi request có extended thinking. Điểm thú vị đó chính là signature (chữ ký). Ở phía bên phải, tôi có một ví dụ về assistant message bao gồm cả reasoning content part lẫn text part. Bên trong reasoning content part, bạn sẽ nhận thấy có một trường gọi là signature.

> **EN [02:00]:** The signature is a cryptographic token. Here's what the signature does. If you want to take this message and send it back to Claude as part of the conversation in the future, Claude wants to make sure that you did not modify the text in the reasoning content block in any way. The signature is used to make sure that you did not change that text. That doesn't want you changing that text at all, because it is used very heavily during response generation. And if developers were allowed to modify that text, they could possibly steer Claude in a unsafe direction. There's one other aspect of reasoning content parts kind of related to this idea.

**VI [02:00]:** Signature là một token mật mã. Đây là tác dụng của nó: nếu sau này bạn muốn lấy message này và gửi lại cho Claude như một phần của cuộc hội thoại, Claude muốn chắc chắn rằng bạn không hề chỉnh sửa văn bản trong khối reasoning content theo bất kỳ cách nào. Signature được dùng để xác minh bạn không thay đổi đoạn văn bản đó. Hệ thống không cho phép bạn sửa văn bản này chút nào, vì nó được sử dụng rất nhiều trong quá trình tạo câu trả lời. Nếu lập trình viên được phép chỉnh sửa văn bản đó, họ có thể lái Claude đi theo hướng không an toàn. Ngoài ra còn có một khía cạnh khác của reasoning content part cũng liên quan đến ý tưởng này.

> **EN [02:36]:** So in some cases, you might get back a reasoning content part that only has a field of redacted content. This occurs whenever Claude generates some thinking text that gets flagged by some internal safety system. The redacted content is the actual thinking text, but in a fully encrypted form. It is provided to you so you can give this full message back to Claude in the future as part of a conversation without Claude losing any context on its previous thinking. To really understand extended thinking, we need to write out a little bit of code. So let's go back over to a Jupyter notebook. I've made a new notebook called 001 thinking. Inside of here, the first thing we need to do is update our chat helper function that we have put together previously.

**VI [02:36]:** Trong một số trường hợp, bạn có thể nhận lại một reasoning content part chỉ chứa trường redacted content. Điều này xảy ra bất cứ khi nào Claude tạo ra nội dung suy nghĩ bị hệ thống an toàn nội bộ gắn cờ. Redacted content chính là văn bản suy nghĩ thực tế, nhưng ở dạng được mã hóa hoàn toàn. Nó được cung cấp cho bạn để sau này bạn có thể gửi lại toàn bộ message này cho Claude trong cuộc hội thoại mà Claude không bị mất ngữ cảnh về quá trình suy nghĩ trước đó của mình. Để thực sự hiểu extended thinking, chúng ta cần viết một chút code. Hãy quay lại Jupyter notebook nhé. Tôi đã tạo một notebook mới tên là 001 thinking. Bên trong đây, việc đầu tiên chúng ta cần làm là cập nhật hàm trợ giúp chat mà mình đã xây dựng trước đó.

> **EN [03:15]:** So I'm going to find the chat function right here. And I'm going to begin by updating it to add in some additional keyword arguments. I'm going to pass in a thinking argument and by default, it will be false and a thinking underscore budget of 1024. This thinking budget is the number of tokens that we want to allow Claude to spend on generating its thinking portion of the response. So 1024 means Claude can spend at most 1024 tokens on generating some thinking thoughts ahead of time before it will be forced to finally respond to us in some way.

**VI [03:15]:** Tôi sẽ tìm hàm chat ngay tại đây và bắt đầu cập nhật nó để thêm một vài tham số từ khóa (keyword argument) bổ sung. Tôi sẽ truyền vào tham số thinking với giá trị mặc định là false và thinking_budget là 1024. Mức thinking_budget này là số lượng token tối đa mà chúng ta cho phép Claude dùng để tạo phần suy nghĩ trong phản hồi. Nghĩa là 1024 cho phép Claude tiêu tốn tối đa 1024 token để suy nghĩ trước, trước khi buộc phải đưa ra phản hồi cuối cùng cho chúng ta.

> **EN [03:51]:** 1024 is the minimum. So this will serve as our default. And if we ever want to give Claude a little bit more allowance and allow it to think longer, we might bump this value up a little bit. The optimal value right here, again, it comes down to your emails. There's really no rule of thumb where I can just say to you, oh, yeah , 1024 is perfect. You have to rely upon your emails to decide upon a budget that is right for your particular application. So now we have added in these keyword arguments. We're going to do a little bit more refactoring, a little bit lower. I'm going to find the if statement of if text editor, so you might recall previously, we added in the ability for Claude to use that text editor tool. And to enable it, we had to create this additional parameter of additional model request fields.

**VI [03:51]:** 1024 là mức tối thiểu, nên nó sẽ đóng vai trò là giá trị mặc định của chúng ta. Và nếu muốn cho Claude thêm một chút dư địa để suy nghĩ lâu hơn, chúng ta có thể tăng giá trị này lên một chút. Giá trị tối ưu ở đây một lần nữa phụ thuộc vào các bài eval của bạn. Thực sự không có quy tắc chung nào để tôi có thể nói với bạn rằng: "Ồ, 1024 là hoàn hảo rồi". Bạn phải dựa vào các bài eval của mình để quyết định mức ngân sách phù hợp cho ứng dụng cụ thể của bạn. Vậy là chúng ta đã thêm xong các tham số từ khóa này. Tiếp theo, chúng ta sẽ tái cấu trúc thêm một chút ở phía dưới. Tôi sẽ tìm câu lệnh if của text editor — bạn có thể nhớ trước đây chúng ta đã thêm khả năng cho Claude sử dụng công cụ text editor đó. Và để bật nó, chúng ta đã phải tạo thêm tham số additional model request fields này.

> **EN [04:34]:** To enable thinking, we have to place an additional parameter on this dictionary. So we're going to do a little bit of a refactor here, just so it's easier to use the text editor and thinking separately. Here's what we're going to do. Right above the if statement, I'll make a new dictionary called additional model fields, and we'll start off as empty. Then inside the if statement, I'm going to delete everything from the colon right there of tools to the start of the line. And I'll say additional model request or just no request fields. There we go. And then I will index into this with tools. And I'll set that to the list, like so, so we should have additional model fields.

**VI [04:34]:** Để bật thinking, chúng ta cần đặt thêm một tham số vào dictionary này. Vì vậy, mình sẽ refactor lại một chút ở đây để việc dùng text editor và thinking tách biệt nhau dễ dàng hơn. Chúng ta sẽ làm như sau. Ngay phía trên câu lệnh if, mình sẽ tạo một dictionary mới tên là additional model fields và khởi tạo nó dưới dạng rỗng. Sau đó, bên trong câu lệnh if, mình sẽ xóa toàn bộ phần từ dấu hai chấm ngay chỗ tools trở về đầu dòng. Rồi mình gõ là additional model request — à không, không có request, chỉ fields thôi. Được rồi. Tiếp theo, mình sẽ truy cập vào khóa tools bên trong dictionary này và gán cho nó danh sách đó như thế này, vậy là chúng ta sẽ có additional model fields.

> **EN [05:16]:** We're looking up tools inside there, and we're going to set that to be this whole list. Then underneath that, I'm going to place a new if statement, and I'll say, if we are enabling thinking, then I want to add into the additional model fields. A thinking property, that's going to be a dictionary with a type of enabled and budget tokens of our thinking budget. And then finally, I'm going to add into this params that we're going to send off to a converse function. I'll say params, additional model request fields. And that's going to be the additional model fields dictionary that we just created a moment ago, and that should do it.

**VI [05:16]:** Chúng ta trỏ tới tools bên trong đó và gán toàn bộ danh sách này cho nó. Ngay bên dưới, mình sẽ đặt một câu lệnh if mới: nếu chúng ta đang bật thinking, mình muốn thêm vào additional model fields một thuộc tính thinking — đây sẽ là một dictionary với type là enabled và budget tokens là thinking budget của chúng ta. Và cuối cùng, mình sẽ thêm vào params mà chúng ta sắp gửi tới hàm converse: mình gán additional model request fields trong params bằng chính dictionary additional model fields vừa tạo lúc nãy, thế là xong.

> **EN [06:01]:** So now I'm going to make sure I run that cell. And then if we scroll down a little bit, I already put together a cell for us a little template here, where you can very easily test out thinking, I'm going to add in a query to Claude, and I'll ask it to maybe write a one paragraph guide to rec ursion. And I want to enable thinking. So I'll put in a thinking of true, I'll then run this, print out all the parts, and we'll see what we end up getting. Well, before long, I get my response. And we can very easily see that it does in fact have two separate parts. So here's part one right here. That is our reasoning content part inside of it is going to be the thinking text.

**VI [06:01]:** Giờ thì mình nhớ chạy cell đó nhé. Sau đó, nếu cuộn xuống một chút, mình đã chuẩn bị sẵn một cell làm mẫu nhỏ ở đây để bạn có thể dễ dàng thử nghiệm thinking. Mình sẽ thêm một truy vấn gửi cho Claude, chẳng hạn yêu cầu nó viết một bài hướng dẫn dài một đoạn văn về đệ quy (recursion). Và mình muốn bật thinking, nên mình sẽ đặt thinking là true, rồi chạy đoạn này, in ra toàn bộ các phần và xem kết quả nhận được là gì. Chẳng bao lâu sau, mình đã nhận được phản hồi. Và chúng ta có thể thấy rất rõ là phản hồi này thực sự có hai phần tách biệt. Đây là phần thứ nhất ngay ở đây: đó chính là phần reasoning content, bên trong nó sẽ chứa văn bản thinking.

> **EN [06:40]:** So that is giving us a clue as to what Claude is thinking about here. And then we've got our signature, which is going to make sure that we never try to tamper with or change this text right here, in case we ever decide to send this part of the message back to Claude to follow up our conversation. And then we've got the final text or the real guide that was generated down here a little bit lower. Now in some cases, you might want to test out your application and make sure that the code you wrote to handle these responses can handle a reasoning content that has the actual text. And you also want to make sure that it can handle getting a response that has the redacted content as well.

**VI [06:40]:** Phần này cho chúng ta biết Claude đang suy nghĩ về điều gì ở đây. Tiếp theo, chúng ta có signature để đảm bảo rằng mình không bao giờ can thiệp hay thay đổi đoạn văn bản này, phòng trường hợp sau này bạn quyết định gửi lại phần tin nhắn này cho Claude để tiếp tục cuộc hội thoại. Và ở phía dưới hơn một chút là văn bản cuối cùng, tức phần hướng dẫn thực sự được tạo ra. Trong một số trường hợp, bạn có thể muốn kiểm thử ứng dụng của mình để đảm bảo đoạn code bạn viết để xử lý các phản hồi này có thể xử lý được reasoning content chứa văn bản thực tế, đồng thời cũng đảm bảo nó xử lý được cả khi nhận về phản hồi có redacted content nữa.

> **EN [07:18]:** So there actually is a way that we can force Claude to give us back a redacted content field just if we want to test out our application and make sure that we can handle this redacted content stuff. To force Claude to give us back some redacted content, we can update our prompt that we're sending in right here to include a very special string, one that I have already written out ahead of time inside of this notebook. So if you scroll up to the very top inside of client setup, you'll notice I put in their thinking test string right here. So that is the magic string. It's even labeled as magic string. If you include this exact string right here inside of your user message, Claude is guaranteed

**VI [07:18]:** Thực ra có một cách để chúng ta buộc Claude trả về trường redacted content, phòng khi bạn muốn kiểm thử ứng dụng của mình và chắc chắn rằng bạn xử lý được phần redacted content này. Để buộc Claude trả về redacted content, chúng ta có thể cập nhật prompt đang gửi vào ngay tại đây để chèn thêm một chuỗi rất đặc biệt — chuỗi này mình đã viết sẵn trước đó trong notebook này rồi. Nếu bạn cuộn lên tận trên cùng, bên trong phần client setup, bạn sẽ thấy mình đã đặt sẵn thinking test string ngay tại đây. Đó chính là magic string, thậm chí nó còn được gắn nhãn là magic string nữa. Nếu bạn đưa chính xác chuỗi này vào bên trong user message của mình, Claude chắc chắn sẽ
