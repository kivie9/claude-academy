# 11.1 — Agent và Workflow

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 11:** Agents và workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287796
- **Bản tiếng Anh gốc:** [`01-agents-and-workflows.en.md`](./01-agents-and-workflows.en.md)

---

Workflow và agent là các chiến lược giúp xử lý những tác vụ của người dùng mà Claude không thể hoàn thành chỉ trong một request duy nhất. Thực tế là bạn đã tạo ra cả hai trong suốt khóa học này — khi bạn sử dụng các tool và để Claude tự tìm cách hoàn thành tác vụ, đó chính là một agent.

## Khi nào nên dùng Workflow và khi nào nên dùng Agent

Quyết định này phụ thuộc vào mức độ hiểu rõ tác vụ của bạn:

- Dùng workflow khi bạn có thể hình dung chính xác luồng xử lý hoặc các bước mà Claude cần thực hiện để giải quyết vấn đề, hoặc khi UX của ứng dụng giới hạn người dùng trong một tập hợp tác vụ cố định

- Dùng agent khi bạn chưa chắc chắn chính xác tác vụ hoặc các tham số của tác vụ mà bạn sẽ giao cho Claude

Workflow là một chuỗi các lời gọi đến Claude nhằm giải quyết một vấn đề cụ thể thông qua các bước đã được xác định trước. Trong khi đó, agent cung cấp cho Claude một mục tiêu cùng một bộ tool, và kỳ vọng Claude sẽ tự tìm cách hoàn thành mục tiêu đó bằng các tool được cấp.

## Ví dụ: Workflow chuyển ảnh thành CAD

Hãy cùng xem một ví dụ workflow thực tế. Hãy tưởng tượng bạn đang xây dựng một ứng dụng web cho phép người dùng kéo và thả hình ảnh một chi tiết kim loại, và bạn sẽ tạo ra một file STEP (một chuẩn công nghiệp cho mô hình 3D) từ hình ảnh đó.

Vì chúng ta đã nắm khá rõ chính xác cần làm gì khi người dùng cung cấp một file ảnh, và có thể dễ dàng viết toàn bộ quy trình đó bằng code thành một chuỗi các bước định sẵn, đây là một trường hợp lý tưởng để dùng workflow.

Dưới đây là các bước chi tiết của workflow này:

- Đưa hình ảnh vào Claude, yêu cầu mô tả vật thể

- Dựa trên phần mô tả đó, yêu cầu Claude sử dụng thư viện CadQuery để dựng mô hình vật thể

- Tạo bản render (hình ảnh kết xuất)

- Yêu cầu Claude chấm điểm bản render bằng cách đối chiếu với ảnh gốc. Nếu có vấn đề, hãy sửa lại

## Mẫu thiết kế Evaluator-Optimizer

Workflow dựng mô hình này là một ví dụ về mẫu evaluator-optimizer (đánh giá - tối ưu). Cách hoạt động của mẫu này như sau:

- Producer (Bộ tạo): Nhận đầu vào và tạo ra đầu ra (Claude sử dụng CadQuery để dựng mô hình chi tiết và tạo bản render)

- Grader (Bộ chấm điểm): Đánh giá đầu ra dựa trên một số tiêu chí nhất định

- Feedback loop (Vòng phản hồi): Nếu grader không chấp nhận đầu ra, phản hồi sẽ được gửi ngược lại cho producer để cải thiện

- Iteration (Lặp lại): Chu trình này lặp lại cho đến khi grader chấp nhận đầu ra

## Tại sao nên tìm hiểu các mẫu Workflow

Mục tiêu của việc nhận diện các workflow khác nhau là cung cấp cho bạn một bộ công thức có thể tái sử dụng để triển khai các tính năng của riêng mình. Evaluator-Optimizer là một mẫu workflow đã hoạt động hiệu quả với nhiều kỹ sư khác — hãy cân nhắc áp dụng nó vào ứng dụng của bạn!

Hãy nhớ rằng, bản thân việc xác định các workflow không tự động làm gì cho chúng ta cả — ta vẫn phải viết code thực tế để triển khai chúng. Tuy nhiên, những mẫu này đã chứng minh được sự thành công với rất nhiều kỹ sư, vì vậy chúng rất đáng để bạn nắm vững và áp dụng cho các dự án của mình.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong mô-đun này, chúng ta sẽ tập trung vào workflow và agent. Hãy đi thẳng vào tìm hiểu xem chúng là gì nhé. Workflow và agent là những chiến lược chúng ta dùng để xử lý các tác vụ của người dùng mà Claude không thể hoàn thành chỉ trong một request duy nhất. Tin hay không thì tùy, nhưng bạn thực sự đã tạo ra các workflow và agent trong suốt khóa học này rồi đấy. Ví dụ, khi học về tool, chúng ta đã đưa các tác vụ cho Claude và để Claude tự tìm cách hoàn thành chúng bằng một số tool được cung cấp. Đó chính là một ví dụ về agent. Dưới đây là quy tắc chung mà chúng ta sử dụng mỗi khi cần quyết định nên tạo workflow hay agent. Nếu chúng ta hình dung rất rõ về tác vụ cần hoàn thành và biết chính xác chuỗi các bước thực hiện nó, ta sẽ dùng workflow. Ngược lại, nếu ta không thật sự chắc chắn về chi tiết của tác vụ mà Claude cần giải quyết, ta sẽ dùng agent. Trong video này và vài video tiếp theo, chúng ta sẽ tập trung 100% vào workflow. Tôi sẽ giới thiệu cho bạn một vài ví dụ về workflow, và hãy cùng xem ví dụ đầu tiên ngay bây giờ. Hãy tưởng tượng chúng ta đang xây dựng một ứng dụng web nhỏ.

