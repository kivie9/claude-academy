# 4.1 — Prompt evaluation
**Tiêu đề (VI):** Đánh giá prompt
- **Khóa học:** Claude on Google Cloud · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289159
- **Bản tiếng Anh nguyên gốc:** [`01-prompt-evaluation.en.md`](./01-prompt-evaluation.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with Claude, writing a good prompt is just the beginning. To build reliable AI applications, you need to understand two critical concepts: prompt engineering and prompt evaluation. Prompt engineering gives you techniques to write better prompts, while prompt evaluation helps you measure how well those prompts actually work.

**VI:** Khi làm việc với Claude, viết một prompt tốt mới chỉ là bước khởi đầu. Để xây dựng các ứng dụng AI đáng tin cậy, bạn cần nắm vững hai khái niệm quan trọng: prompt engineering (kỹ thuật thiết kế prompt) và prompt evaluation (đánh giá prompt). Prompt engineering cung cấp cho bạn các kỹ thuật để viết prompt tốt hơn, còn prompt evaluation giúp bạn đo lường mức độ hoạt động thực tế của những prompt đó.

## Prompt Engineering vs Prompt Evaluation
## Prompt Engineering và Prompt Evaluation

> **EN:**
> Prompt engineering is your toolkit for writing and improving prompts. It's a set of best practices that help Claude understand exactly what you're asking for and how you want it to respond. Think of it as the craft of prompt writing - techniques like multishot prompting, structuring with XML tags, and many other approaches we'll explore.

**VI:** Prompt engineering là bộ công cụ giúp bạn viết và cải thiện prompt. Đây là tập hợp các phương pháp tối ưu giúp Claude hiểu chính xác yêu cầu của bạn cũng như cách bạn muốn mô hình phản hồi. Hãy hình dung đây là kỹ năng chế tác prompt — bao gồm các kỹ thuật như multishot prompting, cấu trúc hóa bằng thẻ XML, cùng nhiều phương pháp khác mà chúng ta sẽ tìm hiểu.

> **EN:**
> Prompt evaluation, on the other hand, is about measurement. It's automated testing that gives you objective metrics on whether your prompts are actually effective. Instead of guessing if your prompt works well, evaluation lets you:

**VI:** Ngược lại, prompt evaluation tập trung vào việc đo lường. Đây là quá trình kiểm thử tự động nhằm cung cấp các chỉ số khách quan về mức độ hiệu quả thực sự của prompt. Thay vì phải đoán xem prompt có hoạt động tốt hay không, việc đánh giá giúp bạn:

> **EN:**
> - Test against expected answers

**VI:** - Kiểm thử đối chiếu với các câu trả lời kỳ vọng

> **EN:**
> - Compare different versions of the same prompt

**VI:** - So sánh các phiên bản khác nhau của cùng một prompt

> **EN:**
> - Review outputs for errors

**VI:** - Rà soát các kết quả đầu ra để phát hiện lỗi

## The Three Paths After Writing a Prompt
## Ba hướng đi sau khi viết prompt

> **EN:**
> Once you've drafted a prompt, you typically face three options for what to do next:

**VI:** Sau khi đã phác thảo xong một prompt, bạn thường đứng trước ba lựa chọn cho bước tiếp theo:

> **EN:**
> Option 1: Test the prompt once and decide it's good enough. This carries a significant risk of breaking in production when users provide unexpected inputs.

**VI:** Lựa chọn 1: Kiểm thử prompt một lần rồi kết luận là đã đủ tốt. Cách làm này tiềm ẩn rủi ro rất lớn khiến hệ thống gặp sự cố trên môi trường production khi người dùng đưa vào các dữ liệu đầu vào ngoài dự kiến.

> **EN:**
> Option 2: Test the prompt a few times and tweak it to handle a corner case or two. While better than option 1, users will often provide very unexpected outputs that you haven't considered.

**VI:** Phương án 2: Thử nghiệm prompt vài lần và tinh chỉnh để xử lý một vài trường hợp biên (corner case). Dù tốt hơn phương án 1, người dùng thường sẽ tạo ra những kết quả rất bất ngờ mà bạn chưa từng tính đến.

> **EN:**
> Option 3: Run the prompt through an evaluation pipeline to score it, then iterate on the prompt based on objective data. This requires more work and cost upfront, but gives you much more confidence in your prompt's reliability.

**VI:** Lựa chọn 3: Chạy prompt qua một pipeline đánh giá để chấm điểm, sau đó cải tiến lặp lại dựa trên dữ liệu khách quan. Cách này đòi hỏi nhiều công sức và chi phí ban đầu hơn, nhưng mang lại cho bạn sự tự tin cao hơn nhiều về độ tin cậy của prompt.

## Why Most Engineers Fall Into Testing Traps
## Vì sao hầu hết kỹ sư đều rơi vào bẫy kiểm thử

> **EN:**
> Options 1 and 2 are traps that all engineers fall into - myself included. It's natural to write a prompt, test it a couple times with your own inputs, and think "this looks good enough." But when you're building serious applications, this approach often leads to problems in production.

**VI:** Phương án 1 và 2 là những cái bẫy mà mọi kỹ sư đều dễ mắc phải — kể cả chính tôi. Việc viết một prompt, tự kiểm thử vài lần với các đầu vào của riêng mình rồi nghĩ "thế này đủ tốt rồi" là phản xạ rất tự nhiên. Nhưng khi bạn xây dựng các ứng dụng nghiêm túc, cách làm này thường dẫn đến sự cố trên môi trường production.

> **EN:**
> The issue is that you can't predict all the ways users will interact with your prompt. What seems to work perfectly in your limited testing might fail completely when faced with real-world usage patterns.

**VI:** Vấn đề là bạn không thể dự đoán hết mọi cách người dùng sẽ tương tác với prompt của mình. Những gì có vẻ chạy hoàn hảo trong phạm vi kiểm thử hạn chế của bạn có thể thất bại hoàn toàn khi đối mặt với các tình huống sử dụng thực tế.

## The Value of Systematic Evaluation
## Giá trị của việc đánh giá có hệ thống

> **EN:**
> Option 3 - running your prompt through an evaluation pipeline - gives you objective data about performance. Instead of relying on gut feelings or limited manual testing, you get measurable scores that tell you how well your prompt handles a variety of inputs.

**VI:** Phương án 3 — chạy prompt qua một evaluation pipeline (quy trình đánh giá tự động) — cung cấp cho bạn dữ liệu khách quan về hiệu năng. Thay vì dựa vào cảm tính hay kiểm thử thủ công ít ỏi, bạn sẽ có được các điểm số đo lường được, cho biết prompt của bạn xử lý tốt đến mức nào trước nhiều dạng đầu vào khác nhau.

> **EN:**
> This approach lets you iterate confidently. You can make changes to your prompt and immediately see whether those changes improve or hurt performance. It's the difference between guessing and knowing whether your prompt improvements actually work.

**VI:** Cách tiếp cận này cho phép bạn lặp lại quá trình cải tiến một cách tự tin. Bạn có thể chỉnh sửa prompt và thấy ngay liệu những thay đổi đó giúp cải thiện hay làm giảm hiệu năng. Đó chính là sự khác biệt giữa việc phỏng đoán và biết chắc chắn những cải tiến prompt của bạn có thực sự hiệu quả hay không.

> **EN:**
> While evaluation requires more upfront investment in time and resources, it pays dividends when you need reliable, production-ready prompts that work consistently across diverse user inputs.

**VI:** Dù việc đánh giá đòi hỏi đầu tư nhiều thời gian và tài nguyên hơn ngay từ đầu, nó sẽ mang lại giá trị xứng đáng khi bạn cần những prompt đáng tin cậy, sẵn sàng cho môi trường production và hoạt động ổn định trên nhiều dạng đầu vào đa dạng của người dùng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand how to access Claude, we're going to shift our focus a little bit and look at two new topics, prompt engineering and prompt evaluation. These two topics are all about making sure that we are writing prompts that will get us the best possible output from Claude. Prompt Engineering is a series of techniques that we will use any time that we want to write or edit a prompt. These techniques will aid Claude in understanding what we're asking of it and how we want it to respond. Prompt evaluation, on the other hand, is where we do some automated testing of a prompt with a goal of getting some kind of objective metric that tells us if our prompt is effective or not. In this section, we're going to be mostly focused on prompt evaluation.

**VI [00:00]:** Bây giờ chúng ta đã hiểu cách truy cập Claude, hãy chuyển trọng tâm một chút để tìm hiểu hai chủ đề mới: prompt engineering và prompt evaluation. Cả hai chủ đề này đều nhằm đảm bảo chúng ta viết được những prompt mang lại đầu ra tốt nhất có thể từ Claude. Prompt engineering là tập hợp các kỹ thuật mà bạn sẽ sử dụng bất cứ khi nào muốn viết hoặc chỉnh sửa một prompt. Các kỹ thuật này giúp Claude hiểu rõ yêu cầu cũng như cách phản hồi mà bạn mong muốn. Ngược lại, prompt evaluation là quá trình kiểm thử tự động một prompt với mục tiêu thu được các chỉ số khách quan, cho biết prompt đó có hiệu quả hay không. Trong phần này, chúng ta sẽ tập trung chủ yếu vào prompt evaluation.

> **EN [00:40]:** After we understand how to measure the effectiveness of a prompt, we'll then take a look at some prompt engineering techniques. So let's get to it. The first thing I want to do is help you understand where prompt evaluation fits in to the prompt writing process in general. Whenever you first write a prompt, you generally have three different paths ahead of you. Three different ways you can go from there. With option number one, you might take that prompt you put together, maybe test it once or twice and decide it is good enough to use in production. With option number two, you might test the prompt a couple of times with your own custom inputs, and maybe tweak it a little bit to handle a corner case or two that you've noticed. Right away, I want you to understand that options, number one and number two, are kind of traps that all engineers fall into, myself included. It happens to everybody. We all start writing out prompts that are going to eventually be used in serious applications, and we don't really test them enough to make sure that they are working as expected.

**VI [00:40]:** Sau khi hiểu cách đo lường mức độ hiệu quả của một prompt, chúng ta sẽ tiếp tục tìm hiểu một số kỹ thuật prompt engineering. Nào, hãy bắt đầu thôi. Điều đầu tiên tôi muốn làm là giúp bạn hiểu vị trí của prompt evaluation trong quy trình viết prompt nói chung. Mỗi khi bạn mới viết một prompt, thường sẽ có ba hướng đi khác nhau trước mắt bạn — ba cách khác nhau để bạn tiếp tục từ đó. Với lựa chọn số một, bạn có thể lấy prompt mình vừa soạn, thử kiểm tra một hoặc hai lần rồi quyết định rằng nó đã đủ tốt để dùng trong môi trường production. Với lựa chọn số hai, bạn có thể thử nghiệm prompt vài lần với các dữ liệu đầu vào tự tạo của riêng mình, rồi tinh chỉnh một chút để xử lý một hai trường hợp biên mà bạn tình cờ nhận thấy. Ngay lúc này, tôi muốn bạn hiểu rằng lựa chọn số một và số hai thực chất là những cái bẫy mà tất cả các kỹ sư đều hay mắc phải, bao gồm cả bản thân tôi. Chuyện này xảy ra với bất kỳ ai. Tất cả chúng ta đều bắt đầu viết ra những prompt rồi sẽ được dùng trong các ứng dụng nghiêm túc, nhưng lại không thực sự kiểm thử chúng đủ kỹ để chắc chắn rằng chúng đang hoạt động đúng như kỳ vọng.

> **EN [01:32]:** So whenever you write a prompt, I highly recommend going with option number three. Run your prompt through an evaluation pipeline to get an objective score that will tell you how well your prompt is performing. You can then try to iterate on your prompt a little bit and make sure that it's performing as well as it possibly can.

**VI [01:32]:** Vì vậy, bất cứ khi nào bạn viết một prompt, tôi thực sự khuyên bạn nên chọn phương án số ba. Hãy chạy prompt của bạn qua một evaluation pipeline để lấy được điểm số khách quan, giúp bạn biết prompt đang hoạt động tốt đến đâu. Sau đó, bạn có thể tinh chỉnh và cải tiến dần prompt của mình để đảm bảo nó đạt hiệu suất tốt nhất có thể.
