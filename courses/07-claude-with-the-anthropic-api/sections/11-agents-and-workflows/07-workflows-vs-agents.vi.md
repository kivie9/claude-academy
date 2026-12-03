# 11.7 — Workflow so với Agent

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 11:** Agents và workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287794
- **Bản tiếng Anh gốc:** [`07-workflows-vs-agents.en.md`](./07-workflows-vs-agents.en.md)

---

Khi xây dựng các ứng dụng tích hợp AI, bạn thường phải lựa chọn giữa hai hướng tiếp cận kiến trúc khác nhau: workflow (luồng công việc) và agent. Mỗi hướng đều có những ưu điểm và đánh đổi riêng, phù hợp với những kịch bản khác nhau.

## Workflow là gì?

Workflow là một chuỗi các lệnh gọi đến Claude được định nghĩa trước, thiết kế để giải quyết một bài toán hoặc nhóm bài toán đã biết rõ. Bạn sử dụng workflow khi có thể hình dung trước luồng các bước thực hiện — về cơ bản là khi bạn biết chính xác trình tự cần thiết để hoàn thành một tác vụ.

Hãy hình dung workflow như việc chia nhỏ một tác vụ lớn thành nhiều tác vụ con nhỏ hơn và cụ thể hơn. Mỗi bước chỉ tập trung vào một phạm vi duy nhất, giúp Claude xử lý chính xác hơn.

## Agent là gì?

Với agent, Claude được cung cấp một tập các tool cơ bản và tự lập kế hoạch sử dụng các tool đó để hoàn thành tác vụ. Khác với workflow, bạn không biết trước chính xác tác vụ nào sẽ được đưa vào, vì vậy hệ thống cần có khả năng thích ứng cao hơn.

Agent có thể linh hoạt tìm ra cách xử lý nhiều dạng thử thách khác nhau bằng cách kết hợp các tool theo những cách không ngờ tới.

## Ưu điểm của Workflow

- Claude có thể tập trung vào từng tác vụ con tại một thời điểm, thường mang lại độ chính xác cao hơn

- Dễ đánh giá và kiểm thử hơn nhiều vì bạn nắm rõ từng bước cụ thể

- Quá trình thực thi có tính dự đoán cao và đáng tin cậy hơn

- Phù hợp hơn để giải quyết các bài toán cụ thể, được xác định rõ ràng

## Ưu điểm của Agent

- Mang lại trải nghiệm người dùng linh hoạt hơn

- Khả năng hoàn thành tác vụ linh hoạt hơn nhiều — Claude có thể kết hợp các tool theo những cách mới mẻ để xử lý đa dạng tác vụ

- Có thể xử lý những tình huống mới phát sinh chưa được lường trước trong quá trình phát triển

- Có thể chủ động hỏi thêm thông tin đầu vào từ người dùng khi cần

## Nhược điểm của Workflow

- Kém linh hoạt hơn nhiều — chỉ chuyên dùng để giải quyết các loại tác vụ cụ thể

- Trải nghiệm người dùng nhìn chung bị gò bó hơn — bạn cần biết chính xác các đầu vào cho luồng xử lý

- Đòi hỏi nhiều công sức lập kế hoạch và thiết kế ngay từ đầu

## Nhược điểm của Agent

- Tỷ lệ hoàn thành tác vụ thành công thấp hơn so với workflow

- Khó gắn công cụ theo dõi (instrument), kiểm thử và đánh giá hơn vì bạn thường không biết trước chuỗi bước mà agent sẽ thực hiện

- Hành vi ít dự đoán trước được hơn

## Khi nào nên dùng từng hướng tiếp cận

Mục tiêu chính của bạn với tư cách là một kỹ sư là giải quyết vấn đề một cách đáng tin cậy. Người dùng có lẽ không quan tâm bạn đã xây dựng một agent hào nhoáng đến đâu — họ chỉ muốn một sản phẩm hoạt động ổn định.

Khuyến nghị chung là luôn ưu tiên triển khai workflow bất cứ khi nào có thể, và chỉ dùng đến agent khi thực sự cần thiết. Workflow mang lại độ tin cậy và tính dự đoán mà hầu hết các ứng dụng production đều cần, trong khi agent đem lại sự linh hoạt cho những kịch bản không thể xác định trước yêu cầu chính xác.

Hãy cân nhắc dùng workflow khi bạn có các quy trình được định nghĩa rõ ràng, và dùng agent khi cần xử lý các yêu cầu đa dạng, khó lường từ người dùng đòi hỏi khả năng giải quyết vấn đề sáng tạo.

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng tổng kết bằng cách so sánh và đối chiếu một số khía cạnh khác nhau giữa workflow và agent. Trước hết, hãy nhớ rằng workflow là một chuỗi các lệnh gọi đến Claude được định nghĩa trước. Chúng ta thường dùng workflow khi đã nắm khá rõ trình tự các bước chính xác cần thiết để hoàn thành một tác vụ. Ngược lại, với agent, chúng ta không biết trước chính xác tác vụ nào sẽ được giao, nên thay vào đó ta cung cấp một tập tool cơ bản vững chắc và kỳ vọng Claude tự kết hợp các tool này lại để hoàn thành tác vụ được giao. Có thể bạn đã nhận ra một điểm chung của workflow là chúng ta lấy một tác vụ lớn rồi chia thành nhiều tác vụ nhỏ hơn rất nhiều. Mỗi tác vụ nhỏ này đều mang tính chuyên biệt cao hơn hẳn, cho phép Claude tập trung vào từng phần việc một tại mỗi thời điểm. Sự tập trung cao hơn này nhìn chung giúp đạt độ chính xác cao hơn khi hoàn thành tác vụ so với agent.

**[00:46]** Vì biết trước chính xác chuỗi các bước mà một workflow thực thi, việc kiểm thử và đánh giá chúng cũng dễ dàng hơn nhiều. Với agent, chúng ta không bị bó buộc vào một chuỗi bước cố định cứng nhắc. Thay vào đó, Claude có thể tự tìm cách xử lý sáng tạo cho nhiều loại thử thách khác nhau. Đi cùng với sự linh hoạt này là trải nghiệm người dùng cũng linh hoạt hơn. Trong khi workflow kỳ vọng nhận được một tập đầu vào hết sức cụ thể, agent có thể tự tạo đầu vào riêng dựa trên truy vấn nhận được từ người dùng, và agent cũng có thể hỏi thêm thông tin từ người dùng khi cần thiết. Nhược điểm của agent là nhìn chung tỷ lệ hoàn thành tác vụ thành công thấp hơn so với workflow vì chúng ta đang giao phó quá nhiều phần việc cho Claude. Bên cạnh đó, chúng cũng khó kiểm thử và đánh giá hơn, do chúng ta thường không biết trước agent sẽ thực hiện chuỗi bước nào để hoàn thành một tác vụ cụ thể.

**[01:35]** Sau tất cả, agent thực sự rất thú vị, nhưng hãy nhớ rằng mục tiêu chính của bạn với tư cách là một kỹ sư là giải quyết vấn đề một cách đáng tin cậy. Người dùng có lẽ không quan tâm bạn đã tạo ra một agent hào nhoáng thế nào. Điều họ thực sự muốn chỉ là một sản phẩm hoạt động ổn định 100% thời gian. Vì vậy, với tinh thần đó, khuyến nghị chung là luôn tập trung triển khai workflow bất cứ khi nào có thể và chỉ dùng đến agent khi thực sự cần thiết.
