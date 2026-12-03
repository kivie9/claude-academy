# 3.2 — A typical eval workflow
**Tiêu đề (VI):** Quy trình eval điển hình
- **Khóa học:** Claude with Amazon Bedrock · **Chương 3:** Prompt evaluations
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276732
- **Bản tiếng Anh nguyên gốc:** [`02-a-typical-eval-workflow.en.md`](./02-a-typical-eval-workflow.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> A typical prompt evaluation workflow follows a systematic approach to objectively measure and improve your prompts. While there are many different ways to assemble these workflows and various open source and paid tools available, understanding the core process helps you start small and scale up as needed.

**VI:** Một quy trình đánh giá prompt (eval workflow) điển hình tuân theo cách tiếp cận có hệ thống nhằm đo lường khách quan và cải thiện prompt của bạn. Dù có nhiều cách khác nhau để xây dựng các quy trình này cùng nhiều công cụ mã nguồn mở và trả phí, việc nắm vững quy trình cốt lõi sẽ giúp bạn bắt đầu từ quy mô nhỏ và mở rộng dần khi cần.

## Step 1: Draft Your Initial Prompt
## Bước 1: Soạn thảo prompt ban đầu

> **EN:**
> Start by writing out a basic prompt that you want to improve. For this example, we'll use a simple prompt structure:

**VI:** Hãy bắt đầu bằng cách viết một prompt cơ bản mà bạn muốn cải thiện. Trong ví dụ này, chúng ta sẽ sử dụng một cấu trúc prompt đơn giản:

```
prompt = f"""
Please answer the user's question:

{question}
"""
```

> **EN:**
> This gives us a baseline to work from. We won't know if it's effective until we evaluate it with some objective methodology.

**VI:** Điều này tạo cho chúng ta một mức cơ sở (baseline) để làm việc. Chúng ta sẽ không biết prompt đó có hiệu quả hay không cho đến khi đánh giá nó bằng một phương pháp khách quan.

## Step 2: Create an Evaluation Dataset
## Bước 2: Tạo tập dữ liệu đánh giá

> **EN:**
> Your evaluation dataset contains sample inputs that you'll feed into your prompt. Since our prompt only has one input (the user's question), we need a collection of different questions to test with.

**VI:** Tập dữ liệu đánh giá (evaluation dataset) của bạn chứa các đầu vào mẫu sẽ được đưa vào prompt. Vì prompt của chúng ta chỉ có một đầu vào (câu hỏi của người dùng), chúng ta cần một tập hợp các câu hỏi khác nhau để kiểm thử.

> **EN:**
> The dataset contains questions that we will merge with our prompt. You can assemble these datasets by hand or generate them using Claude. In real-world evaluations, you might have tens, hundreds, or even thousands of different records, but we'll start with just three questions for this example:

**VI:** Tập dữ liệu này chứa các câu hỏi mà chúng ta sẽ ghép vào prompt. Bạn có thể tự tổng hợp các tập dữ liệu này thủ công hoặc tạo bằng Claude. Trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau, nhưng trong ví dụ này chúng ta sẽ bắt đầu với ba câu hỏi:

> **EN:**
> - What's 2+2?

**VI:** - 2+2 bằng bao nhiêu?

> **EN:**
> - How do I make oatmeal?

**VI:** - Làm thế nào để nấu cháo yến mạch?

> **EN:**
> - How far away is the Moon?

**VI:** - Mặt Trăng cách Trái Đất bao xa?

## Step 3: Feed Through Claude
## Bước 3: Đưa qua Claude

> **EN:**
> Take each question from your dataset and merge it with your prompt template to create complete prompts. Then send each one to Claude and collect the responses.

**VI:** Lấy từng câu hỏi trong tập dữ liệu và ghép vào mẫu prompt để tạo thành các prompt hoàn chỉnh. Sau đó, gửi từng prompt đến Claude và thu thập các câu trả lời.

> **EN:**
> For example, the first question becomes a complete prompt that Claude can respond to. You'll repeat this process for all records in your dataset, getting back responses like "2 + 2 = 4", detailed oatmeal instructions, and information about the Moon's distance.

**VI:** Chẳng hạn, câu hỏi đầu tiên sẽ trở thành một prompt hoàn chỉnh để Claude phản hồi. Bạn lặp lại quy trình này cho toàn bộ các bản ghi trong tập dữ liệu, nhận về những câu trả lời như "2 + 2 = 4", hướng dẫn chi tiết cách nấu cháo yến mạch và thông tin về khoảng cách tới Mặt Trăng.

## Step 4: Feed Through a Grader
## Bước 4: Đưa qua bộ chấm điểm (Grader)

> **EN:**
> Now comes the crucial step: objectively scoring Claude's responses. Take each question-answer pair and feed them into a grader that will evaluate the quality of Claude's response.

