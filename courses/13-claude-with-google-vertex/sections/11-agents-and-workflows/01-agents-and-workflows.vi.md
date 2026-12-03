# 11.1 — Agent và Workflow

- **Khóa học:** Claude trên Google Cloud · **Chương 11:** Agent và workflow
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289244
- **Bản tiếng Anh gốc:** [`01-agents-and-workflows.en.md`](./01-agents-and-workflows.en.md)

---

Khi xây dựng ứng dụng với Claude, bạn sẽ thường gặp những tác vụ không thể hoàn thành chỉ trong một yêu cầu duy nhất. Đây chính là lúc workflow (luồng xử lý) và agent phát huy vai trò — chúng là các chiến lược để xử lý những quy trình phức tạp gồm nhiều bước.

Thực tế, bạn đã sử dụng các khái niệm này xuyên suốt khóa học. Bạn còn nhớ lúc chúng ta dùng các tool và để Claude tự tìm cách hoàn thành tác vụ không? Đó chính là một agent đang hoạt động.

## Lựa chọn giữa Workflow và Agent

Quyết định này phụ thuộc vào mức độ hiểu rõ tác vụ của bạn:

- Dùng workflow khi bạn có thể hình dung chính xác luồng xử lý hoặc các bước mà Claude cần thực hiện để giải quyết vấn đề, hoặc khi UX của ứng dụng giới hạn người dùng trong một tập hợp tác vụ cố định

- Dùng agent khi bạn chưa chắc chắn chính xác tác vụ hoặc các tham số của tác vụ mà bạn sẽ giao cho Claude

Workflow là chuỗi các lệnh gọi đến Claude nhằm giải quyết một bài toán cụ thể thông qua một trình tự các bước được xác định trước. Ngược lại, agent cung cấp cho Claude một mục tiêu cùng tập hợp các tool, và kỳ vọng Claude tự tìm cách hoàn thành mục tiêu đó bằng những tool được cấp.

## Ví dụ thực tế về Workflow

Hãy cùng xem một ví dụ thực tế: xây dựng ứng dụng "Image to CAD". Người dùng kéo và thả hình ảnh một chi tiết kim loại vào ứng dụng, và ứng dụng sẽ tạo ra một file STEP (một tiêu chuẩn công nghiệp dành cho mô hình 3D).

Dưới đây là cách chúng ta có thể chia bài toán này thành các bước trong workflow:

- Đưa hình ảnh vào Claude và yêu cầu mô tả chi tiết vật thể

- Dựa trên phần mô tả đó, yêu cầu Claude sử dụng thư viện CadQuery để dựng mô hình vật thể

- Tạo ảnh kết xuất (rendering) của mô hình 3D

- Yêu cầu Claude chấm điểm ảnh kết xuất đó bằng cách đối chiếu với ảnh gốc. Nếu có vấn đề, hãy sửa lại và lặp lại quy trình

Đây là một kịch bản workflow lý tưởng vì chúng ta đã nắm khá rõ chính xác cần phải làm gì khi người dùng cung cấp một file ảnh, và ta có thể dễ dàng lập trình toàn bộ quy trình này thành một chuỗi các bước định sẵn.

## Mẫu thiết kế Evaluator-Optimizer

Ví dụ CAD này minh họa một mẫu workflow phổ biến gọi là evaluator-optimizer (đánh giá - tối ưu):

- Producer (Bên tạo): Nhận đầu vào và tạo ra đầu ra (Claude sử dụng CadQuery để dựng mô hình và kết xuất ảnh)

- Grader (Bên chấm điểm): Đánh giá đầu ra dựa trên các tiêu chí

- Feedback loop (Vòng lặp phản hồi): Nếu bên chấm điểm từ chối đầu ra, phản hồi sẽ được gửi lại cho bên tạo để cải thiện

- Acceptance (Chấp nhận): Chu trình này tiếp tục lặp lại cho đến khi bên chấm điểm chấp nhận đầu ra

