# 11.7 — Workflow so với Agent

- **Khóa học:** Claude trên Google Cloud · **Chương 11:** Agent và workflow
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289245
- **Bản tiếng Anh gốc:** [`07-workflows-vs-agents.en.md`](./07-workflows-vs-agents.en.md)

---

Khi xây dựng các ứng dụng tích hợp AI, bạn sẽ cần lựa chọn giữa hai mô hình kiến trúc chính: workflow (luồng xử lý định sẵn) và agent (tác tử tự chủ). Mỗi mô hình đều có những ưu điểm và đánh đổi riêng, phù hợp với những kịch bản khác nhau.

## Workflows

Workflow là một chuỗi các lời gọi đến Claude được định nghĩa trước, thiết kế để giải quyết một vấn đề hoặc một tập hợp vấn đề đã xác định rõ. Hãy hình dung chúng giống như một công thức nấu ăn — bạn biết chính xác mình cần những nguyên liệu nào và phải thực hiện theo những bước nào.

Bạn nên sử dụng workflow khi có thể hình dung trước luồng các bước xử lý. Điểm mấu chốt là chia nhỏ một tác vụ lớn thành các tác vụ con nhỏ hơn và cụ thể hơn nhiều.

### Lợi ích của Workflows

- Claude có thể tập trung vào từng tác vụ con tại một thời điểm, thường mang lại độ chính xác cao hơn

- Dễ đánh giá và kiểm thử hơn nhiều vì bạn nắm rõ từng bước cụ thể

- Quá trình thực thi có tính dự đoán cao và đáng tin cậy hơn

### Hạn chế của Workflows

- Kém linh hoạt hơn nhiều — chỉ chuyên dùng để giải quyết các loại tác vụ cụ thể

- Trải nghiệm người dùng nhìn chung bị gò bó hơn — bạn cần biết chính xác các đầu vào cho luồng xử lý

## Agents

Với agent, Claude được cung cấp một tập hợp các công cụ cơ bản và chúng ta kỳ vọng nó tự lập kế hoạch sử dụng những công cụ đó để hoàn thành tác vụ. Thay vì đi theo một lộ trình định sẵn, Claude sẽ chủ động tìm ra cách xử lý các thách thức một cách linh hoạt.

### Lợi ích của Agents

- Mang lại trải nghiệm người dùng linh hoạt hơn

- Khả năng hoàn thành tác vụ linh hoạt hơn nhiều — Claude có thể kết hợp các tool theo những cách mới mẻ để xử lý đa dạng tác vụ

- Có thể tự tạo dữ liệu đầu vào dựa trên truy vấn của người dùng và chủ động hỏi thêm thông tin khi cần

### Hạn chế của Agents

- Tỷ lệ hoàn thành tác vụ thành công thấp hơn so với workflow

- Khó gắn công cụ theo dõi (instrument), kiểm thử và đánh giá hơn vì bạn thường không biết trước agent sẽ thực thi chuỗi bước nào

## Lựa chọn hướng tiếp cận phù hợp

Mặc dù agent rất thú vị dưới góc độ kỹ thuật, hãy nhớ rằng mục tiêu hàng đầu của bạn với tư cách một kỹ sư là giải quyết vấn đề một cách đáng tin cậy. Người dùng có lẽ không quan tâm việc bạn đã xây dựng một agent cầu kỳ ra sao — họ chỉ muốn một sản phẩm hoạt động ổn định 100% thời gian.

Khuyến nghị chung là luôn ưu tiên triển khai workflow bất cứ khi nào có thể, và chỉ dùng đến agent khi thực sự cần thiết. Workflow mang lại tính dự đoán được và độ tin cậy mà hầu hết các ứng dụng production đều cần, trong khi agent cung cấp sự linh hoạt cho những kịch bản mà lộ trình giải quyết chính xác không thể xác định trước.

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng tổng kết bằng cách so sánh và đối chiếu một số khía cạnh khác nhau giữa workflow và agent. Trước hết, hãy nhớ rằng workflow là một chuỗi các lệnh gọi đến Claude được định nghĩa trước. Chúng ta thường dùng workflow khi đã nắm khá rõ trình tự các bước chính xác cần thiết để hoàn thành một tác vụ. Ngược lại, với agent, chúng ta không biết trước chính xác tác vụ nào sẽ được giao, nên thay vào đó ta cung cấp một tập tool cơ bản vững chắc và kỳ vọng Claude tự kết hợp các tool này lại để hoàn thành tác vụ được giao. Có thể bạn đã nhận ra một điểm chung của workflow là chúng ta lấy một tác vụ lớn rồi chia thành nhiều tác vụ nhỏ hơn rất nhiều. Mỗi tác vụ nhỏ này đều mang tính chuyên biệt cao hơn hẳn, cho phép Claude tập trung vào từng phần việc một tại mỗi thời điểm. Sự tập trung cao hơn này nhìn chung giúp đạt độ chính xác cao hơn khi hoàn thành tác vụ so với agent.

**[00:46]** Vì biết trước chính xác chuỗi các bước mà một workflow thực thi, việc kiểm thử và đánh giá chúng cũng dễ dàng hơn nhiều. Với agent, chúng ta không bị bó buộc vào một chuỗi bước cố định cứng nhắc. Thay vào đó, Claude có thể tự tìm cách xử lý sáng tạo cho nhiều loại thử thách khác nhau. Đi cùng với sự linh hoạt này là trải nghiệm người dùng cũng linh hoạt hơn. Trong khi workflow kỳ vọng nhận được một tập đầu vào hết sức cụ thể, agent có thể tự tạo đầu vào riêng dựa trên truy vấn nhận được từ người dùng, và agent cũng có thể hỏi thêm thông tin từ người dùng khi cần thiết. Nhược điểm của agent là nhìn chung tỷ lệ hoàn thành tác vụ thành công thấp hơn so với workflow vì chúng ta đang giao phó quá nhiều phần việc cho Claude. Bên cạnh đó, chúng cũng khó kiểm thử và đánh giá hơn, do chúng ta thường không biết trước agent sẽ thực hiện chuỗi bước nào để hoàn thành một tác vụ cụ thể.

**[01:35]** Sau cùng thì agent thực sự rất thú vị, nhưng hãy nhớ rằng, mục tiêu hàng đầu của bạn với tư cách một kỹ sư là giải quyết vấn đề một cách đáng tin cậy. Người dùng có lẽ không quan tâm việc bạn đã tạo ra một agent hoành tráng thế nào. Họ thực sự chỉ muốn một sản phẩm được xây dựng để hoạt động ổn định 100% thời gian. Vì vậy, với tinh thần đó, khuyến nghị chung là luôn tập trung triển khai workflow bất cứ khi nào có thể và chỉ dùng đến agent khi thực sự cần thiết.