**VI:** Tiếp theo là bước quan trọng nhất: chấm điểm khách quan các phản hồi của Claude. Hãy lấy từng cặp câu hỏi – câu trả lời và đưa vào bộ chấm điểm (grader) để đánh giá chất lượng phản hồi của Claude.

> **EN:**
> The grader assigns scores (typically 1-10) based on response quality:

**VI:** Bộ chấm điểm sẽ gán điểm (thường từ 1–10) dựa trên chất lượng câu trả lời:

> **EN:**
> - 10 = Perfect answer, no room for improvement

**VI:** - 10 = Câu trả lời hoàn hảo, không còn điểm nào để cải thiện

> **EN:**
> - 4 = Definitely room for improvement

**VI:** - 4 = Chắc chắn vẫn còn chỗ để cải thiện

> **EN:**
> - 1 = Poor or incorrect response

**VI:** - 1 = Phản hồi kém hoặc sai

> **EN:**
> In our example, the responses might score 10, 4, and 9 respectively. Average these scores together to get an overall performance metric: 7.66.

**VI:** Trong ví dụ của chúng ta, các phản hồi có thể đạt điểm lần lượt là 10, 4 và 9. Tính trung bình cộng các điểm này để có một chỉ số hiệu năng tổng thể: 7.66.

## Step 5: Change Prompt and Repeat
## Bước 5: Chỉnh sửa Prompt và lặp lại

> **EN:**
> With your baseline score established, you can now iterate on your prompt. Try adding more specific instructions to guide Claude's responses:

**VI:** Khi đã có điểm cơ sở, bạn có thể bắt đầu cải tiến lặp lại (iterate) cho prompt của mình. Hãy thử bổ sung các chỉ dẫn cụ thể hơn để định hướng câu trả lời của Claude:

```
prompt = f"""
Please answer the user's question:

{question}

Answer the question with ample detail
"""
```

> **EN:**
> Run this improved prompt through the entire evaluation pipeline again. Compare the scores to see which version performs better.

**VI:** Chạy lại prompt đã cải tiến này qua toàn bộ pipeline đánh giá một lần nữa. So sánh các mức điểm để xem phiên bản nào hoạt động tốt hơn.

## Prompt Scoring and Iteration
## Chấm điểm và cải tiến lặp lại prompt

> **EN:**
> The power of this workflow lies in getting objective measurements for each prompt version. You can compare scores across different iterations and use the version with the best performance, or continue iterating to find even better approaches.

**VI:** Sức mạnh của quy trình này nằm ở việc mang lại các phép đo khách quan cho từng phiên bản prompt. Bạn có thể so sánh điểm số giữa các vòng lặp khác nhau và sử dụng phiên bản có hiệu năng tốt nhất, hoặc tiếp tục tinh chỉnh để tìm ra hướng tiếp cận tối ưu hơn nữa.

> **EN:**
> In our example:

**VI:** Trong ví dụ của chúng ta:

> **EN:**
> - Prompt v1 scored 7.66

**VI:** - Prompt v1 đạt 7.66 điểm

> **EN:**
> - Prompt v2 scored 8.7

**VI:** - Prompt v2 đạt 8.7 điểm

> **EN:**
> The higher score for v2 suggests that adding "Answer the question with ample detail" improved the prompt's performance across our test cases.

**VI:** Điểm số cao hơn ở v2 cho thấy việc thêm "Answer the question with ample detail" (Trả lời câu hỏi với đầy đủ chi tiết) đã cải thiện hiệu năng của prompt trên các trường hợp kiểm thử.

> **EN:**
> This systematic approach gives you an objective way to measure prompt improvements rather than relying on subjective judgment. You can start with a simple implementation and gradually add more sophisticated evaluation criteria as your needs grow.

**VI:** Cách tiếp cận có hệ thống này mang lại cho bạn phương pháp khách quan để đo lường mức độ cải thiện của prompt thay vì dựa vào đánh giá cảm tính. Bạn có thể bắt đầu với một cách triển khai đơn giản và dần bổ sung các tiêu chí đánh giá phức tạp hơn khi nhu cầu tăng lên.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to walk through all these steps implemented by a typical prompt evaluation workflow before you go through any of these steps. However, I just want you to understand two important things. First is there are many different ways you can assemble a workflow. There's no one set methodology set in stone that is standard across the industry. The second thing to understand is that there are many different open source packages and even paid options online that will help you implement your own workflows. Now, in this video and this module, we're going to start to implement our own custom workflow from scratch inside of a Jupyter notebook. The reason we're doing this is to, of course, just help you understand how these workflows behave, but also to help you understand that you don't have to get a really heavyweight solution to do prompt evals.

