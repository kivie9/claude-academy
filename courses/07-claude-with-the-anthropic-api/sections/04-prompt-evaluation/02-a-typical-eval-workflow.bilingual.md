# 4.2 — A typical eval workflow
**Tiêu đề (VI):** Quy trình eval điển hình
- **Khóa học:** Building with the Claude API · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287736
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

## Step 2: Create an Eval Dataset
## Bước 2: Tạo bộ dữ liệu Eval

> **EN:**
> Your evaluation dataset contains sample inputs that represent the types of questions or requests your prompt will handle in production. The dataset should include questions that will be interpolated into your prompt template.

**VI:** Bộ dữ liệu đánh giá (eval dataset) của bạn chứa các đầu vào mẫu đại diện cho những loại câu hỏi hoặc yêu cầu mà prompt sẽ xử lý trong môi trường production. Bộ dữ liệu này nên bao gồm các câu hỏi sẽ được chèn vào mẫu prompt (prompt template) của bạn.

> **EN:**
> For this example, our dataset includes three questions:

**VI:** Trong ví dụ này, bộ dữ liệu của chúng ta gồm ba câu hỏi:

> **EN:**
> - "What's 2+2?"

**VI:** - "2+2 bằng mấy?"

> **EN:**
> - "How do I make oatmeal?"

**VI:** - "Làm sao để nấu cháo yến mạch?"

> **EN:**
> - "How far away is the Moon?"

**VI:** - "Mặt Trăng cách bao xa?"

> **EN:**
> In real-world evaluations, you might have tens, hundreds, or even thousands of records. You can assemble these datasets by hand or use Claude to generate them for you.

**VI:** Trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi. Bạn có thể tự tổng hợp các bộ dữ liệu này thủ công hoặc nhờ Claude tạo giúp.

## Step 3: Feed Through Claude
## Bước 3: Đưa qua Claude

> **EN:**
> Take each question from your dataset and merge it with your prompt template to create complete prompts. Then send each one to Claude to get responses.

**VI:** Lấy từng câu hỏi trong bộ dữ liệu và ghép vào prompt template để tạo thành các prompt hoàn chỉnh. Sau đó, gửi từng prompt đến Claude để nhận phản hồi.

> **EN:**
> For example, the first question becomes:

**VI:** Ví dụ, câu hỏi đầu tiên sẽ trở thành:

```
Please answer the user's question:
What's 2+2?
```

> **EN:**
> Claude might respond with "2 + 2 = 4" for the math question, provide oatmeal cooking instructions for the second question, and give the distance to the Moon for the third.

**VI:** Claude có thể trả lời "2 + 2 = 4" cho câu hỏi toán học, cung cấp hướng dẫn nấu cháo yến mạch cho câu hỏi thứ hai, và đưa ra khoảng cách tới Mặt Trăng cho câu hỏi thứ ba.

## Step 4: Feed Through a Grader
## Bước 4: Đưa qua bộ chấm điểm (Grader)

> **EN:**
> The grader evaluates the quality of Claude's responses by examining both the original question and Claude's answer. This step provides objective scoring, typically on a scale from 1 to 10, where 10 represents a perfect answer and lower scores indicate room for improvement.

**VI:** Bộ chấm điểm (grader) đánh giá chất lượng phản hồi của Claude bằng cách xem xét cả câu hỏi gốc lẫn câu trả lời của Claude. Bước này cung cấp điểm số khách quan, thường theo thang điểm từ 1 đến 10, trong đó 10 là câu trả lời hoàn hảo và điểm thấp hơn cho thấy vẫn còn chỗ để cải thiện.

> **EN:**
> In our example, the grader might assign:

**VI:** Trong ví dụ của chúng ta, bộ chấm điểm có thể chấm:

> **EN:**
> - Math question: 10 (perfect answer)

**VI:** - Câu hỏi toán học: 10 (câu trả lời hoàn hảo)

> **EN:**
> - Oatmeal question: 4 (needs improvement)

**VI:** - Câu hỏi nấu cháo yến mạch: 4 (cần cải thiện)

> **EN:**
> - Moon question: 9 (very good answer)

**VI:** - Câu hỏi về Mặt Trăng: 9 (câu trả lời rất tốt)

> **EN:**
> The average score across all questions gives you an objective measurement: (10 + 4 + 9) ÷ 3 = 7.66

