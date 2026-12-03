# 4.3 — Being specific
**Tiêu đề (VI):** Cụ thể hóa yêu cầu
- **Khóa học:** Claude with Amazon Bedrock · **Chương 4:** Prompt engineering
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276745
- **Bản tiếng Anh nguyên gốc:** [`03-being-specific.en.md`](./03-being-specific.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with Claude, one of the most effective ways to improve your results is to be specific about what you want. Instead of leaving everything up to the model's interpretation, you can provide clear guidelines or steps that direct Claude toward the kind of output you're looking for.

**VI:** Khi làm việc với Claude, một trong những cách hiệu quả nhất để cải thiện kết quả là nêu cụ thể những gì bạn muốn. Thay vì để model tự suy đoán mọi thứ, bạn có thể cung cấp các hướng dẫn hoặc các bước rõ ràng để định hướng Claude tạo ra kiểu đầu ra mà bạn đang tìm kiếm.

> **EN:**
> Think about it this way: if you ask Claude to "write a short story about a character who discovers a hidden talent," the model could go in countless directions. It might write 200 words or 2,000 words. It could focus on one character or introduce five. The story structure could vary wildly.

**VI:** Hãy hình dung thế này: nếu bạn yêu cầu Claude "viết một truyện ngắn về một nhân vật khám phá ra tài năng ẩn giấu", mô hình có thể đi theo vô số hướng khác nhau. Nó có thể viết 200 từ hoặc 2.000 từ. Nó có thể tập trung vào một nhân vật hoặc giới thiệu tới năm nhân vật. Cấu trúc câu chuyện cũng có thể biến hóa rất khác nhau.

> **EN:**
> But if you add specific guidelines, you can shape the output to match your needs much more closely.

**VI:** Nhưng nếu thêm các hướng dẫn cụ thể, bạn có thể định hướng đầu ra sát với nhu cầu của mình hơn nhiều.

## Two Types of Guidelines
## Hai loại hướng dẫn

> **EN:**
> There are two main approaches to being specific in your prompts, and you'll often see both used together in professional applications.

**VI:** Có hai cách tiếp cận chính để viết prompt cụ thể, và bạn sẽ thường thấy cả hai được kết hợp cùng nhau trong các ứng dụng chuyên nghiệp.

### Quality Guidelines
### Hướng dẫn về chất lượng

> **EN:**
> The first type focuses on listing qualities that your output should have. These guidelines control attributes like:

**VI:** Loại thứ nhất tập trung vào việc liệt kê các đặc tính mà đầu ra cần có. Những hướng dẫn này kiểm soát các thuộc tính như:

> **EN:**
> - Length constraints (keep under 1,000 words)

**VI:** - Giới hạn độ dài (giữ dưới 1.000 từ)

> **EN:**
> - Structural requirements (include a clear action that reveals the character's talent)

**VI:** - Yêu cầu về cấu trúc (bao gồm một hành động rõ ràng giúp bộc lộ tài năng của nhân vật)

> **EN:**
> - Content specifications (include at least one supporting character)

**VI:** - Yêu cầu về nội dung (có ít nhất một nhân vật phụ)

### Process Steps
### Các bước thực hiện quy trình

> **EN:**
> The second type provides specific steps for the model to follow. This approach makes Claude think through the problem systematically:

**VI:** Loại thứ hai cung cấp các bước cụ thể để mô hình thực hiện theo. Cách tiếp cận này giúp Claude suy nghĩ thấu đáo và có hệ thống qua từng vấn đề:

> **EN:**
> - Brainstorm 3 talents that would create dramatic tension

**VI:** - Động não tìm ra 3 tài năng có thể tạo ra kịch tính

> **EN:**
> - Pick the most interesting talent

**VI:** - Chọn ra tài năng thú vị nhất

> **EN:**
> - Outline a pivotal scene that reveals the talent

**VI:** - Lập dàn ý cho một phân cảnh then chốt giúp bộc lộ tài năng đó

> **EN:**
> - Brainstorm 3 supporting character types that could increase the impact of this discovery

**VI:** - Động não tìm ra 3 kiểu nhân vật phụ có thể làm tăng tác động cho khám phá này

> **EN:**
> Quality guidelines control what the output looks like, while process steps control how Claude arrives at that output.

**VI:** Hướng dẫn về chất lượng kiểm soát hình thức và đặc điểm của đầu ra, trong khi các bước quy trình kiểm soát cách Claude đi đến đầu ra đó.

## Real-World Testing
## Thử nghiệm thực tế

> **EN:**
> Let's look at how this works in practice. Here's a prompt for generating meal plans that incorporates specific guidelines:

**VI:** Hãy cùng xem cách này hoạt động ra sao trong thực tế. Dưới đây là một prompt tạo thực đơn ăn uống có tích hợp các hướng dẫn cụ thể:

```
Generate a one-day meal plan for an athlete that meets their dietary restrictions.

- Height: {prompt_inputs["height"]}
- Weight: {prompt_inputs["weight"]}
- Goal: {prompt_inputs["goal"]}
- Dietary restrictions: {prompt_inputs["restrictions"]}

Guidelines:
1. Include accurate daily calorie amount
2. Show protein, fat, and carb amounts
3. Specify when to eat each meal
4. Use only foods that fit restrictions
5. List all portion sizes in grams
6. Keep budget-friendly if mentioned
```

> **EN:**
> When tested against a baseline prompt without guidelines, this approach improved the evaluation score from 3.92 to 7.86 - more than doubling the quality.

**VI:** Khi kiểm thử đối chiếu với một prompt cơ sở (baseline) không có hướng dẫn, cách tiếp cận này đã nâng điểm đánh giá từ 3.92 lên 7.86 — tức cải thiện chất lượng lên hơn gấp đôi.

> **EN:**
> Testing the process steps approach (telling Claude to calculate calories first, then figure out macros, then plan timing, etc.) also showed significant improvement, scoring 7.3.

**VI:** Thử nghiệm cách tiếp cận theo các bước quy trình (yêu cầu Claude tính lượng calo trước, sau đó xác định các chất đa lượng (macros), rồi lên lịch thời gian ăn uống, v.v.) cũng cho thấy sự cải thiện rõ rệt, đạt điểm 7.3.

## When to Provide Steps
## Khi nào nên cung cấp các bước thực hiện

> **EN:**
> While quality guidelines work well for most prompts, you should consider adding process steps when you're dealing with:

**VI:** Mặc dù hướng dẫn về chất lượng phát huy hiệu quả tốt với hầu hết các prompt, bạn nên cân nhắc bổ sung các bước quy trình khi xử lý những tình huống sau:

> **EN:**
> - Troubleshooting hard problems

**VI:** - Gỡ lỗi và xử lý các vấn đề phức tạp

> **EN:**
> - Decision making

**VI:** - Ra quyết định

> **EN:**
> - Critical thinking

**VI:** - Tư duy phản biện

> **EN:**
> - Anytime you want to force Claude to consider a "wider" view

**VI:** - Bất cứ khi nào bạn muốn buộc Claude phải xem xét một góc nhìn "rộng" hơn

> **EN:**
> For example, if you're asking Claude to analyze why a sales team's numbers dropped 30% last quarter, you might want to provide steps that ensure it considers multiple angles - market conditions, individual performance, organizational changes, and customer feedback - rather than jumping to the first obvious explanation.

**VI:** Ví dụ, nếu bạn yêu cầu Claude phân tích nguyên nhân doanh số của một đội kinh doanh giảm 30% trong quý trước, bạn nên cung cấp các bước để đảm bảo mô hình xem xét từ nhiều góc độ — điều kiện thị trường, hiệu suất cá nhân, những thay đổi trong tổ chức và phản hồi của khách hàng — thay vì vội vàng kết luận theo lời giải thích hiển nhiên đầu tiên.

> **EN:**
> The key insight is that being specific helps you get consistent, high-quality results instead of leaving everything to chance. Whether you use quality guidelines, process steps, or both, you're giving Claude a clear framework to work within.

**VI:** Điểm mấu chốt là sự cụ thể sẽ giúp bạn nhận được kết quả ổn định và chất lượng cao thay vì phó mặc mọi thứ cho may rủi. Dù bạn dùng hướng dẫn về chất lượng, các bước quy trình, hay kết hợp cả hai, bạn đều đang tạo ra cho Claude một khung làm việc rõ ràng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next topic we're going to discuss in the world of prompt engineering is the idea of being specific. To be specific, we want our prompts to list out some sort of guidelines or steps to somehow direct our model in a particular direction. For example, consider the prompt I have on the left-hand side of the screen. In this prompt, I'm asking Claude to write out a short story about a character who discovers a hidden talent. If I just put that prompt by itself into Claude, Claude can go any of an infinite number of directions. It can decide to vary the story length significantly. It can decide to add in extra elements or remove elements from the story. It might have just one character. It might introduce five different characters.

**VI [00:00]:** Chủ đề tiếp theo mà chúng ta sẽ bàn trong lĩnh vực prompt engineering (kỹ thuật thiết kế prompt) là tính cụ thể. Để cụ thể hóa, chúng ta muốn prompt của mình liệt kê ra các hướng dẫn hoặc các bước nhất định nhằm định hướng mô hình đi theo một lộ trình cụ thể. Chẳng hạn, hãy xem prompt tôi đặt ở phía bên trái màn hình. Trong prompt này, tôi yêu cầu Claude viết một truyện ngắn về một nhân vật khám phá ra tài năng ẩn giấu. Nếu tôi chỉ đưa nguyên prompt đó cho Claude, Claude có thể rẽ theo vô số hướng khác nhau. Nó có thể tự ý thay đổi độ dài câu chuyện rất nhiều, thêm vào hoặc lược bỏ các yếu tố trong truyện. Câu chuyện có thể chỉ có một nhân vật, hoặc cũng có thể xuất hiện tới năm nhân vật khác nhau.

> **EN [00:37]:** If I want to ensure that I'm going to get a particular kind of output , I might decide to put in a list of guidelines, as you see on the right-hand side. These guidelines will provide some high-level guidance or kind of direct Claude in a specific way when it starts generating the response. So for example, I might decide to add in some guidelines of keeping the story under a thousand words, add in some rising actions, and including at least one supporting character. Now I've provided a little bit of guidance to direct Claude towards writing a particular kind of short story. Now, there are two kinds of guidelines you're going to see very often in prompts. Type A on the left-hand side, it's kind of like what I just showed you in the previous diagram.

**VI [00:37]:** Nếu muốn đảm bảo mình sẽ nhận được một kiểu đầu ra nhất định, tôi có thể thêm một danh sách các hướng dẫn như bạn thấy ở phía bên phải. Những hướng dẫn này đóng vai trò định hướng tổng quát hoặc dẫn dắt Claude theo một cách cụ thể khi nó bắt đầu tạo câu trả lời. Ví dụ, tôi có thể thêm các hướng dẫn như giữ câu chuyện dưới một nghìn từ, bổ sung các tình tiết cao trào dần, và có ít nhất một nhân vật phụ. Như vậy là tôi đã cung cấp một chút định hướng để dẫn dắt Claude viết đúng kiểu truyện ngắn mong muốn. Trong các prompt, bạn sẽ rất thường gặp hai loại hướng dẫn. Loại A ở phía bên trái giống như những gì tôi vừa minh họa cho bạn trong sơ đồ trước.

> **EN [01:17]:** You might decide to put in a list of guidelines and those are going to list out some qualities that you want your output to have. So you might try to control maybe the length of the output or the structure of the output or maybe list out some different attributes that the output should have. On the right-hand side, the second type of guidelines that we can provide are to provide some actual steps that the model should follow , with the intent of making the model think about specific things or choose between different directions that would hopefully increase the quality of our output. So for example, we might instruct Claude to maybe first brainstorm three special talents that would be really interesting and then pick the most interesting one.

**VI [01:17]:** Bạn có thể đưa vào một danh sách các hướng dẫn để liệt kê những đặc tính mà bạn muốn đầu ra sở hữu. Qua đó, bạn có thể kiểm soát độ dài đầu ra, cấu trúc đầu ra, hoặc liệt kê các thuộc tính khác nhau mà đầu ra cần đáp ứng. Ở phía bên phải, loại hướng dẫn thứ hai mà chúng ta có thể cung cấp là đưa ra các bước thực tế để mô hình làm theo, với mục đích khiến mô hình suy nghĩ về những khía cạnh cụ thể hoặc lựa chọn giữa các hướng đi khác nhau nhằm nâng cao chất lượng đầu ra. Chẳng hạn, chúng ta có thể chỉ dẫn Claude trước tiên hãy động não tìm ra ba tài năng đặc biệt thật thú vị, rồi chọn ra tài năng hấp dẫn nhất.

> **EN [01:55]:** We might then ask Claude to try to outline or think about some kind of interesting scene that would reveal that talent and then think about different kinds of supporting characters that could make the story a little bit more interesting. So on the left-hand side, we're really guiding attributes in the output. On the right-hand side, we're trying to be a little bit more specific in how Claude arrives at the final product. You can absolutely, and you're going to see this very often in professional prompts, you'll absolutely very often see these two techniques mixed together. So you might have a list of guidelines that intend to control some attributes of the output and then a list of steps that the model should follow as well.

**VI [01:55]:** Sau đó, chúng ta có thể yêu cầu Claude thử phác thảo hoặc nghĩ ra một phân cảnh thú vị giúp bộc lộ tài năng đó, rồi nghĩ thêm các kiểu nhân vật phụ khác nhau có thể làm câu chuyện hấp dẫn hơn. Như vậy, ở phía bên trái, chúng ta chủ yếu định hướng các thuộc tính của đầu ra. Còn ở phía bên phải, chúng ta đi sâu hơn vào cách Claude tạo ra sản phẩm cuối cùng. Bạn hoàn toàn có thể — và bạn sẽ rất thường thấy điều này trong các prompt chuyên nghiệp — kết hợp cả hai kỹ thuật này với nhau. Tức là bạn vừa có một danh sách hướng dẫn để kiểm soát các thuộc tính của đầu ra, vừa có một danh sách các bước để mô hình thực hiện theo.

> **EN [02:32]:** Both of these are examples of being specific in your prompting. So now we've seen some idea around what it means to be specific. Let 's go back over to our prompt in progress and see if we can incorporate this idea of being specific. All right, so back over here, I'm taking a look at my run prompt function. Now just to save a little bit of time, I'm going to first paste in a list of guidelines. So this is kind of like that first type of being specific, where I include a list of attributes that I really want to see inside of the output. I'm going to run that cell and then go down and run the eval again. And let's see what we get here. So after a quick pause, I'm going to get back a final score of 7.86.

**VI [02:32]:** Cả hai đều là ví dụ cho việc viết prompt một cách cụ thể. Bây giờ chúng ta đã nắm được khái niệm thế nào là cụ thể. Hãy quay lại prompt đang thực hiện và xem liệu chúng ta có thể áp dụng ý tưởng này vào đó hay không. Rồi, quay lại đây, tôi đang xem hàm chạy prompt của mình. Để tiết kiệm một chút thời gian, trước tiên tôi sẽ dán vào một danh sách các hướng dẫn. Đây chính là dạng cụ thể hóa thứ nhất, nơi tôi liệt kê các thuộc tính mà mình thực sự muốn thấy trong đầu ra. Tôi sẽ chạy cell này, rồi kéo xuống chạy lại phần eval. Hãy xem kết quả nhận được là gì. Sau một lát chờ đợi, tôi thu được điểm số cuối cùng là 7.86.

> **EN [03:20]:** That is an incredible improvement over our previous 3.92, just by adding in a little bit of guidance and telling Claude precisely what things we want to see inside of the output. Now I'm going to try to put in a little variant of this, where I use that second variation of being specific. So I'm going to provide some steps that Claude should follow when deciding exactly how to build up this meal plan. So now in this scenario, I'm telling Claude to first do a calculation and then think about this and then do a bit of planning. You kind of get the idea. I'm providing some steps that Claude should go through. I'm going to run the cell again and then run down here and I'm going to remember that score of 7.86. That is really, really high, might be a little bit of a statistical anomaly.

**VI [03:20]:** Đó là một bước nhảy vọt ấn tượng so với mức 3.92 trước đó, chỉ bằng cách thêm một chút định hướng và nói chính xác cho Claude biết những gì chúng ta muốn thấy trong đầu ra. Bây giờ tôi sẽ thử một biến thể nhỏ bằng cách áp dụng kiểu cụ thể hóa thứ hai. Tôi sẽ cung cấp một số bước mà Claude cần tuân theo khi quyết định cách xây dựng thực đơn ăn uống này. Trong kịch bản này, tôi yêu cầu Claude trước tiên thực hiện phép tính, sau đó cân nhắc yếu tố tiếp theo, rồi mới lên kế hoạch chi tiết. Bạn hình dung ra rồi đấy: tôi đang đưa ra các bước tuần tự để Claude đi qua. Tôi sẽ chạy lại cell này rồi chạy phần eval bên dưới, và tôi vẫn ghi nhớ điểm số 7.86 ban nãy — con số đó thực sự rất cao, có thể hơi mang tính đột biến thống kê một chút.

> **EN [04:07]:** And now we get 7.3. So still a dramatic improvement, but not quite as good as listing out some attributes that we'd want to see inside the output. So for me, I'm going to revert and go back to listing out some guidelines. So when would you want to use one technique versus the other? Well, I would generally recommend almost always listing out qualities that the output should have, as I'm showing on the left hand side, on just about any prompt you ever work on. And you will usually want to provide steps that the model should follow, as shown on the right hand side. Anytime you're asking Claude to work on a more complex problem where you want to kind of force Claude to consider a wider view or some extra topics beyond what it naturally might want to consider.

**VI [04:07]:** Và bây giờ chúng ta đạt 7.3. Vẫn là một sự cải thiện vượt bậc, dù chưa cao bằng việc liệt kê các thuộc tính mong muốn trong đầu ra. Vì vậy, tôi sẽ quay lại sử dụng danh sách các hướng dẫn. Vậy khi nào bạn nên dùng kỹ thuật này thay cho kỹ thuật kia? Nhìn chung, tôi khuyên bạn hầu như luôn nên liệt kê các đặc tính mà đầu ra cần có — như tôi minh họa ở phía bên trái — cho gần như mọi prompt mà bạn làm việc. Còn với việc cung cấp các bước để mô hình làm theo — như ở phía bên phải — bạn thường sẽ muốn áp dụng bất cứ khi nào yêu cầu Claude xử lý một bài toán phức tạp hơn, nơi bạn cần buộc Claude phải xem xét một góc nhìn rộng hơn hoặc các khía cạnh bổ sung ngoài những gì mô hình có thể tự động nghĩ tới.

> **EN [04:46]:** For example, consider the prompt on the right hand side of the screen where I ask Claude to figure out why a sales team's numbers have dropped in the last quarter. In this scenario, we might want to force Claude to consider some extra viewpoints or extra pieces of data that it might not otherwise immediately consider. All right, so now that we've got a better idea of what it really means to be specific and this idea of adding guidelines or steps as the situation warrants, let's take another break right here and then move on to our next prompt engineering topic in just a moment.

**VI [04:46]:** Ví dụ, hãy xem prompt ở phía bên phải màn hình, nơi tôi yêu cầu Claude tìm hiểu nguyên nhân doanh số của một đội kinh doanh bị sụt giảm trong quý vừa qua. Trong tình huống này, chúng ta có thể muốn buộc Claude xem xét thêm những góc nhìn hoặc dữ liệu bổ sung mà bình thường nó chưa chắc đã nghĩ đến ngay lập tức. Rồi, giờ chúng ta đã hiểu rõ hơn về ý nghĩa thực sự của tính cụ thể cũng như cách bổ sung hướng dẫn hoặc các bước tùy theo tình huống, hãy tạm nghỉ một chút tại đây trước khi chuyển sang chủ đề prompt engineering tiếp theo ngay sau đây nhé.