**[00:58]** Mục tiêu của ứng dụng này là cho phép người dùng kéo và thả hình ảnh của một chi tiết kim loại lên màn hình. Sau đó, chúng ta sẽ lấy hình ảnh đó và bằng cách nào đó dựng thành một mô hình 3D, rồi trả về cho người dùng thứ gọi là file STEP. Nếu bạn chưa quen với file STEP thì cũng hoàn toàn bình thường thôi, file STEP chỉ đơn giản là một định dạng chuẩn công nghiệp để trao đổi hoặc chia sẻ các mô hình 3D. Vậy về cơ bản, chúng ta đang tạo ra một mô hình 3D từ một bức ảnh. Kể cả khi bạn không rành về dựng hình 3D, chỉ cần một chút hỗ trợ và một ít thời gian, tôi cá là bạn vẫn có thể nghĩ ra cách để triển khai ứng dụng này. Dưới đây là cách chúng ta có thể làm. Ta có thể lấy hình ảnh mà người dùng đã tải lên, đưa vào Claude và yêu cầu Claude mô tả vật thể này thật chi tiết. Sau đó, ta lấy phần mô tả đó, đưa lại vào Claude trong một lần gọi riêng, và yêu cầu Claude sử dụng một thư viện Python tên là CadQuery để dựng mô hình vật thể. CadQuery là một thư viện Python cho phép bạn dựng mô hình khối 3D và có thể xuất ra file STEP từ quy trình đó. Tất nhiên, rất có khả năng Claude sẽ không dựng chính xác hoàn toàn mô hình này ngay trong lần đầu tiên. Vì vậy, sau khi tạo ra mô hình ban đầu này, chúng ta có thể quyết định thêm vào một bước kiểm tra lỗi nhỏ,

**[02:02]** trong đó chúng ta tạo ra một bản render dưới dạng hình ảnh thông thường, rồi đưa hình ảnh đó ngược lại vào Claude và hỏi xem hình ảnh này thể hiện hình ảnh gốc mà người dùng đã tải lên tốt đến mức nào. Và nếu Claude đánh giá rằng có những vấn đề lớn trong bản render của chúng ta, ta có thể quay lại bước thứ hai và yêu cầu Claude thử dựng lại chi tiết đó. Sau đó, ta có thể lặp đi lặp lại quy trình này cho đến khi hy vọng cuối cùng sẽ thu được một mô hình khá chính xác của chi tiết gốc. Điều quan trọng cần hiểu ở đây là đây là một luồng gồm toàn bộ các bước mà chúng ta có thể hình dung trước được. Chúng ta có thể ngồi xuống và thiết kế toàn bộ quy trình này, và dễ dàng viết code để triển khai nó. Thực tế là trước đây tôi đã từng triển khai một thứ gần như y hệt thế này. Bởi vì chúng ta có thể liệt kê rõ ràng và chi tiết toàn bộ các bước này từ trước, nên chúng ta gọi đây là một workflow. Hãy nhớ rằng, chúng ta định nghĩa workflow là một chuỗi các lời gọi đến Claude nhằm giải quyết một vấn đề rất cụ thể, trong đó ta biết chính xác các bước cần thực hiện là gì ngay từ đầu. Workflow dựng mô hình mà tôi vừa mô tả là một ví dụ về thứ chúng ta gọi là evaluator-optimizer. Ý tưởng đằng sau workflow này là chúng ta

**[03:07]** đưa một số dữ liệu đầu vào vào thứ gọi là producer (bộ tạo). Trong trường hợp của chúng ta, producer là Claude sử dụng thư viện CadQuery để dựng mô hình chi tiết rồi tạo ra một bản render từ đó. Đầu ra này, tức bản render, được đưa vào thứ gọi là grader (bộ chấm điểm). Grader sẽ xem xét đầu ra và quyết định xem nó có đáp ứng một số tiêu chí hay không. Nếu có, workflow kết thúc. Ngược lại, nếu đầu ra không đáp ứng tiêu chí, phản hồi sẽ được gửi lại cho producer để có cơ hội cải thiện đầu ra theo một cách nào đó. Chu trình này sẽ tiếp tục lặp lại cho đến khi cuối cùng grader chấp nhận đầu ra. Đến đây, có lẽ bạn đã có hình dung tương đối rõ về evaluator-optimizer này rồi. Nhưng có thể bạn vẫn đang tự hỏi: được rồi, vậy thực chất những workflow này có tác dụng gì? Có một điều tôi muốn làm rõ nhanh ở đây. Bản thân việc nhận diện các workflow không tự động giải quyết điều gì cho chúng ta cả. Ta vẫn phải tự viết code thực tế để triển khai chúng. Lý do duy nhất chúng ta thảo luận về workflow, và lý do bạn sẽ thấy workflow là một chủ đề được bàn luận rất phổ biến, là vì nhiều kỹ sư khác đã triển khai workflow theo đúng những mẫu này và đạt được rất nhiều thành công. Vì vậy,

**[04:11]** lý do tôi giới thiệu cho bạn những workflow khác nhau này là để bạn có thể áp dụng chính các mẫu đó vào dự án của riêng mình và hy vọng đạt được thành công với chúng, bởi vì chúng đã hoạt động rất hiệu quả đối với các kỹ sư khác.
