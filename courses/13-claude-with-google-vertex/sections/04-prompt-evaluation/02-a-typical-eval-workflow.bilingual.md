# 4.2 — A typical eval workflow
**Tiêu đề (VI):** Quy trình eval điển hình
- **Khóa học:** Claude on Google Cloud · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289161
- **Bản tiếng Anh nguyên gốc:** [`02-a-typical-eval-workflow.en.md`](./02-a-typical-eval-workflow.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> A typical prompt evaluation workflow follows five key steps that help you systematically improve your prompts through objective measurement. While there are many different ways to assemble these workflows and various open source and paid tools available, understanding the core process helps you start small and scale up as needed.

**VI:** Một quy trình đánh giá prompt (eval) điển hình gồm năm bước cốt lõi giúp bạn cải thiện prompt một cách có hệ thống thông qua các phép đo khách quan. Dù có nhiều cách khác nhau để xây dựng những quy trình này cùng nhiều công cụ mã nguồn mở và trả phí, việc nắm vững quy trình cốt lõi sẽ giúp bạn bắt đầu từ quy mô nhỏ và mở rộng dần khi cần.

## Step 1: Draft a Prompt
## Bước 1: Phác thảo Prompt

> **EN:**
> Start by writing an initial prompt that you want to improve. For this example, we'll use a simple prompt:

**VI:** Hãy bắt đầu bằng việc viết một prompt ban đầu mà bạn muốn cải thiện. Trong ví dụ này, chúng ta sẽ dùng một prompt đơn giản:

```
prompt = f"""
Please answer the user's question:

{question}
"""
```

> **EN:**
> This basic prompt will serve as our baseline for testing and improvement.

**VI:** Prompt cơ bản này sẽ đóng vai trò làm mức cơ sở (baseline) để thử nghiệm và cải thiện.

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
> For example, the first question becomes a complete prompt that Claude processes and returns an answer like "2 + 2 = 4". You repeat this process for all questions in your dataset, building a collection of question-answer pairs.

**VI:** Ví dụ, câu hỏi đầu tiên sẽ trở thành một prompt hoàn chỉnh để Claude xử lý và trả về câu trả lời như "2 + 2 = 4". Bạn lặp lại quy trình này cho toàn bộ các câu hỏi trong dataset của mình, từ đó xây dựng một tập hợp các cặp câu hỏi - câu trả lời.

## Step 4: Feed Through a Grader
## Bước 4: Đưa qua bộ chấm điểm (Grader)

> **EN:**
> Now comes the crucial step of objectively measuring the quality of Claude's responses. You take each question-answer pair and feed them into a grader that scores the responses.

**VI:** Tiếp theo là bước quan trọng nhằm đo lường khách quan chất lượng các phản hồi của Claude. Bạn đưa từng cặp câu hỏi - câu trả lời vào một grader (bộ chấm điểm) để chấm điểm cho các câu trả lời đó.

> **EN:**
> The grader assigns scores (typically 1-10) based on answer quality:

**VI:** Grader sẽ gán điểm (thường theo thang 1-10) dựa trên chất lượng câu trả lời:

> **EN:**
> - 10 = Perfect answer with no room for improvement

**VI:** - 10 = Câu trả lời hoàn hảo, không còn điểm nào cần cải thiện

> **EN:**
> - 4 = Adequate but definitely room for improvement

**VI:** - 4 = Đáp ứng ở mức cơ bản nhưng chắc chắn vẫn có thể cải thiện thêm

> **EN:**
> - Lower scores indicate poor responses

**VI:** - Các mức điểm thấp hơn cho thấy câu trả lời kém chất lượng

> **EN:**
> After scoring all responses, you average the scores together. In our example, scores of 10, 4, and 9 average to 7.66, giving you an objective measurement of your prompt's performance.

**VI:** Sau khi chấm điểm tất cả phản hồi, bạn tính trung bình cộng các điểm số lại. Trong ví dụ này, các điểm 10, 4 và 9 cho giá trị trung bình là 7.66, giúp bạn có một thước đo khách quan về hiệu năng của prompt.

## Step 5: Change Prompt and Repeat
## Bước 5: Chỉnh sửa Prompt và lặp lại

> **EN:**
> With your baseline score established, you can now modify your prompt and run the entire process again to see if your changes improve performance.

**VI:** Khi đã có điểm cơ sở (baseline score), giờ bạn có thể chỉnh sửa prompt và chạy lại toàn bộ quy trình để xem các thay đổi có giúp cải thiện hiệu năng hay không.

> **EN:**
> For example, you might enhance the original prompt by adding more specific instructions:

**VI:** Ví dụ, bạn có thể cải tiến prompt ban đầu bằng cách bổ sung các hướng dẫn cụ thể hơn:

```
prompt = f"""
Please answer the user's question:

{question}

Answer the question with ample detail
"""
```

## Prompt Scoring
## Chấm điểm Prompt

> **EN:**
> The power of this workflow lies in getting objective measurements of prompt performance. You can compare scores between different prompt versions to determine which performs better.

**VI:** Sức mạnh của quy trình này nằm ở việc thu được các thước đo khách quan về hiệu năng của prompt. Bạn có thể so sánh điểm số giữa các phiên bản prompt khác nhau để xác định phiên bản nào hoạt động tốt hơn.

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
> The higher score for v2 provides objective evidence that adding "Answer the question with ample detail" improved the prompt's performance. You can then use the better-performing version or continue iterating to achieve even higher scores.

**VI:** Điểm số cao hơn ở v2 là bằng chứng khách quan cho thấy việc thêm câu "Answer the question with ample detail" đã cải thiện hiệu năng của prompt. Sau đó, bạn có thể sử dụng phiên bản cho kết quả tốt hơn hoặc tiếp tục tinh chỉnh qua các vòng lặp để đạt điểm cao hơn nữa.

> **EN:**
> This systematic approach removes guesswork from prompt improvement and gives you a reliable framework for optimization. While there's complexity in implementing effective graders, this workflow provides a solid foundation for building your own evaluation system.

**VI:** Cách tiếp cận có hệ thống này loại bỏ yếu tố phỏng đoán khi cải thiện prompt và mang lại cho bạn một framework đáng tin cậy để tối ưu hóa. Dù việc xây dựng các grader hiệu quả có độ phức tạp nhất định, quy trình này vẫn tạo nền tảng vững chắc để bạn tự xây dựng hệ thống eval cho riêng mình.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to walk through all these steps implemented by a typical prompt evaluation workflow. Before we go through any of these steps, however, I just want you to understand two important things. First is, there are many different ways you can assemble a workflow. There's no one set methodology set in stone that is standard across there are many different open source packages and even paid options online that will help you implement your own workflows. Now, in this video and this module, we're going to start to implement our own custom workflow from scratch inside of a Jupyter notebook. The reason we're doing this is to, of course, just help you understand how these workflows behave, but also to help you understand that you don't have to get a really heavy weight solution to do prompt evals. You can start small just to get started and get a sense of how everything works and then scale up from there. All right, so let's get to it. Step one of a typical prompt eval. Step one, we're going to write out an initial prompt draft. So you and I will sit down and just write out some kind of prompt that we want to improve in some way. For this example, we're going

**VI [00:00]:** Trong video này, chúng ta sẽ cùng đi qua toàn bộ các bước của một quy trình đánh giá (eval) prompt điển hình. Tuy nhiên, trước khi đi vào từng bước, tôi muốn bạn nắm rõ hai điều quan trọng. Thứ nhất, có rất nhiều cách khác nhau để bạn thiết lập một quy trình eval. Không có một phương pháp chuẩn mực cố định duy nhất nào được áp dụng cho mọi trường hợp; trên mạng có rất nhiều gói mã nguồn mở và cả các lựa chọn trả phí giúp bạn triển khai quy trình của riêng mình. Trong video và học phần này, chúng ta sẽ bắt đầu tự xây dựng một quy trình tùy chỉnh từ đầu ngay trong Jupyter notebook. Lý do làm vậy tất nhiên là để giúp bạn hiểu cách các quy trình này vận hành, đồng thời cho bạn thấy rằng bạn không nhất thiết phải dùng đến một giải pháp quá đồ sộ chỉ để thực hiện prompt eval. Bạn có thể bắt đầu từ quy mô nhỏ để làm quen và nắm bắt cách mọi thứ hoạt động, rồi mở rộng dần từ đó. Được rồi, hãy bắt đầu thôi. Bước một của một quy trình prompt eval điển hình: chúng ta sẽ viết bản nháp prompt đầu tiên. Tức là bạn và tôi sẽ ngồi lại và viết ra một prompt nào đó mà chúng ta muốn cải thiện theo một hướng nhất định. Với ví dụ này, chúng ta sẽ

> **EN [01:03]:** to have a very simple prompt that just says, please answer the user's question. And then we're going to interpolate in some user input. So some question provided by a user. In step two, we're going to create an evaluation data set. This data set is going to contain some number of possible inputs that we might want to put into our prompt. So for us, our prompt only has one input, a question provided by user. So for our eval data set, we'll have a list of different possible questions that we might want to put into our prompt. My data set is only going to have three different questions inside of it. But in real-world evals, you might have tens, hundreds, even thousands of different records in your data set. Now you can assemble these data sets by hand, or you can of course also use Claude to generate them for you. Once we have our eval dataset, we're then going to feed each of these different questions into our prompt. So we get a fully fleshed out prompt that we can then feed into Claude. So we might have prompt one right here, where we have, please answer the

**VI [01:03]:** dùng một prompt rất đơn giản chỉ gồm nội dung: hãy trả lời câu hỏi của người dùng. Sau đó, chúng ta sẽ chèn dữ liệu đầu vào của người dùng vào, tức là một câu hỏi do người dùng cung cấp. Sang bước hai, chúng ta sẽ tạo một tập dữ liệu eval (evaluation dataset). Tập dữ liệu này sẽ chứa một số lượng các đầu vào khả dĩ mà bạn muốn đưa vào prompt. Ở đây, prompt của chúng ta chỉ có một đầu vào duy nhất là câu hỏi từ người dùng. Vì vậy, tập dữ liệu eval sẽ là một danh sách gồm các câu hỏi khác nhau mà chúng ta có thể đưa vào prompt. Tập dữ liệu của tôi chỉ gồm ba câu hỏi khác nhau. Nhưng trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau trong dataset của mình. Bạn có thể tự tổng hợp các tập dữ liệu này thủ công, hoặc tất nhiên cũng có thể nhờ Claude tạo giúp bạn. Khi đã có tập dữ liệu eval, chúng ta sẽ lần lượt đưa từng câu hỏi này vào prompt. Nhờ đó, ta thu được một prompt hoàn chỉnh để gửi cho Claude xử lý. Chẳng hạn, ta có prompt thứ nhất ngay tại đây với nội dung: hãy trả lời

> **EN [02:06]:** user's question, and then a sample question out of our dataset, like what's two plus two? And then we will repeat for all the other records inside of our dataset. So yours two and three. We'll then feed each of these into Claude and get an actual response out of Claude. So for the first one, we might get back a response of something like 2 plus 2 is 4, and then something about how to make oatmeal, and then something about the distance to the moon. Once we have these actual answers coming out of Claude, we're then going to grade them in some way. During this grading step, we're going to take each of the questions out of our data set, and the answers we got out of Claude. We'll pair them all off together, and we'll feed them into a grader one by one. There are many different ways we can implement this grader. We'll take a look at some of the different methodologies a little bit later. The grader will then give us a score, maybe from 1 up to 10, based upon the quality of the answer that was produced by Claude. So a 10 would mean we got a perfect answer and there's really no possible way we could improve it. And maybe something like a 4 indicates that there's definitely room for improvement there.

**VI [02:06]:** câu hỏi của người dùng, kèm theo một câu hỏi mẫu từ bộ dữ liệu, chẳng hạn như hai cộng hai bằng mấy? Rồi chúng ta sẽ lặp lại tương tự cho tất cả các bản ghi còn lại trong bộ dữ liệu, tức là câu hai và câu ba. Tiếp theo, chúng ta gửi từng prompt này cho Claude và nhận về phản hồi thực tế từ Claude. Với câu đầu tiên, chúng ta có thể nhận lại câu trả lời đại loại như 2 cộng 2 bằng 4, tiếp theo là hướng dẫn cách nấu cháo yến mạch, và rồi là thông tin về khoảng cách tới Mặt Trăng. Khi đã có những câu trả lời thực tế từ Claude, chúng ta sẽ chấm điểm chúng theo một cách nào đó. Trong bước chấm điểm này, chúng ta sẽ lấy từng câu hỏi từ bộ dữ liệu và câu trả lời nhận được từ Claude, ghép cặp chúng lại với nhau, rồi lần lượt đưa từng cặp vào bộ chấm điểm (grader). Có nhiều cách khác nhau để triển khai grader này, và chúng ta sẽ tìm hiểu một số phương pháp cụ thể sau đó một chút. Sau đó, grader sẽ cho chúng ta một điểm số, chẳng hạn từ 1 đến 10, dựa trên chất lượng câu trả lời mà Claude tạo ra. Điểm 10 nghĩa là chúng ta nhận được một câu trả lời hoàn hảo và thực sự không thể cải thiện thêm được nữa. Còn mức điểm như 4 thì cho thấy chắc chắn vẫn còn nhiều chỗ cần cải thiện.

> **EN [03:08]:** Now, as you can guess, there's kind of a lot of hidden complexity here with a grader, because you're probably curious or wondering, well, how do we actually get these scores at all? And again, don't worry. We're going to cover these grader things in much greater detail in a little bit. After we get these scores, we're then going to average them all together. So in this case, I would add the scores together, divide by three, and get an average score of 7.66. So I now have some kind of objective way of describing how well our original prompt performed. Now that we have this score, we can then change our prompt in some way and iterate or repeat this entire process. So if I want to improve my score, I might try adding in a little bit more detail to the prompt to hopefully guide Claude a little bit more and help to understand what kind of output we want. So maybe I would add on to the end of the prompt, something like answer the question with ample detail. Once I have the second version of my prompt, I would then run it through this entire pipeline again.

**VI [03:08]:** Như bạn có thể đoán, có khá nhiều độ phức tạp ẩn sau một grader, vì hẳn bạn đang tò mò tự hỏi: rốt cuộc làm thế nào để chúng ta lấy được những điểm số này? Một lần nữa, đừng lo lắng. Chúng ta sẽ đi sâu vào các chi tiết về grader này kỹ hơn nhiều ngay sau đây. Sau khi có được các điểm số này, chúng ta sẽ tính trung bình cộng của tất cả lại. Trong trường hợp này, tôi cộng các điểm lại rồi chia cho ba, thu được điểm trung bình là 7.66. Như vậy, giờ tôi đã có một thước đo khách quan để mô tả mức độ hiệu quả của prompt ban đầu. Khi đã có điểm số này, chúng ta có thể chỉnh sửa prompt theo một cách nào đó rồi lặp lại toàn bộ quy trình. Nếu muốn cải thiện điểm số, tôi có thể thử thêm một chút chi tiết vào prompt để hy vọng dẫn dắt Claude rõ ràng hơn và giúp mô hình hiểu loại đầu ra mà chúng ta mong muốn. Chẳng hạn, tôi có thể thêm vào cuối prompt một câu đại loại như: hãy trả lời câu hỏi thật chi tiết và đầy đủ. Khi đã có phiên bản thứ hai của prompt, tôi sẽ cho nó chạy lại qua toàn bộ quy trình này một lần nữa.

> **EN [04:06]:** I would then have a score for prompt version one and prompt version two. I could then compare these two scores and whichever score is greater or higher. It's kind of an objective sign, better than nothing that tells me that prompt V2 in this case is perhaps the better version of our prompt. So now that we have a high-level overview of this entire process, as I mentioned, we're gonna start to implement our own custom eval framework inside of a Jupyter notebook. So let's get started on an implementation in the next video.

**VI [04:06]:** Khi đó, tôi sẽ có điểm số cho prompt phiên bản một và prompt phiên bản hai. Tôi có thể so sánh hai điểm số này để xem điểm nào lớn hơn hoặc cao hơn. Đây đóng vai trò như một dấu hiệu khách quan — chắc chắn tốt hơn là không có gì — cho tôi biết rằng prompt V2 trong trường hợp này có lẽ là phiên bản tốt hơn. Giờ thì bạn đã có cái nhìn tổng quan ở mức khái quát về toàn bộ quy trình này; như tôi đã đề cập, chúng ta sẽ bắt đầu triển khai eval framework tùy chỉnh của riêng mình trong Jupyter notebook. Hãy cùng bắt tay vào phần cài đặt thực tế ở video tiếp theo nhé.