**VI:** Điểm trung bình trên tất cả các câu hỏi mang lại cho bạn một phép đo khách quan: (10 + 4 + 9) ÷ 3 = 7.66

## Step 5: Change Prompt and Repeat
## Bước 5: Chỉnh sửa Prompt và lặp lại

> **EN:**
> Now that you have a baseline score, you can modify your prompt and run the entire process again to see if your changes improve performance.

**VI:** Khi đã có điểm số cơ sở, bạn có thể chỉnh sửa prompt và chạy lại toàn bộ quy trình để xem các thay đổi có cải thiện hiệu suất hay không.

> **EN:**
> For example, you might add more guidance to your prompt:

**VI:** Ví dụ, bạn có thể bổ sung thêm hướng dẫn vào prompt:

```
prompt = f"""
Please answer the user's question:

{question}

Answer the question with ample detail
"""
```

> **EN:**
> After running this improved prompt through the same evaluation process, you might get a higher average score of 8.7, indicating that the additional instruction helped Claude provide better responses.

**VI:** Sau khi chạy prompt đã cải tiến này qua cùng quy trình đánh giá, bạn có thể đạt điểm trung bình cao hơn là 8.7, cho thấy phần hướng dẫn bổ sung đã giúp Claude đưa ra câu trả lời tốt hơn.

## Prompt Scoring
## Chấm điểm Prompt

> **EN:**
> The key benefit of this workflow is getting objective measurements of prompt performance. You can:

**VI:** Lợi ích cốt lõi của quy trình này là có được các phép đo khách quan về hiệu suất của prompt. Bạn có thể:

> **EN:**
> - Compare different prompt versions numerically

**VI:** - So sánh các phiên bản prompt khác nhau bằng con số cụ thể

> **EN:**
> - Use the version with the best score

**VI:** - Sử dụng phiên bản đạt điểm cao nhất

> **EN:**
> - Continue iterating to find even better approaches

**VI:** - Tiếp tục lặp lại quy trình để tìm ra những cách tiếp cận tốt hơn nữa

> **EN:**
> This systematic approach removes guesswork from prompt engineering and gives you confidence that your changes are actually improvements rather than just different variations.

**VI:** Cách tiếp cận có hệ thống này loại bỏ sự phỏng đoán trong kỹ thuật viết prompt (prompt engineering) và mang lại cho bạn sự tự tin rằng các thay đổi thực sự là cải tiến chứ không chỉ là những biến thể khác biệt đơn thuần.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to walk through all these steps implemented by a typical prompt evaluation workflow. Before we go through any of these steps, however, I just want you to understand two important things. First is, there are many different ways you can assemble a workflow. There's no one set methodology set in stone that is standard across there are many different open source packages and even paid options online that will help you implement your own workflows. Now, in this video and this module, we're going to start to implement our own custom workflow from scratch inside of a Jupyter notebook. The reason we're doing this is to, of course, just help you understand how these workflows behave, but also to help you understand that you don't have to get a really heavy weight solution to do prompt evals. You can start small just to get started and get a sense of how everything works and then scale up from there. All right, so let's get to it. Step one of a typical prompt eVal. Step one, we're going to write out an initial prompt draft. So you and I will sit down and just write out some kind of prompt that we want to improve in some way. For this example, we're going

**VI [00:00]:** Trong video này, chúng ta sẽ cùng đi qua toàn bộ các bước được triển khai trong một quy trình đánh giá prompt điển hình. Tuy nhiên, trước khi đi vào từng bước, tôi muốn bạn nắm rõ hai điều quan trọng. Thứ nhất, có rất nhiều cách khác nhau để bạn xây dựng một quy trình như vậy. Không có một phương pháp luận cố định nào là tiêu chuẩn chung duy nhất; ngoài kia có rất nhiều gói mã nguồn mở và cả các giải pháp trả phí trực tuyến giúp bạn tự triển khai quy trình của riêng mình. Trong video và học phần này, chúng ta sẽ bắt đầu tự triển khai một quy trình tùy chỉnh từ đầu ngay bên trong một Jupyter notebook. Lý do chúng ta làm điều này, tất nhiên, là để giúp bạn hiểu cách các quy trình này vận hành, đồng thời giúp bạn thấy rằng bạn không cần đến một giải pháp quá cồng kềnh mới làm được prompt eval. Bạn có thể bắt đầu từ quy mô nhỏ để làm quen và nắm được cách mọi thứ hoạt động, rồi mở rộng dần từ đó. Được rồi, hãy bắt tay vào thôi. Bước một của một quy trình prompt eval điển hình: ở bước một, chúng ta sẽ viết ra một bản nháp prompt ban đầu. Tức là bạn và tôi sẽ ngồi xuống và viết một prompt bất kỳ mà chúng ta muốn cải thiện theo một hướng nào đó. Trong ví dụ này, chúng ta sẽ

