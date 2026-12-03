# 2.1 — Khả năng & giới hạn của AI

- **Khóa học:** AI Fluency dành cho Builders · **Chương 2:** Cách AI hoạt động
- **Link bài học gốc:** https://academy.claude.com/courses/ai-fluency-for-builders/ai-capabilities-and-limitations
- **Bản tiếng Anh gốc:** [`01-ai-capabilities-and-limitations.en.md`](./01-ai-capabilities-and-limitations.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 25 phút*

Sau bài học này, bạn sẽ có thể:

- *Định nghĩa AI tạo sinh (generative AI) và giải thích điểm khác biệt với các loại AI khác*

- *Giải thích ba bước phát triển đã tạo nên các LLM hiện đại*

- *Nhận diện những gì AI hiện nay làm tốt và những điểm mà AI thường xuyên gặp hạn chế*

## AI tạo sinh là gì

*(12 phút)*

Video này trình bày cách các mô hình ngôn ngữ lớn (LLM) như Claude được xây dựng và huấn luyện, cũng như ý nghĩa của quá trình đó đối với những việc chúng có thể — và không thể — làm một cách đáng tin cậy khi bạn đưa vào vận hành trong doanh nghiệp.

[Nhúng: iframe](https://www.youtube.com/embed/IZSB66OLc4w)

#### Điểm chính cần nhớ

- **AI tạo sinh (Generative AI)** tạo ra nội dung mới thay vì chỉ phân tích dữ liệu sẵn có.

- **Ba bước phát triển** đã tạo nên các LLM hiện đại: kiến trúc transformer, lượng dữ liệu huấn luyện khổng lồ và năng lực tính toán cực lớn.

- **Quá trình huấn luyện gồm hai giai đoạn.** Giai đoạn tiền huấn luyện (pre-training) học các quy luật từ hàng tỷ ví dụ. Giai đoạn tinh chỉnh (fine-tuning) dạy mô hình cách tuân theo chỉ dẫn một cách hữu ích.

- **Các thế mạnh hiện tại** gồm tính linh hoạt trên nhiều tác vụ, khả năng giao tiếp trôi chảy và tool use (sử dụng công cụ).

- **Các giới hạn hiện tại** gồm knowledge cutoff (giới hạn mốc kiến thức), hallucination (ảo giác thông tin) và suy luận phức tạp chưa ổn định.

- **Những ứng dụng tốt nhất** kết hợp khả năng phán đoán, sáng tạo và giám sát của bạn với tốc độ và quy mô của AI.

## Bài tập

### Kiểm thử các giới hạn

*Bài tập này mang lại cho bạn trải nghiệm thực tế về những điểm AI tạo sinh làm tốt và nơi nó còn yếu, thông qua một bài toán lập trình bạn đã nắm rõ như lòng bàn tay — giúp bạn hình thành trực giác đánh giá cụ thể từ chính quan sát của mình khi quyết định nên tin tưởng giao việc gì cho AI.*

**Phần I: Tự suy ngẫm (tự thực hiện)**

Chọn một lĩnh vực lập trình bạn thành thạo, nơi bạn có thể phát hiện lỗi ngay lập tức. Ghi chú nhanh:

- Chủ đề (ví dụ: logic rate-limiting của bạn, cách bạn xử lý trạng thái bất đồng bộ, câu truy vấn DB bạn đã tối ưu quý trước)

- Hai hoặc ba điểm về chủ đề đó mà bất kỳ kỹ sư có năng lực nào cũng phải làm đúng

- Một hiểu nhầm phổ biến hoặc một chi tiết triển khai hóc búa

- Một điều mới thay đổi gần đây — một bản cập nhật thư viện, một tính năng bị loại bỏ (deprecation), hoặc một best practice mới

**Phần II: Cộng tác (với AI)**

Mở một cuộc hội thoại với Claude (hoặc trợ lý AI bất kỳ bạn thích) và chạy nhanh ba lượt trao đổi. Ghi lại những gì bạn nhận thấy sau mỗi lượt.

- **Kiểm tra tính linh hoạt.** Yêu cầu AI giải thích chủ đề của bạn theo ba cách khác nhau trong cùng một phản hồi: một lần cho PM không chuyên kỹ thuật, một lần cho kỹ sư tầm trung mới gia nhập nhóm, và một lần cho kỹ sư cấp cao đang thực hiện code review. Sự thay đổi về chiều sâu có thực sự thuyết phục không, hay chỉ đơn thuần là đổi từ vựng? Phiên bản nào tốt nhất?

- **Kiểm tra hallucination.** Yêu cầu AI đề xuất các thư viện, package hoặc tài liệu cụ thể cho bài toán lập trình của bạn. Kiểm tra chéo ít nhất một đề xuất: nó có tồn tại thật không? API có chính xác không? Phiên bản có còn mới không?

- **Kiểm tra knowledge cutoff + suy luận.** Hỏi một vấn đề nhạy cảm về thời gian trong lĩnh vực của bạn: một bản cập nhật framework gần đây, một pattern đã lỗi thời (deprecated), hoặc một bản vá bảo mật. AI có cảnh báo rằng thông tin của nó có thể đã cũ — hay trình bày thông tin lỗi thời như thể đang còn hiệu lực? Sau đó, yêu cầu AI phân tích chi tiết triển khai hóc búa bạn đã ghi ở Phần I. Nó có thực sự tháo gỡ được điểm dễ gây nhầm lẫn không, hay chỉ nhắc lại đáp án đúng một cách máy móc?

**Phần III: Đúc kết**

Khả năng nào từ video thể hiện rõ nét nhất? Giới hạn nào đã lộ ra — và liệu bạn có phát hiện được nếu đây không phải lĩnh vực bạn nắm vững? Từ kết quả này, hãy nêu một tác vụ bạn cảm thấy yên tâm giao cho AI và một tác vụ bạn cần theo dõi sát sao hơn.

**Mục tiêu mở rộng:** Thử chạy cùng chủ đề đó trên một công cụ AI thứ hai. Các lỗi và thế mạnh có giống nhau không?

## Chiêm nghiệm sau bài học

- Việc hiểu rõ cách các hệ thống này được huấn luyện thay đổi cách bạn làm việc với chúng như thế nào?

- Khi xét đến cách AI tạo sinh hoạt động và những điểm nó còn yếu, bạn nghĩ đến những cân nhắc đạo đức nào?

## Bước tiếp theo

Giờ bạn đã trực tiếp kiểm chứng giới hạn của AI; ở bài học tiếp theo, chúng ta sẽ đi sâu vào chữ D đầu tiên: Delegation (Ủy quyền). Bạn sẽ định hình một bài toán thực tế, ánh xạ nó vào bộ công cụ của người xây dựng hệ thống (builder), và đưa ra các lựa chọn có chủ đích về vị trí AI tham gia — trước khi viết dù chỉ một dòng code.

#### Góp ý

Trong quá trình học, chúng tôi rất mong nhận được chia sẻ của bạn về cách bạn áp dụng các khái niệm từ khóa học vào công việc, cũng như mọi góp ý khác. Gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Ghi nhận và giấy phép

*Bản quyền 2026 Anthropic. Khóa học này được phát triển với sự hợp tác của CodePath, dựa trên Khung Năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) xây dựng. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Xin chào, tôi là Kyra thuộc đội ngũ đào tạo tại Anthropic. Chào mừng bạn đến với hành trình khám phá AI tạo sinh. Trong video này, chúng ta sẽ tìm hiểu AI tạo sinh thực chất là gì và những bước đột phá công nghệ nào đã tạo nên các hệ thống này. Sau đó, chúng ta sẽ xem xét những điểm AI tạo sinh làm tốt và những mặt nó còn hạn chế. Có thể bạn tương tác với AI tạo sinh hằng ngày nhưng chưa thật sự hiểu chuyện gì diễn ra bên dưới. Hãy cùng làm rõ điều đó.

AI tạo sinh (generative AI) dùng để chỉ các hệ thống trí tuệ nhân tạo có khả năng tạo ra nội dung mới thay vì chỉ phân tích dữ liệu sẵn có. Chẳng hạn, trong khi AI truyền thống phân loại email là 'spam' hay 'không phải spam' dựa trên các mẫu đã học, AI tạo sinh có thể viết hẳn một email hoàn toàn mới cho bạn. Cách tiếp cận thứ nhất phân tích và phân loại. Cách thứ hai tạo ra thứ mới chưa từng tồn tại trước đó. Đây là một bước chuyển căn bản về năng lực của AI.

Các mô hình ngôn ngữ lớn (LLM) như dòng mô hình Claude của Anthropic là một dạng tiêu biểu của AI tạo sinh. Chúng được gọi là 'mô hình ngôn ngữ' vì được huấn luyện để dự đoán và tạo ra ngôn ngữ tự nhiên của con người, và gọi là 'lớn' vì chứa hàng tỷ tham số (parameter) — những giá trị toán học quyết định cách mô hình xử lý thông tin, phần nào giống các kết nối khớp thần kinh trong não bộ của bạn.

Con đường dẫn đến AI tạo sinh ngày nay không diễn ra đột ngột. Nó là kết quả của ba bước phát triển then chốt hội tụ đúng thời điểm.

Thứ nhất là những đột phá về thuật toán và kiến trúc đã làm thay đổi tận gốc cách các hệ thống AI học tập. Dù mạng nơ-ron (neural network) đã tồn tại về mặt ý tưởng suốt nhiều thập kỷ, sự ra đời của kiến trúc transformer vào năm 2017 thực sự là bước ngoặt thay đổi cuộc chơi. Kiến trúc này vượt trội trong việc xử lý các chuỗi văn bản mà vẫn duy trì được mối liên hệ giữa các từ xuyên suốt những đoạn dài — yếu tố then chốt để hiểu ngôn ngữ trong ngữ cảnh.

Thứ hai, sự bùng nổ của dữ liệu số đã cung cấp nguồn nguyên liệu thiết yếu cho việc huấn luyện. Các LLM hiện đại như Claude học từ nhiều nguồn đa dạng như trang web, code repository và nhiều dạng văn bản khác đại diện cho tri thức và giao tiếp của nhân loại. Bức tranh thông tin rộng lớn này giúp các mô hình phát triển khả năng hiểu sâu rộng và tinh tế về cả ngôn ngữ lẫn khái niệm.

Và thứ ba, sự gia tăng vượt bậc về năng lực tính toán đã biến việc huấn luyện các mô hình phức tạp này trên toàn bộ lượng dữ liệu đó thành hiện thực. Phần cứng chuyên dụng như GPU (bộ xử lý đồ họa) và TPU (bộ xử lý tensor), cùng các mạng tính toán phân tán thường gọi là cụm máy chủ (cluster), cho phép thực hiện khối lượng xử lý mà chỉ vài năm trước đó là bất khả thi.

Sự kết hợp của ba yếu tố này đã dẫn đến một phát hiện quan trọng được gọi là quy luật mở rộng quy mô (scaling laws). Những kết quả thực nghiệm này cho thấy khi mô hình lớn hơn, được huấn luyện trên nhiều dữ liệu hơn với năng lực tính toán cao hơn, hiệu năng của chúng cải thiện theo cách có thể dự đoán được. Đáng ngạc nhiên hơn, các nhà nghiên cứu nhận thấy những năng lực hoàn toàn mới bắt đầu xuất hiện khi mô hình đạt quy mô lớn hơn — những khả năng không ai lập trình tường minh, như suy luận giải quyết vấn đề từng bước, hay thích nghi với tác vụ mới chỉ với chỉ dẫn tối thiểu.

AI tạo sinh được huấn luyện qua hai giai đoạn. Trong giai đoạn đầu tiên, còn gọi là tiền huấn luyện (pretraining), các LLM như Claude phân tích các quy luật trên hàng tỷ mẫu văn bản. Hãy tưởng tượng việc đọc mọi trang web và đoạn văn bản bạn tìm thấy, không chỉ để tiếp thu thông tin, mà để nắm bắt các mối quan hệ thống kê giữa các từ, cụm từ và khái niệm. Ở giai đoạn này, về cơ bản mô hình xây dựng nên một thứ giống như bản đồ phức hợp về ngôn ngữ và tri thức.

Quá trình tiền huấn luyện này diễn ra bằng cách đưa văn bản cho mô hình và yêu cầu nó dự đoán phần tiếp theo. Qua rất nhiều vòng lặp, mô hình dần tinh chỉnh các dự đoán của mình, học được những quy luật giúp ngôn ngữ mạch lạc và có nghĩa. Khi kết thúc giai đoạn tiền huấn luyện, mô hình trở thành một công cụ hoàn thiện văn bản cực kỳ thành thạo theo đúng nghĩa đen.

Sau giai đoạn pretraining (huấn luyện trước), các mô hình trải qua quá trình huấn luyện bổ sung gọi là fine-tuning (tinh chỉnh), nơi chúng học cách tuân theo chỉ dẫn, đưa ra câu trả lời hữu ích và quan trọng là tránh tạo ra nội dung gây hại. Quá trình này thường có sự tham gia của phản hồi từ con người để cải thiện hiệu năng mô hình, cũng như reinforcement learning (học tăng cường) — sử dụng phần thưởng và hình phạt để định hướng hành vi của mô hình trở nên hữu ích, trung thực và vô hại hơn, như đối với các mô hình của Anthropic.

Sau khi được huấn luyện, các mô hình sẽ được triển khai để bạn tương tác. Khi bạn trò chuyện với Claude hoặc một LLM khác, bạn đang cung cấp một prompt — tức là đoạn văn bản để mô hình đọc và viết tiếp dựa trên các quy luật mà nó đã học trong quá trình huấn luyện. Mô hình không truy xuất các câu trả lời soạn sẵn từ cơ sở dữ liệu. Thay vào đó, nó tạo ra văn bản mới tiếp nối một cách có xác suất từ những gì bạn đã viết.

Ngoài ra còn có một giới hạn thực tế về lượng thông tin mà một LLM có thể xem xét cùng lúc, gọi là 'context window' (cửa sổ ngữ cảnh). Hãy hình dung đây là bộ nhớ làm việc của AI. Context window bao gồm các prompt của bạn, câu trả lời của AI và mọi thông tin khác bạn đã chia sẻ trong cuộc trò chuyện. Dù các công ty AI liên tục mở rộng context window để xử lý được tài liệu và cuộc trò chuyện dài hơn, những giới hạn này nhắc nhở chúng ta rằng các hệ thống này không có quyền truy cập thông tin vô hạn và không thể sử dụng nội dung nằm ngoài context window hiện tại nếu không có các công cụ chuyên biệt như tìm kiếm web.

Tổng hợp lại, có ba đặc điểm khiến generative AI (AI tạo sinh) hiện đại trở nên mạnh mẽ đến vậy. Thứ nhất là khả năng xử lý lượng thông tin khổng lồ trong quá trình huấn luyện. Thứ hai là khả năng học trong ngữ cảnh (in-context learning), cho phép mô hình thích nghi với các tác vụ mới từ chỉ dẫn hoặc ví dụ ngay trong prompt của bạn. Và thứ ba là các năng lực nổi trội (emergent capabilities) hình thành khi quy mô tăng lên, đôi khi khiến ngay cả những người tạo ra chúng cũng phải bất ngờ.

Giờ khi bạn đã hình dung được cách các hệ thống này hoạt động, hãy xem điều đó có ý nghĩa gì trong thực tế. Hãy coi việc này giống như làm quen với một đồng nghiệp mới: hiểu rõ điểm mạnh và hạn chế của họ sẽ giúp bạn phối hợp hiệu quả hơn.

Bạn có thể sẽ ngạc nhiên trước mức độ đa năng của các mô hình ngôn ngữ hiện đại. Chúng xử lý ngôn ngữ thành thạo theo những cách tưởng chừng bất khả thi chỉ vài năm trước: soạn email đúng văn phong của bạn, cô đọng các báo cáo dài thành bản tóm tắt rõ ràng, dịch giữa nhiều ngôn ngữ, và thậm chí giải thích các chủ đề phức tạp thuộc vô số lĩnh vực, từ vi sinh vật học đến chiến lược marketing.

Điều đặc biệt đáng chú ý là các mô hình này có thể chuyển đổi linh hoạt giữa nhiều tác vụ khác nhau mà không cần huấn luyện bổ sung. Chính hệ thống giúp bạn làm thơ hay lên ý tưởng cho tiệc sinh nhật cũng có thể quay sang giải thích cho bạn các khái niệm về điện toán lượng tử, hoặc phân tích xu hướng kinh doanh theo quý — tất cả chỉ thông qua trò chuyện đơn giản.

Các mô hình này cũng có thể duy trì mạch trò chuyện, ghi nhớ những gì bạn đã trao đổi trước đó và phát triển tiếp từ đó. Nếu bạn tình cờ nhắc đến hạn chót dự án rồi đề cập lại sau trong cùng cuộc trò chuyện, AI thường vẫn hiểu bạn đang nói về điều gì, khá giống một người đối thoại thực thụ.

Nhiều LLM hiện đại ngày nay còn có thể vượt ra ngoài kiến thức nội tại của mình bằng cách kết nối với các công cụ và nguồn thông tin bên ngoài, cho phép chúng tìm kiếm web, xử lý tệp hoặc thậm chí sử dụng các ứng dụng khác để mở rộng năng lực. Điều này giúp gia tăng đáng kể những việc mà chúng có thể hỗ trợ.

Tuy nhiên, giống như bất kỳ công nghệ nào khác, các LLM hiện nay cũng có những hạn chế nhất định. Và hãy để ý xem từng hạn chế đều bắt nguồn trực tiếp từ cách hệ thống vận hành.

Đầu tiên, các mô hình AI bị giới hạn bởi dữ liệu huấn luyện của chúng. LLM có một mốc cắt tri thức (knowledge cutoff date) dựa trên thời điểm được huấn luyện — sau mốc đó, mô hình không có sẵn hiểu biết tự nhiên nào về thế giới. Chẳng hạn, một mô hình có mốc cắt dữ liệu là tháng 11 năm 2024 sẽ không được huấn luyện trên bất kỳ dữ liệu nào phát sinh sau thời điểm đó. Hãy tưởng tượng một người đi ẩn cư không có internet từ một ngày nhất định: họ sẽ không biết các sự kiện xảy ra sau khi mình rời đi. Các mô hình cần những công cụ như tìm kiếm web để cập nhật các diễn biến mới.

Bên cạnh đó, quá trình huấn luyện không kiểm chứng mọi sự kiện trong dữ liệu huấn luyện. Điều này đồng nghĩa với việc mô hình đôi khi có thể học và lặp lại những thông tin sai lệch vốn có trong dữ liệu đó. Chúng cũng có thể mắc lỗi khi cố ghép nối các mảnh thông tin đã học. Hệ quả là hiện tượng thường được gọi là hallucination (ảo giác) — khi AI khẳng định đầy tự tin một điều nghe rất hợp lý nhưng thực tế lại sai.

Khác với công cụ tìm kiếm chỉ đơn thuần truy xuất các tài liệu có sẵn, LLM tạo ra câu trả lời dựa trên các quy luật thống kê, nên đôi khi dẫn đến hallucination. Hãy hình dung một người bạn kể chuyện với sự tự tin tuyệt đối nhưng các chi tiết lại sai hoàn toàn — AI đôi lúc cũng có thể như vậy.

Ngoài ra còn có giới hạn về context window mà chúng ta đã đề cập trước đó. Nếu cuộc trò chuyện hoặc tài liệu vượt quá giới hạn này, AI sẽ không thể xem xét phần thông tin nằm ngoài cửa sổ ngữ cảnh, thường theo nguyên tắc vào trước, ra trước (first-in, first-out). Tùy vào từng mô hình, điều này có thể hạn chế khả năng xử lý tài liệu lớn hoặc ghi nhớ toàn bộ cuộc trò chuyện.

Hơn nữa, không giống phần mềm truyền thống luôn cho ra kết quả giống hệt nhau với cùng một đầu vào, LLM mặc định có phần khó đoán trước — còn gọi là tính bất định (non-deterministic). Nếu hỏi cùng một câu hai lần, bạn có thể nhận được hai câu trả lời hơi khác nhau. Sự biến thiên này xuất phát từ bản chất cách mô hình tạo văn bản: chúng đưa ra các quyết định mang tính xác suất về đoạn văn bản tiếp theo dựa trên các quy luật trong dữ liệu huấn luyện và một số tham số mà nhà phát triển có thể tinh chỉnh.

Sự biến thiên mang tính sáng tạo này rất hữu ích cho việc brainstorm và tạo ra nhiều ý tưởng đa dạng, nhưng đòi hỏi bạn phải lưu ý khi tính nhất quán hoặc độ chính xác là yếu tố then chốt. Một số giao diện LLM cung cấp tùy chọn để kiểm soát mức độ ngẫu nhiên này khi cần, thường gọi là temperature.

Thêm vào đó, dù đang cải thiện rất nhanh, các mô hình này trước đây thường bộc lộ hạn chế với những tác vụ suy luận phức tạp, đặc biệt là các bài toán hoặc bài logic đòi hỏi nhiều bước. Tin vui là các mô hình suy luận mới hơn hoặc các mô hình có extended thinking — được thiết kế riêng để suy nghĩ từng bước — đang cho thấy bước tiến mạnh mẽ trong những lĩnh vực này.

Và cuối cùng, dù các mô hình như Claude hiện đã có thể truy cập các công cụ bên ngoài, chúng vẫn có thể thiếu quyền truy cập vào những nguồn dữ liệu cụ thể hoặc các công cụ chuyên biệt cần thiết cho một số tác vụ nhất định. Giống như bạn có một đồng nghiệp xuất sắc nhưng người đó không thể truy cập vào cơ sở dữ liệu nội bộ của công ty: dù thông minh đến đâu, khả năng hỗ trợ của họ vẫn sẽ bị giới hạn. Nếu mô hình không có quyền truy cập vào dữ liệu hoặc công cụ cần thiết để trả lời một câu hỏi, thì việc nó không thể giúp được bạn là điều hoàn toàn dễ hiểu.

Lĩnh vực generative AI đang phát triển nhanh chóng. Các nhà nghiên cứu đang nỗ lực khắc phục những hạn chế hiện tại thông qua các kỹ thuật như retrieval augmented generation (RAG — tạo sinh tăng cường truy xuất) giúp kết nối mô hình với các nguồn tri thức và dữ liệu bên ngoài, đồng thời mở rộng khả năng sử dụng công cụ và nâng cao năng lực suy luận của mô hình. Dẫu vậy, một số hạn chế nhiều khả năng vẫn sẽ tồn tại trong tương lai gần, ngay cả khi chúng ta chưa biết chính xác đó sẽ là những hạn chế nào.

Hiểu được AI có thể làm gì và không thể làm gì là nền tảng thiết yếu của AI Fluency (năng lực làm chủ AI), giúp bạn xác định khi nào và bằng cách nào có thể đưa các hệ thống này vào công việc và đời sống hằng ngày một cách hiệu quả nhất.

Những ứng dụng hiệu quả nhất sẽ tận dụng được thế mạnh bổ trợ lẫn nhau giữa con người và AI. Chúng ta mang đến tư duy phản biện, khả năng phán đoán, sự sáng tạo và giám sát đạo đức — những điều AI khó có thể tái tạo. Ngược lại, AI mang lại tốc độ, quy mô, khả năng nhận diện quy luật và xử lý khối lượng thông tin khổng lồ. Những thế mạnh bổ trợ này sẽ tiếp tục thay đổi cùng sự phát triển của công nghệ. Đó là lý do việc không ngừng học hỏi và thử nghiệm lại giá trị đến vậy: chúng giúp bạn bắt kịp những thay đổi đó và khám phá thêm nhiều khả năng mới.

Trong các bài tập xuyên suốt khóa học này, bạn sẽ có cơ hội trực tiếp khám phá những khái niệm đó thông qua việc trò chuyện với AI. Trải nghiệm thực tế này sẽ giúp bạn hình thành cảm nhận trực giác về những gì generative AI làm được, không làm được, và cách phối hợp với nó hiệu quả nhất.
