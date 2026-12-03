# 11.7 — Workflows vs agents
**Tiêu đề (VI):** Workflow so với Agent
- **Khóa học:** Building with the Claude API · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287794
- **Bản tiếng Anh nguyên gốc:** [`07-workflows-vs-agents.en.md`](./07-workflows-vs-agents.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI-powered applications, you'll often need to choose between two different architectural approaches: workflows and agents. Each has distinct advantages and trade-offs that make them suitable for different scenarios.

**VI:** Khi xây dựng các ứng dụng tích hợp AI, bạn thường phải lựa chọn giữa hai hướng tiếp cận kiến trúc khác nhau: workflow (luồng công việc) và agent. Mỗi hướng đều có những ưu điểm và đánh đổi riêng, phù hợp với những kịch bản khác nhau.

## What Are Workflows?
## Workflow là gì?

> **EN:**
> Workflows are a predefined series of calls to Claude designed to solve a known problem or set of problems. You use workflows when you can picture the flow of steps ahead of time - essentially when you know the exact sequence needed to complete a task.

**VI:** Workflow là một chuỗi các lệnh gọi đến Claude được định nghĩa trước, thiết kế để giải quyết một bài toán hoặc nhóm bài toán đã biết rõ. Bạn sử dụng workflow khi có thể hình dung trước luồng các bước thực hiện — về cơ bản là khi bạn biết chính xác trình tự cần thiết để hoàn thành một tác vụ.

> **EN:**
> Think of workflows as breaking down a big task into much smaller, more specific subtasks. Each step focuses on a single area, which allows Claude to work more precisely.

**VI:** Hãy hình dung workflow như việc chia nhỏ một tác vụ lớn thành nhiều tác vụ con nhỏ hơn và cụ thể hơn. Mỗi bước chỉ tập trung vào một phạm vi duy nhất, giúp Claude xử lý chính xác hơn.

## What Are Agents?
## Agent là gì?

> **EN:**
> With agents, Claude gets a set of basic tools and is expected to formulate a plan to use these tools to complete a task. Unlike workflows, you don't know exactly what tasks will be provided, so the system needs to be more adaptive.

**VI:** Với agent, Claude được cung cấp một tập các tool cơ bản và tự lập kế hoạch sử dụng các tool đó để hoàn thành tác vụ. Khác với workflow, bạn không biết trước chính xác tác vụ nào sẽ được đưa vào, vì vậy hệ thống cần có khả năng thích ứng cao hơn.

> **EN:**
> Agents can creatively figure out how to handle a wide variety of challenges by combining tools in unexpected ways.

**VI:** Agent có thể linh hoạt tìm ra cách xử lý nhiều dạng thử thách khác nhau bằng cách kết hợp các tool theo những cách không ngờ tới.

## Benefits of Workflows
## Ưu điểm của Workflow

> **EN:**
> - Claude can focus on one subtask at a time, generally leading to higher accuracy

**VI:** - Claude có thể tập trung vào từng tác vụ con tại một thời điểm, thường mang lại độ chính xác cao hơn

> **EN:**
> - Far easier to evaluate and test, since you know each exact step

**VI:** - Dễ đánh giá và kiểm thử hơn nhiều vì bạn nắm rõ từng bước cụ thể

> **EN:**
> - More predictable and reliable execution

**VI:** - Quá trình thực thi có tính dự đoán cao và đáng tin cậy hơn

> **EN:**
> - Better suited for solving specific, well-defined problems

**VI:** - Phù hợp hơn để giải quyết các bài toán cụ thể, được xác định rõ ràng

## Benefits of Agents
## Ưu điểm của Agent

> **EN:**
> - Allow for more flexible user experience

**VI:** - Mang lại trải nghiệm người dùng linh hoạt hơn

> **EN:**
> - Far more flexible task completion - Claude can combine tools in unexpected ways to complete a wide variety of tasks

**VI:** - Khả năng hoàn thành tác vụ linh hoạt hơn nhiều — Claude có thể kết hợp các tool theo những cách mới mẻ để xử lý đa dạng tác vụ

> **EN:**
> - Can handle novel situations that weren't anticipated during development

**VI:** - Có thể xử lý những tình huống mới phát sinh chưa được lường trước trong quá trình phát triển

> **EN:**
> - Can ask users for additional input when needed

**VI:** - Có thể chủ động hỏi thêm thông tin đầu vào từ người dùng khi cần

## Downsides of Workflows
## Nhược điểm của Workflow

> **EN:**
> - Far less flexible - dedicated to solving specific types of tasks

**VI:** - Kém linh hoạt hơn nhiều — chỉ chuyên dùng để giải quyết các loại tác vụ cụ thể

> **EN:**
> - Generally more constrained user experience - you need to know the exact inputs to the flow

**VI:** - Trải nghiệm người dùng nhìn chung bị gò bó hơn — bạn cần biết chính xác các đầu vào cho luồng xử lý

> **EN:**
> - Require more upfront planning and design work

**VI:** - Đòi hỏi nhiều công sức lập kế hoạch và thiết kế ngay từ đầu

## Downsides of Agents
## Nhược điểm của Agent

> **EN:**
> - Lower successful task completion rate compared to workflows

**VI:** - Tỷ lệ hoàn thành tác vụ thành công thấp hơn so với workflow

> **EN:**
> - More challenging to instrument, test, and evaluate since you often don't know what series of steps an agent will execute

**VI:** - Khó gắn công cụ theo dõi (instrument), kiểm thử và đánh giá hơn vì bạn thường không biết trước chuỗi bước mà agent sẽ thực hiện

> **EN:**
> - Less predictable behavior

**VI:** - Hành vi ít dự đoán trước được hơn

## When to Use Each Approach
## Khi nào nên dùng từng hướng tiếp cận

> **EN:**
> Your primary goal as an engineer is to solve problems reliably. Users probably don't care that you've built a fancy agent - they want a product that works consistently.

**VI:** Mục tiêu chính của bạn với tư cách là một kỹ sư là giải quyết vấn đề một cách đáng tin cậy. Người dùng có lẽ không quan tâm bạn đã xây dựng một agent hào nhoáng đến đâu — họ chỉ muốn một sản phẩm hoạt động ổn định.

> **EN:**
> The general recommendation is to always focus on implementing workflows where possible, and only resort to agents when they are truly required. Workflows provide the reliability and predictability that most production applications need, while agents offer flexibility for scenarios where the exact requirements can't be predetermined.

**VI:** Khuyến nghị chung là luôn ưu tiên triển khai workflow bất cứ khi nào có thể, và chỉ dùng đến agent khi thực sự cần thiết. Workflow mang lại độ tin cậy và tính dự đoán mà hầu hết các ứng dụng production đều cần, trong khi agent đem lại sự linh hoạt cho những kịch bản không thể xác định trước yêu cầu chính xác.

> **EN:**
> Consider workflows when you have well-defined processes and agents when you need to handle unpredictable, varied user requests that require creative problem-solving.

**VI:** Hãy cân nhắc dùng workflow khi bạn có các quy trình được định nghĩa rõ ràng, và dùng agent khi cần xử lý các yêu cầu đa dạng, khó lường từ người dùng đòi hỏi khả năng giải quyết vấn đề sáng tạo.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's wrap up by comparing and contrasting some different aspects of workflows and agents. First, recall that workflows are a predefined series of calls to Claude. We often use workflows when we have a good idea of the exact series of steps that are needed to complete a task. With agents, on the other hand, we don't know exactly what task will be provided, so we instead provide a solid set of basic tools and expect Claude to combine these tools together to complete a given task. You might have noticed that a common theme around workflows is that we take a big task and we divide it up into much smaller tasks. Each of these smaller tasks are much more specific in nature, allowing Claude to focus on a single area at a time. This increased focus generally leads to higher accuracy for completing a task compared to agents.

**VI [00:00]:** Hãy cùng tổng kết bằng cách so sánh và đối chiếu một số khía cạnh khác nhau giữa workflow và agent. Trước hết, hãy nhớ rằng workflow là một chuỗi các lệnh gọi đến Claude được định nghĩa trước. Chúng ta thường dùng workflow khi đã nắm khá rõ trình tự các bước chính xác cần thiết để hoàn thành một tác vụ. Ngược lại, với agent, chúng ta không biết trước chính xác tác vụ nào sẽ được giao, nên thay vào đó ta cung cấp một tập tool cơ bản vững chắc và kỳ vọng Claude tự kết hợp các tool này lại để hoàn thành tác vụ được giao. Có thể bạn đã nhận ra một điểm chung của workflow là chúng ta lấy một tác vụ lớn rồi chia thành nhiều tác vụ nhỏ hơn rất nhiều. Mỗi tác vụ nhỏ này đều mang tính chuyên biệt cao hơn hẳn, cho phép Claude tập trung vào từng phần việc một tại mỗi thời điểm. Sự tập trung cao hơn này nhìn chung giúp đạt độ chính xác cao hơn khi hoàn thành tác vụ so với agent.

> **EN [00:46]:** Because we know the exact series of steps that a workflow executes, they're also far easier to test and evaluate. With Agents, we aren't constrained to a series of steps etched in stone. Instead, Claude can creatively figure out how to handle a wide variety of challenges. Along with this flexibility, we also get flexibility in the user experience. While workflows expect to receive a very particular set of inputs, Agents can create their own inputs based on queries received from the user, and Agents can also ask user for more input when it's needed. The downside to agents is that they generally have a lower successful task completion rate compared to workflows because we are delegating so much work to Claude. In addition, they're also harder to test and evaluate, since we often don't have a good idea of what series of steps an agent will execute to complete a given task.

**VI [00:46]:** Vì biết trước chính xác chuỗi các bước mà một workflow thực thi, việc kiểm thử và đánh giá chúng cũng dễ dàng hơn nhiều. Với agent, chúng ta không bị bó buộc vào một chuỗi bước cố định cứng nhắc. Thay vào đó, Claude có thể tự tìm cách xử lý sáng tạo cho nhiều loại thử thách khác nhau. Đi cùng với sự linh hoạt này là trải nghiệm người dùng cũng linh hoạt hơn. Trong khi workflow kỳ vọng nhận được một tập đầu vào hết sức cụ thể, agent có thể tự tạo đầu vào riêng dựa trên truy vấn nhận được từ người dùng, và agent cũng có thể hỏi thêm thông tin từ người dùng khi cần thiết. Nhược điểm của agent là nhìn chung tỷ lệ hoàn thành tác vụ thành công thấp hơn so với workflow vì chúng ta đang giao phó quá nhiều phần việc cho Claude. Bên cạnh đó, chúng cũng khó kiểm thử và đánh giá hơn, do chúng ta thường không biết trước agent sẽ thực hiện chuỗi bước nào để hoàn thành một tác vụ cụ thể.

> **EN [01:35]:** At the end of the day, agents are really interesting, but remember, your primary goal as an engineer is to solve problems reliably. Users probably don't care that you've made a fancy agent. They really just want a product that's going to work 100% of the time. So with this in mind, the general recommendation is to always focus on implementing workflows where possible and only resort to agents when they are truly required.

**VI [01:35]:** Sau tất cả, agent thực sự rất thú vị, nhưng hãy nhớ rằng mục tiêu chính của bạn với tư cách là một kỹ sư là giải quyết vấn đề một cách đáng tin cậy. Người dùng có lẽ không quan tâm bạn đã tạo ra một agent hào nhoáng thế nào. Điều họ thực sự muốn chỉ là một sản phẩm hoạt động ổn định 100% thời gian. Vì vậy, với tinh thần đó, khuyến nghị chung là luôn tập trung triển khai workflow bất cứ khi nào có thể và chỉ dùng đến agent khi thực sự cần thiết.
