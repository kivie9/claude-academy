# 5.5 — Providing examples
**Tiêu đề (VI):** Cung cấp ví dụ
- **Khóa học:** Claude on Google Cloud · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289177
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
> The challenge here is sarcasm. A tweet like "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" appears positive on the surface, but it's actually sarcastic and negative (Plan 9 is famously terrible).

**VI:** Thách thức ở đây là sự châm biếm. Một tweet như "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" thoạt nhìn có vẻ tích cực, nhưng thực chất lại mang ý mỉa mai và tiêu cực (Plan 9 nổi tiếng là một bộ phim cực kỳ tệ).

## Adding Examples to Your Prompt
## Thêm ví dụ vào prompt của bạn

> **EN:**
> To handle this, you can add examples that show Claude how to respond correctly:

**VI:** Để xử lý vấn đề này, bạn có thể thêm các ví dụ để chỉ cho Claude cách phản hồi chính xác:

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
> Multi-shot prompting shines when dealing with edge cases. For the sarcasm problem, you might add:

**VI:** Multi-shot prompting (đưa nhiều ví dụ trong prompt) phát huy hiệu quả rõ rệt khi xử lý các trường hợp ngoại lệ (edge case). Với bài toán câu nói châm biếm, bạn có thể thêm:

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

> **EN:**
> This gives Claude a clear pattern to recognize sarcastic content that might otherwise be misclassified.

**VI:** Điều này cung cấp cho Claude một mẫu nhận diện rõ ràng để phát hiện nội dung châm biếm vốn rất dễ bị phân loại nhầm.

## Complex Output Formats
## Định dạng đầu ra phức tạp

> **EN:**
> Examples are especially valuable when you need Claude to produce structured output like JSON objects or detailed reports. Instead of just describing the format, you show exactly what good output looks like.

**VI:** Các ví dụ đặc biệt hữu ích khi bạn cần Claude tạo ra đầu ra có cấu trúc như đối tượng JSON hoặc báo cáo chi tiết. Thay vì chỉ mô tả định dạng, bạn minh họa chính xác một đầu ra tốt trông như thế nào.

## Finding Good Examples from Evaluations
## Tìm kiếm ví dụ tốt từ quá trình đánh giá (Evaluations)

> **EN:**
> When running prompt evaluations, look for your highest-scoring outputs in the HTML report:

**VI:** Khi chạy các bài đánh giá prompt (prompt evaluation), hãy tìm những đầu ra đạt điểm cao nhất trong báo cáo HTML:

> **EN:**
> Find examples that scored 10 (or your highest available score) and use those input/output pairs as examples in your prompt. This helps Claude understand what "perfect" looks like for your specific task.

**VI:** Hãy tìm các ví dụ đạt điểm 10 (hoặc mức điểm cao nhất bạn có) và dùng chính những cặp input/output đó làm ví dụ trong prompt. Cách này giúp Claude hiểu thế nào là kết quả "hoàn hảo" cho tác vụ cụ thể của bạn.

## Adding Context to Examples
## Thêm ngữ cảnh cho ví dụ

> **EN:**
> For even better results, explain why an example is ideal. After showing the sample output, add a brief explanation:

**VI:** Để đạt kết quả tốt hơn nữa, hãy giải thích lý do vì sao một ví dụ là lý tưởng. Sau khi đưa ra đầu ra mẫu, hãy thêm một đoạn giải thích ngắn gọn:

```
</ideal_output>
This meal plan is well-structured, provides detailed information on food choices and quantities, and aligns with the athlete's goals and restrictions.
```

> **EN:**
> This reinforces the specific qualities that make the output valuable.

**VI:** Điều này giúp củng cố những tiêu chí cụ thể làm nên giá trị của đầu ra.

## Best Practices
## Các thực hành tốt nhất

> **EN:**
> - Use XML tags to clearly structure your examples

**VI:** - Sử dụng thẻ XML để phân tách cấu trúc các ví dụ một cách rõ ràng

> **EN:**
> - Start simple with one-shot prompting, then add more examples as needed