> **EN [01:03]:** to have a very simple prompt that just says, please answer the user's question. And then we're going to interpolate in some user input. So some question provided by a user. In step two, we're going to create an evaluation data set. This data set is going to contain some number of possible inputs that we might want to put into our prompt. So for us, our prompt only has one input, a question provided by user. So for our Eval data set, we'll have a list of different possible questions that we might want to put into our prompt. My data set is only going to have three different questions inside of it. But in real-world Evals, you might have tens, hundreds, even thousands of different records in your data set. Now you can assemble these data sets by hand, or you can of course also use Claude to generate them for you. Once we have our eval dataset, we're then going to feed each of these different questions into our prompt. So we get a fully fleshed out prompt that we can then feed into Claude. So we might have prompt one right here, where we have, please answer the

**VI [01:03]:** có một prompt rất đơn giản chỉ yêu cầu: hãy trả lời câu hỏi của người dùng. Sau đó, chúng ta sẽ chèn vào một số dữ liệu đầu vào từ người dùng, tức là một câu hỏi do người dùng cung cấp. Sang bước hai, chúng ta sẽ tạo một bộ dữ liệu đánh giá (evaluation dataset). Bộ dữ liệu này sẽ chứa một số lượng các đầu vào khả dĩ mà chúng ta muốn đưa vào prompt. Với trường hợp của chúng ta, prompt chỉ có một đầu vào duy nhất là câu hỏi do người dùng cung cấp. Vì vậy, đối với bộ dữ liệu eval, chúng ta sẽ có một danh sách các câu hỏi khác nhau có thể đưa vào prompt. Bộ dữ liệu của tôi sẽ chỉ có ba câu hỏi bên trong. Nhưng trong các bài eval thực tế, bạn có thể có hàng chục, hàng trăm, thậm chí hàng nghìn bản ghi khác nhau trong bộ dữ liệu của mình. Bạn có thể tự tổng hợp các bộ dữ liệu này bằng tay, hoặc tất nhiên cũng có thể dùng Claude để tạo chúng giúp bạn. Khi đã có bộ dữ liệu eval, chúng ta sẽ đưa từng câu hỏi này vào prompt, để tạo ra một prompt hoàn chỉnh sẵn sàng gửi cho Claude. Như vậy ở đây chúng ta có thể có prompt số một, gồm nội dung hãy trả lời

> **EN [02:06]:** user's question, and then a sample question out of our dataset, like what's two plus two? And then we will repeat for all the other records inside of our dataset. So yours two and three. We'll then feed each of these into Claude and get an actual response out of Claude. So for the first one, we might get back a response of something like 2 plus 2 is 4, and then something about how to make oatmeal, and then something about the distance to the moon. Once we have these actual answers coming out of Claude, we're then going to grade them in some way. During this grading step, we're going to take each of the questions out of our data set, and the answers we got out of Claude. We'll pair them all off together, and we'll feed them into a grader one by one. There are many different ways we can implement this grader. We'll take a look at some of the different methodologies a little bit later. The grader will then give us a score, maybe from 1 up to 10, based upon the quality of the answer that was produced by Claude. So a 10 would mean we got a perfect answer and there's really no possible way we could improve it. And maybe something like a 4 indicates that there's definitely room for improvement there.

