# 5.1 — Giới thiệu về tool use

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276756
- **Bản tiếng Anh gốc:** [`01-introducing-tool-use.en.md`](./01-introducing-tool-use.en.md)

---

Các tool cho phép Claude truy cập thông tin từ thế giới bên ngoài, giúp giải quyết một trong những hạn chế cốt lõi của nó. Mặc định, Claude chỉ có thể tiếp cận lượng thông tin mà nó đã được huấn luyện trước đó, đồng nghĩa với việc nó không thể cung cấp các thông tin thời sự như thời tiết hôm nay hay tin tức mới nhất.

Khi người dùng hỏi "Thời tiết ở San Francisco, California thế nào?", Claude thường sẽ trả lời là "Tôi xin lỗi, nhưng tôi không có quyền truy cập vào thông tin thời tiết cập nhật." Các tool khắc phục vấn đề này bằng cách tạo ra cầu nối giữa Claude và các nguồn dữ liệu bên ngoài.

## Cách thức hoạt động của Tool Use

Quy trình tool use tuân theo một luồng xử lý cụ thể gồm nhiều lượt trao đổi qua lại giữa server của bạn và Claude:

- Yêu cầu ban đầu (Initial Request): Bạn gửi cho Claude một câu hỏi kèm theo hướng dẫn về cách lấy thêm dữ liệu

- Yêu cầu dùng tool (Tool Request): Claude phân tích câu hỏi và yêu cầu dữ liệu bên ngoài cụ thể mà nó cần

- Truy xuất dữ liệu (Data Retrieval): Server của bạn chạy mã để lấy thông tin được yêu cầu

- Phản hồi cuối cùng (Final Response): Claude sử dụng dữ liệu bên ngoài đó để đưa ra câu trả lời đầy đủ và chính xác hơn

## Ví dụ thực tế về thời tiết

Dưới đây là cách luồng tool use hoạt động đối với một truy vấn thời tiết:

Khi người dùng hỏi về thời tiết, bạn đính kèm thông tin chi tiết về cách truy xuất dữ liệu thời tiết hiện tại vào yêu cầu ban đầu gửi cho Claude. Claude nhận ra rằng nó cần thông tin thời tiết hiện tại và yêu cầu server của bạn lấy dữ liệu đó. Server của bạn gọi một API thời tiết, lấy dữ liệu trực tiếp và gửi lại cho Claude. Cuối cùng, Claude kết hợp câu hỏi ban đầu với dữ liệu thời tiết mới nhận được để đưa ra phản hồi chính xác và cập nhật.

## Những thách thức khi triển khai

Tool use đôi khi có thể gây bối rối vì có sự lệch pha giữa luồng logic và cách bạn thực sự viết code. Quá trình triển khai không diễn ra theo đúng thứ tự của các bước về mặt khái niệm:

Trên thực tế, bạn thường cần phải:

- Viết hàm tool trước

- Tạo đặc tả JSON schema

- Xử lý các phần ToolUse và ToolResult

- Đính kèm schema vào yêu cầu của bạn

Việc nhảy qua lại giữa các phần khác nhau trong quá trình triển khai chính là lý do khiến tool use ban đầu có vẻ phức tạp. Điểm mấu chốt là hiểu rằng mỗi bước trong luồng logic đều đòi hỏi những thành phần code cụ thể mà bạn sẽ xây dựng theo một thứ tự khác với thứ tự thực thi của chúng.

Trong các video tiếp theo, chúng ta sẽ triển khai tool use từng bước một, đồng thời thường xuyên đối chiếu lại sơ đồ luồng này để nắm rõ mình đang xây dựng phần nào.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong học phần này, chúng ta sẽ thảo luận về tool use. Các tool cho phép Claude truy cập thông tin từ thế giới bên ngoài. Việc hiểu về tool use có thể hơi thử thách một chút, nên trong video này tôi sẽ giới thiệu thật nhẹ nhàng để bạn dễ tiếp cận. Chúng ta sẽ đi qua toàn bộ luồng hoạt động của tool use và hiểu rõ bản chất của nó. Trước tiên, tôi muốn bắt đầu bằng một ví dụ cho thấy đôi khi Claude có thể chạm đến giới hạn của mình như thế nào. Hãy nhớ rằng, mặc định Claude chỉ có quyền truy cập vào những thông tin mà nó thực sự đã được huấn luyện. Vì vậy, nhìn chung nó không có thông tin về các sự kiện thời sự mới diễn ra gần đây. Ví dụ, nếu một người dùng sử dụng chatbot của chúng ta và hỏi một câu như "Thời tiết ở San Francisco, California ngay lúc này thế nào?" rồi gửi câu hỏi đó tới Claude, có thể chúng ta sẽ nhận lại phản hồi kiểu như "Tôi xin lỗi, nhưng tôi không có quyền truy cập vào thông tin thời tiết cập nhật như vậy." Để khắc phục điều này và mang lại câu trả lời tốt hơn cho người dùng, chúng ta có thể sử dụng các tool.

