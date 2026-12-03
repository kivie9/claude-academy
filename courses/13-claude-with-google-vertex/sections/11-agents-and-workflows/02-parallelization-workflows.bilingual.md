# 11.2 — Parallelization workflows
**Tiêu đề (VI):** Quy trình xử lý song song
- **Khóa học:** Claude on Google Cloud · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289236
- **Bản tiếng Anh nguyên gốc:** [`02-parallelization-workflows.en.md`](./02-parallelization-workflows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI applications, you'll often encounter tasks that seem straightforward but become complex when you try to handle everything in a single request. Let's explore a workflow pattern that can help you break down complex tasks and get better results from Claude.

**VI:** Khi xây dựng ứng dụng AI, bạn sẽ thường xuyên gặp những tác vụ thoạt nhìn có vẻ đơn giản nhưng lại trở nên phức tạp khi bạn cố xử lý mọi thứ trong một request duy nhất. Hãy cùng tìm hiểu một mẫu workflow (workflow pattern) giúp bạn chia nhỏ các tác vụ phức tạp và thu được kết quả tốt hơn từ Claude.

## The Problem with Complex Single Requests
## Vấn đề với các request đơn lẻ phức tạp

> **EN:**
> Imagine you're building a material designer application where users upload images of parts and get recommendations for the best material to use. Your first instinct might be to send the image to Claude with a simple prompt asking it to choose between metal, polymer, ceramic, composite, elastomer, or wood.

**VI:** Hãy tưởng tượng bạn đang xây dựng một ứng dụng thiết kế vật liệu, nơi người dùng tải lên hình ảnh các bộ phận và nhận gợi ý về loại vật liệu phù hợp nhất. Phản xạ đầu tiên của bạn có thể là gửi hình ảnh đó cho Claude kèm một prompt đơn giản yêu cầu chọn giữa kim loại, polymer, gốm, composite, elastomer hoặc gỗ.

> **EN:**
> This basic approach might work, but you're asking Claude to do a lot of analysis without giving it proper guidance. A natural improvement would be to expand the prompt with detailed criteria for each material type.

**VI:** Cách tiếp cận cơ bản này có thể hoạt động, nhưng bạn đang yêu cầu Claude thực hiện rất nhiều phân tích mà không cung cấp hướng dẫn đầy đủ. Một cải tiến tự nhiên là mở rộng prompt bằng các tiêu chí chi tiết cho từng loại vật liệu.

> **EN:**
> However, this creates a new problem: you end up with an enormous prompt that can confuse Claude because it has to juggle multiple complex analyses simultaneously. The model might get distracted trying to consider all the different pros and cons of each material at once.

**VI:** Tuy nhiên, điều này lại tạo ra một vấn đề mới: bạn sẽ có một prompt khổng lồ dễ khiến Claude bối rối vì phải xử lý nhiều phân tích phức tạp cùng lúc. Model có thể bị phân tán khi phải cân nhắc đồng thời tất cả các ưu và nhược điểm khác nhau của từng loại vật liệu.

## A Better Approach: Parallelization
## Một cách tiếp cận tốt hơn: Xử lý song song (Parallelization)

> **EN:**
> Instead of cramming everything into one request, you can split the task into multiple specialized requests that run in parallel. Here's how it works:

**VI:** Thay vì nhồi nhét mọi thứ vào một request duy nhất, bạn có thể tách tác vụ thành nhiều request chuyên biệt chạy song song. Cách thức hoạt động như sau:

> **EN:**
> Send the same image to Claude multiple times, but with different specialized prompts. Each request focuses on evaluating the part for just one material type:

**VI:** Gửi cùng một hình ảnh đến Claude nhiều lần, nhưng với các prompt chuyên biệt khác nhau. Mỗi request chỉ tập trung đánh giá bộ phận đó cho duy nhất một loại vật liệu:

> **EN:**
> - One request analyzes suitability for metal

**VI:** - Một request phân tích mức độ phù hợp với kim loại

> **EN:**
> - Another evaluates polymer options

**VI:** - Một request khác đánh giá các lựa chọn polymer

> **EN:**
> - A third considers ceramic materials

**VI:** - Request thứ ba xem xét vật liệu gốm

> **EN:**
> - And so on for each material type

**VI:** - Và cứ tiếp tục như vậy cho từng loại vật liệu

> **EN:**
> Each prompt can be highly specialized for its specific material, including relevant criteria like strength requirements, temperature resistance, or manufacturing constraints.

**VI:** Mỗi prompt có thể được thiết kế chuyên sâu cho loại vật liệu riêng của nó, bao gồm các tiêu chí liên quan như yêu cầu về độ bền, khả năng chịu nhiệt hay các ràng buộc trong sản xuất.

## Aggregating the Results
## Tổng hợp kết quả

> **EN:**
> Once you receive all the individual analysis results, you make a final request to Claude that acts as an aggregator. This request takes all the specialized analyses and asks Claude to compare them and make a final recommendation.

**VI:** Sau khi nhận được toàn bộ kết quả phân tích riêng lẻ, bạn gửi một request cuối cùng cho Claude đóng vai trò là bộ tổng hợp (aggregator). Request này nhận tất cả các bản phân tích chuyên biệt và yêu cầu Claude so sánh chúng để đưa ra khuyến nghị cuối cùng.

> **EN:**
> Now Claude doesn't need to worry about comparing materials from scratch. Instead, it can focus on evaluating the analysis results and identifying the most promising option based on the detailed evaluations you've already gathered.

**VI:** Lúc này Claude không cần phải bận tâm so sánh các vật liệu lại từ đầu. Thay vào đó, nó có thể tập trung đánh giá các kết quả phân tích và xác định phương án khả thi nhất dựa trên những đánh giá chi tiết bạn đã thu thập.

## The Parallelization Pattern
## Mẫu song song hóa (Parallelization Pattern)

> **EN:**
> This approach follows a general pattern called parallelization workflow:

**VI:** Cách tiếp cận này tuân theo một mẫu tổng quát gọi là parallelization workflow (quy trình song song hóa):

> **EN:**
> - Split a single complex task into multiple specialized sub-tasks

**VI:** - Chia một tác vụ phức tạp thành nhiều tác vụ con chuyên biệt

> **EN:**
> - Run the sub-tasks in parallel (simultaneously)

**VI:** - Chạy các tác vụ con song song (đồng thời)

> **EN:**
> - Aggregate the results together in a final step

**VI:** - Tổng hợp các kết quả lại với nhau ở bước cuối cùng

> **EN:**
> The key insight is that the parallelized sub-tasks don't need to be identical. Each can have a specialized prompt, different tools, or unique approaches tailored to its specific purpose.

**VI:** Điểm mấu chốt là các tác vụ con được chạy song song không nhất thiết phải giống hệt nhau. Mỗi tác vụ có thể có prompt chuyên biệt, các công cụ (tool) khác nhau, hoặc cách tiếp cận riêng được điều chỉnh phù hợp với mục đích cụ thể của nó.

## Benefits of Parallelization
## Lợi ích của song song hóa

> **EN:**
> This workflow pattern offers several advantages:

**VI:** Mẫu workflow này mang lại nhiều lợi ích:

> **EN:**
> - Focused attention: Claude can concentrate on one specific analysis at a time instead of juggling multiple complex considerations

**VI:** - Tập trung cao độ: Claude có thể dồn sự chú ý vào từng phân tích cụ thể tại một thời điểm thay vì phải xoay xở với nhiều yếu tố phức tạp cùng lúc

> **EN:**
> - Easier optimization: You can improve and test the prompt for each sub-task independently

**VI:** - Tối ưu hóa dễ dàng hơn: Bạn có thể cải thiện và kiểm thử prompt cho từng tác vụ con một cách độc lập

> **EN:**
> - Better scalability: Adding new material types or criteria doesn't complicate existing sub-tasks

**VI:** - Khả năng mở rộng tốt hơn: Việc bổ sung loại vật liệu hoặc tiêu chí mới không làm phức tạp thêm các tác vụ con hiện có

> **EN:**
> - Faster execution: Since the sub-tasks run in parallel, the total time is often less than a sequential approach

**VI:** - Thực thi nhanh hơn: Vì các tác vụ con chạy song song, tổng thời gian xử lý thường ngắn hơn so với cách tiếp cận tuần tự

## When to Use This Pattern
## Khi nào nên sử dụng mẫu này

> **EN:**
> Parallelization works well when you have a complex task that can be broken down into independent sub-problems. Look for situations where you're asking Claude to consider multiple options, perform several types of analysis, or handle different aspects of the same problem simultaneously.

**VI:** Song song hóa phát huy hiệu quả khi bạn có một tác vụ phức tạp có thể chia nhỏ thành các bài toán con độc lập. Hãy tìm những tình huống bạn cần yêu cầu Claude xem xét nhiều phương án, thực hiện nhiều dạng phân tích, hoặc xử lý đồng thời các khía cạnh khác nhau của cùng một vấn đề.

> **EN:**
> The pattern is especially useful when each sub-task benefits from specialized prompting or when you want to ensure thorough coverage of different possibilities without overwhelming the model with too much complexity at once.

**VI:** Mẫu này đặc biệt hữu ích khi mỗi tác vụ con được hưởng lợi từ việc thiết kế prompt chuyên biệt hoặc khi bạn muốn đảm bảo bao quát kỹ lưỡng các khả năng khác nhau mà không làm model bị quá tải bởi quá nhiều độ phức tạp cùng một lúc.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Thank you. Let's take a look at another workflow. We're going to change up our application a little bit this time around. We're still going to ask the user to drag and drop an image of a part onto the screen. But this time, we're going to give the user back an analysis, a report that's going to tell the user the best material to build their part out of, depending upon some various criteria. To implement this feature, we might take the user's supplied image and send it off to Claude along with a short prompt. And in the prompt, we might ask Claude to decide whether it would be best to make this part out of metal, polymer ceramic, and so on. Now, this would probably work, but we are really asking a lot out of Claude in this very simple prompt. For example, we haven't really told Claude any of the real considerations that it should take into account when deciding which material to use. So, even though this might work, we might not get the best results.

**VI [00:00]:** Cảm ơn bạn. Hãy cùng xem xét một workflow khác. Lần này chúng ta sẽ thay đổi ứng dụng của mình một chút. Chúng ta vẫn yêu cầu người dùng kéo và thả hình ảnh của một bộ phận lên màn hình. Nhưng lần này, chúng ta sẽ trả về cho người dùng một bản phân tích, một báo cáo cho biết loại vật liệu tốt nhất để chế tạo bộ phận đó, dựa trên nhiều tiêu chí khác nhau. Để triển khai tính năng này, chúng ta có thể lấy hình ảnh do người dùng cung cấp và gửi cho Claude cùng một prompt ngắn. Trong prompt đó, chúng ta có thể yêu cầu Claude quyết định xem nên làm bộ phận này bằng kim loại, polymer, gốm hay vật liệu nào khác. Cách này có thể sẽ hoạt động, nhưng thực tế chúng ta đang đòi hỏi rất nhiều từ Claude chỉ với một prompt quá đơn giản như vậy. Chẳng hạn, chúng ta chưa hề cung cấp cho Claude bất kỳ yếu tố cân nhắc thực tế nào cần lưu ý khi chọn vật liệu. Vì thế, dù cách này có chạy được, kết quả thu về có thể sẽ không phải là tốt nhất.

> **EN [00:46]:** So a natural improvement here would be probably to go back to this prompt and add in a lot more detail. Maybe tell Claude some of the different scenarios in which it should recommend metal or polymer and so on. So we might end up with a really, really large prompt like this. We might give some criteria for deciding when to use metal and then some criteria for deciding when to use polymer and then repeat with ceramic composite last mere wood and so on. We would end up with a really, really large prompt that might end up being a little bit confusing to Claude because it has to do a lot of analysis and a lot of work inside of one single step. So this might not lead to the best results. Let me show you a better way to approach implementing this feature. We could decide to make a series of different requests in parallel off to Claude whenever a user initially submits an image. Each individual request could then include a specialized prompt asking Claude if making this given part would be a good idea using metal or polymer or ceramic or composite and so on. So in each separate request, we are asking Claude for the suitability of building this part in one individual material. With this approach, we

**VI [00:46]:** Vì vậy, một hướng cải tiến tự nhiên ở đây có lẽ là quay lại chỉnh sửa prompt này và bổ sung thêm thật nhiều chi tiết. Chẳng hạn như chỉ ra cho Claude các kịch bản khác nhau để đề xuất kim loại hoặc polymer, v.v. Kết quả là chúng ta sẽ có một prompt cực kỳ dài như thế này. Chúng ta đưa ra một số tiêu chí để quyết định khi nào dùng kim loại, rồi tiêu chí khi nào dùng polymer, rồi tiếp tục lặp lại với gốm, composite, chất đàn hồi, gỗ, v.v. Cuối cùng, chúng ta tạo ra một prompt khổng lồ dễ khiến Claude bị rối, vì nó phải thực hiện quá nhiều phân tích và xử lý cùng lúc trong một bước duy nhất. Do đó, cách này cũng có thể không mang lại kết quả tốt nhất. Hãy để tôi chỉ cho bạn một cách tiếp cận tốt hơn để triển khai tính năng này. Chúng ta có thể gửi một loạt request song song tới Claude ngay khi người dùng tải ảnh lên. Mỗi request riêng lẻ sẽ chứa một prompt chuyên biệt, hỏi Claude liệu chế tạo bộ phận này bằng kim loại, polymer, gốm hay composite có phải là lựa chọn tốt không. Nghĩa là ở mỗi request tách biệt, chúng ta chỉ hỏi Claude về mức độ phù hợp khi làm bộ phận đó bằng một loại vật liệu duy nhất. Với cách tiếp cận này, chúng ta

> **EN [01:50]:** could specialize each individual prompt for the given material. And now, Claude doesn't have to worry about all these different materials. It's really just focused on one individual material at a time. Now, when we eventually get some responses back from Claude, I'm going to change the structure of this diagram just a little bit so I can fit everything on one screen. So we're going to get back these individual analysis results from Claude. Each one is going to tell us the suitability of building out the given part in, say, metal, polymer, ceramic, composite, and so on. We can then take each of these analysis results and then feed them back into Claude in a follow request and ask Claude to consider each of the different analysis results and decide upon a final material to use. Now, Claude doesn't really have to worry about comparing all these different materials up front. Instead, it can just take a look at the analysis results that seem to be the most promising.

**VI [01:50]:** có thể chuyên biệt hóa từng prompt cho từng loại vật liệu tương ứng. Và lúc này, Claude không cần phải bận tâm đến tất cả các loại vật liệu khác nhau đó nữa. Nó thực sự chỉ cần tập trung vào một loại vật liệu tại một thời điểm. Bây giờ, khi nhận lại các phản hồi từ Claude — tôi sẽ thay đổi cấu trúc sơ đồ này một chút để hiển thị gọn mọi thứ trên cùng một màn hình — chúng ta sẽ thu được những kết quả phân tích riêng lẻ này từ Claude. Mỗi kết quả sẽ cho biết mức độ phù hợp khi chế tạo bộ phận đang xét bằng kim loại, polymer, gốm, composite, v.v. Sau đó, chúng ta có thể lấy từng kết quả phân tích này đưa ngược lại vào Claude trong một request tiếp theo, và yêu cầu Claude xem xét từng kết quả để quyết định loại vật liệu cuối cùng nên sử dụng. Giờ đây, Claude không cần phải lo lắng về việc so sánh tất cả các loại vật liệu ngay từ đầu. Thay vào đó, nó chỉ cần xem xét những kết quả phân tích có vẻ triển vọng nhất.

> **EN [02:37]:** This is an example of a parallelization workflow. The idea behind a parallelization workflow is that we're going to take one task and break it up into multiple different subtasks. Each of these subtasks can be ran in parallel, so at the same time. We will then take the results from all those different subtasks and then join them all together in a final aggregator step. In our case, the aggregator was this final step with Claude right here. So we fed the results of each parallel task into the aggregator and Claude gave us this final recommendation. There are several benefits to this workflow. First, it allows Claude to focus on one task at a time. So remember just a moment ago when I told you that we could feed the original image part into Claude with a really large prompt that listed out some criteria for many different material types. In this scenario, Claude might get a little bit confused or distracted as it tried to consider all the different pros and cons of each material simultaneously.

**VI [02:37]:** Đây là một ví dụ về parallelization workflow (quy trình xử lý song song). Ý tưởng đằng sau parallelization workflow là chúng ta lấy một tác vụ và chia nhỏ nó thành nhiều tác vụ con khác nhau. Mỗi tác vụ con này có thể chạy song song, tức là diễn ra cùng một lúc. Sau đó, chúng ta thu thập kết quả từ tất cả các tác vụ con đó và ghép chúng lại với nhau ở một bước tổng hợp (aggregator) cuối cùng. Trong trường hợp của chúng ta, bước tổng hợp chính là bước cuối cùng với Claude ngay tại đây. Chúng ta đã đưa kết quả của từng tác vụ song song vào bộ tổng hợp và Claude trả về cho ta đề xuất cuối cùng này. Workflow này mang lại nhiều lợi ích. Thứ nhất, nó cho phép Claude tập trung vào từng tác vụ một. Hãy nhớ lại cách tôi vừa đề cập lúc nãy, khi chúng ta đưa hình ảnh bộ phận ban đầu cho Claude kèm một prompt thật dài liệt kê tiêu chí của nhiều loại vật liệu khác nhau. Trong kịch bản đó, Claude rất dễ bị rối hoặc phân tâm khi phải cố gắng cân nhắc đồng thời tất cả ưu và nhược điểm của từng loại vật liệu.

> **EN [03:28]:** The second benefit is that we can very easily improve and evaluate the prompts that are being used inside of each subtask. Finally, this flow can generally scale very well. We can add in additional subtasks at any point if we want to without really subtracting from the other subtasks that are being executed.

**VI [03:28]:** Lợi ích thứ hai là chúng ta có thể cải thiện và đánh giá (eval) các prompt được dùng bên trong từng tác vụ con một cách rất dễ dàng. Cuối cùng, luồng xử lý này nhìn chung có khả năng mở rộng rất tốt. Chúng ta có thể thêm vào các tác vụ con bổ sung bất cứ lúc nào nếu muốn mà không làm ảnh hưởng đến những tác vụ con khác đang được thực thi.
