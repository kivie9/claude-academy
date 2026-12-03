# 9.9 — Những phẩm chất của agent

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276808
- **Bản tiếng Anh gốc:** [`09-qualities-of-agents.en.md`](./09-qualities-of-agents.en.md)

---

Sau khi tìm hiểu Claude Code và Computer Use, chúng ta có thể nhận diện những mô thức cốt lõi lý giải điều gì tạo nên thành công cho các agent. Cả hai công cụ đều thể hiện một phương pháp giải quyết vấn đề có hệ thống, dựa trên việc sử dụng tool tập trung, nhận thức về môi trường và thực thi lặp đi lặp lại.

## Cách agent hoạt động trong thực tế

Khi được yêu cầu thêm một bài test cho một trường hợp biên cụ thể, Claude đã tuân theo một mô thức sử dụng tool rất rõ ràng. Agent thực hiện bốn tool call riêng biệt: hai lần để đọc các file hiện có, một lần để cập nhật file và một lần để chạy test. Sự phân bổ này cho thấy một điều quan trọng về hành vi của agent.

Ba trong số các lệnh gọi đó thuần túy nhằm thu thập thông tin từ môi trường — hiểu rõ codebase hiện tại trước khi thực hiện thay đổi. Chỉ có duy nhất một lệnh gọi thực sự tác động làm thay đổi môi trường. Mô thức "quan sát trước, hành động sau" này xuất hiện nhất quán ở cả Claude Code lẫn Computer Use.

Computer Use cũng áp dụng cách tiếp cận tương tự khi kiểm thử các ứng dụng web. Mỗi tool call trả về một ảnh chụp màn hình, cung cấp cho Claude phản hồi trực quan tức thì về trạng thái hiện tại của giao diện. Vòng lặp phản hồi liên tục này cho phép agent hiểu chuyện gì đang xảy ra và điều chỉnh các hành động tiếp theo cho phù hợp.

## So sánh các cách tiếp cận của agent

Cả Claude Code và Computer Use đều chia sẻ một số đặc điểm nền tảng giúp chúng hoạt động hiệu quả:

- Thực thi dựa trên tool: Cả hai hệ thống đều sử dụng tool một cách sâu rộng và chạy chúng trong các vòng lặp cho đến khi đạt tiêu chí thành công hoặc gặp lỗi

- Ngữ cảnh từ môi trường: Thay vì dựa vào các prompt chi tiết hay quy trình RAG, chúng thu thập ngữ cảnh trực tiếp thông qua tương tác với tool

- Bộ tool tập trung: Mỗi agent sở hữu một tập hợp nhỏ các tool được định nghĩa chặt chẽ với mục đích rõ ràng

- Tác vụ giá trị cao, rủi ro thấp: Cả hai đều xử lý những bài toán phức tạp mà sai sót vẫn nằm trong tầm kiểm soát

- Chi phí sai sót thấp: Computer Use có chi phí sai sót rất thấp, trong khi chi phí của Claude Code cũng thấp nhưng không phải là không đáng kể

## Những phẩm chất cốt lõi của một agent hiệu quả

Dựa trên những quan sát này, các agent thành công đều có chung bốn phẩm chất thiết yếu:

### Bộ tool tập trung vận hành trong vòng lặp

Agent hoạt động hiệu quả nhất với một số lượng nhỏ các tool đơn giản và được định nghĩa rõ ràng. Chúng liên tục thực thi các tool này cho đến khi chạm giới hạn số lần lặp, gặp lỗi hoặc đáp ứng tiêu chí thành công. Cách tiếp cận lặp đi lặp lại này cho phép điều chỉnh hướng đi và tinh chỉnh kết quả.

### Ngữ cảnh là tất cả

Claude không có sẵn bất kỳ hiểu biết nào về môi trường cụ thể của bạn. Nó cần các tool để đọc và nắm bắt trạng thái hiện tại của hệ thống mà nó đang làm việc cùng. Chất lượng thu thập ngữ cảnh tác động trực tiếp đến hiệu suất của agent.

### Tác vụ giá trị cao với chi phí sai sót thấp

Agent phát huy thế mạnh vượt trội ở những công việc phức tạp, đòi hỏi nhiều tri thức chuyên môn nhưng sai sót không gây thiệt hại lớn. Viết code là một ví dụ điển hình — công việc này đòi hỏi chuyên môn cao, nhưng lỗi sai có thể được phát hiện và khắc phục mà không dẫn đến hậu quả thảm khốc. Tránh sử dụng agent cho các quyết định mang tính sống còn, nơi sai sót có thể gây ra tác động nghiêm trọng về kinh tế hoặc an toàn.

### Đánh giá liên tục

Cách đáng tin cậy duy nhất để xây dựng các agent hiệu quả là thông qua kiểm thử nghiêm ngặt. Hãy thiết lập các tiêu chí đánh giá và liên tục kiểm tra hiệu suất của agent trên các kịch bản thực tế. Vòng lặp phản hồi này là yếu tố thiết yếu để phát hiện điểm yếu và nâng cao độ tin cậy.