**VI:** - Bắt đầu đơn giản với one-shot prompting (đưa một ví dụ), sau đó bổ sung thêm ví dụ khi cần

> **EN:**
> - Focus on edge cases that Claude might struggle with

**VI:** - Tập trung vào các edge case (trường hợp biên) mà Claude có thể gặp khó khăn

> **EN:**
> - Include reasoning about why examples are good when possible

**VI:** - Bổ sung giải thích về lý do vì sao các ví dụ đó là tốt bất cứ khi nào có thể

> **EN:**
> - Test iteratively - add examples based on evaluation results

**VI:** - Kiểm thử lặp đi lặp lại — bổ sung ví dụ dựa trên kết quả eval

> **EN:**
> Examples are particularly powerful because they show rather than tell. Instead of trying to describe every nuance of what you want, you demonstrate it directly. This makes your prompts more reliable and helps Claude understand complex requirements that might be difficult to explain in words alone.

**VI:** Ví dụ đặc biệt hiệu quả vì chúng trực tiếp minh họa thay vì chỉ mô tả bằng lời. Thay vì cố gắng diễn giải từng sắc thái mong muốn, bạn trình bày trực tiếp kết quả mẫu. Điều này giúp prompt của bạn đáng tin cậy hơn và giúp Claude nắm bắt các yêu cầu phức tạp vốn khó giải thích chỉ bằng câu chữ.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** I'm really excited about this next prompt engineering technique we're going to discuss because it is probably one of the most effective that you're going to find. It's the idea of providing examples inside of your prompt. This is often referred to as one-shot or multi-shot prompting, depending upon whether or not you are providing just one example or multiple examples. Understanding this concept is definitely easiest if you take a look and example, so let's do that right away. Consider the prompt on the right-hand side. I'm asking Claude to categorize the sentiment of a tweet. Just be clear, when we say sentiment, we mean kind of, does this seem kind of happy or positive in nature or unhappy or negative? In this particular instance, I provided an input tweet of, yeah, sure, that was the best movie I've ever seen since Plan 9 for Matterspace.

**VI [00:00]:** Tôi thực sự hào hứng với kỹ thuật prompt engineering tiếp theo mà chúng ta sắp thảo luận, vì đây có lẽ là một trong những kỹ thuật hiệu quả nhất bạn từng gặp. Ý tưởng của nó là cung cấp các ví dụ ngay bên trong prompt. Kỹ thuật này thường được gọi là one-shot prompting hoặc multi-shot prompting, tùy thuộc vào việc bạn cung cấp chỉ một ví dụ hay nhiều ví dụ. Cách dễ nhất để hiểu khái niệm này chắc chắn là xem qua một ví dụ cụ thể, nên hãy bắt đầu ngay nhé. Hãy xem prompt ở phía bên phải. Tôi đang yêu cầu Claude phân loại sắc thái cảm xúc (sentiment) của một tweet. Nói rõ hơn, khi nhắc đến sentiment, ý chúng ta là liệu nội dung này có vẻ vui vẻ, tích cực hay không vui, tiêu cực. Trong trường hợp cụ thể này, tôi đã đưa vào một tweet đầu vào là: "Yeah, sure, that was the best movie I've ever seen since Plan 9 from Outer Space".

> **EN [00:45]:** Now if you're not aware, Plan 9 from Adder Space is a famously bad movie. So if someone were to tweet something like this, they're actually probably being sarcastic and they probably did not like the movie they just watched at all. So we would probably want to classify the suite as being negative. But Claude could potentially have some issue categorizing this. One way to solve the problem would be by using multi-shot prompting. So here's how we would fix this. We would take our starting prompt we have on the left-hand side and add in some examples, which I've added in on the bottom half of the prompt right here. To add in an example, we will very directly tell Claude that we are about to give it some example input and an ideal, perfect world kind of response. We'll almost always wrap these inputs and outputs inside of some XML tags, just to better structure our prompt and make it super clear to Claude with the purpose of the input and output R. So in this particular example, I have given a sample input of great game tonight, which I would say is definitely positive in nature.

