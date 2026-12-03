# 3.1 — Prompt evaluation
**Tiêu đề (VI):** Đánh giá prompt
- **Khóa học:** Claude with Amazon Bedrock · **Chương 3:** Prompt evaluations
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276731
- **Bản tiếng Anh nguyên gốc:** [`01-prompt-evaluation.en.md`](./01-prompt-evaluation.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with Claude, writing a good prompt is just the beginning. To build reliable AI applications, you need to understand two critical concepts: prompt engineering and prompt evaluation. Prompt engineering gives you techniques for crafting better prompts, while prompt evaluation helps you measure how well those prompts actually work.

**VI:** Khi làm việc với Claude, viết được một prompt tốt mới chỉ là bước khởi đầu. Để xây dựng các ứng dụng AI đáng tin cậy, bạn cần nắm vững hai khái niệm cốt lõi: prompt engineering (kỹ thuật thiết kế prompt) và prompt evaluation (đánh giá prompt). Prompt engineering cung cấp cho bạn các kỹ thuật để tạo ra những prompt chất lượng hơn, còn prompt evaluation giúp bạn đo lường xem các prompt đó hoạt động hiệu quả đến đâu trên thực tế.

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
> Option 2: Test the prompt a few times and tweak it to handle a corner case or two. While better than option 1, this approach still leaves you vulnerable because users will often provide very unexpected outputs that you haven't considered.

**VI:** Lựa chọn 2: Kiểm thử prompt vài lần và tinh chỉnh để xử lý một hai trường hợp biên. Dù khá hơn lựa chọn 1, cách tiếp cận này vẫn khiến hệ thống dễ bị tổn thương vì người dùng thường dẫn đến những đầu ra rất bất ngờ mà bạn chưa từng tính đến.

> **EN:**
> Option 3: Run the prompt through an evaluation pipeline to score it, then iterate on the prompt based on objective data. This requires more work and cost upfront, but gives you much more confidence in your prompt's reliability.

**VI:** Lựa chọn 3: Chạy prompt qua một pipeline đánh giá để chấm điểm, sau đó cải tiến lặp lại dựa trên dữ liệu khách quan. Cách này đòi hỏi nhiều công sức và chi phí ban đầu hơn, nhưng mang lại cho bạn sự tự tin cao hơn nhiều về độ tin cậy của prompt.

## Why Most Engineers Fall Into Testing Traps
## Vì sao hầu hết kỹ sư đều rơi vào bẫy kiểm thử

> **EN:**
> Options 1 and 2 are traps that all engineers fall into, myself included. It's natural to write a prompt for a serious application and not test it thoroughly enough. We tend to test with inputs that seem obvious to us, but real users will interact with your prompts in ways you never anticipated.

**VI:** Lựa chọn 1 và 2 là những cái bẫy mà mọi kỹ sư đều dễ mắc phải, kể cả bản thân tôi. Việc viết prompt cho một ứng dụng nghiêm túc nhưng lại kiểm thử chưa đủ kỹ lưỡng là điều rất thường gặp. Chúng ta thường có xu hướng kiểm thử bằng những dữ liệu đầu vào hiển nhiên đối với mình, nhưng người dùng thực tế sẽ tương tác với prompt theo những cách mà bạn không bao giờ lường trước được.

> **EN:**
> The solution is to embrace option 3: systematic evaluation. By running your prompts through proper evaluation pipelines, you get objective scores that tell you how well your prompt performs across a wide range of scenarios. This data-driven approach lets you iterate confidently and catch issues before they reach production.

**VI:** Giải pháp là áp dụng lựa chọn 3: đánh giá một cách có hệ thống. Khi chạy prompt qua các pipeline đánh giá bài bản, bạn sẽ nhận được điểm số khách quan cho thấy prompt hoạt động tốt ra sao trên nhiều kịch bản khác nhau. Cách tiếp cận dựa trên dữ liệu này giúp bạn tự tin tinh chỉnh lặp lại và phát hiện sớm vấn đề trước khi đưa lên production.

> **EN:**
> Understanding evaluation first gives you the foundation to measure improvements as you apply prompt engineering techniques. Once you can reliably measure prompt effectiveness, you can experiment with different approaches and know definitively which ones work better.

**VI:** Hiểu về đánh giá trước sẽ tạo nền tảng giúp bạn đo lường mức độ cải thiện khi áp dụng các kỹ thuật prompt engineering. Một khi đã có thể đo lường đáng tin cậy hiệu quả của prompt, bạn có thể thử nghiệm nhiều phương pháp khác nhau và biết chắc chắn cách nào hoạt động tốt hơn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand how to access Claude, we're going to shift our focus a little bit and look at two new topics, prompt engineering and prompt evaluation. These two topics are all about making sure that we are writing prompts that will get us the best possible output from Claude. Prompt engineering is a series of techniques that will use any time that we want to write or edit a prompt. These techniques will aid Claude in understanding what we're asking of it and how we want it to respond. Prompt evaluation, on the other hand, is where we do some automated testing of a prompt, with a goal of getting some kind of objective metric that tells us if our prompt is effective or not.

**VI [00:00]:** Sau khi đã nắm được cách truy cập Claude, chúng ta sẽ chuyển trọng tâm một chút sang hai chủ đề mới: prompt engineering (kỹ thuật thiết kế prompt) và prompt evaluation (đánh giá prompt). Cả hai chủ đề này đều nhằm đảm bảo chúng ta viết được những prompt giúp nhận về kết quả đầu ra tốt nhất có thể từ Claude. Prompt engineering là một loạt các kỹ thuật mà bạn sẽ sử dụng bất cứ khi nào muốn viết hoặc chỉnh sửa một prompt. Những kỹ thuật này giúp Claude hiểu rõ yêu cầu của bạn cũng như cách bạn muốn mô hình phản hồi. Ngược lại, prompt evaluation là quá trình thực hiện kiểm thử tự động cho prompt, với mục tiêu thu về các chỉ số khách quan cho biết prompt đó có thực sự hiệu quả hay không.

> **EN [00:37]:** In this section, we're going to be mostly focused on prompt evaluation. After we understand how to measure the effectiveness of a prompt, we 'll then take a look at some prompt engineering techniques, so let's get to it. The first thing I want to do is help you understand where prompt evaluation fits in to the prompt writing process in general. After you first write a prompt, you generally have three different paths ahead of you, three different ways you can go from there. With option number one, you might take that prompt you put together, maybe test it once or twice and decide it is good enough to use in production. With option number two, you might test the prompt a couple of times with your own custom inputs and maybe tweak it a little bit to handle a corner case or two that you notice.

**VI [00:37]:** Trong phần này, chúng ta sẽ tập trung chủ yếu vào prompt evaluation. Sau khi hiểu cách đo lường hiệu quả của một prompt, chúng ta sẽ tiếp tục tìm hiểu một số kỹ thuật prompt engineering. Nào, hãy bắt đầu thôi. Điều đầu tiên tôi muốn làm là giúp bạn hiểu prompt evaluation nằm ở đâu trong quy trình viết prompt nói chung. Sau khi viết xong một prompt ban đầu, nhìn chung bạn sẽ có ba hướng đi khác nhau phía trước, ba cách tiếp cận mà bạn có thể lựa chọn. Với lựa chọn số một, bạn có thể lấy prompt vừa soạn, kiểm thử qua một hai lần rồi quyết định rằng nó đã đủ tốt để đưa vào môi trường production. Với lựa chọn số hai, bạn có thể kiểm thử prompt vài lần với các dữ liệu đầu vào tự tạo và chỉnh sửa đôi chút để xử lý một vài trường hợp biên mà bạn nhận thấy.

> **EN [01:14]:** Now right away, I want you to understand that options number one and number two are kind of traps that all engineers fall into, myself included. It happens to everybody. We all start writing out prompts that are going to eventually be used in serious applications and we don't really test them enough to make sure that they are working as expected. So whenever you write a prompt, I highly recommend going with option number three. Run your prompt through an evaluation pipeline to get an objective score that will tell you how well your prompt is performing. You can then try to iterate on your prompt a little bit and make sure that it's performing as well as it possibly can.

**VI [01:14]:** Ngay lúc này, tôi muốn bạn hiểu rằng lựa chọn số một và số hai thực chất là những cái bẫy mà mọi kỹ sư đều hay mắc phải, kể cả bản thân tôi. Chuyện này xảy ra với tất cả mọi người. Chúng ta thường bắt đầu viết những prompt sẽ được dùng trong các ứng dụng nghiêm túc, nhưng lại không kiểm thử đủ nhiều để chắc chắn rằng chúng hoạt động đúng như kỳ vọng. Vì vậy, bất cứ khi nào viết prompt, tôi đặc biệt khuyên bạn nên chọn phương án số ba. Hãy chạy prompt qua một pipeline đánh giá để thu được điểm số khách quan phản ánh mức độ hiệu quả của prompt. Sau đó, bạn có thể tinh chỉnh lặp lại prompt một chút để đảm bảo nó đạt hiệu suất tốt nhất có thể.