**VI [00:00]:** Trong video này, chúng ta sẽ đi qua toàn bộ các bước của một quy trình đánh giá prompt điển hình. Tuy nhiên, trước khi bắt đầu, tôi muốn bạn nắm rõ hai điểm quan trọng. Thứ nhất, có rất nhiều cách khác nhau để xây dựng một quy trình đánh giá; không có một phương pháp cố định duy nhất nào là chuẩn mực chung cho toàn ngành. Thứ hai, có rất nhiều thư viện mã nguồn mở và cả các giải pháp trả phí trực tuyến giúp bạn triển khai quy trình của riêng mình. Trong video và học phần này, chúng ta sẽ tự tay xây dựng một quy trình tùy chỉnh từ đầu ngay trong Jupyter notebook. Lý do làm vậy tất nhiên là để giúp bạn hiểu cách các quy trình này vận hành, đồng thời cho bạn thấy rằng bạn không nhất thiết phải dùng đến một giải pháp cồng kềnh mới có thể thực hiện prompt eval.

> **EN [00:43]:** You can start small, just to get started and get a sense of how everything works and then scale up from there. All right, so let's get to it. Step one of a typical prompt eval. Step one, we're going to write out a initial prompt draft so you and I will sit down and just write out some kind of prompt that we want to improve in some way. For this example, we're going to have a very simple prompt that just says, please answer the user's question and then we're going to interpolate in some user input. So some question provided by user. In step two, we're going to create an evaluation data set. This data set is going to contain some number of possible inputs that we might want to put into our prompt.

**VI [00:43]:** Bạn hoàn toàn có thể bắt đầu từ quy mô nhỏ để làm quen, nắm được cách mọi thứ vận hành rồi mở rộng dần từ đó. Nào, chúng ta cùng bắt tay vào thực hiện. Bước một của một bài eval prompt điển hình: chúng ta sẽ viết bản nháp prompt ban đầu — tức là ngồi xuống và viết ra một prompt mà mình muốn cải thiện theo một hướng nào đó. Trong ví dụ này, chúng ta sẽ dùng một prompt rất đơn giản chỉ gồm nội dung đại ý là "hãy trả lời câu hỏi của người dùng", rồi chèn thêm phần đầu vào từ người dùng, tức là câu hỏi do người dùng cung cấp. Ở bước hai, chúng ta sẽ tạo một tập dữ liệu đánh giá (evaluation dataset). Tập dữ liệu này sẽ chứa một số đầu vào mẫu mà chúng ta muốn đưa vào prompt.

> **EN [01:23]:** So for us, our prompt only has one input, a question provided by user. So for our eval data set, we'll have a list of different possible questions that we might want to put into our prompt. My data set is only going to have three different questions inside of it, but in real world evals, you might have tens, hundreds, even thousands of different records in your data set. Now you can assemble these data sets by hand, or you can, of course, also use Claude to generate them for you. Once we have our eval data set, we're then going to feed each of these different questions into our prompt. So we get a fully fleshed out prompt that we can then feed into Claude.

**VI [01:23]:** Trong trường hợp của chúng ta, prompt chỉ có một đầu vào là câu hỏi do người dùng cung cấp. Vì vậy, tập dữ liệu eval sẽ là một danh sách gồm nhiều câu hỏi khác nhau có thể đưa vào prompt. Tập dữ liệu mẫu của tôi chỉ có ba câu hỏi, nhưng trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau. Bạn có thể tự tổng hợp các tập dữ liệu này thủ công, hoặc tất nhiên cũng có thể nhờ Claude tạo giúp. Khi đã có tập dữ liệu eval, chúng ta sẽ lần lượt đưa từng câu hỏi vào prompt để tạo ra một prompt hoàn chỉnh sẵn sàng gửi cho Claude.

> **EN [02:03]:** So we might have prompt one right here, where we have please answer the user's question and then a sample question out of our data set, like what's two plus two and then we will repeat for all the other records inside of our data set. So here is two and three. We'll then feed each of these into Claude and get an actual response out of Claude. So for the first one, we might get back a response of something like two plus two is four and then something about how to make oatmeal and then something about the distance to the moon. Once we have these actual answers coming out of Claude, we're then going to grade them in some way. During this grading step, we're going to take each of the questions out of our data set and the answers we got out of Claude.

**VI [02:03]:** Chẳng hạn, chúng ta có prompt đầu tiên với nội dung hãy trả lời câu hỏi của người dùng kèm theo một câu hỏi mẫu từ tập dữ liệu, như "2 cộng 2 bằng bao nhiêu?", rồi lặp lại tương tự cho toàn bộ các bản ghi còn lại trong tập dữ liệu — ở đây là câu số 2 và câu số 3. Tiếp theo, chúng ta gửi từng prompt này cho Claude và nhận về các phản hồi thực tế. Với câu đầu tiên, chúng ta có thể nhận được câu trả lời đại loại như "2 cộng 2 bằng 4", tiếp đến là hướng dẫn cách nấu cháo yến mạch, và thông tin về khoảng cách tới Mặt Trăng. Khi đã có các câu trả lời thực tế từ Claude, chúng ta sẽ tiến hành chấm điểm chúng. Ở bước chấm điểm này, ta sẽ lấy từng câu hỏi trong tập dữ liệu cùng câu trả lời tương ứng nhận được từ Claude.