**VI [00:45]:** Nếu bạn chưa biết thì Plan 9 from Outer Space là một bộ phim nổi tiếng dở tệ. Vì vậy, nếu ai đó đăng một tweet như thế này, rất có thể họ đang nói mỉa mai và thực sự chẳng thích bộ phim vừa xem chút nào. Do đó, chúng ta sẽ muốn phân loại tweet này là tiêu cực. Nhưng Claude có thể sẽ gặp chút khó khăn khi phân loại trường hợp này. Một cách để giải quyết vấn đề là sử dụng multi-shot prompting. Đây là cách chúng ta sẽ khắc phục: lấy prompt ban đầu ở phía bên trái và thêm vào một số ví dụ, như phần tôi đã bổ sung ở nửa dưới của prompt ngay tại đây. Để thêm ví dụ, chúng ta sẽ nói thẳng với Claude rằng mình sắp cung cấp một input mẫu kèm theo một phản hồi lý tưởng, hoàn hảo. Chúng ta gần như luôn bọc các input và output này trong các thẻ XML để cấu trúc prompt gọn gàng hơn và giúp Claude thấy thật rõ mục đích của input và output là gì. Trong ví dụ cụ thể này, tôi đã đưa ra một input mẫu là "great game tonight", nội dung này rõ ràng mang tính tích cực.

> **EN [01:44]:** So right after that, I would then put in an ideal output of simply positive. This gives Claude a concrete objective example of how to deal with some kind of input. So now Claude knows that if it ever sees some kind of input like this again in the future, well, it should probably label it as positive because that's how it was done in the past. We can make use of multi-shot prompting, that's where we provide multiple different examples whenever we want to handle corner cases. And dealing with sarcastic tweets like this is definitely a corner case that we kind of want to highlight to Claude. When adding examples that highlight corner cases, add in some context to Claude, until it should be especially aware of certain scenarios. So for example, we might say, be especially careful with tweets that contain some sarcasm, and then provide an immediate example of that. So now, in this case, I've got a example tweet or a sample input of, oh yeah, I really need a flight delayed tonight, excellent.

**VI [01:44]:** Ngay sau đó, tôi sẽ đặt một output lý tưởng đơn giản chỉ là "positive". Điều này mang lại cho Claude một ví dụ cụ thể, khách quan về cách xử lý một dạng input nhất định. Giờ đây Claude hiểu rằng nếu sau này gặp lại kiểu input tương tự, nó nên gắn nhãn là "positive" vì đó là cách đã được làm trước đây. Chúng ta có thể tận dụng multi-shot prompting — tức là cung cấp nhiều ví dụ khác nhau — bất cứ khi nào muốn xử lý các trường hợp ngoại lệ (corner case). Và việc xử lý những tweet châm biếm như thế này chắc chắn là một corner case mà chúng ta muốn nhấn mạnh cho Claude. Khi thêm các ví dụ làm nổi bật corner case, hãy cung cấp thêm ngữ cảnh và dặn Claude cần đặc biệt lưu ý một số tình huống nhất định. Ví dụ, chúng ta có thể viết: hãy đặc biệt cẩn thận với các tweet chứa yếu tố châm biếm, rồi đưa ngay một ví dụ minh họa cho điều đó. Vậy trong trường hợp này, tôi có một tweet ví dụ hay input mẫu là: "Oh yeah, I really need a flight delayed tonight, excellent."

> **EN [02:41]:** If you didn't understand the concept of sarcasm, this would seem like a positive sentiment tweet. But of course, we can probably understand that this is sarcasm and so it probably is actually negative. Once again, Claude can take a look at this example when grading our provided input up here, the original input, and Claude will have a better chance of recognizing that, oh yeah, this looks like it's sarcasm too, this is also probably negative in nature. Now, multi-shot prompting like this can be used not only for capturing corner cases or giving a little bit more clarity to Claude, but also helping Claude understand more complex output formats. So if you ever need to generate a JSON object that is rather complex in nature, you might provide a sample input and an example output and show that kind of complex JSON structure to Claude.