Hiểu rõ những mô thức này sẽ lý giải vì sao Claude Code và Computer Use hoạt động hiệu quả đến vậy — chúng được thiết kế xoay quanh chính những nguyên tắc nền tảng của kiến trúc agent hiệu quả. Khi tự xây dựng agent của riêng mình, bạn hãy ghi nhớ những phẩm chất này để tạo ra các hệ thống vừa mạnh mẽ vừa đáng tin cậy.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta vừa cùng xem qua hai công cụ dạng agent do Anthropic phát triển. Bây giờ, hãy dành chút thời gian nhìn lại cách chúng hoạt động và vận dụng kiến thức đó để hiểu sâu hơn bản chất của agent. Đầu tiên, tôi muốn xem xét lại Claude Code. Tôi đã quay lại dự án nhỏ của chúng ta và giao thêm một nhiệm vụ cho Claude: yêu cầu nó viết ra một số tác vụ cho một trường hợp biên cụ thể. Sau đó, Claude đã sử dụng hàng loạt tool để hoàn thành yêu cầu này, và tôi đã hiển thị toàn bộ nhật ký thao tác trên màn hình. Trong số các tool call đó, có hai lần dùng để đọc các file hiện có trong dự án, một lần dùng để ghi vào file và một lần dùng để chạy test. Bây giờ, hãy cùng phân tích kỹ từng tool call này và mục đích thực sự đằng sau chúng.

**[00:37]** Nói cách khác, tại sao Claude lại quyết định dùng từng tool như vậy? Thực chất, ba trong số bốn tool call đó đều nhằm thu thập thông tin về môi trường. Ở đây, khái niệm môi trường chính là codebase mà Claude đang thao tác trên đó. Lệnh gọi duy nhất còn lại nhằm thay đổi môi trường theo một cách nào đó. Chúng ta cũng thấy mô thức tương tự ở Computer Use. Khi tôi yêu cầu Claude kiểm thử component mentioner đó, Claude đã thực hiện nhiều tool call khác nhau. Để bạn dễ hình dung, các tool của Computer Use sẽ tự động trả về ảnh chụp màn hình. Nhờ vậy, mỗi khi Claude thử gõ phím hay di chuyển chuột, nó sẽ nhận được ngay phản hồi trực quan về môi trường.

**[01:13]** Vì vậy, khi quan sát cách dùng tool của Claude Code và Computer Use, chúng ta nhanh chóng nhận ra một mô thức chung. Cả hai đều sử dụng các tool và phần lớn các tool này tập trung vào việc cung cấp hoặc đưa thông tin vào cho Claude. Hãy cùng tóm tắt một phần cách sử dụng tool này trong một bảng so sánh để hiểu rõ hơn bản chất của agent và những yếu tố thực sự tạo nên một agent thành công. Ở cả Claude Code và Computer Use, chúng ta sẽ thấy chúng chia sẻ rất nhiều điểm chung về cách hoạt động, cách vận hành và cách thu thập thông tin cho Claude. Cả hai đều sử dụng tool rất nhiều và chạy các tool đó trong một vòng lặp cho đến khi đạt được mục tiêu hoặc gặp phải một lỗi không thể khắc phục.

**[01:54]** Cả hai đều dựa vào các tool call làm nguồn thông tin chính về môi trường, thay vì phụ thuộc vào một quy trình RAG nào đó, hay phụ thuộc vào việc lập trình viên phải viết một prompt siêu chi tiết, hoặc người dùng phải soạn hướng dẫn dài dòng. Cả hai đều được cấp một tập hợp tool rất nhỏ và rất tập trung, trong đó mỗi tool có một mục đích hết sức rõ ràng. Cuối cùng, cả hai đều được thiết kế để giải quyết các bài toán giá trị cao, nơi thất bại không gây tốn kém nhiều chi phí. Nói cách khác, Claude đang viết code — vốn là một công việc mang lại giá trị rất cao. Để viết được code hiệu quả đòi hỏi lượng lớn kiến thức và kinh nghiệm. Đồng thời, nếu Claude mắc lỗi trong đoạn code nó tạo ra, lỗi đó không nhất thiết gây ra tác động tức thời hay cố hữu về mặt kinh tế hoặc an toàn.

**[02:37]** Hãy thử so sánh điều này với việc Claude, chẳng hạn, thực hiện một thiết kế phức tạp cho một cây cầu, nơi chỉ một sai sót nhỏ cũng có thể gây ra hậu quả an toàn rất lớn. Tóm lại, khi cân nhắc xây dựng một agent, có một vài khái niệm cốt lõi chúng ta cần ghi nhớ. Thứ nhất, agent là một mô hình ngôn ngữ có quyền truy cập vào một tập hợp các tool và được thực thi lặp đi lặp lại cho đến khi hoàn thành mục tiêu. Thứ hai, ngữ cảnh là vua. Claude hoàn toàn không có bất kỳ kiến thức nào về thế giới bên ngoài và phụ thuộc hoàn toàn vào bộ tool được cung cấp để kiểm tra môi trường. Thứ ba, chúng ta chỉ nên cân nhắc dùng agent cho những tác vụ mang lại giá trị cao, nơi sai sót hay thất bại sẽ không gây ra tác động lớn về kinh tế hay an toàn.

**[03:15]** Và cuối cùng, cách tốt nhất để đảm bảo bạn đang xây dựng một agent hiệu quả chính là eval — việc thiết lập các tiêu chí đánh giá và kiểm chứng agent dựa trên các tiêu chí đó là cách duy nhất để chắc chắn rằng bạn đang tạo ra một agent hiệu quả.
