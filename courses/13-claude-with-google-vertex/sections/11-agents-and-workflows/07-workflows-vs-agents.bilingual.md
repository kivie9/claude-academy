# 11.7 — Workflows vs agents
**Tiêu đề (VI):** Workflow so với Agent
- **Khóa học:** Claude on Google Cloud · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289245
- **Bản tiếng Anh nguyên gốc:** [`07-workflows-vs-agents.en.md`](./07-workflows-vs-agents.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI-powered applications, you'll need to choose between two main architectural patterns: workflows and agents. Each has distinct advantages and trade-offs that make them suitable for different scenarios.

**VI:** Khi xây dựng các ứng dụng tích hợp AI, bạn sẽ cần lựa chọn giữa hai mô hình kiến trúc chính: workflow (luồng xử lý định sẵn) và agent (tác tử tự chủ). Mỗi mô hình đều có những ưu điểm và đánh đổi riêng, phù hợp với những kịch bản khác nhau.

## Workflows
## Workflows

> **EN:**
> Workflows are a predefined series of calls to Claude designed to solve a known problem or set of problems. Think of them as a recipe - you know exactly what ingredients you need and what steps to follow.

**VI:** Workflow là một chuỗi các lời gọi đến Claude được định nghĩa trước, thiết kế để giải quyết một vấn đề hoặc một tập hợp vấn đề đã xác định rõ. Hãy hình dung chúng giống như một công thức nấu ăn — bạn biết chính xác mình cần những nguyên liệu nào và phải thực hiện theo những bước nào.

> **EN:**
> You'll want to use workflows when you can picture the flow of steps ahead of time. The key insight is breaking down a big task into much smaller, more specific subtasks.

**VI:** Bạn nên sử dụng workflow khi có thể hình dung trước luồng các bước xử lý. Điểm mấu chốt là chia nhỏ một tác vụ lớn thành các tác vụ con nhỏ hơn và cụ thể hơn nhiều.

### Benefits of Workflows
### Lợi ích của Workflows

> **EN:**
> - Claude can focus on one subtask at a time, generally leading to higher accuracy

**VI:** - Claude có thể tập trung vào từng tác vụ con tại một thời điểm, thường mang lại độ chính xác cao hơn

> **EN:**
> - Far easier to evaluate and test, since you know each exact step

**VI:** - Dễ đánh giá và kiểm thử hơn nhiều vì bạn nắm rõ từng bước cụ thể

> **EN:**
> - More predictable and reliable execution

**VI:** - Quá trình thực thi có tính dự đoán cao và đáng tin cậy hơn

### Downsides of Workflows
### Hạn chế của Workflows

> **EN:**
> - Far less flexible - dedicated to solving specific types of tasks

**VI:** - Kém linh hoạt hơn nhiều — chỉ chuyên dùng để giải quyết các loại tác vụ cụ thể

> **EN:**
> - Generally more constrained user experience - you need to know the exact inputs to the flow

**VI:** - Trải nghiệm người dùng nhìn chung bị gò bó hơn — bạn cần biết chính xác các đầu vào cho luồng xử lý

## Agents
## Agents

> **EN:**
> With agents, Claude is given a set of basic tools and we expect it to formulate a plan to use these tools to complete a task. Instead of following a predetermined path, Claude creatively figures out how to handle challenges.

**VI:** Với agent, Claude được cung cấp một tập hợp các công cụ cơ bản và chúng ta kỳ vọng nó tự lập kế hoạch sử dụng những công cụ đó để hoàn thành tác vụ. Thay vì đi theo một lộ trình định sẵn, Claude sẽ chủ động tìm ra cách xử lý các thách thức một cách linh hoạt.

### Benefits of Agents
### Lợi ích của Agents

> **EN:**
> - Allow for more flexible user experience

**VI:** - Mang lại trải nghiệm người dùng linh hoạt hơn

> **EN:**
> - Far more flexible task completion - Claude can combine tools in unexpected ways to complete a wide variety of tasks

**VI:** - Khả năng hoàn thành tác vụ linh hoạt hơn nhiều — Claude có thể kết hợp các tool theo những cách mới mẻ để xử lý đa dạng tác vụ

> **EN:**
> - Can create their own inputs based on user queries and ask for more input when needed

**VI:** - Có thể tự tạo dữ liệu đầu vào dựa trên truy vấn của người dùng và chủ động hỏi thêm thông tin khi cần

### Downsides of Agents
### Hạn chế của Agents

> **EN:**
> - Lower successful task completion rate compared to workflows

**VI:** - Tỷ lệ hoàn thành tác vụ thành công thấp hơn so với workflow

> **EN:**
> - More challenging to instrument, test, and evaluate since you often don't know what series of steps the agent will execute

**VI:** - Khó gắn công cụ theo dõi (instrument), kiểm thử và đánh giá hơn vì bạn thường không biết trước agent sẽ thực thi chuỗi bước nào

## Choosing the Right Approach
## Lựa chọn hướng tiếp cận phù hợp

> **EN:**
> While agents are really interesting from a technical perspective, remember that your primary goal as an engineer is to solve problems reliably. Users probably don't care that you've built a fancy agent - they want a product that works 100% of the time.

**VI:** Mặc dù agent rất thú vị dưới góc độ kỹ thuật, hãy nhớ rằng mục tiêu hàng đầu của bạn với tư cách một kỹ sư là giải quyết vấn đề một cách đáng tin cậy. Người dùng có lẽ không quan tâm việc bạn đã xây dựng một agent cầu kỳ ra sao — họ chỉ muốn một sản phẩm hoạt động ổn định 100% thời gian.

> **EN:**
> The general recommendation is to always focus on implementing workflows where possible, and only resort to agents when they are truly required. Workflows give you the predictability and reliability that most production applications need, while agents provide flexibility for scenarios where the exact solution path can't be predetermined.

**VI:** Khuyến nghị chung là luôn ưu tiên triển khai workflow bất cứ khi nào có thể, và chỉ dùng đến agent khi thực sự cần thiết. Workflow mang lại tính dự đoán được và độ tin cậy mà hầu hết các ứng dụng production đều cần, trong khi agent cung cấp sự linh hoạt cho những kịch bản mà lộ trình giải quyết chính xác không thể xác định trước.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's wrap up by comparing and contrasting some different aspects of workflows and agents. First, recall that workflows are a predefined series of calls to Claude. We often use workflows when we have a good idea of the exact series of steps that are needed to complete a task. With agents, on the other hand, we don't know exactly what task will be provided, so we instead provide a solid set of basic tools and expect Claude to combine these tools together to complete a given task. You might have noticed that a common theme around workflows is that we take a big task and we divide it up into much smaller tasks. Each of these smaller tasks are much more specific in nature, allowing Claude to focus on a single area at a time. This increased focus generally leads to higher accuracy for completing a task compared to agents.

**VI [00:00]:** Hãy cùng tổng kết bằng cách so sánh và đối chiếu một số khía cạnh khác nhau giữa workflow và agent. Trước hết, hãy nhớ rằng workflow là một chuỗi các lệnh gọi đến Claude được định nghĩa trước. Chúng ta thường dùng workflow khi đã nắm khá rõ trình tự các bước chính xác cần thiết để hoàn thành một tác vụ. Ngược lại, với agent, chúng ta không biết trước chính xác tác vụ nào sẽ được giao, nên thay vào đó ta cung cấp một tập tool cơ bản vững chắc và kỳ vọng Claude tự kết hợp các tool này lại để hoàn thành tác vụ được giao. Có thể bạn đã nhận ra một điểm chung của workflow là chúng ta lấy một tác vụ lớn rồi chia thành nhiều tác vụ nhỏ hơn rất nhiều. Mỗi tác vụ nhỏ này đều mang tính chuyên biệt cao hơn hẳn, cho phép Claude tập trung vào từng phần việc một tại mỗi thời điểm. Sự tập trung cao hơn này nhìn chung giúp đạt độ chính xác cao hơn khi hoàn thành tác vụ so với agent.

> **EN [00:46]:** Because we know the exact series of steps that a workflow executes, they're also far easier to test and evaluate. With Agents, we aren't constrained to a series of steps etched in stone. Instead, Claude can creatively figure out how to handle a wide variety of challenges. Along with this flexibility, we also get flexibility in the user experience. While workflows expect to receive a very particular set of inputs, Agents can create their own inputs based on queries received from the user, and Agents can also ask user for more input when it's needed. The downside to agents is that they generally have a lower successful task completion rate compared to workflows because we are delegating so much work to Claude. In addition, they're also harder to test and evaluate, since we often don't have a good idea of what series of steps an agent will execute to complete a given task.

**VI [00:46]:** Vì biết trước chính xác chuỗi các bước mà một workflow thực thi, việc kiểm thử và đánh giá chúng cũng dễ dàng hơn nhiều. Với agent, chúng ta không bị bó buộc vào một chuỗi bước cố định cứng nhắc. Thay vào đó, Claude có thể tự tìm cách xử lý sáng tạo cho nhiều loại thử thách khác nhau. Đi cùng với sự linh hoạt này là trải nghiệm người dùng cũng linh hoạt hơn. Trong khi workflow kỳ vọng nhận được một tập đầu vào hết sức cụ thể, agent có thể tự tạo đầu vào riêng dựa trên truy vấn nhận được từ người dùng, và agent cũng có thể hỏi thêm thông tin từ người dùng khi cần thiết. Nhược điểm của agent là nhìn chung tỷ lệ hoàn thành tác vụ thành công thấp hơn so với workflow vì chúng ta đang giao phó quá nhiều phần việc cho Claude. Bên cạnh đó, chúng cũng khó kiểm thử và đánh giá hơn, do chúng ta thường không biết trước agent sẽ thực hiện chuỗi bước nào để hoàn thành một tác vụ cụ thể.

> **EN [01:35]:** At the end of the day, agents are really interesting, but remember, your primary goal as an engineer is to solve problems reliably. Users probably don't care that you've made a fancy agent. They really just want a product that's built to work 100% of the time. So with this in mind, the general recommendation is to always focus on implementing workflows where possible and only resort to agents when they are truly required.

**VI [01:35]:** Sau cùng thì agent thực sự rất thú vị, nhưng hãy nhớ rằng, mục tiêu hàng đầu của bạn với tư cách một kỹ sư là giải quyết vấn đề một cách đáng tin cậy. Người dùng có lẽ không quan tâm việc bạn đã tạo ra một agent hoành tráng thế nào. Họ thực sự chỉ muốn một sản phẩm được xây dựng để hoạt động ổn định 100% thời gian. Vì vậy, với tinh thần đó, khuyến nghị chung là luôn tập trung triển khai workflow bất cứ khi nào có thể và chỉ dùng đến agent khi thực sự cần thiết.