**VI [02:41]:** Nếu không hiểu khái niệm châm biếm, câu này nghe qua sẽ giống một tweet mang sắc thái tích cực. Nhưng tất nhiên, chúng ta có thể nhận ra đây là lời châm biếm và thực chất mang nghĩa tiêu cực. Một lần nữa, Claude có thể tham khảo ví dụ này khi đánh giá đầu vào gốc của chúng ta ở phía trên, và Claude sẽ có cơ hội nhận diện tốt hơn rằng: à đúng rồi, câu này trông cũng giống châm biếm đấy, khả năng cao cũng mang tính tiêu cực. Không chỉ dùng để bao quát các trường hợp biên hay làm rõ hơn cho Claude, multi-shot prompting như thế này còn giúp Claude hiểu được các định dạng đầu ra phức tạp hơn. Vì vậy, nếu bạn cần tạo ra một đối tượng JSON có cấu trúc khá phức tạp, bạn có thể cung cấp một đầu vào mẫu kèm một đầu ra ví dụ để cho Claude thấy trực tiếp cấu trúc JSON phức tạp đó.

> **EN [03:27]:** and now it will have a better idea of the exact structure of output that it is going for. Providing examples is especially effective whenever you are doing prompt evals as we currently are. Remember whenever you run a prompt eval using our little framework inside the notebook, it creates an HTML file inside the same directory. So we can hunt through this file until we find a perfect 10, or hopefully just a test case with a rather high score. If I scroll through, I will find a 10 right here. Now, you might not have any tens inside of your output. If you don't, that's totally fine. Just try to find the record with the highest score. So this is an example of where we had some input and output that was gauged to be pretty much as good as we're going to get by our model greater. So we might decide to provide this as an example inside of our prompt. And hopefully, that will guide Claude to producing output that looks like this a little bit more often.

**VI [03:27]:** và giờ đây Claude sẽ hình dung rõ hơn về cấu trúc output chính xác mà mình cần hướng tới. Việc cung cấp ví dụ đặc biệt hiệu quả bất cứ khi nào bạn thực hiện prompt eval như chúng ta đang làm hiện tại. Hãy nhớ rằng mỗi lần bạn chạy một prompt eval bằng framework nhỏ của chúng ta trong notebook, nó sẽ tạo ra một file HTML trong cùng thư mục. Nhờ đó, chúng ta có thể tìm kiếm trong file này cho đến khi thấy một kết quả đạt điểm 10 tuyệt đối, hoặc ít nhất là một test case có điểm số khá cao. Nếu cuộn xuống, tôi sẽ thấy một kết quả điểm 10 ngay đây. Tất nhiên, có thể trong đầu ra của bạn không có điểm 10 nào. Nếu không có cũng hoàn toàn bình thường, bạn chỉ cần tìm bản ghi có điểm số cao nhất. Đây chính là một ví dụ về cặp input và output được model chấm điểm đánh giá là gần như tốt nhất có thể rồi. Vì vậy, chúng ta có thể quyết định đưa cặp này làm ví dụ vào trong prompt. Hy vọng điều đó sẽ định hướng Claude tạo ra các output có chất lượng tương tự thường xuyên hơn.

> **EN [04:19]:** Let's try this out. I'm going to copy this input right here. Go back over to my prompt. I'm going to scroll underneath the guideline section. And I'm going to explicitly tell Claude that I'm about to provide it an example that's going to contain a sample input and an ideal output. So I'll say here is a or an example with a sample input and an ideal output. I'll then put in my sample input inside of XML tags. and a ideal output. And inside those tags, I'm going to go back over and copy paste the output from right here. I'll then paste it in like so and fix some indentation. Before we rerun our eval, there's one last thing I want to show you.

