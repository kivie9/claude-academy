# 11.2 — Parallelization workflows
**Tiêu đề (VI):** Quy trình xử lý song song
- **Khóa học:** Building with the Claude API · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287804
- **Bản tiếng Anh nguyên gốc:** [`02-parallelization-workflows.en.md`](./02-parallelization-workflows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI applications, you'll often encounter tasks that seem simple on the surface but become complex when you try to implement them effectively. Let's explore a powerful pattern called parallelization workflows that can help you break down complex tasks into manageable, focused pieces.

**VI:** Khi xây dựng các ứng dụng AI, bạn sẽ thường xuyên gặp những tác vụ thoạt nhìn có vẻ đơn giản nhưng lại trở nên phức tạp khi triển khai sao cho hiệu quả. Hãy cùng tìm hiểu một mô hình mạnh mẽ gọi là parallelization workflow (quy trình xử lý song song), giúp bạn chia nhỏ các tác vụ phức tạp thành những phần tập trung và dễ quản lý hơn.

## The Problem with Complex Single Prompts
## Vấn đề của các prompt đơn phức tạp

> **EN:**
> Imagine you're building a material designer application where users upload images of parts and receive recommendations for the best material to use. Your first instinct might be to send the image to Claude with a simple prompt asking it to choose between metal, polymer, ceramic, composite, elastomer, or wood.

**VI:** Hãy tưởng tượng bạn đang xây dựng một ứng dụng thiết kế vật liệu, nơi người dùng tải lên hình ảnh các bộ phận và nhận gợi ý về loại vật liệu phù hợp nhất để sử dụng. Phản xạ đầu tiên của bạn có thể là gửi hình ảnh đó cho Claude kèm theo một prompt đơn giản, yêu cầu Claude lựa chọn giữa kim loại, polymer, gốm (ceramic), composite, chất đàn hồi (elastomer) hoặc gỗ.

> **EN:**
> While this approach might work, you're asking Claude to do a lot of heavy lifting in a single request. Without specific criteria for each material type, the results won't be as reliable as they could be.

**VI:** Dù cách tiếp cận này có thể hoạt động, bạn đang yêu cầu Claude xử lý một khối lượng công việc rất lớn chỉ trong một request duy nhất. Nếu không có các tiêu chí cụ thể cho từng loại vật liệu, kết quả trả về sẽ không đạt được độ tin cậy tối ưu.

> **EN:**
> You might think to improve this by adding detailed criteria for each material into one massive prompt. But this creates a new problem - Claude has to juggle all these different considerations simultaneously, which can lead to confusion and suboptimal results.

**VI:** Bạn có thể nghĩ đến việc cải thiện bằng cách đưa toàn bộ tiêu chí chi tiết của từng loại vật liệu vào chung một prompt khổng lồ. Tuy nhiên, điều này lại tạo ra một vấn đề mới: Claude phải cân nhắc tất cả các yếu tố khác nhau này cùng một lúc, dễ dẫn đến nhầm lẫn và cho ra kết quả kém tối ưu.

## A Better Approach: Parallelization
## Một cách tiếp cận tốt hơn: Xử lý song song (Parallelization)

> **EN:**
> Instead of cramming everything into one request, you can split the task into multiple parallel requests. Each request focuses on evaluating the part for a single material type with specialized criteria.

**VI:** Thay vì nhồi nhét mọi thứ vào một request duy nhất, bạn có thể tách tác vụ thành nhiều request chạy song song. Mỗi request tập trung đánh giá bộ phận đó cho một loại vật liệu riêng biệt với các tiêu chí chuyên sâu.

> **EN:**
> Here's how it works:

**VI:** Cách hoạt động như sau:

> **EN:**
> - Send the same image to Claude multiple times simultaneously

**VI:** - Gửi cùng một hình ảnh đến Claude nhiều lần đồng thời

> **EN:**
> - Each request includes specialized criteria for one material (metal criteria, polymer criteria, ceramic criteria, etc.)

**VI:** - Mỗi request bao gồm các tiêu chí chuyên biệt cho một loại vật liệu (tiêu chí cho kim loại, tiêu chí cho polymer, tiêu chí cho gốm, v.v.)

> **EN:**
> - Claude evaluates the part's suitability for each material independently

**VI:** - Claude đánh giá mức độ phù hợp của bộ phận với từng loại vật liệu một cách độc lập

> **EN:**
> - Collect all the analysis results and feed them into a final aggregation step

**VI:** - Thu thập toàn bộ kết quả phân tích và đưa vào bước tổng hợp cuối cùng

> **EN:**
> The final step sends all the individual analysis results back to Claude with a request to compare them and make a final material recommendation.

**VI:** Ở bước cuối cùng, toàn bộ các kết quả phân tích riêng lẻ sẽ được gửi lại cho Claude cùng yêu cầu so sánh chúng và đưa ra đề xuất vật liệu cuối cùng.

## How Parallelization Workflows Work
## Cách thức hoạt động của quy trình xử lý song song

> **EN:**
> The parallelization pattern follows a simple structure:

**VI:** Mô hình xử lý song song tuân theo một cấu trúc đơn giản:

> **EN:**
> - Split a single task into multiple sub-tasks - Break down the complex decision into focused, specialized evaluations

**VI:** - Chia một tác vụ thành nhiều tác vụ con - Phân rã quyết định phức tạp thành các đánh giá chuyên biệt, có trọng tâm

> **EN:**
> - Run the sub-tasks in parallel - Execute all evaluations simultaneously for faster processing

**VI:** - Chạy song song các tác vụ con - Thực thi đồng thời mọi đánh giá để xử lý nhanh hơn

> **EN:**
> - Aggregate the results together - Combine the specialized analyses into a final decision

**VI:** - Tổng hợp các kết quả lại với nhau - Kết hợp các phân tích chuyên biệt thành một quyết định cuối cùng

> **EN:**
> - The parallelized sub-tasks don't need to be identical - Each can have a specialized prompt, set of tools, or evaluation criteria

**VI:** - Các tác vụ con chạy song song không nhất thiết phải giống hệt nhau - Mỗi tác vụ có thể có prompt, bộ công cụ (tools) hoặc tiêu chí đánh giá chuyên biệt riêng

## Benefits of This Approach
## Lợi ích của cách tiếp cận này

> **EN:**
> Parallelization workflows offer several key advantages:

**VI:** Quy trình xử lý song song mang lại nhiều ưu điểm quan trọng:

> **EN:**
> Focused attention: Claude can concentrate on one specific aspect at a time rather than trying to balance multiple competing considerations simultaneously. This leads to more thorough and accurate analysis for each material type.

**VI:** Tập trung sự chú ý: Claude có thể dồn sự tập trung vào một khía cạnh cụ thể tại một thời điểm thay vì phải cân bằng nhiều yếu tố cạnh tranh nhau cùng lúc. Điều này giúp phân tích sâu sát và chính xác hơn cho từng loại vật liệu.

> **EN:**
> Easier optimization: You can improve and test the prompts for each material evaluation independently. If your metal analysis isn't working well, you can refine just that prompt without affecting the others.

**VI:** Dễ dàng tối ưu hóa hơn: Bạn có thể cải thiện và kiểm thử prompt cho từng phần đánh giá vật liệu một cách độc lập. Nếu phần phân tích kim loại chưa đạt hiệu quả, bạn chỉ cần tinh chỉnh riêng prompt đó mà không làm ảnh hưởng đến các phần còn lại.

> **EN:**
> Better scalability: Adding new materials to evaluate is straightforward - just add another parallel request. You don't need to rewrite existing prompts or worry about how the new criteria might interfere with existing ones.

**VI:** Khả năng mở rộng tốt hơn: Việc bổ sung thêm loại vật liệu mới để đánh giá rất đơn giản — bạn chỉ cần thêm một request song song mới. Bạn không phải viết lại các prompt hiện có hay lo ngại tiêu chí mới sẽ gây nhiễu các tiêu chí cũ.

> **EN:**
> Improved reliability: By breaking down the complex task, you reduce the cognitive load on the AI model and get more consistent, reliable results.

**VI:** Nâng cao độ tin cậy: Bằng cách chia nhỏ tác vụ phức tạp, bạn giảm tải nhận thức cho mô hình AI và nhận được các kết quả nhất quán, đáng tin cậy hơn.

## When to Use Parallelization
## Khi nào nên sử dụng xử lý song song

> **EN:**
> This pattern works well when you have a complex decision that can be broken down into independent evaluations. Look for situations where you're asking an AI to consider multiple criteria, compare several options, or make decisions that involve different domains of expertise.

**VI:** Mô hình này phát huy hiệu quả khi bạn có một quyết định phức tạp có thể chia nhỏ thành các đánh giá độc lập. Hãy cân nhắc áp dụng trong những tình huống bạn yêu cầu AI xem xét nhiều tiêu chí, so sánh nhiều phương án, hoặc đưa ra quyết định liên quan đến nhiều lĩnh vực chuyên môn khác nhau.

> **EN:**
> The key is identifying tasks that can be meaningfully separated - each parallel sub-task should be able to operate independently and contribute a distinct piece of analysis to the final decision.

**VI:** Điểm mấu chốt là xác định được những tác vụ có thể tách rời một cách hợp lý — mỗi tác vụ con chạy song song cần có khả năng hoạt động độc lập và đóng góp một mảnh ghép phân tích riêng biệt vào quyết định cuối cùng.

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
