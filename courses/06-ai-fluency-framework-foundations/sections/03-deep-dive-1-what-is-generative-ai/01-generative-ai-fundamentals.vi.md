# 3.1 — Nền tảng về AI tạo sinh

- **Khóa học:** AI Fluency: Khung năng lực & Nền tảng · **Chương 3:** Tìm hiểu chuyên sâu 1: AI tạo sinh (Generative AI) là gì?
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-framework-foundations/generative-ai-fundamentals
- **Bản tiếng Anh gốc:** [`01-generative-ai-fundamentals.en.md`](./01-generative-ai-fundamentals.en.md)

---

Nội dung bạn sẽ học

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Định nghĩa được AI tạo sinh (generative AI) và phân biệt nó với các loại AI khác

- Nhận biết các đặc điểm chính và nền tảng công nghệ của AI tạo sinh

## Nền tảng về AI tạo sinh

*(6 phút)*

[Nhúng: iframe](https://www.youtube.com/embed/RyvXxApfHkk?si=lzL8sFMuiOpj_K-r)

Video này giới thiệu khái niệm AI tạo sinh (generative AI), tập trung vào khả năng tạo ra nội dung mới thay vì chỉ phân tích những dữ liệu sẵn có. Chúng ta sẽ tìm hiểu cách các mô hình ngôn ngữ lớn (LLM) như Claude thực sự vận hành và hành trình công nghệ đã tạo nên chúng — từ những đột phá về thuật toán như kiến trúc transformer, đến các tập dữ liệu huấn luyện khổng lồ và năng lực tính toán mạnh mẽ. Chúng tôi cũng giải thích cách các hệ thống này học hỏi thông qua quá trình pre-training (tiền huấn luyện) và fine-tuning (tinh chỉnh), đồng thời thảo luận về các khái niệm như context window (cửa sổ ngữ cảnh) và các năng lực nổi trội (emergent capabilities).

#### Phản hồi

Trong quá trình học, chúng tôi rất mong nhận được chia sẻ từ bạn về cách bạn áp dụng các khái niệm trong khóa học vào cuộc sống, công việc hoặc lớp học, cũng như bất kỳ góp ý nào của bạn. [Chia sẻ phản hồi của bạn tại đây.](https://forms.gle/zURqLbVgdDqGhHZk9)

#### Lời cảm ơn và giấy phép

*Bản quyền 2025 thuộc về Rick Dakan, Joseph Feller và Anthropic. Phát hành theo giấy phép CC BY-NC-SA 4.0.* *Khóa học này dựa trên khung năng lực The AI Fluency Framework của Dakan và Feller.* *Được hỗ trợ một phần bởi Cơ quan Giáo dục Đại học Ireland (Higher Education Authority, Ireland), thông qua Diễn đàn Quốc gia về Nâng cao Chất lượng Giảng dạy và Học tập (National Forum for the Enhancement of Teaching and Learning).*

#### Tải xuống

### Tổng quan về AI tạo sinh

Tài liệu tham khảo nhanh giúp bạn nắm bắt về AI tạo sinh.

[Tải xuống](https://anthropic.skilljar.com/ai-fluency-framework-foundations/291879) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

Xin chào, tôi là Drew Bent, giáo viên, lập trình viên và thành viên đội ngũ kỹ thuật tại Anthropic. Chào mừng bạn đến với hành trình khám phá AI tạo sinh. Trong video này, chúng ta sẽ đi sâu tìm hiểu AI tạo sinh thực chất là gì, cơ chế hoạt động bên dưới của nó ra sao, và những đột phá công nghệ nào đã giúp các hệ thống này trở thành hiện thực. Có thể bạn tương tác với AI tạo sinh hằng ngày nhưng chưa thực sự hiểu điều gì đang diễn ra phía sau hậu trường. Hãy cùng thay đổi điều đó.

AI tạo sinh dùng để chỉ các hệ thống trí tuệ nhân tạo có khả năng tạo ra nội dung mới thay vì chỉ phân tích dữ liệu sẵn có. Ví dụ, trong khi AI truyền thống có thể phân loại email là thư rác hay không dựa trên các mẫu có sẵn, thì AI tạo sinh có thể viết cho bạn một email hoàn toàn mới. Cách tiếp cận đầu tiên là phân tích và phân loại. Cách tiếp cận thứ hai là tạo ra thứ mới mẻ chưa từng tồn tại trước đó. Đây là một bước chuyển căn bản trong năng lực của AI. Các mô hình ngôn ngữ lớn, gọi tắt là LLM, chẳng hạn như các mô hình Claude của Anthropic, là một dạng tiêu biểu của AI tạo sinh. Chúng được gọi là mô hình ngôn ngữ vì được huấn luyện để dự đoán và tạo ra ngôn ngữ của con người, và được gọi là "lớn" vì chúng chứa hàng tỷ tham số — tức các giá trị toán học quyết định cách mô hình xử lý thông tin, phần nào giống như các kết nối khớp thần kinh trong não bộ của bạn.

Con đường dẫn đến AI tạo sinh ngày nay không diễn ra đột ngột, mà là sự hội tụ đúng thời điểm của ba bước phát triển then chốt. Thứ nhất là những đột phá về thuật toán và kiến trúc đã làm thay đổi tận gốc cách các hệ thống AI học tập. Dù mạng nơ-ron đã tồn tại về mặt khái niệm hàng thập kỷ, sự ra đời của kiến trúc transformer vào năm 2017 thực sự là một bước ngoặt. Kiến trúc này đặc biệt xuất sắc trong việc xử lý các chuỗi văn bản mà vẫn duy trì được mối liên hệ giữa các từ xuyên suốt những đoạn văn dài — yếu tố tối quan trọng để hiểu ngôn ngữ trong ngữ cảnh. Thứ hai, sự bùng nổ của dữ liệu số đã cung cấp nguồn nguyên liệu thiết yếu cho việc huấn luyện. Các LLM hiện đại như Claude học hỏi từ nhiều nguồn đa dạng như trang web, các repository mã nguồn và nhiều văn bản khác đại diện cho tri thức và giao tiếp của nhân loại. Bức tranh thông tin rộng lớn này giúp các mô hình hình thành sự am hiểu sâu rộng và tinh tế về cả ngôn ngữ lẫn khái niệm. Và thứ ba, sự gia tăng vượt bậc về năng lực tính toán đã giúp việc huấn luyện những mô hình phức tạp này trên toàn bộ lượng dữ liệu đó trở nên khả thi. Phần cứng chuyên dụng như GPU (bộ xử lý đồ họa) và TPU (bộ xử lý tensor), cùng với các mạng lưới tính toán phân tán thường được gọi là cluster, đã mang lại khả năng xử lý mà chỉ vài năm trước đó là điều không tưởng.

Sự kết hợp của ba yếu tố này đã dẫn đến một phát hiện quan trọng được gọi là các định luật mở rộng quy mô (scaling laws). Những kết quả thực nghiệm này cho thấy khi mô hình lớn hơn và được huấn luyện trên nhiều dữ liệu hơn với năng lực tính toán cao hơn, hiệu năng của chúng được cải thiện theo những quy luật có thể dự đoán được. Đáng kinh ngạc hơn, các nhà nghiên cứu nhận thấy khi các mô hình đạt đến quy mô lớn hơn, những năng lực hoàn toàn mới bắt đầu xuất hiện — những khả năng không hề được lập trình tường minh, chẳng hạn như suy luận từng bước để giải quyết vấn đề, hoặc thích nghi với các tác vụ mới chỉ với hướng dẫn tối thiểu.

Hãy cùng nhìn sâu vào bên trong để xem các hệ thống này thực sự hoạt động như thế nào. Trong giai đoạn huấn luyện ban đầu, còn gọi là pre-training (tiền huấn luyện), các LLM như Claude phân tích các quy luật trên hàng tỷ mẫu văn bản. Hãy tưởng tượng bạn đọc mọi trang web và đoạn văn bản có thể tìm thấy, không chỉ để tiếp thu thông tin mà còn để hiểu mối quan hệ thống kê giữa các từ, cụm từ và khái niệm. Ở giai đoạn này, về cơ bản mô hình xây dựng một thứ giống như bản đồ phức tạp về ngôn ngữ và tri thức. Quá trình pre-training diễn ra bằng cách đưa văn bản cho mô hình và yêu cầu nó dự đoán phần tiếp theo. Qua nhiều vòng lặp, mô hình dần tinh chỉnh các dự đoán của mình, học được những quy luật giúp ngôn ngữ trở nên mạch lạc và có nghĩa. Sau pre-training, các mô hình trải qua giai đoạn huấn luyện bổ sung gọi là fine-tuning (tinh chỉnh), nơi chúng học cách tuân theo hướng dẫn, đưa ra câu trả lời hữu ích và quan trọng là tránh tạo ra nội dung gây hại. Quá trình này thường sử dụng phản hồi từ con người để cải thiện hiệu suất của mô hình, kết hợp với học tăng cường (reinforcement learning) — phương pháp dùng phần thưởng và hình phạt để định hướng hành vi của mô hình trở nên hữu ích, trung thực và vô hại hơn, như cách Anthropic áp dụng cho các mô hình của mình.

Sau khi được huấn luyện xong, các mô hình sẽ được triển khai để bạn tương tác. Khi bạn trò chuyện với Claude hoặc một LLM khác, bạn đang cung cấp một prompt — tức là đoạn văn bản mà mô hình đọc vào rồi viết tiếp dựa trên các quy luật đã học trong quá trình huấn luyện. Mô hình không truy xuất các câu trả lời viết sẵn từ cơ sở dữ liệu. Thay vào đó, nó tạo ra văn bản mới nối tiếp về mặt thống kê từ những gì bạn đã viết. Ngoài ra, lượng thông tin mà một LLM có thể xem xét cùng một lúc có một giới hạn thực tế, được gọi là context window (cửa sổ ngữ cảnh). Bạn có thể hình dung đây như bộ nhớ làm việc của AI. Context window bao gồm các prompt của bạn, câu trả lời của AI và bất kỳ thông tin nào khác bạn đã chia sẻ trong cuộc trò chuyện. Mặc dù các công ty AI liên tục mở rộng context window để xử lý các tài liệu và cuộc trò chuyện dài hơn, những giới hạn này nhắc nhở chúng ta rằng các hệ thống này không có quyền truy cập thông tin vô hạn và không thể sử dụng nội dung nằm ngoài context window hiện tại nếu không có các công cụ chuyên biệt như tìm kiếm web.

Tổng hợp lại, ba đặc điểm giúp AI tạo sinh hiện đại trở nên mạnh mẽ đến vậy bao gồm: thứ nhất, khả năng xử lý lượng thông tin khổng lồ trong quá trình huấn luyện, cho phép nó học được các quy luật phức tạp và tinh tế trong ngôn ngữ lẫn tri thức. Thứ hai, khả năng học trong ngữ cảnh (in-context learning): các LLM có thể thích nghi với tác vụ mới dựa trên hướng dẫn hoặc ví dụ ngay trong prompt của bạn mà không cần huấn luyện lại. Và thứ ba, các năng lực nổi trội phát sinh từ quy mô (emergent capabilities): khi các mô hình trở nên lớn hơn, chúng phát triển những khả năng không được thiết kế sẵn một cách tường minh, đôi khi khiến chính những người tạo ra chúng cũng phải bất ngờ. Trong video tiếp theo, chúng ta sẽ khám phá những gì các hệ thống này làm tốt và chưa tốt, cùng với các ứng dụng phổ biến hoặc giá trị nhất của chúng.