**VI [04:19]:** Hãy thử làm điều này nhé. Tôi sẽ sao chép phần input ngay tại đây, quay trở lại prompt của mình và cuộn xuống bên dưới phần hướng dẫn. Tiếp theo, tôi sẽ nói rõ với Claude rằng tôi sắp cung cấp cho nó một ví dụ gồm input mẫu và output lý tưởng. Vì vậy tôi sẽ viết đại ý là: đây là một ví dụ với input mẫu và output lý tưởng. Sau đó, tôi đặt input mẫu vào bên trong các thẻ XML, cùng với thẻ output lý tưởng. Và bên trong các thẻ đó, tôi quay lại sao chép và dán phần output từ đây sang. Tôi dán vào như thế này rồi chỉnh lại một chút thụt đầu dòng. Trước khi chạy lại eval, còn một điều cuối cùng tôi muốn chỉ cho bạn.

> **EN [05:10]:** This last step is completely optional, but I personally have had great success with it. It's often very beneficial to help Claude understand exactly why this is ideal output. If we go back over to our report, remember we have this last column over here that explains exactly why the greater thought that this was some ideal output. So we can copy just the kind of first half of some message over here where it says or lists out why this is a good response. Take that back over, and then underneath the closing ideal output tag, we could paste in that reasoning. And then maybe update the grammar just a little bit to say, this example meal plan is well structured, blah, blah. So now Claude has a better idea of exactly why this is considered to be ideal output. And it's going to better reinforce the idea that Claude needs to return a well structured output that contains some detailed information on the food choices and quantities, and most importantly, matches the athlete's goals and restrictions. Okay, so let's now run that cell and then rerun our eval and see how we are doing. So

**VI [05:10]:** Bước cuối cùng này hoàn toàn là tùy chọn, nhưng cá nhân tôi thấy nó mang lại hiệu quả rất cao. Việc giúp Claude hiểu chính xác vì sao đây là một output lý tưởng thường mang lại rất nhiều lợi ích. Nếu quay lại phần báo cáo, bạn nhớ là chúng ta có cột cuối cùng ở đây giải thích cụ thể lý do bộ chấm điểm đánh giá đây là một output lý tưởng. Vì vậy, chúng ta có thể sao chép nửa đầu của đoạn nhận xét liệt kê lý do vì sao đây là một phản hồi tốt. Mang đoạn đó quay lại, rồi dán phần lập luận này ngay bên dưới thẻ đóng ideal output. Sau đó có thể chỉnh lại câu chữ một chút cho mượt, chẳng hạn như: thực đơn mẫu này có cấu trúc rõ ràng, v.v. Nhờ vậy, Claude sẽ hiểu rõ hơn tại sao kết quả này được xem là lý tưởng. Điều đó cũng giúp củng cố yêu cầu rằng Claude cần trả về một output có cấu trúc chặt chẽ, chứa thông tin chi tiết về lựa chọn thực phẩm và định lượng, và quan trọng nhất là phù hợp với mục tiêu cũng như các hạn chế của vận động viên. Được rồi, giờ hãy chạy cell đó rồi chạy lại eval xem kết quả ra sao nhé.

> **EN [06:13]:** I'm going to rerun this and are we going to go up or down. We end up going up just a little bit to 7.96. Well, let's wrap things up. As a reminder, this technique is often referred to as one shot or multi-shot prompting. One shot is where you provide a single example, multi-shot is where you provide multiple examples. And this is a technique you're going to very often use anytime you want to make sure Claude handles corner cases, or especially when you want Claude to make sure it matches some kind of complex output format.

**VI [06:13]:** tôi sẽ chạy lại phần này, xem điểm số sẽ tăng hay giảm nhé. Cuối cùng chúng ta tăng nhẹ lên mức 7.96. Nào, hãy cùng tổng kết lại nhé. Nhắc lại một chút, kỹ thuật này thường được gọi là one-shot hoặc multi-shot prompting. One-shot là khi bạn cung cấp một ví dụ duy nhất, còn multi-shot là khi bạn cung cấp nhiều ví dụ. Và đây là kỹ thuật mà bạn sẽ sử dụng rất thường xuyên bất cứ khi nào muốn đảm bảo Claude xử lý được các trường hợp biên (corner cases), hoặc đặc biệt là khi bạn muốn chắc chắn Claude tuân thủ một định dạng đầu ra phức tạp nào đó.