> **EN [02:43]:** We'll pair them all off together and we'll feed them into a grader one by one. There are many different ways we can implement this grader. We'll take a look at some of the different methodologies a little bit later. The grader will then give us a score, maybe from one up to 10 based upon the quality of the answer that was produced by Claude. So a 10 would mean we got a perfect answer and there's really no possible way we could improve it. It may be something like a four indicates that there's definitely room for improvement there. Now, as you can guess, there's kind of a lot of hidden complexity here with a grader because you're probably curious or wondering, well, how do we actually get these scores at all. Again, don't worry, we're going to cover these grader things in much greater detail in a little bit.

**VI [02:43]:** Chúng ta ghép chúng thành từng cặp rồi lần lượt đưa vào bộ chấm điểm (grader). Có rất nhiều cách khác nhau để triển khai bộ chấm điểm này; lát nữa chúng ta sẽ tìm hiểu một số phương pháp phổ biến. Bộ chấm điểm sau đó sẽ trả về một mức điểm, chẳng hạn từ 1 đến 10, dựa trên chất lượng câu trả lời mà Claude tạo ra. Điểm 10 nghĩa là câu trả lời hoàn hảo, gần như không thể cải thiện thêm được nữa, còn mức như điểm 4 cho thấy chắc chắn vẫn còn nhiều chỗ cần cải thiện. Như bạn có thể đoán, phía sau bộ chấm điểm ẩn chứa khá nhiều điểm phức tạp, bởi hẳn bạn đang tò mò không biết làm thế nào để thực sự cho ra được những con số điểm đó. Đừng lo, chúng ta sẽ đi sâu chi tiết vào các cơ chế chấm điểm này ngay sau đây.

> **EN [03:21]:** After we get these scores, we're then going to average them all together. So in this case, I would add the scores together, divide by three and get an average score of 7.66. So I now have some kind of objective way of describing how well our original prompt performed. Now that we have this score, we can then change our prompt in some way and iterate or repeat this entire process. So if I want to improve my score, I might try adding in a little bit more detail to the prompt to hopefully guide Claude a little bit more and help understand what kind of output we want. So maybe I would add on to the end of the prompt, something like answer the question with ample detail.

**VI [03:21]:** Sau khi có các điểm số này, chúng ta sẽ tính trung bình cộng của chúng. Trong trường hợp này, tôi cộng các điểm lại rồi chia cho ba để ra điểm trung bình là 7.66. Như vậy, tôi đã có một thước đo khách quan để mô tả mức độ hiệu quả của prompt ban đầu. Khi đã có điểm số này, ta có thể chỉnh sửa prompt theo một hướng nào đó và lặp lại toàn bộ quy trình. Nếu muốn cải thiện điểm số, tôi có thể thử bổ sung thêm chi tiết vào prompt để định hướng Claude rõ hơn, giúp mô hình hiểu kiểu đầu ra mà chúng ta mong muốn — chẳng hạn thêm vào cuối prompt một câu như "hãy trả lời câu hỏi với đầy đủ chi tiết".

> **EN [04:00]:** Once I have the second version of my prompt, I would then run it through this entire pipeline again. I would then have a score for prompt version 1 in prompt version 2. I could then compare these two scores in whichever score is greater or higher. It's kind of a objective sign better than nothing that tells me that prompt V2 in this case is perhaps the better version of our prompt. So now that we have a high level overview of this entire process, as I mentioned, we're going to start to implement our own custom eval framework inside of a Jupyter notebook. So let's get started on an implementation in the next video.

**VI [04:00]:** Khi đã có phiên bản thứ hai của prompt, tôi sẽ cho nó chạy lại qua toàn bộ pipeline này một lần nữa. Lúc đó, tôi sẽ có điểm số cho cả prompt phiên bản 1 và prompt phiên bản 2. Tôi có thể so sánh hai mức điểm này; phiên bản nào có điểm cao hơn sẽ là một tín hiệu khách quan — tốt hơn nhiều so với cảm tính — cho thấy trong trường hợp này prompt v2 có lẽ là phiên bản tốt hơn. Vậy là chúng ta đã có cái nhìn tổng quan ở mức khái niệm về toàn bộ quy trình. Như đã đề cập, chúng ta sẽ bắt đầu tự triển khai framework eval tùy chỉnh của riêng mình trong Jupyter notebook. Hãy cùng bắt tay vào phần cài đặt thực hành trong video tiếp theo nhé.