## Vì sao nên tìm hiểu các Workflow Pattern?

Việc nhận diện các workflow khác nhau sẽ cung cấp cho bạn bộ công thức có thể tái sử dụng để triển khai các tính năng của riêng mình. Evaluator-optimizer là một workflow pattern đã hoạt động rất hiệu quả đối với nhiều kỹ sư khác — bạn hãy cân nhắc áp dụng nó trong các ứng dụng của mình!

Hãy nhớ rằng các workflow không tự chạy được mà bạn vẫn cần trực tiếp viết code triển khai. Tuy nhiên, việc có sẵn những pattern đã được kiểm chứng làm điểm khởi đầu sẽ giúp bạn tiết kiệm đáng kể thời gian và tránh được những lỗi phổ biến mà người khác đã giải quyết trước đó.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong mô-đun này, chúng ta sẽ tập trung vào workflow và agent. Hãy đi thẳng vào tìm hiểu xem chúng là gì nhé. Workflow và agent là những chiến lược chúng ta dùng để xử lý các tác vụ của người dùng mà Claude không thể hoàn thành chỉ trong một request duy nhất. Tin hay không thì tùy, nhưng bạn thực sự đã tạo ra các workflow và agent trong suốt khóa học này rồi đấy. Ví dụ, khi học về tool, chúng ta đã đưa các tác vụ cho Claude và để Claude tự tìm cách hoàn thành chúng bằng một số tool được cung cấp. Đó chính là một ví dụ về agent. Dưới đây là quy tắc chung mà chúng ta sử dụng mỗi khi cần quyết định nên tạo workflow hay agent. Nếu chúng ta hình dung rất rõ về tác vụ cần hoàn thành và biết chính xác chuỗi các bước thực hiện nó, ta sẽ dùng workflow. Ngược lại, nếu ta không thật sự chắc chắn về chi tiết của tác vụ mà Claude cần giải quyết, ta sẽ dùng agent. Trong video này và vài video tiếp theo, chúng ta sẽ tập trung 100% vào workflow. Tôi sẽ giới thiệu cho bạn một vài ví dụ về workflow, và hãy cùng xem ví dụ đầu tiên ngay bây giờ. Hãy tưởng tượng chúng ta đang xây dựng một ứng dụng web nhỏ.

**[00:58]** Mục tiêu của ứng dụng này là cho phép người dùng kéo và thả hình ảnh của một chi tiết kim loại bất kỳ lên màn hình. Sau đó, chúng ta sẽ lấy hình ảnh đó và bằng cách nào đó dựng thành một mô hình 3D từ nó. Tiếp theo, ta sẽ trả về cho người dùng thứ gọi là file STEP. Nếu bạn chưa quen với file STEP thì cũng đừng lo, file STEP đơn giản chỉ là một định dạng tiêu chuẩn trong ngành dùng để trao đổi hoặc chia sẻ các mô hình 3D. Vậy về cơ bản, chúng ta đang tạo ra một mô hình 3D từ một bức ảnh. Ngay cả khi bạn chưa rành về dựng hình 3D, chỉ cần được hỗ trợ một chút và dành thêm ít thời gian, tôi tin là bạn vẫn có thể tìm ra cách xây dựng ứng dụng này. Dưới đây là cách chúng ta có thể thực hiện. Ta có thể lấy hình ảnh mà người dùng đã tải lên, đưa vào Claude và yêu cầu Claude mô tả thật chi tiết vật thể này. Sau đó, ta có thể lấy phần mô tả đó, đưa lại vào Claude trong một lượt gọi riêng, và yêu cầu Claude sử dụng một thư viện Python tên là CadQuery để dựng mô hình cho vật thể. CadQuery là một thư viện Python cho phép bạn tạo mô hình khối đặc 3D, và bạn có thể xuất ra file STEP từ quy trình đó. Tuy nhiên, hoàn toàn có khả năng Claude sẽ chưa thể dựng mô hình chính xác hoàn toàn ngay trong lần đầu tiên. Vì vậy, sau khi tạo xong mô hình ban đầu này, chúng ta có thể sẽ muốn bổ sung thêm một chút kiểm tra lỗi

