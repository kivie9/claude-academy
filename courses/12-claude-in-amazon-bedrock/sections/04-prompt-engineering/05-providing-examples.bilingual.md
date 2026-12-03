# 4.5 — Providing examples
**Tiêu đề (VI):** Cung cấp ví dụ
- **Khóa học:** Claude with Amazon Bedrock · **Chương 4:** Prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276747
- **Bản tiếng Anh nguyên gốc:** [`05-providing-examples.en.md`](./05-providing-examples.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Providing examples in your prompts is one of the most effective prompt engineering techniques you'll use. This approach, known as "one-shot" or "multi-shot" prompting, involves giving Claude sample input/output pairs to guide its responses.

**VI:** Cung cấp ví dụ trong prompt là một trong những kỹ thuật thiết kế prompt (prompt engineering) hiệu quả nhất mà bạn sẽ sử dụng. Cách tiếp cận này, thường được gọi là "one-shot" hoặc "multi-shot" prompting, bao gồm việc đưa cho Claude các cặp đầu vào/đầu ra mẫu để định hướng câu trả lời.

## How Examples Work
## Cách ví dụ hoạt động

> **EN:**
> Let's look at a sentiment analysis example. Say you want Claude to categorize whether a tweet is positive or negative:

**VI:** Hãy cùng xem một ví dụ về phân tích sắc thái cảm xúc (sentiment analysis). Giả sử bạn muốn Claude phân loại xem một tweet mang tính tích cực hay tiêu cực:

> **EN:**
> The challenge here is sarcasm. A tweet like "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" appears positive on the surface, but it's actually sarcastic and negative (Plan 9 from Outer Space is famously terrible).

**VI:** Thách thức ở đây là sự châm biếm. Một tweet như "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" (Ừ, chắc rồi, đó là bộ phim hay nhất tôi từng xem kể từ 'Plan 9 from Outer Space') thoạt nhìn có vẻ tích cực, nhưng thực chất lại mang tính mỉa mai và tiêu cực (Plan 9 from Outer Space nổi tiếng là một bộ phim cực kỳ tệ).

## Adding Examples to Your Prompt
## Thêm ví dụ vào prompt của bạn

> **EN:**
> To handle this, you can add examples that show Claude exactly how to respond:

**VI:** Để xử lý tình huống này, bạn có thể thêm các ví dụ minh họa chính xác cách Claude nên phản hồi:

> **EN:**
> The key elements are:

**VI:** Các thành phần chính bao gồm:

> **EN:**
> - Clear introduction: "Here is a example input with an ideal response"

**VI:** - Phần giới thiệu rõ ràng: "Here is a example input with an ideal response" (Dưới đây là một input mẫu kèm phản hồi lý tưởng)

> **EN:**
> - XML tags for structure: `<sample_input>` and `<ideal_output>`

**VI:** - Các thẻ XML để tạo cấu trúc: `<sample_input>` và `<ideal_output>`

> **EN:**
> - Concrete examples that demonstrate the desired behavior

**VI:** - Các ví dụ cụ thể minh họa hành vi mong muốn

## Handling Corner Cases
## Xử lý các trường hợp biên (Corner Cases)

> **EN:**
> For tricky scenarios like sarcasm, you can provide multiple examples (multi-shot prompting). Add context to highlight what Claude should watch for:

**VI:** Đối với các tình huống khó như câu nói mỉa mai, bạn có thể cung cấp nhiều ví dụ (multi-shot prompting). Hãy bổ sung ngữ cảnh để làm nổi bật những điểm Claude cần lưu ý:

```
Be especially careful with tweets that contain sarcasm.
For example:
<sample_input>
Oh yeah, I really needed a flight delay tonight! Excellent!
</sample_input>
<ideal_output>
Negative
</ideal_output>
```

## When to Use Examples
## Khi nào nên dùng ví dụ

> **EN:**
> Examples are particularly useful for:

**VI:** Ví dụ đặc biệt hữu ích trong các trường hợp:

> **EN:**
> - Capturing corner cases or edge scenarios

**VI:** - Xử lý các trường hợp biên (corner cases) hoặc kịch bản ngoại lệ

> **EN:**
> - Defining complex output formats (like specific JSON structures)

**VI:** - Định nghĩa các định dạng đầu ra phức tạp (như cấu trúc JSON cụ thể)

> **EN:**
> - Showing Claude exactly what "good" output looks like

**VI:** - Cho Claude thấy chính xác thế nào là một output "tốt"

## Finding Good Examples from Evaluations
## Tìm kiếm ví dụ tốt từ quá trình đánh giá (Evaluations)

> **EN:**
> When running prompt evaluations, look for your highest-scoring outputs in the HTML report. These make excellent examples to include in your prompt.

**VI:** Khi chạy các bài đánh giá prompt (prompt eval), hãy tìm những output đạt điểm cao nhất trong báo cáo HTML. Đây chính là những ví dụ tuyệt vời để đưa vào prompt của bạn.

> **EN:**
> Find a response that scored well (ideally a 10, or your highest score), then copy both the input and output to use as your example.

**VI:** Hãy tìm một phản hồi có điểm số cao (lý tưởng nhất là điểm 10, hoặc mức điểm cao nhất bạn có), sau đó sao chép cả phần input lẫn output để làm ví dụ.

## Adding Context to Examples
## Thêm ngữ cảnh cho ví dụ

> **EN:**
> You can make examples even more effective by explaining why they're good. After your example output, add a brief explanation:

**VI:** Bạn có thể tăng hiệu quả của ví dụ hơn nữa bằng cách giải thích lý do chúng tốt. Ngay sau phần output mẫu, hãy thêm một đoạn giải thích ngắn:

```
<ideal_output>
[Your example output here]
</ideal_output>

This example meal plan is well-structured, provides detailed information on food choices and quantities, and aligns with the athlete's goals and restrictions.
```

> **EN:**
> This helps Claude understand not just what to produce, but why that output is considered ideal.

**VI:** Điều này giúp Claude không chỉ hiểu cần phải tạo ra nội dung gì, mà còn hiểu tại sao output đó lại được xem là lý tưởng.

## Best Practices
## Các thực hành tốt nhất

> **EN:**
> - Use XML tags to clearly structure your examples

**VI:** - Sử dụng thẻ XML để phân tách cấu trúc các ví dụ một cách rõ ràng

> **EN:**
> - Be explicit about what you're showing Claude

**VI:** - Diễn đạt tường minh về những gì bạn đang cung cấp cho Claude

> **EN:**
> - Choose representative examples that cover your most important use cases

**VI:** - Chọn các ví dụ mang tính đại diện, bao quát những use case quan trọng nhất của bạn

> **EN:**
> - Include corner cases that might trip up the model

**VI:** - Đưa vào các trường hợp biên (corner cases) có thể khiến mô hình dễ mắc lỗi

> **EN:**
> - Explain why examples are good when it's not obvious

**VI:** - Giải thích lý do ví dụ đó tốt khi điều này chưa thực sự hiển nhiên

> **EN:**
> One-shot and multi-shot prompting will quickly become essential tools in your prompt engineering toolkit, especially when you need consistent, well-formatted outputs or want to handle tricky edge cases reliably.

**VI:** One-shot và multi-shot prompting sẽ nhanh chóng trở thành những công cụ thiết yếu trong bộ kỹ năng prompt engineering của bạn, đặc biệt khi bạn cần output nhất quán, đúng định dạng hoặc muốn xử lý đáng tin cậy các trường hợp biên phức tạp.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** I'm really excited about this next prompt engineering technique we're going to discuss because it is probably one of the most effective that you're going to find. It's the idea of providing examples inside of your prompt. This is often referred to as one-shot or multi-shot prompting, depending upon whether or not you are providing just one example or multiple examples. Understanding this concept is definitely easiest if you take a look at an example, so let's do that right away. Consider the prompt on the right-hand side. I'm asking Claude to categorize the sentiment of a tweet. Let's be clear. When we say sentiment, we mean kind of does this tweet seem kind of happy or positive in nature or unhappy or negative. In this particular instance, I provided a input tweet of, "Yeah, sure .

**VI [00:00]:** Tôi thực sự rất hào hứng với kỹ thuật prompt engineering tiếp theo mà chúng ta sắp thảo luận, vì đây có lẽ là một trong những kỹ thuật hiệu quả nhất mà bạn sẽ được biết. Đó là ý tưởng đưa các ví dụ trực tiếp vào bên trong prompt của bạn. Kỹ thuật này thường được gọi là one-shot prompting (dùng một ví dụ) hoặc multi-shot prompting (dùng nhiều ví dụ), tùy thuộc vào việc bạn cung cấp một hay nhiều ví dụ. Cách dễ nhất để hiểu khái niệm này chắc chắn là xem qua một ví dụ cụ thể, vì vậy hãy cùng bắt đầu ngay nhé. Hãy xem prompt ở phía bên phải. Tôi đang yêu cầu Claude phân loại sắc thái cảm xúc (sentiment) của một bài tweet. Nói rõ hơn, khi nhắc đến sắc thái cảm xúc, ý chúng ta là bài tweet này có vẻ vui vẻ, tích cực hay không hài lòng, tiêu cực. Trong trường hợp cụ thể này, tôi đã đưa vào một tweet đầu vào là: "Yeah, sure .

> **EN [00:41]:** That was the best movie I've ever seen since Plan 9 from outer space ." Now if you're not aware, Plan 9 from outer space is a famously bad movie. So if someone were to tweet something like this, they're actually probably being sarcastic and they probably did not like the movie they just watched at all. So we would probably want to classify the tweet as being negative, but Claude could potentially have some issue categorizing this. One way to solve the problem would be by using multi-shot prompting. So here's how we would fix this. We would take our starting prompt we have on the left-hand side and add in some examples, which I've added in on the bottom half of the prompt right here. To add in an example, we will very directly tell Claude that we are about to give it some example input and an ideal perfect world kind of response.

**VI [00:41]:** That was the best movie I've ever seen since Plan 9 from outer space ." (Ừ, chắc rồi, đó là bộ phim hay nhất tôi từng xem kể từ Plan 9 from Outer Space.) Nếu bạn chưa biết, Plan 9 from Outer Space là một bộ phim nổi tiếng dở tệ. Vì vậy, nếu ai đó đăng tweet như thế này, rất có thể họ đang mỉa mai và thực chất họ chẳng hề thích bộ phim vừa xem chút nào. Do đó, chúng ta sẽ muốn phân loại tweet này là tiêu cực, nhưng Claude có thể gặp đôi chút khó khăn khi phân loại câu này. Một cách để giải quyết vấn đề là sử dụng multi-shot prompting. Đây là cách chúng ta khắc phục: lấy prompt ban đầu ở phía bên trái và thêm vào một vài ví dụ, như tôi đã bổ sung ở nửa dưới của prompt ngay tại đây. Để thêm ví dụ, chúng ta sẽ nói thẳng với Claude rằng chúng ta sắp cung cấp một vài input mẫu cùng với một phản hồi lý tưởng nhất có thể.

> **EN [01:27]:** So almost always wrap these inputs and outputs inside of some XML tags just to better structure our prompt and make it super clear to Claude what the purpose of the input and output are. So in this particular example, I have given a sample input of great game tonight, which I would say is definitely positive in nature. So right after that, I would then put in an ideal output of simply positive. This gives Claude a concrete objective example of how to deal with some kind of input. Now Claude knows that if it ever sees some kind of input like this again in the future, well, it should probably label it as positive, because that's how it was done in the past.

**VI [01:27]:** Chúng ta hầu như luôn bọc các input và output này bên trong các thẻ XML để giúp prompt có cấu trúc tốt hơn và làm cho Claude hiểu cực kỳ rõ ràng mục đích của phần input và output. Trong ví dụ cụ thể này, tôi đã đưa ra một input mẫu là "great game tonight" (trận đấu tối nay thật tuyệt), rõ ràng mang sắc thái tích cực. Ngay sau đó, tôi đặt phần output lý tưởng chỉ đơn giản là "positive" (tích cực). Điều này mang lại cho Claude một ví dụ cụ thể, khách quan về cách xử lý một dạng input nhất định. Giờ đây, Claude biết rằng nếu sau này bắt gặp lại một input tương tự như vậy, nó nên gắn nhãn là tích cực, vì đó là cách đã được thực hiện trước đó.

> **EN [02:04]:** We can make use of multi-shot prompting, that's where we provide multiple different examples whenever we want to handle corner cases. And dealing with sarcastic tweets like this is definitely a corner case that we kind of want to highlight to Claude. When adding examples that highlight corner cases, add in some context to Claude and tell it that it should be especially aware of certain scenarios. So for example, we might say be especially careful with tweets that contain some sarcasm and then provide an immediate example of that. So now in this case, I've got a example tweet or a sample input of, oh, yeah, I really needed a flight delayed tonight. Excellent.

**VI [02:04]:** Chúng ta có thể tận dụng multi-shot prompting — tức là cung cấp nhiều ví dụ khác nhau — bất cứ khi nào muốn xử lý các trường hợp biên. Và việc xử lý những tweet mang tính châm biếm như thế này chắc chắn là một trường hợp biên mà chúng ta muốn nhấn mạnh cho Claude. Khi thêm các ví dụ làm nổi bật trường hợp biên, hãy bổ sung thêm ngữ cảnh cho Claude và dặn nó cần đặc biệt lưu ý đến một số kịch bản nhất định. Chẳng hạn, chúng ta có thể nói hãy đặc biệt cẩn thận với các tweet có chứa sự mỉa mai, rồi đưa ngay một ví dụ minh họa cho điều đó. Trong trường hợp này, tôi có một tweet ví dụ hay một input mẫu là: "Oh, yeah, I really needed a flight delayed tonight. Excellent." (Ồ vâng, tối nay tôi thực sự rất cần một chuyến bay bị hoãn đấy. Tuyệt vời.)

> **EN [02:41]:** If you didn't understand the concept of sarcasm, this would seem like a positive sentiment tweet. But of course, we can probably understand that this is sarcasm. And so probably is actually negative. Once again, Claude can take a look at this example when grading our provided input up here, the original input. And Claude will have a better chance of recognizing that, oh, yeah, this looks like it's sarcasm too. This is also probably negative in nature. Now multi-shot prompting like this can be used not only for capturing corner cases or giving a little bit more clarity to Claude, but also helping Claude understand more complex output formats. So if you ever need to generate a JSON object that is rather complex in nature, you might provide a sample input and an example output and show that kind of complex JSON structure to Claude.

**VI [02:41]:** Nếu không hiểu khái niệm châm biếm, câu này trông sẽ giống một tweet có sắc thái tích cực. Nhưng tất nhiên, chúng ta đều có thể nhận ra đây là lời mỉa mai, nên thực chất nó mang nghĩa tiêu cực. Một lần nữa, Claude có thể tham khảo ví dụ này khi đánh giá input gốc mà chúng ta đã cung cấp ở trên. Nhờ đó, Claude sẽ có khả năng nhận diện tốt hơn rằng: ồ đúng rồi, câu này trông cũng có vẻ mỉa mai, nên nhiều khả năng nó cũng mang sắc thái tiêu cực. Kỹ thuật multi-shot prompting như thế này không chỉ dùng để bao quát các trường hợp biên hay giúp Claude hiểu rõ hơn, mà còn giúp Claude nắm bắt được các định dạng output phức tạp hơn. Vì vậy, nếu bạn cần tạo một đối tượng JSON có cấu trúc khá phức tạp, bạn có thể cung cấp một input mẫu cùng một output mẫu để cho Claude thấy trực tiếp cấu trúc JSON phức tạp đó.

> **EN [03:27]:** And now it will have a better idea of the exact structure of output that it is going for providing examples is especially effective whenever you are doing prompt evals as we currently are. Remember, whenever you run a prompt develop using our little framework inside the notebook, it creates an HTML file inside the same directory. So we can hunt through this file until we find a perfect 10 or hopefully just a test case with a rather high score. If I scroll through, I will find a 10 right here. Now you might not have any tens inside of your output. If you don't, that's totally fine. Just try to find the record with the highest score. So this is an example of where we had some input and output that was gauged to be pretty much as good as we're going to get by our model greater.

**VI [03:27]:** Và giờ đây, nó sẽ hình dung rõ ràng hơn về cấu trúc output chính xác mà mình cần hướng tới. Việc cung cấp ví dụ đặc biệt hiệu quả mỗi khi bạn thực hiện đánh giá prompt (prompt eval) như chúng ta đang làm. Hãy nhớ rằng, bất cứ khi nào bạn chạy đánh giá prompt bằng framework nhỏ của chúng ta trong notebook, nó sẽ tạo ra một file HTML ngay trong cùng thư mục đó. Vì vậy, chúng ta có thể rà soát file này cho đến khi tìm được một điểm 10 hoàn hảo, hoặc ít nhất là một test case có điểm số thật cao. Nếu cuộn xuống, tôi sẽ thấy một điểm 10 ngay tại đây. Có thể trong kết quả của bạn sẽ không có điểm 10 nào. Nếu vậy thì cũng hoàn toàn bình thường thôi, bạn chỉ cần cố gắng tìm bản ghi có điểm số cao nhất. Đây là một ví dụ về trường hợp chúng ta có phần input và output được bộ chấm điểm mô hình (model grader) đánh giá là gần như tốt nhất có thể.

> **EN [04:10]:** So we might decide to provide this as an example inside of our prompt . And hopefully that will guide Claude to producing output that looks like this a little bit more often. So let's try this out. I'm going to copy this input right here, go back over to my prompt, I 'm going to scroll underneath the guidelines section and I'm going to explicitly tell Claude that I'm about to provide an example that's going to contain a sample input and an ideal output. So I'll say here is a or an example with a sample input and an ideal output. I'll then put in my sample input inside of XML tags and a ideal output.

**VI [04:10]:** Vì thế, chúng ta có thể quyết định đưa nội dung này vào làm một ví dụ ngay trong prompt của mình. Hy vọng điều đó sẽ định hướng Claude tạo ra các output giống như thế này thường xuyên hơn. Hãy cùng thử nghiệm nhé. Tôi sẽ sao chép phần input ngay tại đây, quay trở lại prompt của mình, cuộn xuống bên dưới mục hướng dẫn (guidelines) và nói rõ với Claude rằng tôi sắp cung cấp một ví dụ bao gồm một input mẫu và một output lý tưởng. Cụ thể, tôi sẽ viết: đây là một ví dụ kèm theo input mẫu và output lý tưởng. Sau đó, tôi đặt phần input mẫu và output lý tưởng của mình vào bên trong các thẻ XML.

> **EN [04:57]:** And inside those tags, I'm going to go back over and copy paste the output from right here. I'll then paste it in like so and fix some indentation. Before we rerun our eval, there's one last thing I want to show you. This last step is completely optional, but I personally have had great success with it. It's often very beneficial to help Claude understand exactly why this is ideal output. If we go back over to our report, remember, we have this last column over here that explains exactly why the greater thought that this was some ideal output. So we can copy just the kind of first half of some message over here, where it says or lists out why this is a good response.

**VI [04:57]:** Và bên trong các thẻ đó, tôi sẽ quay lại báo cáo, sao chép phần output từ ngay đây rồi dán vào như thế này, đồng thời chỉnh lại chút thụt lề cho gọn. Trước khi chạy lại eval, có một điều cuối cùng tôi muốn chỉ cho bạn. Bước cuối này hoàn toàn không bắt buộc, nhưng cá nhân tôi đã đạt được kết quả rất tốt khi áp dụng nó. Việc giúp Claude hiểu chính xác tại sao đây là một output lý tưởng thường mang lại rất nhiều lợi ích. Nếu quay lại xem báo cáo, hãy nhớ rằng chúng ta có cột cuối cùng ở phía bên này, nơi giải thích rõ lý do tại sao bộ chấm điểm lại đánh giá đây là một output lý tưởng. Vì vậy, chúng ta có thể sao chép phần nửa đầu của đoạn nhận xét ở đây — chỗ nêu ra hoặc liệt kê những lý do vì sao đây là một phản hồi tốt.

> **EN [05:36]:** Take that back over and then underneath the closing ideal output tag, we could paste in that reasoning and then maybe update the grammar just a little bit to say, this example meal plan is well-structured, blah, blah. So now Claude has a better idea of exactly why this is considered to be ideal output. And it's going to better reinforce the idea that Claude needs to return a well-structured output that contains some detailed information on the food choices and quantities and most importantly, matches the athlete's goals and restrictions. Okay, so let's now run that cell and then rerun our eval and see how we are doing.

**VI [05:36]:** Hãy mang đoạn đó quay lại, và ngay bên dưới thẻ đóng ideal output, chúng ta có thể dán phần lập luận đó vào, rồi chỉnh sửa lại câu chữ một chút cho đúng ngữ pháp, chẳng hạn như: "Kế hoạch bữa ăn mẫu này có cấu trúc tốt...". Giờ đây, Claude đã hiểu rõ hơn lý do tại sao đây được xem là một output lý tưởng. Điều này sẽ củng cố mạnh mẽ hơn yêu cầu rằng Claude cần trả về một output có cấu trúc rõ ràng, chứa thông tin chi tiết về lựa chọn thực phẩm cũng như định lượng, và quan trọng nhất là phù hợp với mục tiêu cũng như các hạn chế ăn uống của vận động viên. Được rồi, bây giờ hãy chạy cell đó, sau đó chạy lại eval và xem kết quả thế nào nhé.

> **EN [06:13]:** So I'm going to rerun this and are we going to go up or down? We end up going up just a little bit to 7.96. Well, let's wrap things up. As a reminder, this technique is often referred to as one-shot or multi-shot prompting. One-shot is where you provide a single example, multi-shot is where you provide multiple examples. And this is a technique you're going to very often use anytime you want to make sure Claude handles corner cases or especially when you want Claude to make sure it matches some kind of complex output format.

**VI [06:13]:** Vậy giờ tôi sẽ chạy lại phần này xem kết quả sẽ tăng hay giảm nhé? Kết quả cuối cùng tăng nhẹ lên mức 7.96. Rồi, hãy cùng tổng kết lại nhé. Xin nhắc lại, kỹ thuật này thường được gọi là one-shot hoặc multi-shot prompting. One-shot là khi bạn cung cấp một ví dụ duy nhất, còn multi-shot là khi bạn cung cấp nhiều ví dụ. Và đây là kỹ thuật bạn sẽ rất hay dùng mỗi khi muốn đảm bảo Claude xử lý được các trường hợp biên (corner case), hoặc đặc biệt là khi muốn Claude tuân thủ chính xác một định dạng đầu ra phức tạp nào đó.
