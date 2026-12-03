# 3.2 — Khả năng & hạn chế

- **Khóa học:** AI Fluency: Khung năng lực & Nền tảng · **Chương 3:** Tìm hiểu chuyên sâu 1: AI tạo sinh (Generative AI) là gì?
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-framework-foundations/capabilities-limitations
- **Bản tiếng Anh gốc:** [`02-capabilities-and-limitations.en.md`](./02-capabilities-and-limitations.en.md)

---

Những gì bạn sẽ học

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Nhận diện những khả năng và hạn chế chính của generative AI (AI tạo sinh) hiện nay

## Khả năng & hạn chế

*(7 phút)*

[Nhúng: iframe](https://www.youtube.com/embed/W5cga7xipRI?si=15ySQCAFxktldWHS)

Video này phân tích những gì generative AI có thể và chưa thể làm hiệu quả ở thời điểm hiện tại. Chúng tôi làm rõ tính linh hoạt của generative AI trên nhiều tác vụ ngôn ngữ, khả năng duy trì mạch hội thoại và chuyển đổi giữa các tác vụ đa dạng mà không cần huấn luyện bổ sung. Chúng tôi cũng đề cập đến các hạn chế bao gồm mốc giới hạn kiến thức (knowledge cutoff), hiện tượng hallucination (ảo giác — đưa ra thông tin sai sự thật), giới hạn của context window (cửa sổ ngữ cảnh) và những thách thức trong suy luận. Đồng thời, bài học nhấn mạnh tốc độ phát triển nhanh chóng của lĩnh vực này và giải thích rằng các ứng dụng hiệu quả nhất đều kết hợp sức mạnh bổ trợ giữa con người và AI khi làm việc cùng nhau.

#### Điểm chính cần nhớ

- Generative AI tạo ra nội dung mới (văn bản, hình ảnh, mã nguồn) chứ không chỉ phân tích dữ liệu sẵn có

- Các hệ thống hiện đại như LLM (mô hình ngôn ngữ lớn) trở nên khả thi nhờ ba bước phát triển then chốt:

Những đột phá về thuật toán và kiến trúc (đặc biệt là kiến trúc transformer)

- Nguồn dữ liệu huấn luyện kỹ thuật số khổng lồ

- Sự gia tăng vượt bậc về năng lực tính toán

- Generative AI học qua hai giai đoạn: pre-training (tiền huấn luyện — phân tích các mẫu trên hàng tỷ ví dụ) và fine-tuning (tinh chỉnh — học cách làm theo hướng dẫn và đưa ra phản hồi hữu ích)

- Các khả năng hiện tại bao gồm tính linh hoạt trên nhiều tác vụ, khả năng nắm bắt ngữ cảnh hội thoại và kết nối với các công cụ bên ngoài

- Các hạn chế hiện tại bao gồm mốc giới hạn kiến thức, nguy cơ xảy ra hallucination, giới hạn của context window và khó khăn với các bài toán suy luận phức tạp

- Những ứng dụng hiệu quả nhất kết hợp thế mạnh của cả con người và AI, trong đó con người đóng góp tư duy phản biện, khả năng phán đoán, sự sáng tạo và giám sát về mặt đạo đức

## Bài tập

### Tự suy ngẫm

Trước khi chuyển sang phần tiếp theo, hãy dành chút thời gian suy ngẫm:

- Việc hiểu nền tảng kỹ thuật của generative AI (như dữ liệu huấn luyện và pre-training/fine-tuning) thay đổi cách bạn nghĩ về việc làm việc với các hệ thống này như thế nào?

- Những vấn đề đạo đức nào xuất hiện trong suy nghĩ của bạn sau khi tìm hiểu cách các hệ thống này vận hành và những hạn chế hiện tại của chúng?

#### Tiếp theo

Trong bài học tiếp theo, chúng ta sẽ tìm hiểu kỹ hơn về năng lực đầu tiên trong bộ năng lực 4D: Delegation (Ủy thác). Bạn sẽ học cách đưa ra các quyết định chiến lược khi phân chia công việc giữa bản thân và AI dựa trên sự thấu hiểu cả mục tiêu của bạn lẫn khả năng của AI. Nền tảng này sẽ giúp bạn cân nhắc thấu đáo khi nào và làm thế nào để đưa AI vào quy trình sáng tạo và giải quyết vấn đề của mình.

#### Phản hồi

Trong quá trình học khóa học này, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm từ khóa học vào cuộc sống, công việc hoặc lớp học, cũng như bất kỳ góp ý nào khác. [Gửi phản hồi của bạn tại đây.](https://forms.gle/zURqLbVgdDqGhHZk9)

#### Ghi nhận đóng góp và giấy phép

*Bản quyền 2025 thuộc về Rick Dakan, Joseph Feller và Anthropic. Phát hành theo giấy phép CC BY-NC-SA 4.0.* *Khóa học này dựa trên khung năng lực The AI Fluency Framework của Dakan và Feller.* *Được hỗ trợ một phần bởi Higher Education Authority (Ireland) thông qua National Forum for the Enhancement of Teaching and Learning.*

---

## Phụ đề / Lời giảng Video

Bây giờ, hãy cùng xem xét những gì generative AI có thể và không thể làm, tập trung vào các LLM như Claude. Hãy hình dung việc này giống như làm quen với một đồng nghiệp mới: hiểu rõ điểm mạnh và hạn chế của họ sẽ giúp bạn phối hợp hiệu quả hơn.

Trước hết, hãy tập trung vào những điểm mà các hệ thống này làm đặc biệt tốt. Có thể bạn sẽ ngạc nhiên trước mức độ linh hoạt của các mô hình ngôn ngữ hiện đại. Chúng xử lý ngôn ngữ thành thạo theo những cách mà chỉ vài năm trước còn tưởng chừng bất khả thi: soạn email đúng với văn phong của bạn, cô đọng các báo cáo dài thành bản tóm tắt rõ ràng, dịch giữa các ngôn ngữ và giải thích những chủ đề phức tạp thuộc vô số lĩnh vực, từ vi sinh vật học đến chiến lược tiếp thị. Điều đặc biệt đáng chú ý là các mô hình này có thể chuyển đổi qua lại giữa những tác vụ khác nhau mà không cần huấn luyện thêm. Chính hệ thống vừa giúp bạn làm thơ hay lên ý tưởng cho tiệc sinh nhật lại có thể quay sang giải thích các khái niệm về điện toán lượng tử hoặc phân tích xu hướng kinh doanh theo quý, tất cả chỉ thông qua một cuộc trò chuyện đơn giản. Các mô hình này cũng có thể giữ vững mạch hội thoại, ghi nhớ những gì bạn đã trao đổi trước đó và tiếp nối dựa trên thông tin ấy. Chẳng hạn, nếu bạn nhắc thoáng qua về hạn chót dự án rồi đề cập lại sau đó trong cùng cuộc trò chuyện, AI thường vẫn hiểu bạn đang nói đến điều gì, khá giống với một người đối thoại thực thụ. Nhiều LLM hiện đại ngày nay còn có thể vượt ra ngoài phạm vi kiến thức sẵn có bằng cách kết nối với các công cụ và nguồn thông tin bên ngoài, cho phép chúng tìm kiếm trên web, xử lý tệp tin hoặc thậm chí sử dụng các ứng dụng khác để mở rộng năng lực. Điều này mở rộng đáng kể phạm vi công việc mà chúng có thể hỗ trợ.

Tuy nhiên, giống như mọi công nghệ khác, các LLM ở thời điểm hiện tại cũng có những hạn chế nhất định. Thứ nhất, các mô hình AI bị giới hạn bởi dữ liệu huấn luyện của chúng. LLM có một mốc giới hạn kiến thức (knowledge cutoff) dựa trên thời điểm được huấn luyện — sau cột mốc đó, mô hình không có kiến thức nội tại về thế giới. Ví dụ, một mô hình có mốc giới hạn tháng 11 năm 2024 nghĩa là nó không được huấn luyện trên bất kỳ dữ liệu nào sau tháng 11 năm 2024. Hãy tưởng tượng một người đi ẩn cư không có internet từ một ngày cụ thể; họ sẽ không biết về những sự kiện xảy ra sau khi mình rời đi. Các mô hình cần những công cụ như tìm kiếm web để cập nhật các diễn biến gần đây. Ngoài ra, quá trình huấn luyện không kiểm chứng từng dữ kiện trong tập dữ liệu huấn luyện. Điều này có nghĩa là đôi khi mô hình có thể học theo và tái tạo những thông tin thiếu chính xác vốn có trong dữ liệu huấn luyện. Chúng cũng có thể mắc sai sót khi ghép nối các mảnh thông tin đã học. Điều này dẫn đến hiện tượng thường gọi là hallucination (ảo giác): AI khẳng định đầy tự tin một điều nghe có vẻ hợp lý nhưng thực tế lại sai. Khác với công cụ tìm kiếm chỉ truy xuất các tài liệu có sẵn, LLM tạo ra câu trả lời dựa trên các mẫu thống kê, và đôi khi tạo ra hallucination. Hãy hình dung một người bạn kể một câu chuyện với vẻ chắc chắn tuyệt đối, nhưng các chi tiết lại sai hoàn toàn. Đôi lúc AI cũng như vậy.

Một giới hạn quan trọng khác là context window mà chúng ta đã nhắc tới trước đó. Nhắc lại một chút, đó là lượng thông tin mà AI có thể xử lý tại một thời điểm. Mọi LLM đều có mức giới hạn tối đa cho lượng thông tin có thể xem xét trong một lượt tương tác. Nếu vượt quá giới hạn này, AI sẽ không thể ghi nhớ phần thông tin nằm ngoài cửa sổ đó, thường theo cơ chế vào trước ra trước (first-in, first-out). Tùy thuộc vào kích thước của mô hình, điều này có thể hạn chế khả năng xử lý các tài liệu lớn hoặc ghi nhớ toàn bộ cuộc trò chuyện.

Hơn nữa, không giống phần mềm truyền thống luôn cho ra cùng một kết quả với cùng một đầu vào, các LLM mặc định có phần khó đoán trước, hay còn gọi là non-deterministic (phi tất định). Hỏi cùng một câu hỏi hai lần, bạn có thể nhận được những câu trả lời hơi khác nhau mỗi lần. Sự biến thiên này bắt nguồn từ bản chất cách các mô hình này sinh văn bản: chúng đưa ra các quyết định mang tính xác suất về phần văn bản tiếp theo dựa trên các mẫu trong dữ liệu huấn luyện và một số thiết lập mà nhà phát triển có thể tinh chỉnh. Tính biến thiên đầy sáng tạo này rất hữu ích cho việc động não và tạo ra nhiều ý tưởng đa dạng, nhưng đòi hỏi bạn phải lưu ý khi tính nhất quán hoặc độ chính xác là yếu tố tối quan trọng. Một số giao diện LLM cũng cung cấp tùy chọn để kiểm soát mức độ ngẫu nhiên này khi cần; thiết lập này thường được gọi là temperature.

Ngoài ra, dù đang cải thiện rất nhanh, từ trước đến nay các mô hình này vẫn bộc lộ hạn chế với những tác vụ suy luận phức tạp, đặc biệt là các bài toán hoặc bài logic đòi hỏi nhiều bước. Tin vui là các mô hình suy luận mới hơn hoặc các mô hình hỗ trợ extended thinking — được thiết kế chuyên biệt để suy nghĩ từng bước — đang cho thấy những tiến bộ mạnh mẽ ở các lĩnh vực này. Và cuối cùng, dù các mô hình như Claude hiện đã có thể truy cập các công cụ bên ngoài, chúng vẫn có thể thiếu quyền truy cập vào những nguồn dữ liệu cụ thể hoặc công cụ chuyên biệt cần thiết cho một số tác vụ nhất định. Việc này giống như có một đồng nghiệp xuất sắc nhưng không thể truy cập vào cơ sở dữ liệu nội bộ của công ty bạn: dù thông minh đến đâu, khả năng hỗ trợ của họ vẫn bị giới hạn. Nếu một mô hình không tiếp cận được dữ liệu hoặc công cụ cần thiết để trả lời một câu hỏi, thì việc nó không thể giúp bạn giải đáp câu hỏi đó cũng là điều hoàn toàn dễ hiểu.

Lĩnh vực AI tạo sinh đang phát triển nhanh chóng. Các nhà nghiên cứu đang nỗ lực khắc phục những hạn chế hiện tại thông qua các kỹ thuật như retrieval-augmented generation (tạo sinh tăng cường truy xuất), giúp kết nối mô hình với các nguồn tri thức và dữ liệu bên ngoài, đồng thời mở rộng khả năng sử dụng công cụ và cải thiện năng lực suy luận. Dù vậy, một số hạn chế nhiều khả năng vẫn sẽ tồn tại trong tương lai gần, ngay cả khi chúng ta chưa biết chính xác đó là những hạn chế nào.

Việc hiểu rõ AI có thể và không thể làm gì là yếu tố thiết yếu cho năng lực sử dụng AI thành thạo (AI fluency), giúp bạn xác định khi nào và làm thế nào để tích hợp các hệ thống này một cách hiệu quả nhất vào công việc lẫn đời sống hằng ngày. Những ứng dụng hiệu quả nhất sẽ tận dụng được thế mạnh bổ trợ lẫn nhau giữa con người và AI. Con người mang đến tư duy phản biện, khả năng phán đoán, sự sáng tạo và sự giám sát về mặt đạo đức — những điều mà AI khó có thể tái tạo; trong khi đó, AI mang lại tốc độ, quy mô, khả năng nhận diện mẫu và xử lý lượng thông tin khổng lồ. Những thế mạnh bổ trợ này sẽ tiếp tục thay đổi khi công nghệ phát triển. Đó là lý do việc liên tục học hỏi và thử nghiệm lại giá trị đến vậy, giúp bạn theo kịp những thay đổi này và khám phá thêm nhiều khả năng mới. Trong các bài tập xuyên suốt khóa học này, bạn sẽ có cơ hội trực tiếp khám phá những khái niệm trên thông qua các cuộc trò chuyện với Claude. Trải nghiệm thực tế này sẽ giúp bạn hình thành cảm nhận trực quan về những gì AI tạo sinh có thể làm, không thể làm, và cách làm việc hiệu quả nhất với nó.