**[02:02]** trong đó chúng ta tạo ra một bản render dưới dạng hình ảnh thông thường, rồi đưa hình ảnh đó ngược lại vào Claude và hỏi xem hình ảnh này thể hiện hình ảnh gốc mà người dùng đã tải lên tốt đến mức nào. Và nếu Claude đánh giá rằng có những vấn đề lớn trong bản render của chúng ta, ta có thể quay lại bước thứ hai và yêu cầu Claude thử dựng lại chi tiết đó. Sau đó, ta có thể lặp đi lặp lại quy trình này cho đến khi hy vọng cuối cùng sẽ thu được một mô hình khá chính xác của chi tiết gốc. Điều quan trọng cần hiểu ở đây là đây là một luồng gồm toàn bộ các bước mà chúng ta có thể hình dung trước được. Chúng ta có thể ngồi xuống và thiết kế toàn bộ quy trình này, và dễ dàng viết code để triển khai nó. Thực tế là trước đây tôi đã từng triển khai một thứ gần như y hệt thế này. Bởi vì chúng ta có thể liệt kê rõ ràng và chi tiết toàn bộ các bước này từ trước, nên chúng ta gọi đây là một workflow. Hãy nhớ rằng, chúng ta định nghĩa workflow là một chuỗi các lời gọi đến Claude nhằm giải quyết một vấn đề rất cụ thể, trong đó ta biết chính xác các bước cần thực hiện là gì ngay từ đầu. Workflow dựng mô hình mà tôi vừa mô tả là một ví dụ về thứ chúng ta gọi là evaluator-optimizer. Ý tưởng đằng sau workflow này là chúng ta

**[03:07]** đưa một số dữ liệu đầu vào vào thứ gọi là producer (bộ tạo). Trong trường hợp của chúng ta, producer là Claude sử dụng thư viện CadQuery để dựng mô hình chi tiết rồi tạo ra một bản render từ đó. Đầu ra này, tức bản render, được đưa vào thứ gọi là grader (bộ chấm điểm). Grader sẽ xem xét đầu ra và quyết định xem nó có đáp ứng một số tiêu chí hay không. Nếu có, workflow kết thúc. Ngược lại, nếu đầu ra không đáp ứng tiêu chí, phản hồi sẽ được gửi lại cho producer để có cơ hội cải thiện đầu ra theo một cách nào đó. Chu trình này sẽ tiếp tục lặp lại cho đến khi cuối cùng grader chấp nhận đầu ra. Đến đây, có lẽ bạn đã có hình dung tương đối rõ về evaluator-optimizer này rồi. Nhưng có thể bạn vẫn đang tự hỏi: được rồi, vậy thực chất những workflow này có tác dụng gì? Có một điều tôi muốn làm rõ nhanh ở đây. Bản thân việc nhận diện các workflow không tự động giải quyết điều gì cho chúng ta cả. Ta vẫn phải tự viết code thực tế để triển khai chúng. Lý do duy nhất chúng ta thảo luận về workflow, và lý do bạn sẽ thấy workflow là một chủ đề được bàn luận rất phổ biến, là vì nhiều kỹ sư khác đã triển khai workflow theo đúng những mẫu này và đạt được rất nhiều thành công. Vì vậy,

**[04:11]** lý do tôi giới thiệu cho bạn những workflow khác nhau này là để bạn có thể áp dụng chính các mẫu đó vào dự án của riêng mình và hy vọng đạt được thành công với chúng, bởi vì chúng đã hoạt động rất hiệu quả đối với các kỹ sư khác.
