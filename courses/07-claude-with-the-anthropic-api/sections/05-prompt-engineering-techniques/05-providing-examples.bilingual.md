# 5.5 — Providing examples
**Tiêu đề (VI):** Cung cấp ví dụ
- **Khóa học:** Building with the Claude API · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287746
- **Bản tiếng Anh nguyên gốc:** [`05-providing-examples.en.md`](./05-providing-examples.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:01

**VI:** 00:01

> **EN:**
> 06:44

**VI:** 06:44

> **EN:**
> Providing examples in your prompts is one of the most effective prompt engineering techniques you'll use. This approach, known as "one-shot" or "multi-shot" prompting, involves giving Claude sample input/output pairs to guide its responses.

**VI:** Cung cấp ví dụ trong prompt là một trong những kỹ thuật thiết kế prompt (prompt engineering) hiệu quả nhất mà bạn sẽ sử dụng. Cách tiếp cận này, thường được gọi là "one-shot" hoặc "multi-shot" prompting, bao gồm việc đưa cho Claude các cặp đầu vào/đầu ra mẫu để định hướng câu trả lời.

## How Examples Work
## Cách ví dụ hoạt động

> **EN:**
> Let's look at a sentiment analysis example. Say you want Claude to categorize whether a tweet is positive or negative:

**VI:** Hãy cùng xem một ví dụ về phân tích sắc thái cảm xúc (sentiment analysis). Giả sử bạn muốn Claude phân loại xem một tweet mang tính tích cực hay tiêu cực:

> **EN:**
> The challenge here is sarcasm. A tweet like "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" appears positive on the surface, but it's actually sarcastic and negative (Plan 9 is famously one of the worst movies ever made).

**VI:** Thách thức ở đây nằm ở sự châm biếm. Một tweet như "Yeah, sure, that was the best movie I've seen since 'Plan 9 from Outer Space'" (Ờ, chắc chắn rồi, đó là bộ phim hay nhất tôi từng xem kể từ 'Plan 9 from Outer Space') thoạt nhìn có vẻ tích cực, nhưng thực chất lại mang tính châm biếm và tiêu cực (Plan 9 nổi tiếng là một trong những bộ phim tệ nhất từng được sản xuất).

## Adding Examples to Handle Corner Cases
## Thêm ví dụ để xử lý các trường hợp biên

> **EN:**
> To solve this, you can add examples that show Claude how to handle tricky cases:

**VI:** Để giải quyết vấn đề này, bạn có thể thêm các ví dụ hướng dẫn Claude cách xử lý những trường hợp hóc búa:

> **EN:**
> The improved prompt includes:

**VI:** Prompt sau khi cải thiện bao gồm:

> **EN:**
> - A clear positive example: "Great game tonight!" → "Positive"

**VI:** - Một ví dụ tích cực rõ ràng: "Great game tonight!" (Trận đấu tối nay tuyệt quá!) → "Positive"

> **EN:**
> - A sarcastic example: "Oh yeah, I really needed a flight delay tonight! Excellent!" → "Negative"

**VI:** - Một ví dụ mang tính châm biếm: "Oh yeah, I really needed a flight delay tonight! Excellent!" (Ồ vâng, tối nay tôi đang rất cần bị hoãn chuyến bay đây! Tuyệt vời!) → "Negative"

> **EN:**
> - Context explaining why sarcasm should be treated carefully

**VI:** - Ngữ cảnh giải thích lý do cần xử lý cẩn thận các câu mang tính châm biếm

> **EN:**
> Notice how the examples are wrapped in XML tags like `<sample_input>` and `<ideal_output>`. This structure makes it crystal clear to Claude what each part represents.

**VI:** Hãy chú ý cách các ví dụ được bọc trong các thẻ XML như `<sample_input>` và `<ideal_output>`. Cấu trúc này giúp Claude nhận biết cực kỳ rõ ràng ý nghĩa của từng phần.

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
> - Showing the exact style or tone you want

**VI:** - Minh họa chính xác văn phong hoặc giọng điệu mà bạn mong muốn

> **EN:**
> - Demonstrating how to handle ambiguous inputs

**VI:** - Hướng dẫn cách xử lý các đầu vào mơ hồ, thiếu rõ ràng

## One-Shot vs Multi-Shot
## One-Shot so với Multi-Shot

> **EN:**
> One-Shot : Provide a single example to establish the pattern

**VI:** One-Shot: Cung cấp một ví dụ duy nhất để thiết lập khuôn mẫu

> **EN:**
> Multi-Shot : Provide multiple examples to cover different scenarios

**VI:** Multi-Shot: Cung cấp nhiều ví dụ để bao quát các kịch bản khác nhau

> **EN:**
> Use multi-shot when you need to handle various edge cases or want to show different types of valid responses.

**VI:** Hãy dùng multi-shot khi bạn cần xử lý nhiều trường hợp biên hoặc muốn minh họa nhiều dạng phản hồi hợp lệ khác nhau.

## Finding Good Examples from Evaluations
## Tìm kiếm ví dụ tốt từ quá trình đánh giá (Evaluations)

> **EN:**
> When running prompt evaluations, look for your highest-scoring outputs to use as examples:

**VI:** Khi chạy eval cho prompt, hãy tìm những đầu ra đạt điểm cao nhất để làm ví dụ:

> **EN:**
> Find responses that scored 10 (or your highest available score) and use those input/output pairs as examples in your prompt. This helps Claude understand what "perfect" output looks like for your specific use case.

**VI:** Hãy tìm các phản hồi đạt điểm 10 (hoặc điểm số cao nhất hiện có) và sử dụng các cặp đầu vào/đầu ra đó làm ví dụ trong prompt. Điều này giúp Claude hiểu rõ một đầu ra "hoàn hảo" trông như thế nào đối với trường hợp sử dụng cụ thể của bạn.

## Adding Context to Examples
## Thêm ngữ cảnh cho ví dụ

> **EN:**
> Don't just provide the input/output pair - explain why the output is good:

**VI:** Đừng chỉ đưa ra cặp đầu vào/đầu ra — hãy giải thích thêm vì sao đầu ra đó lại tốt:

```
<ideal_output>
[Your example output here]
</ideal_output>

This example is well-structured, provides detailed information
on food choices and quantities, and aligns with the athlete's
goals and restrictions.
```

> **EN:**
> This additional context helps Claude understand the reasoning behind good responses, not just the format.

**VI:** Ngữ cảnh bổ sung này giúp Claude hiểu được lập luận đằng sau những phản hồi tốt, chứ không chỉ nắm bắt phần định dạng.

## Best Practices
## Các phương pháp hay nhất (Best Practices)

> **EN:**
> - Always use XML tags to structure your examples clearly

**VI:** - Luôn sử dụng thẻ XML để cấu trúc các ví dụ một cách rõ ràng

> **EN:**
> - Be explicit about what you're showing: "Here is an example input with an ideal response"

**VI:** - Nêu rõ bạn đang minh họa điều gì: "Here is an example input with an ideal response" (Đây là một đầu vào mẫu kèm theo phản hồi lý tưởng)

> **EN:**
> - Include examples that address your most common failure cases

**VI:** - Đưa vào các ví dụ giải quyết những trường hợp lỗi phổ biến nhất của bạn

> **EN:**
> - Explain why your example outputs are considered ideal

**VI:** - Giải thích lý do vì sao các đầu ra mẫu đó được xem là lý tưởng

> **EN:**
> - Keep examples relevant to your specific task

**VI:** - Giữ các ví dụ bám sát vào tác vụ cụ thể của bạn

> **EN:**
> Examples are especially powerful because they show rather than tell. Instead of trying to describe exactly what you want in words, you demonstrate it directly. This makes your prompts much more reliable and helps Claude understand subtle requirements that might be hard to express in instructions alone.

**VI:** Ví dụ đặc biệt hiệu quả vì chúng "làm mẫu" thay vì chỉ "nói suông". Thay vì cố gắng diễn tả chính xác điều bạn muốn bằng lời, bạn trình bày trực tiếp điều đó. Cách này giúp prompt trở nên đáng tin cậy hơn nhiều và hỗ trợ Claude nắm bắt các yêu cầu tinh tế vốn khó truyền đạt nếu chỉ dùng chỉ dẫn thông thường.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** I'm really excited about this next prompt engineering technique we're going to discuss because it is probably one of the most effective that you're going to find. It's the idea of providing examples inside of your prompt. This is often referred to as one-shot or multi-shot prompting, depending upon whether or not you are providing just one example or multiple examples. Understanding this concept is definitely easiest if you take a look and example, so let's do that right away. Consider the prompt on the right-hand side. I'm asking Claude to categorize the sentiment of a tweet. Just be clear, when we say sentiment, we mean kind of, does this seem kind of happy or positive in nature or unhappy or negative? In this particular instance, I provided an input tweet of, yeah, sure, that was the best movie I've ever seen since Plan 9 from Outer Space.

**VI [00:00]:** Tôi thực sự rất hào hứng với kỹ thuật prompt engineering tiếp theo mà chúng ta sắp thảo luận, bởi vì đây có lẽ là một trong những kỹ thuật hiệu quả nhất mà bạn sẽ bắt gặp. Đó là ý tưởng cung cấp các ví dụ ngay bên trong prompt của bạn. Kỹ thuật này thường được gọi là one-shot hoặc multi-shot prompting, tùy thuộc vào việc bạn chỉ cung cấp một ví dụ hay nhiều ví dụ. Cách dễ nhất để hiểu khái niệm này chắc chắn là xem qua một ví dụ cụ thể, vậy hãy bắt đầu ngay nhé. Hãy xem prompt ở phía bên phải. Tôi đang yêu cầu Claude phân loại sắc thái cảm xúc của một tweet. Nói rõ hơn, khi nhắc đến sắc thái cảm xúc, ý chúng tôi là liệu tweet này mang tính vui vẻ, tích cực hay không vui, tiêu cực. Trong trường hợp cụ thể này, tôi đã đưa vào một tweet đầu vào là: "Yeah, sure, that was the best movie I've ever seen since Plan 9 from Outer Space".

> **EN [00:45]:** Now if you're not aware, Plan 9 from Outer Space is a famously bad movie. So if someone were to tweet something like this, they're actually probably being sarcastic and they probably did not like the movie they just watched at all. So we would probably want to classify the tweet as being negative. But Claude could potentially have some issue categorizing this. One way to solve the problem would be by using multi-shot prompting. So here's how we would fix this. We would take our starting prompt we have on the left-hand side and add in some examples, which I've added in on the bottom half of the prompt right here. To add in an example, we will very directly tell Claude that we are about to give it some example input and an ideal, perfect world kind of response. We'll almost always wrap these inputs and outputs inside of some XML tags, just to better structure our prompt and make it super clear to Claude with the purpose of the input and output pair. So in this particular example, I have given a sample input of great game tonight, which I would say is definitely positive in nature.

**VI [00:45]:** Nếu bạn chưa biết, Plan 9 from Outer Space là một bộ phim dở tệ nổi tiếng. Vì vậy, nếu ai đó đăng một tweet như thế này, nhiều khả năng họ đang châm biếm và thực chất chẳng thích bộ phim vừa xem chút nào. Do đó, chúng ta sẽ muốn phân loại tweet này là tiêu cực. Tuy nhiên, Claude có thể sẽ gặp chút khó khăn khi phân loại câu này. Một cách để giải quyết vấn đề là sử dụng multi-shot prompting. Và đây là cách chúng ta khắc phục. Ta sẽ lấy prompt ban đầu ở phía bên trái và thêm vào một số ví dụ, như tôi đã bổ sung ở nửa dưới của prompt ngay tại đây. Để thêm ví dụ, ta sẽ nói rất trực tiếp với Claude rằng ta sắp cung cấp cho nó một đầu vào mẫu và một phản hồi lý tưởng, hoàn hảo. Chúng ta gần như luôn bọc các đầu vào và đầu ra này trong các thẻ XML, nhằm cấu trúc prompt tốt hơn và giúp Claude thấy cực kỳ rõ ràng mục đích của cặp đầu vào và đầu ra đó. Trong ví dụ cụ thể này, tôi đã đưa ra một đầu vào mẫu là "Great game tonight", câu này chắc chắn mang tính tích cực.

> **EN [01:44]:** So right after that, I would then put in an ideal output of simply positive. This gives Claude a concrete objective example of how to deal with some kind of input. So now Claude knows that if it ever sees some kind of input like this again in the future, well, it should probably label it as positive because that's how it was done in the past. We can make use of multi-shot prompting, that's where we provide multiple different examples whenever we want to handle corner cases. And dealing with sarcastic tweets like this is definitely a corner case that we kind of want to highlight to Claude. When adding examples that highlight corner cases, add in some context to Claude, and tell it should be especially aware of certain scenarios. So for example, we might say, be especially careful with tweets that contain some sarcasm, and then provide an immediate example of that. So now, in this case, I've got an example tweet or a sample input of, oh yeah, I really need a flight delayed tonight, excellent.

**VI [01:44]:** Ngay sau đó, tôi sẽ đặt một đầu ra lý tưởng chỉ đơn giản là "Positive". Điều này mang đến cho Claude một ví dụ khách quan, cụ thể về cách xử lý một dạng đầu vào nào đó. Nhờ vậy, từ nay về sau, nếu Claude bắt gặp một đầu vào tương tự, nó sẽ gán nhãn là tích cực vì trước đó đã được hướng dẫn làm như vậy. Chúng ta có thể tận dụng multi-shot prompting — tức là cung cấp nhiều ví dụ khác nhau — bất cứ khi nào cần xử lý các trường hợp biên. Và việc xử lý các tweet châm biếm như thế này chắc chắn là một trường hợp biên mà ta muốn lưu ý cho Claude. Khi thêm các ví dụ làm nổi bật trường hợp biên, hãy bổ sung thêm ngữ cảnh cho Claude và nhắc nó đặc biệt chú ý đến một số kịch bản nhất định. Chẳng hạn, ta có thể nói: hãy đặc biệt cẩn thận với các tweet có chứa yếu tố châm biếm, rồi đưa ngay một ví dụ minh họa cho điều đó. Trong trường hợp này, tôi có một tweet mẫu hay đầu vào mẫu là: "Oh yeah, I really need a flight delayed tonight, excellent".

> **EN [02:41]:** If you didn't understand the concept of sarcasm, this would seem like a positive sentiment tweet. But of course, we can probably understand that this is sarcasm and so it probably is actually negative. Once again, Claude can take a look at this example when grading our provided input up here, the original input, and Claude will have a better chance of recognizing that, oh yeah, this looks like it's sarcasm too, this is also probably negative in nature. Now, multi-shot prompting like this can be used not only for capturing corner cases or giving a little bit more clarity to Claude, but also helping Claude understand more complex output formats. So if you ever need to generate a JSON object that is rather complex in nature, you might provide a sample input and an example output and show that kind of complex JSON structure to Claude.

**VI [02:41]:** Nếu không hiểu khái niệm châm biếm, câu này nghe qua sẽ giống một tweet mang sắc thái tích cực. Nhưng tất nhiên, chúng ta có thể nhận ra đây là lời châm biếm và thực chất mang nghĩa tiêu cực. Một lần nữa, Claude có thể tham khảo ví dụ này khi đánh giá đầu vào gốc của chúng ta ở phía trên, và Claude sẽ có cơ hội nhận diện tốt hơn rằng: à đúng rồi, câu này trông cũng giống châm biếm đấy, khả năng cao cũng mang tính tiêu cực. Không chỉ dùng để bao quát các trường hợp biên hay làm rõ hơn cho Claude, multi-shot prompting như thế này còn giúp Claude hiểu được các định dạng đầu ra phức tạp hơn. Vì vậy, nếu bạn cần tạo ra một đối tượng JSON có cấu trúc khá phức tạp, bạn có thể cung cấp một đầu vào mẫu kèm một đầu ra ví dụ để cho Claude thấy trực tiếp cấu trúc JSON phức tạp đó.

> **EN [03:27]:** And now it will have a better idea of the exact structure of output that it is going for. Providing examples is especially effective whenever you are doing prompt evals as we currently are. Remember whenever you run a prompt eval using our little framework inside the notebook, it creates an HTML file inside the same directory. So we can hunt through this file until we find a perfect 10, or hopefully just a test case with a rather high score. If I scroll through, I will find a 10 right here. Now, you might not have any tens inside of your output. If you don't, that's totally fine. Just try to find the record with the highest score. So this is an example of where we had some input and output that was gauged to be pretty much as good as we're going to get by our model grader. So we might decide to provide this as an example inside of our prompt. And hopefully, that will guide Claude to producing output that looks like this a little bit more often.

**VI [03:27]:** Và lúc đó nó sẽ hình dung chính xác hơn về cấu trúc đầu ra cần hướng tới. Việc cung cấp ví dụ đặc biệt hiệu quả khi bạn đang chạy prompt eval như chúng ta đang làm hiện tại. Hãy nhớ rằng mỗi khi bạn chạy prompt eval bằng framework nhỏ của chúng ta trong notebook, nó sẽ tạo ra một file HTML ngay trong cùng thư mục. Nhờ đó, ta có thể dò tìm trong file này cho đến khi thấy một trường hợp đạt điểm 10 tuyệt đối, hoặc ít nhất là một test case có điểm số khá cao. Khi cuộn qua danh sách, tôi tìm thấy một kết quả đạt điểm 10 ngay đây. Có thể trong kết quả của bạn không có điểm 10 nào. Nếu vậy cũng hoàn toàn bình thường, cứ tìm bản ghi có điểm cao nhất là được. Đây chính là một ví dụ về cặp đầu vào và đầu ra được trình chấm điểm bằng mô hình (model grader) đánh giá là tốt nhất có thể rồi. Vì vậy, ta có thể quyết định đưa nó vào làm ví dụ trong prompt của mình. Và hy vọng rằng điều đó sẽ dẫn hướng Claude tạo ra các đầu ra có chất lượng tương tự thường xuyên hơn.

> **EN [04:19]:** Let's try this out. I'm going to copy this input right here. Go back over to my prompt. I'm going to scroll underneath the guideline section. And I'm going to explicitly tell Claude that I'm about to provide it an example that's going to contain a sample input and an ideal output. So I'll say here is a an example with a sample input and an ideal output. I'll then put in my sample input inside of XML tags. and an ideal output. And inside those tags, I'm going to go back over and copy paste the output from right here. I'll then paste it in like so and fix some indentation. Before we rerun our eval, there's one last thing I want to show you.

**VI [04:19]:** Hãy cùng thử nhé. Tôi sẽ sao chép đầu vào ngay tại đây, quay lại prompt của mình, cuộn xuống bên dưới phần hướng dẫn (guideline), và nói rõ với Claude rằng tôi sắp cung cấp cho nó một ví dụ gồm một đầu vào mẫu và một đầu ra lý tưởng. Tôi sẽ viết: "Here is an example with a sample input and an ideal output". Sau đó tôi đặt đầu vào mẫu vào bên trong thẻ XML, cùng với một đầu ra lý tưởng. Bên trong các thẻ đó, tôi quay lại sao chép và dán phần đầu ra từ ngay đây vào, rồi chỉnh lại một chút phần thụt lề cho gọn. Trước khi chạy lại eval, còn một điều cuối cùng tôi muốn cho bạn xem.

> **EN [05:10]:** This last step is completely optional, but I personally have had great success with it. It's often very beneficial to help Claude understand exactly why this is ideal output. If we go back over to our report, remember we have this last column over here that explains exactly why the grader thought that this was some ideal output. So we can copy just the kind of first half of some message over here where it says or lists out why this is a good response. Take that back over, and then underneath the closing ideal output tag, we could paste in that reasoning. And then maybe update the grammar just a little bit to say, this example meal plan is well structured, etc. So now Claude has a better idea of exactly why this is considered to be ideal output. And it's going to better reinforce the idea that Claude needs to return a well structured output that contains some detailed information on the food choices and quantities, and most importantly, matches the athlete's goals and restrictions. Okay, so let's now run that cell and then rerun our eval and see how we are doing. So

**VI [05:10]:** Bước cuối cùng này hoàn toàn không bắt buộc, nhưng cá nhân tôi đã áp dụng và thấy rất thành công. Việc giúp Claude hiểu chính xác tại sao đây là đầu ra lý tưởng thường mang lại hiệu quả rất cao. Nếu quay lại phần báo cáo của chúng ta, bạn hãy nhớ ở đây có cột cuối cùng giải thích chính xác lý do tại sao bộ chấm điểm cho rằng đây là một đầu ra lý tưởng. Vì vậy, chúng ta có thể sao chép khoảng nửa đầu của thông báo ở đây, phần nêu hoặc liệt kê lý do vì sao đây là một phản hồi tốt. Đưa phần đó quay lại, rồi ngay bên dưới thẻ đóng ideal output, chúng ta có thể dán phần lập luận đó vào. Sau đó có thể chỉnh sửa lại ngữ pháp một chút để viết thành: kế hoạch bữa ăn mẫu này có cấu trúc tốt, v.v. Nhờ vậy, giờ đây Claude sẽ hiểu rõ hơn lý do chính xác khiến nội dung này được xem là đầu ra lý tưởng. Và điều này sẽ củng cố tốt hơn yêu cầu rằng Claude cần trả về một đầu ra có cấu trúc rõ ràng, chứa thông tin chi tiết về các lựa chọn thực phẩm cùng định lượng, và quan trọng nhất là phù hợp với mục tiêu cũng như các hạn chế ăn uống của vận động viên. Được rồi, bây giờ hãy chạy cell đó rồi chạy lại eval của chúng ta xem kết quả thế nào nhé. Giờ thì

> **EN [06:13]:** I'm going to rerun this and are we going to go up or down. We end up going up just a little bit to 7.96. Well, let's wrap things up. As a reminder, this technique is often referred to as one shot or multi-shot prompting. One shot is where you provide a single example, multi-shot is where you provide multiple examples. And this is a technique you're going to very often use anytime you want to make sure Claude handles corner cases, or especially when you want Claude to make sure it matches some kind of complex output format.

**VI [06:13]:** tôi sẽ chạy lại phần này, xem điểm số sẽ tăng hay giảm nhé. Cuối cùng chúng ta tăng nhẹ lên mức 7.96. Nào, hãy cùng tổng kết lại nhé. Nhắc lại một chút, kỹ thuật này thường được gọi là one-shot hoặc multi-shot prompting. One-shot là khi bạn cung cấp một ví dụ duy nhất, còn multi-shot là khi bạn cung cấp nhiều ví dụ. Và đây là kỹ thuật mà bạn sẽ sử dụng rất thường xuyên bất cứ khi nào muốn đảm bảo Claude xử lý được các trường hợp biên (corner cases), hoặc đặc biệt là khi bạn muốn chắc chắn Claude tuân thủ một định dạng đầu ra phức tạp nào đó.
