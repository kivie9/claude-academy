# 5.3 — Being specific
**Tiêu đề (VI):** Cụ thể hóa yêu cầu
- **Khóa học:** Building with the Claude API · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287740
- **Bản tiếng Anh nguyên gốc:** [`03-being-specific.en.md`](./03-being-specific.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:00

**VI:** 00:00

> **EN:**
> 05:14

**VI:** 05:14

> **EN:**
> When working with Claude, one of the most effective ways to improve your results is to be specific about what you want. Instead of leaving everything up to the model's interpretation, you can provide clear guidelines or steps that direct Claude toward the kind of output you're looking for.

**VI:** Khi làm việc với Claude, một trong những cách hiệu quả nhất để cải thiện kết quả là nêu cụ thể những gì bạn muốn. Thay vì để model tự suy đoán mọi thứ, bạn có thể cung cấp các hướng dẫn hoặc các bước rõ ràng để định hướng Claude tạo ra kiểu đầu ra mà bạn đang tìm kiếm.

> **EN:**
> Think about it this way: if you ask Claude to "write a short story about a character who discovers a hidden talent," Claude could go in countless directions. The story might be 200 words or 2,000 words. It might have one character or five. It could focus on any type of talent discovery scenario.

**VI:** Hãy hình dung như thế này: nếu bạn yêu cầu Claude "viết một truyện ngắn về một nhân vật phát hiện ra tài năng ẩn giấu", Claude có thể đi theo vô số hướng khác nhau. Câu chuyện có thể dài 200 từ hoặc 2.000 từ. Có thể có một nhân vật hoặc năm nhân vật. Câu chuyện cũng có thể tập trung vào bất kỳ kịch bản khám phá tài năng nào.

> **EN:**
> By adding specific guidelines, you give Claude a clearer target to aim for. This dramatically improves both the consistency and quality of the output.

**VI:** Bằng cách bổ sung các hướng dẫn cụ thể, bạn đã cho Claude một mục tiêu rõ ràng hơn để hướng tới. Điều này giúp cải thiện đáng kể cả tính nhất quán lẫn chất lượng của đầu ra.

## Two Types of Guidelines
## Hai loại hướng dẫn

> **EN:**
> There are two main approaches to being specific in your prompts, and you'll often see them used together in professional applications.

**VI:** Có hai cách tiếp cận chính để viết prompt cụ thể, và bạn sẽ thường thấy cả hai được kết hợp cùng nhau trong các ứng dụng chuyên nghiệp.

### Output Quality Guidelines
### Hướng dẫn về chất lượng đầu ra

> **EN:**
> The first type focuses on listing qualities that your output should have. These guidelines help you control:

**VI:** Loại thứ nhất tập trung vào việc liệt kê các đặc tính mà đầu ra của bạn cần có. Những hướng dẫn này giúp bạn kiểm soát:

> **EN:**
> - Length of the response

**VI:** - Độ dài của câu trả lời

> **EN:**
> - Structure and format

**VI:** - Cấu trúc và định dạng

> **EN:**
> - Specific attributes or elements to include

**VI:** - Các thuộc tính hoặc yếu tố cụ thể cần đưa vào

> **EN:**
> - Tone or style requirements

**VI:** - Yêu cầu về giọng văn hoặc phong cách

> **EN:**
> For example, you might specify that a story should be under 1,000 words, include a clear action that reveals the character's talent, and feature at least one supporting character.

**VI:** Ví dụ, bạn có thể chỉ định rằng câu chuyện phải dưới 1.000 từ, bao gồm một hành động rõ ràng làm bộc lộ tài năng của nhân vật và có ít nhất một nhân vật phụ.

### Process Steps
### Các bước thực hiện quy trình

> **EN:**
> The second type provides specific steps for Claude to follow. This approach is particularly useful when you want Claude to think through a problem systematically or consider multiple perspectives before arriving at a final answer.

**VI:** Loại thứ hai cung cấp các bước cụ thể để Claude làm theo. Cách tiếp cận này đặc biệt hữu ích khi bạn muốn Claude suy nghĩ về một vấn đề một cách có hệ thống hoặc cân nhắc nhiều góc nhìn trước khi đưa ra câu trả lời cuối cùng.

> **EN:**
> Instead of jumping straight to writing, you might ask Claude to:

**VI:** Thay vì bắt tay vào viết ngay, bạn có thể yêu cầu Claude:

> **EN:**
> - Brainstorm three talents that would create dramatic tension

**VI:** - Brainstorm ba tài năng có thể tạo ra kịch tính cao

> **EN:**
> - Pick the most interesting talent

**VI:** - Chọn ra tài năng thú vị nhất

> **EN:**
> - Outline a pivotal scene that reveals the talent

**VI:** - Lập dàn ý cho một phân cảnh then chốt giúp bộc lộ tài năng đó

> **EN:**
> - Brainstorm supporting character types that could increase the impact

**VI:** - Nghĩ ra các kiểu nhân vật phụ có thể làm tăng sức nặng cho câu chuyện

## Real-World Impact
## Tác động trong thực tế

> **EN:**
> The difference that specificity makes is dramatic. In testing a meal planning prompt, adding guidelines improved the evaluation score from 3.92 to 7.86 - more than doubling the quality of the output simply by telling Claude exactly what elements to include.

**VI:** Sự khác biệt mà tính cụ thể mang lại là vô cùng rõ rệt. Khi thử nghiệm một prompt lập kế hoạch bữa ăn, việc bổ sung các hướng dẫn đã giúp điểm đánh giá (eval) tăng từ 3.92 lên 7.86 — tức là nâng chất lượng đầu ra lên hơn gấp đôi chỉ bằng cách cho Claude biết chính xác những yếu tố cần đưa vào.

```
Guidelines:
1. Include accurate daily calorie amount
2. Show protein, fat, and carb amounts
3. Specify when to eat each meal
4. Use only foods that fit restrictions
5. List all portion sizes in grams
6. Keep budget-friendly if mentioned
```

## When to Use Each Approach
## Khi nào nên dùng từng cách tiếp cận

> **EN:**
> Here's a practical guide for when to use each type of specificity:

**VI:** Dưới đây là hướng dẫn thực tế về thời điểm sử dụng từng kiểu cụ thể hóa:

### Always Use Output Guidelines
### Luôn sử dụng hướng dẫn về đầu ra

> **EN:**
> You should include quality guidelines in almost every prompt you write. They're your safety net for getting consistent, useful results.

**VI:** Bạn nên đưa các hướng dẫn về chất lượng vào hầu hết mọi prompt mà bạn viết. Chúng là lớp bảo vệ giúp bạn thu được kết quả nhất quán và hữu ích.

### Use Process Steps For Complex Problems
### Dùng các bước quy trình cho các vấn đề phức tạp

> **EN:**
> Add step-by-step instructions when you're dealing with:

**VI:** Hãy thêm hướng dẫn từng bước khi bạn xử lý:

> **EN:**
> - Troubleshooting complex problems

**VI:** - Khắc phục sự cố (troubleshooting) cho các vấn đề phức tạp

> **EN:**
> - Decision-making scenarios

**VI:** - Các kịch bản ra quyết định

> **EN:**
> - Critical thinking tasks

**VI:** - Các tác vụ đòi hỏi tư duy phản biện

> **EN:**
> - Any situation where you want Claude to consider multiple angles

**VI:** - Bất kỳ tình huống nào mà bạn muốn Claude xem xét từ nhiều góc độ

> **EN:**
> For instance, if you're asking Claude to analyze why a sales team's performance dropped, you'd want to guide it through examining market metrics, industry changes, individual performance, organizational changes, and customer feedback - rather than letting it focus on just one potential cause.

**VI:** Chẳng hạn, nếu bạn yêu cầu Claude phân tích nguyên nhân khiến hiệu suất của một đội ngũ bán hàng sụt giảm, bạn nên hướng dẫn Claude lần lượt xem xét các chỉ số thị trường, thay đổi trong ngành, hiệu suất cá nhân, thay đổi về mặt tổ chức và phản hồi từ khách hàng — thay vì để Claude chỉ tập trung vào một nguyên nhân tiềm ẩn duy nhất.

## Combining Both Approaches
## Kết hợp cả hai cách tiếp cận

> **EN:**
> In professional prompting, you'll often see both techniques used together. You might have guidelines that control the format and content of your output, plus steps that ensure Claude thinks through the problem thoroughly before responding.

**VI:** Trong thực tế viết prompt chuyên nghiệp, bạn sẽ thường xuyên thấy cả hai kỹ thuật này được sử dụng song song. Bạn có thể vừa có các hướng dẫn để kiểm soát định dạng và nội dung đầu ra, vừa có các bước để đảm bảo Claude suy nghĩ thấu đáo về vấn đề trước khi phản hồi.

> **EN:**
> This combination gives you both consistency in your results and confidence that Claude has considered all the important factors in reaching its conclusion.

**VI:** Sự kết hợp này mang lại cho bạn cả tính nhất quán trong kết quả lẫn sự tin tưởng rằng Claude đã cân nhắc đầy đủ mọi yếu tố quan trọng để đi đến kết luận.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next topic we're going to discuss in the world of prompt engineering is the idea of being specific. To be specific, we want our prompts to list out some sort of guidelines or steps to somehow direct our model in a particular direction. For example, consider the prompt to have on the left-hand side of the screen. In this prompt, I'm asking Claude to write out a short story about a character who discovers a hidden talent. If I just put that prompt by itself into Claude, Claude can go any of an infinite number of directions. It can decide to vary the story length significantly. It can decide to add in extra elements or remove elements from the story. It might have just one character, it might introduce five different characters. If I want to ensure that I'm going to get a particular kind of output, I might decide to put in a list of guidelines, as you see on the right-hand side. These guidelines will provide some high-level guidance or kind of direct Claude in a specific way when it starts generating the response. So for example, I might decide to add in some guidelines of keeping the story under a thousand words, add in some rising actions, and including at least one supporting character. Now I've provided a little bit of guidance

**VI [00:00]:** Chủ đề tiếp theo mà chúng ta sẽ thảo luận trong thế giới prompt engineering là khái niệm cụ thể hóa yêu cầu. Để cụ thể hóa, chúng ta muốn prompt của mình liệt kê ra một số hướng dẫn hoặc các bước nhằm định hướng model đi theo một chiều hướng nhất định. Ví dụ, hãy xem prompt ở phía bên trái màn hình. Trong prompt này, tôi đang yêu cầu Claude viết một truyện ngắn về một nhân vật phát hiện ra tài năng ẩn giấu. Nếu tôi chỉ đưa mỗi prompt đó vào Claude, Claude có thể đi theo vô số hướng khác nhau. Nó có thể thay đổi độ dài câu chuyện rất nhiều. Nó có thể thêm vào hoặc bớt đi các chi tiết trong truyện. Câu chuyện có thể chỉ có một nhân vật, hoặc có thể giới thiệu tới năm nhân vật khác nhau. Nếu tôi muốn đảm bảo mình sẽ nhận được một kiểu đầu ra cụ thể, tôi có thể đưa thêm một danh sách các hướng dẫn, như bạn thấy ở phía bên phải. Những hướng dẫn này sẽ cung cấp định hướng tổng quan hoặc dẫn dắt Claude theo một cách nhất định khi bắt đầu tạo phản hồi. Vì vậy, ví dụ, tôi có thể thêm các hướng dẫn như giữ câu chuyện dưới 1.000 từ, thêm các tình tiết cao trào và bao gồm ít nhất một nhân vật phụ. Giờ thì tôi đã cung cấp một chút định hướng

> **EN [01:04]:** to direct Claude towards writing a particular kind of short story. Now there are two kinds of guidelines you're going to see very often in prompts. Type A on the left hand side is kind of like what I just showed you in the previous diagram. You might decide to put in a list of guidelines and those are going to list out some qualities that you want your output to have. So you might try to control maybe the length of the output or the structure of the output or maybe list out some different attributes that the output should have. On the right hand side, the second type of guidelines that we can provide are to provide some actual steps that the model should follow, with the intent of making the model think about specific things or choose between different directions that would hopefully increase the quality of our output. So for example, we might instruct Claude to maybe first brainstorm three special talents that would be really interesting and then pick the most interesting one.

**VI [01:04]:** để dẫn dắt Claude viết ra một thể loại truyện ngắn cụ thể. Hiện có hai loại hướng dẫn mà bạn sẽ bắt gặp rất thường xuyên trong các prompt. Loại A ở phía bên trái giống như những gì tôi vừa cho bạn xem ở sơ đồ trước. Bạn có thể đưa vào một danh sách các hướng dẫn liệt kê ra một số đặc tính mà bạn muốn đầu ra của mình phải có. Nhờ đó, bạn có thể kiểm soát độ dài của đầu ra, cấu trúc của đầu ra, hoặc liệt kê một số thuộc tính khác nhau mà đầu ra cần đáp ứng. Ở phía bên phải, loại hướng dẫn thứ hai mà chúng ta có thể cung cấp là đưa ra các bước thực tế để model làm theo, với mục đích giúp model suy nghĩ về những khía cạnh cụ thể hoặc lựa chọn giữa các hướng đi khác nhau, từ đó hy vọng nâng cao chất lượng đầu ra. Ví dụ, chúng ta có thể chỉ dẫn Claude trước tiên hãy brainstorm ba tài năng đặc biệt thật sự thú vị rồi chọn ra cái thú vị nhất.

> **EN [01:55]:** We might then ask Claude to try to outline or think about some kind of interesting scene that would reveal that talent, and then think about different kinds of supporting characters that could make the story a little bit more interesting. So on the left hand side, we're really guiding attributes in the output. On the right hand side, we're trying to be a little bit more specific in how Claude arrives at the final product. You can absolutely, and you're gonna see this very often in professional prompts, you'll absolutely, very often see these two techniques mixed together. So you might have a list of guidelines that intend to control some attributes of the output, and then a list of steps that the model should follow as well. Both of these are examples of being specific in your prompting.

**VI [01:55]:** Sau đó, chúng ta có thể yêu cầu Claude thử lập dàn ý hoặc nghĩ về một phân cảnh thú vị nào đó giúp bộc lộ tài năng ấy, rồi tiếp tục nghĩ về các kiểu nhân vật phụ khác nhau có thể làm câu chuyện trở nên hấp dẫn hơn. Như vậy, ở phía bên trái, chúng ta thực sự đang định hướng các thuộc tính trong đầu ra. Còn ở phía bên phải, chúng ta đang cố gắng cụ thể hóa hơn về cách Claude đi đến sản phẩm cuối cùng. Bạn hoàn toàn có thể — và bạn sẽ thấy điều này rất thường xuyên trong các prompt chuyên nghiệp — kết hợp cả hai kỹ thuật này lại với nhau. Tức là bạn có thể vừa có một danh sách hướng dẫn nhằm kiểm soát một số thuộc tính của đầu ra, vừa có một danh sách các bước để model làm theo. Cả hai đều là ví dụ về việc cụ thể hóa khi viết prompt.

> **EN [02:37]:** So now we've seen some idea around what it means to be specific. Let's go back over to our prompt in progress and see if we can incorporate this idea of being specific. All right, so back over here, I'm taking a look at my run prompt function. Now, just to save a little bit of time, I'm going to first paste in a list of guidelines. So this is kind of like that first type of being specific, where I include a list of attributes that I really want to see inside of the output. I'm going to run that cell and then go down and run the eval again. And let's see what we get here. So after a quick pause, I'm going to get back a final score of 7.86.

**VI [02:37]:** Vậy là chúng ta đã có cái nhìn sơ bộ về ý nghĩa của việc cụ thể hóa. Bây giờ, hãy quay lại với prompt đang thực hiện và xem liệu chúng ta có thể áp dụng ý tưởng cụ thể hóa này vào đó hay không. Rồi, quay lại đây, tôi đang xem hàm run prompt của mình. Để tiết kiệm một chút thời gian, trước tiên tôi sẽ dán vào một danh sách các hướng dẫn. Đây giống như kiểu cụ thể hóa đầu tiên, nơi tôi đưa vào danh sách các thuộc tính mà tôi thực sự muốn thấy xuất hiện trong đầu ra. Tôi sẽ chạy cell đó, rồi kéo xuống dưới và chạy lại eval. Hãy xem chúng ta thu được kết quả gì nhé. Sau một chút chờ đợi, tôi nhận được điểm số cuối cùng là 7.86.

> **EN [03:19]:** That is an incredible improvement over our previous 3.92, just by adding in a little bit of guidance and telling Claude precisely what things we want to see inside of the output. Now I'm going to try to put in a little variant of this where I use that second variation of being specific. So I'm going to provide some steps that Claude should follow when deciding exactly how to build up this meal plan. So now in this scenario, I'm telling Claude to first do a calculation and then think about this and then do a little bit of planning. You kind of get the idea. I'm providing some steps that Claude should go through. I'm going to run this cell again. And then run down here, and I'm going to remember that score of 7.86, that is really, really high, might be a little bit of a statistical anomaly. And now we get 7.3. So still a dramatic improvement, but not quite as good as listing out some attributes that we would want to see inside the output. So for me, I'm going to revert and go back to listing out some guidelines. So when would you want to use

**VI [03:19]:** Đó là một sự cải thiện đáng kinh ngạc so với mức 3.92 trước đó, chỉ bằng cách thêm một chút định hướng và nói rõ cho Claude biết chính xác những gì chúng ta muốn thấy trong đầu ra. Bây giờ tôi sẽ thử tạo một biến thể nhỏ bằng cách áp dụng kiểu cụ thể hóa thứ hai. Tôi sẽ cung cấp một số bước để Claude làm theo khi quyết định chính xác cách xây dựng kế hoạch bữa ăn này. Trong kịch bản này, tôi bảo Claude trước tiên hãy thực hiện một phép tính, sau đó suy nghĩ về yếu tố này, rồi lập kế hoạch một chút. Bạn nắm được ý rồi đấy. Tôi đang cung cấp một số bước để Claude đi qua lần lượt. Tôi sẽ chạy lại cell này. Rồi chạy xuống dưới đây, và hãy nhớ rằng mức điểm 7.86 kia là rất, rất cao, có thể hơi mang tính đột biến thống kê một chút. Và bây giờ chúng ta thu được 7.3. Vẫn là một sự cải thiện vượt trội, nhưng chưa tốt bằng việc liệt kê ra các thuộc tính mà chúng ta muốn thấy trong đầu ra. Vì vậy với riêng tôi, tôi sẽ quay lại sử dụng cách liệt kê các hướng dẫn. Vậy thì khi nào bạn nên sử dụng

> **EN [04:22]:** one technique versus the other? Well, I would generally recommend almost always listing out qualities that the output should have as I'm showing on the left hand side on just about any prompt you ever work on. And you will usually want to provide steps that the model should follow, as shown on the right-hand side, any time you're asking Claude to work on a more complex problem, where you want to kind of force Claude to consider a wider view or some extra topics beyond what it naturally might want to consider. For example, consider the prompt on the right-hand side of the screen, where I ask Claude to figure out why a sales team's numbers have dropped in the last quarter. In this scenario, we might want to force Claude to consider some extra viewpoints or extra pieces of data that it might not otherwise immediately consider. All right, so now that we've got a better idea of what it really means to be specific and this idea of adding guidelines or steps as the situation warrants, let's take another break right here and then move on to our next prompt engineering topic in just a moment.

**VI [04:22]:** kỹ thuật này so với kỹ thuật kia? Nhìn chung, với gần như mọi prompt bạn viết, tôi khuyên bạn hầu như luôn nên liệt kê các đặc điểm mà đầu ra cần có, như tôi đang minh họa ở phía bên trái. Và bạn thường sẽ muốn cung cấp các bước để mô hình làm theo, như ở phía bên phải, bất cứ khi nào bạn yêu cầu Claude xử lý một bài toán phức tạp hơn—khi bạn muốn buộc Claude phải xem xét một góc nhìn rộng hơn hoặc thêm một số khía cạnh ngoài những gì mô hình có thể tự nhiên nghĩ tới. Ví dụ, hãy xem prompt ở phía bên phải màn hình, nơi tôi yêu cầu Claude tìm hiểu lý do doanh số của một đội ngũ kinh doanh sụt giảm trong quý vừa qua. Trong tình huống này, chúng ta có thể muốn buộc Claude xem xét thêm một số góc nhìn hoặc dữ liệu bổ sung mà nếu không có hướng dẫn, mô hình có thể sẽ không cân nhắc ngay lập tức. Được rồi, giờ chúng ta đã hiểu rõ hơn thế nào là cụ thể hóa yêu cầu, cũng như ý tưởng bổ sung hướng dẫn hay các bước thực hiện tùy theo tình huống. Hãy tạm nghỉ một chút tại đây và chúng ta sẽ chuyển sang chủ đề prompt engineering tiếp theo ngay sau ít phút nữa.