**VI [02:06]:** câu hỏi của người dùng, kèm theo một câu hỏi mẫu từ bộ dữ liệu, chẳng hạn như hai cộng hai bằng mấy? Rồi chúng ta sẽ lặp lại tương tự cho tất cả các bản ghi còn lại trong bộ dữ liệu, tức là câu hai và câu ba. Tiếp theo, chúng ta gửi từng prompt này cho Claude và nhận về phản hồi thực tế từ Claude. Với câu đầu tiên, chúng ta có thể nhận lại câu trả lời đại loại như 2 cộng 2 bằng 4, tiếp theo là hướng dẫn cách nấu cháo yến mạch, và rồi là thông tin về khoảng cách tới Mặt Trăng. Khi đã có những câu trả lời thực tế từ Claude, chúng ta sẽ chấm điểm chúng theo một cách nào đó. Trong bước chấm điểm này, chúng ta sẽ lấy từng câu hỏi từ bộ dữ liệu và câu trả lời nhận được từ Claude, ghép cặp chúng lại với nhau, rồi lần lượt đưa từng cặp vào bộ chấm điểm (grader). Có nhiều cách khác nhau để triển khai grader này, và chúng ta sẽ tìm hiểu một số phương pháp cụ thể sau đó một chút. Sau đó, grader sẽ cho chúng ta một điểm số, chẳng hạn từ 1 đến 10, dựa trên chất lượng câu trả lời mà Claude tạo ra. Điểm 10 nghĩa là chúng ta nhận được một câu trả lời hoàn hảo và thực sự không thể cải thiện thêm được nữa. Còn mức điểm như 4 thì cho thấy chắc chắn vẫn còn nhiều chỗ cần cải thiện.

> **EN [03:08]:** Now, as you can guess, there's kind of a lot of hidden complexity here with a grader, because you're probably curious or wondering, well, how do we actually get these scores at all? And again, don't worry. We're going to cover these grader things in much greater detail in a little bit. After we get these scores, we're then going to average them all together. So in this case, I would add the scores together, divide by three, and get an average score of 7.66. So I now have some kind of objective way of describing how well our original prompt performed. Now that we have this score, we can then change our prompt in some way and iterate or repeat this entire process. So if I want to improve my score, I might try adding in a little bit more detail to the prompt to hopefully guide Claude a little bit more and help to understand what kind of output we want. So maybe I would add on to the end of the prompt, something like answer the question with ample detail. Once I have the second version of my prompt, I would then run it through this entire pipeline again.

**VI [03:08]:** Như bạn có thể đoán, có khá nhiều độ phức tạp ẩn sau một grader, vì hẳn bạn đang tò mò tự hỏi: rốt cuộc làm thế nào để chúng ta lấy được những điểm số này? Một lần nữa, đừng lo lắng. Chúng ta sẽ đi sâu vào các chi tiết về grader này kỹ hơn nhiều ngay sau đây. Sau khi có được các điểm số này, chúng ta sẽ tính trung bình cộng của tất cả lại. Trong trường hợp này, tôi cộng các điểm lại rồi chia cho ba, thu được điểm trung bình là 7.66. Như vậy, giờ tôi đã có một thước đo khách quan để mô tả mức độ hiệu quả của prompt ban đầu. Khi đã có điểm số này, chúng ta có thể chỉnh sửa prompt theo một cách nào đó rồi lặp lại toàn bộ quy trình. Nếu muốn cải thiện điểm số, tôi có thể thử thêm một chút chi tiết vào prompt để hy vọng dẫn dắt Claude rõ ràng hơn và giúp mô hình hiểu loại đầu ra mà chúng ta mong muốn. Chẳng hạn, tôi có thể thêm vào cuối prompt một câu đại loại như: hãy trả lời câu hỏi thật chi tiết và đầy đủ. Khi đã có phiên bản thứ hai của prompt, tôi sẽ cho nó chạy lại qua toàn bộ quy trình này một lần nữa.

> **EN [04:06]:** I would then have a score for prompt version one and prompt version two. I could then compare these two scores and whichever score is greater or higher. It's kind of an objective sign, better than nothing that tells me that prompt V2 in this case is perhaps the better version of our prompt. So now that we have a high level overview of this entire process, as I mentioned, we're gonna start to implement our own custom eval framework inside of a Jupyter notebook. So let's get started on an implementation in the next video.

**VI [04:06]:** Lúc đó tôi sẽ có điểm số cho phiên bản prompt thứ nhất và phiên bản prompt thứ hai. Sau đó tôi có thể so sánh hai mức điểm này, và phiên bản nào có điểm lớn hơn hay cao hơn sẽ là một dấu hiệu khách quan — có còn hơn không — cho tôi biết rằng prompt phiên bản 2 trong trường hợp này có lẽ là phiên bản tốt hơn. Vậy là bây giờ chúng ta đã có cái nhìn tổng quan ở mức cao về toàn bộ quy trình này; như tôi đã đề cập, chúng ta sẽ bắt đầu tự triển khai framework eval tùy chỉnh của riêng mình bên trong một Jupyter notebook. Hãy cùng bắt tay vào phần triển khai trong video tiếp theo nhé.
