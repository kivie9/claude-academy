# 4.1 — Prompt evaluation
**Tiêu đề (VI):** Đánh giá prompt
- **Khóa học:** Building with the Claude API · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287731
- **Bản tiếng Anh nguyên gốc:** [`01-prompt-evaluation.en.md`](./01-prompt-evaluation.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> 00:00 01:48

**VI:** 00:00 01:48

> **EN:**
> When working with Claude, writing a good prompt is just the beginning. To build reliable AI applications, you need to understand two critical concepts: prompt engineering and prompt evaluation. Prompt engineering gives you techniques for writing better prompts, while prompt evaluation helps you measure how well those prompts actually work.

**VI:** Khi làm việc với Claude, viết được một prompt tốt mới chỉ là bước khởi đầu. Để xây dựng các ứng dụng AI đáng tin cậy, bạn cần nắm vững hai khái niệm cốt lõi: prompt engineering (kỹ thuật thiết kế prompt) và prompt evaluation (đánh giá prompt). Prompt engineering cung cấp cho bạn các kỹ thuật để viết prompt tốt hơn, trong khi prompt evaluation giúp bạn đo lường mức độ hiệu quả thực tế của những prompt đó.

## Prompt Engineering vs Prompt Evaluation
## Prompt Engineering và Prompt Evaluation

> **EN:**
> Prompt engineering is your toolkit for crafting effective prompts. It includes techniques like:

**VI:** Prompt engineering là bộ công cụ giúp bạn xây dựng các prompt hiệu quả, bao gồm các kỹ thuật như:

> **EN:**
> - Multishot prompting

**VI:** - Multishot prompting (cung cấp nhiều ví dụ mẫu trong prompt)

> **EN:**
> - Structuring with XML tags

**VI:** - Cấu trúc prompt bằng các thẻ XML

> **EN:**
> - Many other best practices

**VI:** - Nhiều phương pháp tối ưu (best practices) khác

> **EN:**
> These techniques help Claude understand exactly what you're asking for and how you want it to respond.

**VI:** Những kỹ thuật này giúp Claude hiểu chính xác điều bạn đang yêu cầu và cách bạn muốn mô hình phản hồi.

> **EN:**
> Prompt evaluation takes a different approach. Instead of focusing on how to write prompts, it's about measuring their effectiveness through automated testing. You can:

**VI:** Prompt evaluation lại tiếp cận theo một hướng khác. Thay vì tập trung vào cách viết prompt, phương pháp này hướng tới việc đo lường mức độ hiệu quả của prompt thông qua kiểm thử tự động. Bạn có thể:

> **EN:**
> - Test against expected answers

**VI:** - Kiểm thử đối chiếu với các câu trả lời kỳ vọng

> **EN:**
> - Compare different versions of the same prompt

**VI:** - So sánh các phiên bản khác nhau của cùng một prompt

> **EN:**
> - Review outputs for errors

**VI:** - Rà soát các kết quả đầu ra để phát hiện lỗi

## Three Paths After Writing a Prompt
## Ba hướng đi sau khi viết xong một prompt

> **EN:**
> Once you've drafted a prompt, you typically face three options for what to do next:

**VI:** Sau khi đã phác thảo xong một prompt, bạn thường đứng trước ba lựa chọn cho bước tiếp theo:

> **EN:**
> **Option 1:** Test the prompt once and decide it's good enough. This carries a significant risk of breaking in production when users provide unexpected inputs.

**VI:** **Lựa chọn 1:** Kiểm thử prompt một lần rồi kết luận là đã đủ tốt. Cách này tiềm ẩn rủi ro lớn khiến hệ thống gặp sự cố trong môi trường production khi người dùng đưa vào những dữ liệu đầu vào ngoài dự kiến.

> **EN:**
> **Option 2:** Test the prompt a few times and tweak it to handle a corner case or two. While better than option 1, users will often provide very unexpected outputs that you haven't considered.

**VI:** **Lựa chọn 2:** Kiểm thử prompt vài lần và tinh chỉnh nhẹ để xử lý một hai trường hợp biên (corner case). Dù tốt hơn lựa chọn 1, người dùng thực tế thường sẽ dẫn tới những đầu ra rất bất ngờ mà bạn chưa từng tính đến.

> **EN:**
> **Option 3:** Run the prompt through an evaluation pipeline to score it, then iterate on the prompt based on objective metrics. This approach requires more work and cost, but gives you much more confidence in your prompt's reliability.

**VI:** **Lựa chọn 3:** Đưa prompt chạy qua một evaluation pipeline (quy trình đánh giá) để chấm điểm, sau đó cải tiến dần prompt dựa trên các chỉ số khách quan. Cách tiếp cận này đòi hỏi nhiều công sức và chi phí hơn, nhưng mang lại cho bạn sự tự tin cao hơn hẳn về độ tin cậy của prompt.

## Why Most Engineers Fall Into Testing Traps
## Vì sao hầu hết kỹ sư đều rơi vào bẫy kiểm thử

> **EN:**
> Options 1 and 2 are common traps that all engineers fall into, myself included. It's natural to write a prompt for a serious application and not test it thoroughly enough. We tend to underestimate how many edge cases real users will encounter.

**VI:** Lựa chọn 1 và 2 là những cái bẫy phổ biến mà mọi kỹ sư đều dễ mắc phải, kể cả tôi. Rất tự nhiên khi chúng ta viết một prompt cho ứng dụng quan trọng nhưng lại không kiểm thử nó đủ kỹ. Chúng ta thường đánh giá thấp số lượng trường hợp biên (edge case) mà người dùng thực tế sẽ gặp phải.

> **EN:**
> The reality is that when you deploy a prompt to production, users will interact with it in ways you never anticipated. What seemed like a solid prompt during your limited testing can quickly break down when faced with the full variety of real-world inputs.

**VI:** Thực tế là khi bạn triển khai một prompt lên môi trường production, người dùng sẽ tương tác với nó theo những cách mà bạn không bao giờ lường trước được. Một prompt tưởng chừng rất ổn trong quá trình kiểm thử hạn chế của bạn có thể nhanh chóng sụp đổ khi đối mặt với sự đa dạng của dữ liệu thực tế.

## The Evaluation-First Approach
## Cách tiếp cận ưu tiên đánh giá (Evaluation-First)

> **EN:**
> Option 3 represents a more systematic approach to prompt development. By running your prompt through an evaluation pipeline, you get objective metrics about its performance across a broader range of test cases. This data-driven approach lets you:

**VI:** Lựa chọn 3 đại diện cho một cách tiếp cận có hệ thống hơn trong việc phát triển prompt. Khi chạy prompt qua một evaluation pipeline, bạn sẽ thu được các chỉ số khách quan về hiệu suất của nó trên một tập các ca kiểm thử (test case) rộng hơn. Phương pháp dựa trên dữ liệu này giúp bạn:

> **EN:**
> - Identify weaknesses before they become production issues

**VI:** - Phát hiện các điểm yếu trước khi chúng trở thành sự cố trên môi trường production

> **EN:**
> - Compare different prompt versions objectively

**VI:** - So sánh các phiên bản prompt khác nhau một cách khách quan

> **EN:**
> - Iterate with confidence based on measurable improvements

**VI:** - Tự tin cải tiến dần dựa trên những mức độ tiến bộ đo lường được

> **EN:**
> - Build more reliable AI applications

**VI:** - Xây dựng các ứng dụng AI đáng tin cậy hơn

> **EN:**
> While this approach requires more upfront investment in time and testing infrastructure, it pays dividends in the reliability and robustness of your final application. The goal is to catch problems during development rather than after your users encounter them.

**VI:** Dù cách tiếp cận này đòi hỏi đầu tư nhiều hơn ngay từ đầu về thời gian và hạ tầng kiểm thử, nó sẽ mang lại thành quả xứng đáng về độ tin cậy và tính ổn định cho ứng dụng cuối cùng của bạn. Mục tiêu là phát hiện vấn đề ngay trong giai đoạn phát triển, thay vì để người dùng của bạn phải gặp phải chúng sau này.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand how to access Claude, we're going to shift our focus a little bit and look at two new topics, prompt engineering and prompt evaluation. These two topics are all about making sure that we are writing prompts that will get us the best possible output from Claude. Prompt Engineering is a series of techniques that will use any time that we want to write or edit a prompt. These techniques will aid Claude in understanding what we're asking of it and how we want it to respond. Prompt evaluation, on the other hand, is where we do some automated testing of a prompt with a goal of getting some kind of objective metric that tells us if our prompt is effective or not. In this section, we're going to be mostly focused on prompt evaluation.

**VI [00:00]:** Giờ đây khi đã hiểu cách truy cập và sử dụng Claude, chúng ta sẽ chuyển hướng một chút sang tìm hiểu hai chủ đề mới: prompt engineering và prompt evaluation. Cả hai chủ đề này đều xoay quanh việc đảm bảo chúng ta viết được những prompt mang lại kết quả đầu ra tốt nhất có thể từ Claude. Prompt engineering là một tập hợp các kỹ thuật bạn sẽ sử dụng mỗi khi muốn viết mới hoặc chỉnh sửa một prompt. Những kỹ thuật này sẽ hỗ trợ Claude hiểu rõ điều chúng ta đang yêu cầu và cách chúng ta muốn nó phản hồi. Ngược lại, prompt evaluation là quá trình thực hiện kiểm thử tự động một prompt với mục tiêu thu được những chỉ số khách quan cho biết prompt đó có hiệu quả hay không. Trong phần này, chúng ta sẽ tập trung chủ yếu vào prompt evaluation.

> **EN [00:40]:** After we understand how to measure the effectiveness of a prompt, we'll then take a look at some prompt engineering techniques. So let's get to it. The first thing I want to do is help you understand where prompt evaluation fits in to the prompt writing process in general. Whenever you first write a prompt, you generally have three different paths ahead of you. Three different ways you can go from there. With option number one, you might take that prompt you put together, maybe test it once or twice and decide it is good enough to use in production. With option number two, you might test the prompt a couple of times with your own custom inputs, and maybe tweak it a little bit to handle a corner case or two that you've noticed. Right away, I want you to understand that options, number one and number two, are kind of traps that all engineers fall into, myself included. It happens to everybody. We all start writing out prompts that are going to eventually be used in serious applications, and we don't really test them enough to make sure that they are working as expected.

**VI [00:40]:** Sau khi hiểu cách đo lường mức độ hiệu quả của một prompt, chúng ta sẽ tiếp tục tìm hiểu một số kỹ thuật prompt engineering. Nào, hãy bắt đầu thôi. Điều đầu tiên tôi muốn làm là giúp bạn hiểu vị trí của prompt evaluation trong quy trình viết prompt nói chung. Mỗi khi bạn mới viết một prompt, thường sẽ có ba hướng đi khác nhau trước mắt bạn — ba cách khác nhau để bạn tiếp tục từ đó. Với lựa chọn số một, bạn có thể lấy prompt mình vừa soạn, thử kiểm tra một hoặc hai lần rồi quyết định rằng nó đã đủ tốt để dùng trong môi trường production. Với lựa chọn số hai, bạn có thể thử nghiệm prompt vài lần với các dữ liệu đầu vào tự tạo của riêng mình, rồi tinh chỉnh một chút để xử lý một hai trường hợp biên mà bạn tình cờ nhận thấy. Ngay lúc này, tôi muốn bạn hiểu rằng lựa chọn số một và số hai thực chất là những cái bẫy mà tất cả các kỹ sư đều hay mắc phải, bao gồm cả bản thân tôi. Chuyện này xảy ra với bất kỳ ai. Tất cả chúng ta đều bắt đầu viết ra những prompt rồi sẽ được dùng trong các ứng dụng nghiêm túc, nhưng lại không thực sự kiểm thử chúng đủ kỹ để chắc chắn rằng chúng đang hoạt động đúng như kỳ vọng.

> **EN [01:32]:** So whenever you write a prompt, I highly recommend going with option number three. Run your prompt through an evaluation pipeline to get an objective score that will tell you how well your prompt is performing. You can then try to iterate on your prompt a little bit and make sure that it's performing as well as it possibly can.

**VI [01:32]:** Vì vậy, bất cứ khi nào bạn viết một prompt, tôi thực sự khuyên bạn nên chọn phương án số ba. Hãy chạy prompt của bạn qua một evaluation pipeline để lấy được điểm số khách quan, giúp bạn biết prompt đang hoạt động tốt đến đâu. Sau đó, bạn có thể tinh chỉnh và cải tiến dần prompt của mình để đảm bảo nó đạt hiệu suất tốt nhất có thể.