**[00:53]** Hãy để tôi cho bạn xem một sơ đồ phân tích về tool bằng những thuật ngữ cực kỳ đơn giản. Sau đó tôi sẽ cho bạn xem thêm một sơ đồ khác minh họa cách chúng ta giải quyết bài toán thời tiết cụ thể này. Được rồi, đây là toàn bộ luồng mà cuối cùng chúng ta sẽ triển khai khi bắt đầu sử dụng tool. Chúng ta sẽ gửi một yêu cầu ban đầu tới Claude. Chúng ta sẽ đặt một câu hỏi hoặc có thể giao cho Claude một tác vụ. Kèm theo đó, chúng ta sẽ đưa vào các hướng dẫn về cách Claude có thể lấy thêm dữ liệu từ thế giới bên ngoài. Sau đó, Claude sẽ xem xét câu hỏi hoặc tác vụ được giao, và có thể quyết định rằng nó cần yêu cầu thêm một số dữ liệu bổ sung. Vì vậy, nó sẽ gửi lại cho chúng ta một phản hồi yêu cầu thêm dữ liệu và cung cấp thông tin chi tiết về chính xác những gì nó cần.

**[01:35]** Tiếp theo, trên server của mình, chúng ta sẽ chạy một đoạn code nhỏ để đi lấy thông tin mà Claude đã yêu cầu, rồi phản hồi lại bằng dữ liệu đó trong một yêu cầu tiếp theo gửi về cho Claude. Lúc này, về mặt lý thuyết, Claude đã có đủ mọi thông tin cần thiết để trả lời chúng ta. Vì vậy, nó sẽ tạo ra một phản hồi cuối cùng được bổ sung và cải thiện nhờ dữ liệu thêm đó. Bây giờ, tôi sẽ cho bạn xem chính xác cùng một luồng đó, nhưng tôi sẽ tùy chỉnh từng bước nhỏ cho kịch bản người dùng hỏi về thời tiết hiện tại ở một địa điểm cụ thể. Quá trình sẽ diễn ra như sau: chúng ta gửi một truy vấn ban đầu tới Claude, trong đó bao gồm một prompt nơi người dùng hỏi về thời tiết. Và bên trong yêu cầu ban đầu đó, chúng ta sẽ đính kèm chi tiết về cách cụ thể để truy xuất dữ liệu thời tiết hiện tại.

**[02:19]** Claude sẽ xem xét prompt đó và quyết định: "À, để trả lời câu hỏi này, mình cần lấy một ít dữ liệu thời tiết hiện tại." Nó gửi một phản hồi lại cho chúng ta, và khi đó chúng ta sẽ chạy một đoạn code để gọi tới một API thời tiết bên thứ ba nào đó và lấy thông tin trực tiếp về thời tiết hiện tại cho một địa điểm cụ thể. Khi đã có các chi tiết đó từ API bên ngoài, chúng ta sẽ gửi một yêu cầu tiếp theo tới Claude kèm theo dữ liệu thời tiết hiện tại này. Và bây giờ Claude đã có mọi thông tin nó cần: nó có prompt ban đầu cùng với dữ liệu thời tiết mới nhất, nên có thể tạo ra phản hồi cuối cùng và gửi lại cho chúng ta. Nếu toàn bộ quy trình này trông có vẻ thật đơn giản thì quá tuyệt vời. Còn nếu nó có vẻ hơi rối rắm một chút thì cũng hoàn toàn bình thường thôi.

**[03:02]** Như tôi đã đề cập trước đó, việc hiểu về tool use có thể hơi khó khăn một chút. Và tôi nghĩ một trong những lý do là có sự lệch pha rất lớn giữa thứ tự thực tế mà mọi thứ diễn ra — giống như sơ đồ bạn thấy ngay tại đây — với đoạn code thực tế mà chúng ta viết để triển khai quy trình này. Bạn thấy đấy, mỗi bước khác nhau này đều cần được triển khai bằng những đoạn code cụ thể do chính bạn và tôi viết ra. Và hóa ra cách chúng ta thường tổ chức code trong các dự án thực tế lại không khớp hoàn toàn với luồng này. Thế nên chúng ta thường phải nhảy qua nhảy lại khắp nơi. Rất nhiều khi ta bắt đầu bằng việc viết một hàm tool trước, rồi chuyển sang viết đặc tả JSON schema, sau đó mới xử lý phần tool use thực tế trong tool result, rồi lại quay ngược lại để đảm bảo mình đã đính kèm đặc tả JSON schema ban đầu vào yêu cầu.

**[03:48]** Vì vậy, chúng ta rất thường xuyên phải nhảy cóc qua lại khi triển khai những thứ này, và đó chính là lý do lớn khiến mọi thứ trở nên phức tạp. Do đó, trong các video sắp tới, khi chúng ta bắt đầu tự tay triển khai tool use trong một Jupyter notebook, tôi sẽ cố gắng quay lại đối chiếu với sơ đồ này thường xuyên nhất có thể để đảm bảo bạn thấy thật rõ ràng mình đang triển khai mảnh ghép nào trong bức tranh tổng thể. Rồi, với tinh thần đó, hãy cùng quay lại ở video tiếp theo và bắt đầu triển khai pipeline tool use của riêng chúng ta nhé.
