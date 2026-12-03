# 11.1 — Agents and workflows
**Tiêu đề (VI):** Agent và Workflow
- **Khóa học:** Claude on Google Cloud · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289244
- **Bản tiếng Anh nguyên gốc:** [`01-agents-and-workflows.en.md`](./01-agents-and-workflows.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building applications with Claude, you'll often encounter tasks that can't be completed in a single request. This is where workflows and agents come in - they're strategies for handling complex, multi-step processes.

**VI:** Khi xây dựng ứng dụng với Claude, bạn sẽ thường gặp những tác vụ không thể hoàn thành chỉ trong một yêu cầu duy nhất. Đây chính là lúc workflow (luồng xử lý) và agent phát huy vai trò — chúng là các chiến lược để xử lý những quy trình phức tạp gồm nhiều bước.

> **EN:**
> You've actually been using these concepts throughout this course. Remember when we used tools and let Claude figure out how to complete tasks? That was an agent in action.

**VI:** Thực tế, bạn đã sử dụng các khái niệm này xuyên suốt khóa học. Bạn còn nhớ lúc chúng ta dùng các tool và để Claude tự tìm cách hoàn thành tác vụ không? Đó chính là một agent đang hoạt động.

## Choosing Between Workflows and Agents
## Lựa chọn giữa Workflow và Agent

> **EN:**
> The decision comes down to how well you understand the task:

**VI:** Quyết định này phụ thuộc vào mức độ hiểu rõ tác vụ của bạn:

> **EN:**
> - Use workflows when you can picture the exact flow or steps that Claude should go through to solve a problem, or when your app's UX constrains users to a set of tasks

**VI:** - Dùng workflow khi bạn có thể hình dung chính xác luồng xử lý hoặc các bước mà Claude cần thực hiện để giải quyết vấn đề, hoặc khi UX của ứng dụng giới hạn người dùng trong một tập hợp tác vụ cố định

> **EN:**
> - Use agents when you're not sure exactly what task or task parameters you'll give to Claude

**VI:** - Dùng agent khi bạn chưa chắc chắn chính xác tác vụ hoặc các tham số của tác vụ mà bạn sẽ giao cho Claude

> **EN:**
> Workflows are series of calls to Claude meant to solve a specific problem through a predetermined series of steps. Agents give Claude a goal and a set of tools, expecting Claude to figure out how to complete the goal through the provided tools.

**VI:** Workflow là chuỗi các lệnh gọi đến Claude nhằm giải quyết một bài toán cụ thể thông qua một trình tự các bước được xác định trước. Ngược lại, agent cung cấp cho Claude một mục tiêu cùng tập hợp các tool, và kỳ vọng Claude tự tìm cách hoàn thành mục tiêu đó bằng những tool được cấp.

## A Real-World Workflow Example
## Ví dụ thực tế về Workflow

> **EN:**
> Let's look at a practical example: building an "Image to CAD" application. Users drag and drop an image of a metal part, and the app creates a STEP file (an industry standard for 3D models).

**VI:** Hãy cùng xem một ví dụ thực tế: xây dựng ứng dụng "Image to CAD". Người dùng kéo và thả hình ảnh một chi tiết kim loại vào ứng dụng, và ứng dụng sẽ tạo ra một file STEP (một tiêu chuẩn công nghiệp dành cho mô hình 3D).

> **EN:**
> Here's how we might break this down into workflow steps:

**VI:** Dưới đây là cách chúng ta có thể chia bài toán này thành các bước trong workflow:

> **EN:**
> - Feed the image into Claude, asking it to describe the object in detail

**VI:** - Đưa hình ảnh vào Claude và yêu cầu mô tả chi tiết vật thể

> **EN:**
> - Based on the description, ask Claude to use the CadQuery library to model the object

**VI:** - Dựa trên phần mô tả đó, yêu cầu Claude sử dụng thư viện CadQuery để dựng mô hình vật thể

> **EN:**
> - Create a rendering of the 3D model

**VI:** - Tạo ảnh kết xuất (rendering) của mô hình 3D

> **EN:**
> - Ask Claude to grade the rendering against the original image. If there are issues, fix them and repeat

**VI:** - Yêu cầu Claude chấm điểm ảnh kết xuất đó bằng cách đối chiếu với ảnh gốc. Nếu có vấn đề, hãy sửa lại và lặp lại quy trình

> **EN:**
> This is a perfect workflow scenario because we have a pretty good idea of exactly what to do when a user supplies an image file, and we can easily write all of this out with code as a predefined series of steps.

**VI:** Đây là một kịch bản workflow lý tưởng vì chúng ta đã nắm khá rõ chính xác cần phải làm gì khi người dùng cung cấp một file ảnh, và ta có thể dễ dàng lập trình toàn bộ quy trình này thành một chuỗi các bước định sẵn.

## The Evaluator-Optimizer Pattern
## Mẫu thiết kế Evaluator-Optimizer

> **EN:**
> The CAD example demonstrates a common workflow pattern called the evaluator-optimizer:

**VI:** Ví dụ CAD này minh họa một mẫu workflow phổ biến gọi là evaluator-optimizer (đánh giá - tối ưu):

> **EN:**
> - Producer : Takes input and creates output (Claude using CadQuery to model and render)

**VI:** - Producer (Bên tạo): Nhận đầu vào và tạo ra đầu ra (Claude sử dụng CadQuery để dựng mô hình và kết xuất ảnh)

> **EN:**
> - Grader : Evaluates the output against criteria

**VI:** - Grader (Bên chấm điểm): Đánh giá đầu ra dựa trên các tiêu chí

> **EN:**
> - Feedback loop : If the grader rejects the output, feedback goes back to the producer for improvement

**VI:** - Feedback loop (Vòng lặp phản hồi): Nếu bên chấm điểm từ chối đầu ra, phản hồi sẽ được gửi lại cho bên tạo để cải thiện

> **EN:**
> - Acceptance : The cycle continues until the grader accepts the output

**VI:** - Acceptance (Chấp nhận): Chu trình này tiếp tục lặp lại cho đến khi bên chấm điểm chấp nhận đầu ra

## Why Learn Workflow Patterns?
## Vì sao nên tìm hiểu các Workflow Pattern?

> **EN:**
> Identifying different workflows gives you a set of repeatable recipes for implementing your own features. The evaluator-optimizer is one workflow pattern that has worked well for other engineers - consider using it in your own applications!

**VI:** Việc nhận diện các workflow khác nhau sẽ cung cấp cho bạn bộ công thức có thể tái sử dụng để triển khai các tính năng của riêng mình. Evaluator-optimizer là một workflow pattern đã hoạt động rất hiệu quả đối với nhiều kỹ sư khác — bạn hãy cân nhắc áp dụng nó trong các ứng dụng của mình!

> **EN:**
> Remember, workflows don't implement themselves. You still need to write the actual code. But having these proven patterns as starting points can save you significant time and help you avoid common pitfalls that others have already solved.

**VI:** Hãy nhớ rằng các workflow không tự chạy được mà bạn vẫn cần trực tiếp viết code triển khai. Tuy nhiên, việc có sẵn những pattern đã được kiểm chứng làm điểm khởi đầu sẽ giúp bạn tiết kiệm đáng kể thời gian và tránh được những lỗi phổ biến mà người khác đã giải quyết trước đó.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module, we are going to focus on workflows and agents. Let's dive in immediately and understand what these things are. Workflows and agents are strategies that we use to handle the user tasks that can't be completed by Claude in a single request. Believe it or not, you have already been creating workflows and agents throughout this course. For example, when learning about tools, we fed tasks into Claude and relied upon Claude to figure out how to complete them using some provided tools. That was an example of an agent. Now here's the rule of thumb that we use whenever we are trying to decide whether to create a workflow or an agent. If we have a very precise idea of the task we need to complete and we know the exact series of steps that are used to complete it, we'll use a workflow. Otherwise, if we're not really sure about the details of a task that Claude needs to solve, we'll use an agent. In this video and the next couple, we're going to be 100% focused on workflows. I'm going to show you several examples of workflows, so let's take a look at our first one right now. Let's imagine that we are building a small web application.

**VI [00:00]:** Trong mô-đun này, chúng ta sẽ tập trung vào workflow và agent. Hãy đi thẳng vào tìm hiểu xem chúng là gì nhé. Workflow và agent là những chiến lược chúng ta dùng để xử lý các tác vụ của người dùng mà Claude không thể hoàn thành chỉ trong một request duy nhất. Tin hay không thì tùy, nhưng bạn thực sự đã tạo ra các workflow và agent trong suốt khóa học này rồi đấy. Ví dụ, khi học về tool, chúng ta đã đưa các tác vụ cho Claude và để Claude tự tìm cách hoàn thành chúng bằng một số tool được cung cấp. Đó chính là một ví dụ về agent. Dưới đây là quy tắc chung mà chúng ta sử dụng mỗi khi cần quyết định nên tạo workflow hay agent. Nếu chúng ta hình dung rất rõ về tác vụ cần hoàn thành và biết chính xác chuỗi các bước thực hiện nó, ta sẽ dùng workflow. Ngược lại, nếu ta không thật sự chắc chắn về chi tiết của tác vụ mà Claude cần giải quyết, ta sẽ dùng agent. Trong video này và vài video tiếp theo, chúng ta sẽ tập trung 100% vào workflow. Tôi sẽ giới thiệu cho bạn một vài ví dụ về workflow, và hãy cùng xem ví dụ đầu tiên ngay bây giờ. Hãy tưởng tượng chúng ta đang xây dựng một ứng dụng web nhỏ.

> **EN [00:58]:** The goal of this app is to allow a user to drag and drop an image of some metal part onto the screen. We're then going to take that image and then somehow build a 3D model out of it. We're then going to get the user back, something called a step file. Now, if you're not familiar with a step file, don't worry, a step file is just an industry standard way of communicating or sharing 3D models. So essentially, we're making a 3D model out of an image. Now, even if you are not very familiar with 3D modeling, with a little bit of help and a little bit of time, I bet you could figure out a way to implement this application. Here's how we might do it. We might take the image that the user uploaded and feed into Claude and ask Claude to describe this object in great detail. Then we could take that description, feed it back into Claude separately, and ask Claude to use a Python library called CAD Query to model the object. CAD Query is a Python library that allows you to do 3D solid modeling, and you can output a step file from that process. Now, it's entirely possible that Claude is not going to get this model entirely accurate the first time around. So once we build out this initial model, we might decide to add in a little error

**VI [00:58]:** Mục tiêu của ứng dụng này là cho phép người dùng kéo và thả hình ảnh của một chi tiết kim loại bất kỳ lên màn hình. Sau đó, chúng ta sẽ lấy hình ảnh đó và bằng cách nào đó dựng thành một mô hình 3D từ nó. Tiếp theo, ta sẽ trả về cho người dùng thứ gọi là file STEP. Nếu bạn chưa quen với file STEP thì cũng đừng lo, file STEP đơn giản chỉ là một định dạng tiêu chuẩn trong ngành dùng để trao đổi hoặc chia sẻ các mô hình 3D. Vậy về cơ bản, chúng ta đang tạo ra một mô hình 3D từ một bức ảnh. Ngay cả khi bạn chưa rành về dựng hình 3D, chỉ cần được hỗ trợ một chút và dành thêm ít thời gian, tôi tin là bạn vẫn có thể tìm ra cách xây dựng ứng dụng này. Dưới đây là cách chúng ta có thể thực hiện. Ta có thể lấy hình ảnh mà người dùng đã tải lên, đưa vào Claude và yêu cầu Claude mô tả thật chi tiết vật thể này. Sau đó, ta có thể lấy phần mô tả đó, đưa lại vào Claude trong một lượt gọi riêng, và yêu cầu Claude sử dụng một thư viện Python tên là CadQuery để dựng mô hình cho vật thể. CadQuery là một thư viện Python cho phép bạn tạo mô hình khối đặc 3D, và bạn có thể xuất ra file STEP từ quy trình đó. Tuy nhiên, hoàn toàn có khả năng Claude sẽ chưa thể dựng mô hình chính xác hoàn toàn ngay trong lần đầu tiên. Vì vậy, sau khi tạo xong mô hình ban đầu này, chúng ta có thể sẽ muốn bổ sung thêm một chút kiểm tra lỗi

> **EN [02:02]:** checking step, where we could create a rendering as a plain image, and then feed that image back into Claude and ask it how well this image represents the original image that the user uploaded. And if Claude decides that there are major issues in our rendering, we can then go back to the second step and ask Claude to attempt to render the part again. We can then repeat this process over and over again until hopefully we eventually end up with some kind of accurate model of the original part. Now the important thing to understand here is that this is an entire flow of steps that we can kind of imagine ahead of time. We can sit down and design out this entire process. We could easily write out some code to implement it. As a matter of fact, I have previously implemented something almost exactly like this. Because we can explicitly list out and detail all these steps ahead of time, we would refer to this as a workflow. Remember, we define a workflow as a series of calls off to Claude meant to solve some very specific problem, where we really know exactly what those steps are supposed to be ahead of time. This modeling workflow that I've described is an example of something we call an evaluator optimizer. The idea behind this workflow is that we

**VI [02:02]:** trong đó chúng ta tạo ra một bản render dưới dạng hình ảnh thông thường, rồi đưa hình ảnh đó ngược lại vào Claude và hỏi xem hình ảnh này thể hiện hình ảnh gốc mà người dùng đã tải lên tốt đến mức nào. Và nếu Claude đánh giá rằng có những vấn đề lớn trong bản render của chúng ta, ta có thể quay lại bước thứ hai và yêu cầu Claude thử dựng lại chi tiết đó. Sau đó, ta có thể lặp đi lặp lại quy trình này cho đến khi hy vọng cuối cùng sẽ thu được một mô hình khá chính xác của chi tiết gốc. Điều quan trọng cần hiểu ở đây là đây là một luồng gồm toàn bộ các bước mà chúng ta có thể hình dung trước được. Chúng ta có thể ngồi xuống và thiết kế toàn bộ quy trình này, và dễ dàng viết code để triển khai nó. Thực tế là trước đây tôi đã từng triển khai một thứ gần như y hệt thế này. Bởi vì chúng ta có thể liệt kê rõ ràng và chi tiết toàn bộ các bước này từ trước, nên chúng ta gọi đây là một workflow. Hãy nhớ rằng, chúng ta định nghĩa workflow là một chuỗi các lời gọi đến Claude nhằm giải quyết một vấn đề rất cụ thể, trong đó ta biết chính xác các bước cần thực hiện là gì ngay từ đầu. Workflow dựng mô hình mà tôi vừa mô tả là một ví dụ về thứ chúng ta gọi là evaluator-optimizer. Ý tưởng đằng sau workflow này là chúng ta

> **EN [03:07]:** push some input into something called a producer. In our case, the producer is Claude using the CAD Query library to model a part and then creating a rendering out of it. This output, the rendering, is fed into something called a grader. The grader will look at the output and decide if it meets some criteria. If it does, then the workflow ends. Otherwise, if the output doesn't meet some criteria, feedback is given back into the producer, which gets an opportunity to improve the output in some way. This cycle is then going to keep on repeating until eventually the grader accepts the output. Now, at this point in time, you've probably got a somewhat reasonable idea of what this evaluator optimizer thing is all about. But you're probably wondering, OK, what exactly is going on with these workflows? So there's just something I want to clarify here really quickly. Identifying workflows doesn't really inherently do anything for us. We still have to write down and write out the actual code to implement these things. The only reason that we are discussing workflows and the reason that you're going to see workflows as a popular discussion topic is that many other engineers have implemented workflows using these exact same patterns and found a lot of success. So

**VI [03:07]:** đưa một số dữ liệu đầu vào vào thứ gọi là producer (bộ tạo). Trong trường hợp của chúng ta, producer là Claude sử dụng thư viện CadQuery để dựng mô hình chi tiết rồi tạo ra một bản render từ đó. Đầu ra này, tức bản render, được đưa vào thứ gọi là grader (bộ chấm điểm). Grader sẽ xem xét đầu ra và quyết định xem nó có đáp ứng một số tiêu chí hay không. Nếu có, workflow kết thúc. Ngược lại, nếu đầu ra không đáp ứng tiêu chí, phản hồi sẽ được gửi lại cho producer để có cơ hội cải thiện đầu ra theo một cách nào đó. Chu trình này sẽ tiếp tục lặp lại cho đến khi cuối cùng grader chấp nhận đầu ra. Đến đây, có lẽ bạn đã có hình dung tương đối rõ về evaluator-optimizer này rồi. Nhưng có thể bạn vẫn đang tự hỏi: được rồi, vậy thực chất những workflow này có tác dụng gì? Có một điều tôi muốn làm rõ nhanh ở đây. Bản thân việc nhận diện các workflow không tự động giải quyết điều gì cho chúng ta cả. Ta vẫn phải tự viết code thực tế để triển khai chúng. Lý do duy nhất chúng ta thảo luận về workflow, và lý do bạn sẽ thấy workflow là một chủ đề được bàn luận rất phổ biến, là vì nhiều kỹ sư khác đã triển khai workflow theo đúng những mẫu này và đạt được rất nhiều thành công. Vì vậy,

> **EN [04:11]:** the reason I'm showing you these different workflows is so that you can use these same patterns on your own projects and hopefully find some success with them because they have worked well for other engineers.

**VI [04:11]:** lý do tôi giới thiệu cho bạn những workflow khác nhau này là để bạn có thể áp dụng chính các mẫu đó vào dự án của riêng mình và hy vọng đạt được thành công với chúng, bởi vì chúng đã hoạt động rất hiệu quả đối với các kỹ sư khác.
