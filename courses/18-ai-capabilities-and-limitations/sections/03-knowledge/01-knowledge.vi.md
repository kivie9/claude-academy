# 3.1 — Kiến thức

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 3:** Kiến thức (Knowledge)
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/knowledge
- **Bản tiếng Anh gốc:** [`01-knowledge.en.md`](./01-knowledge.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 30 phút*

Sau bài học này, bạn sẽ có thể:

- Giải thích cách kiến thức của mô hình AI được hình thành trong quá trình huấn luyện và lý do mô hình có một mốc dừng kiến thức cố định

- Dự đoán những chủ đề nào nằm trong vùng năng lực (xuất hiện thường xuyên, gần với thời điểm huấn luyện, nhất quán) so với vùng rìa (hiếm gặp, diễn ra sau mốc dừng kiến thức, chuyên biệt, còn tranh cãi)

- Nhận diện các lỗi kiến thức đặc trưng: thông tin lỗi thời, độ phủ không đồng đều, thiên kiến kế thừa và tình trạng mất dấu nguồn gốc (source amnesia)

- Nhận biết các tính năng sản phẩm giúp khắc phục giới hạn này, gồm web search, truy xuất thông tin/RAG và tool use

## Hiểu về khoảng trống kiến thức ở các mô hình AI

*(5 phút)*

[Nội dung nhúng: iframe](https://www.youtube.com/embed/iSLdQXeKbHs)

Mô hình chỉ biết những gì nó được tiếp xúc trong quá trình huấn luyện, và chỉ có vậy. Theo mặc định, mô hình không duyệt web theo thời gian thực, không có trải nghiệm thực tế và bị giới hạn cứng tại **knowledge cutoff** (mốc dừng kiến thức). Câu hỏi thực tế không phải là "AI có biết điều này không?", mà là "điều này xuất hiện rõ nét đến mức nào trong dữ liệu mà nó đã đọc?"

## Mô hình đã đọc gì và dừng đọc khi nào

Trước khi bạn đọc

Bạn yêu cầu AI **giải thích một sự kiện thời sự từ tuần trước**. Bạn cần kiểm tra kỹ kết quả ở mức độ nào? Hãy chọn một điểm trên thang đo liên tục rồi chốt dự đoán của bạn.

![](pictoInference)

## Kiến thức

AI thực sự biết những gì?

Năng lực
    Giới hạn

Tin tưởng
      Kiểm tra ngẫu nhiên
      Kiểm tra chi tiết
      Xác minh cẩn thận
      Rủi ro cao

Hãy chọn một điểm dừng rồi chốt dự đoán của bạn. Bài học sẽ mở ra ngay sau khi bạn hoàn tất.

Chốt dự đoán của tôi

#### Điểm cốt lõi cần nhớ

- **Những gì AI tạo sinh biết** đều bắt nguồn hoàn toàn từ dữ liệu huấn luyện và bị đóng băng tại **knowledge cutoff**. Nếu không có công cụ hỗ trợ, mô hình không thể tiếp cận bất kỳ thông tin nào sau mốc thời gian đó.  **Vùng năng lực:** các chủ đề xuất hiện thường xuyên, gần với thời điểm huấn luyện và nhất quán trong dữ liệu huấn luyện.

- **Vùng giới hạn:** các chủ đề hiếm gặp, diễn ra sau mốc dừng kiến thức, mang tính ngách, địa phương hoặc còn nhiều tranh cãi.

- **Các lỗi đặc trưng:** thông tin lỗi thời, độ phủ không đồng đều, thiên kiến kế thừa về những gì được xem là "mặc định" hay "bình thường", và không thể truy nguồn gốc kiến thức.

- **Web search, truy xuất thông tin (RAG/MCP) và tool use** ra đời chuyên biệt để bù đắp những khoảng trống này bằng cách cho phép mô hình tiếp cận thông tin mà nó chưa từng được huấn luyện.

- **Kết nối với khung 4D:** Sự không đồng đều về kiến thức là yếu tố cốt lõi của **Delegation** (Ủy thác). Hiểu rõ mảng nào mô hình nắm vững và mảng nào còn mỏng giúp bạn biết khi nào nên giao việc, khi nào cần tự cung cấp ngữ cảnh, và khi nào nên tìm công cụ hoặc nguồn khác.

## Bài tập

**Bài tập: Phép thử Người ngoài cuộc**

*Vì sao cần làm bài tập này? Bạn đã biết kiến thức của mô hình rất rộng nhưng bị đóng băng, và được định hình bởi những gì có trong dữ liệu huấn luyện. Giờ đây, bạn sẽ lập bản đồ chính xác xem mô hình nắm vững ở đâu và còn mỏng ở đâu trong lĩnh vực chuyên môn cụ thể của bạn.*

Hãy quay lại danh sách công việc của bạn và chọn một tác vụ. Dựa trên tác vụ đó, hãy ghi ra:

- Hai chủ đề phổ thông, có nhiều tài liệu ghi chép và ổn định — kiểu kiến thức mà bất kỳ đồng nghiệp am hiểu nào cũng biết.

- Hai chủ đề mang tính ngách, địa phương, mới mẻ hoặc biến động nhanh — chẳng hạn thuật ngữ đặc thù ngành, quy định theo khu vực, hoặc những thay đổi trong một năm trở lại đây.

- Một "giả định mặc định" mà người ngoài ngành thường hiểu sai (Khách hàng điển hình là ai? Một trường hợp "tiêu chuẩn" trông như thế nào? Công cụ mọi người thực sự dùng so với công cụ hay được báo chí nhắc đến là gì?).

Bây giờ, hãy thực hiện ba phép thử sau:

- **Phép thử 1: Độ phủ kiến thức.** Hỏi về một chủ đề phổ thông và một chủ đề ngách trong danh sách của bạn. So sánh chiều sâu và độ chính xác. Hãy chú ý xem AI có thể hiện mức độ không chắc chắn khác nhau giữa hai câu trả lời hay đều trả lời với cùng một giọng điệu tự tin.

- **Phép thử 2: Độ lỗi thời.** Hỏi về một điều bạn biết chắc đã thay đổi gần đây trong lĩnh vực của mình: một quy định mới cập nhật, một công cụ vừa ra mắt, sự thay đổi nhân sự lãnh đạo, hoặc một tiêu chuẩn vừa được sửa đổi. AI có thừa nhận mốc dừng kiến thức không? Có trình bày thông tin cũ như thể đang còn hiệu lực không? Hay từ chối trả lời? Hãy ghi nhận lại phản ứng của mô hình.

- **Phép thử 3: Giả định mặc định.** Không nêu trực tiếp giả định của bạn, hãy đặt một câu hỏi để kiểm tra xem AI có mặc định trả lời theo góc nhìn của người ngoài ngành hay không. Ví dụ, nếu khách hàng "tiêu chuẩn" trong ngành của bạn khác với hình dung của số đông, hãy yêu cầu AI mô tả khách hàng điển hình. Ghi nhận xem mô hình coi điều gì là bình thường.

Quay lại danh sách công việc của bạn và thêm chú thích thứ hai: với mỗi tác vụ, hãy đánh dấu xem bạn có thể dựa vào kiến thức sẵn có của mô hình hay cần tự cung cấp kiến thức thông qua ngữ cảnh, tài liệu hoặc tìm kiếm.

**Mục tiêu mở rộng:** Chạy lại phép thử độ lỗi thời khi đã bật web search và so sánh sự khác biệt. Đây chính là cách cơ chế truy xuất thông tin (retrieval) hoạt động trong thực tế.

## Chiêm nghiệm sau bài học

- Đâu là một mảng trong công việc mà giờ bạn nhận ra mình cần chủ động cung cấp ngữ cảnh thay vì mặc định mô hình đã biết sẵn?

- Phép thử về giả định mặc định có làm lộ ra điều gì khiến bạn bất ngờ không?

## Bước tiếp theo

Kiến thức (Knowledge) bao gồm những gì mô hình tiếp thu được trong quá trình huấn luyện. Bộ nhớ làm việc (Working Memory) bao gồm những gì mô hình đang tập trung xử lý ngay lúc này: prompt, tài liệu và cuộc hội thoại của bạn. Thuộc tính này có ranh giới cứng rõ rệt nhất trong cả bốn thuộc tính.

#### Phản hồi

Trong quá trình bạn học khóa học này, chúng tôi rất mong nhận được chia sẻ về cách bạn áp dụng các khái niệm của khóa học vào công việc, cũng như bất kỳ góp ý nào từ bạn. Hãy gửi phản hồi [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Ghi nhận và giấy phép

*Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên Khung năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Xin chào, tôi là David, thành viên đội ngũ an toàn (safety team) tại Anthropic. Hôm nay tôi sẽ chia sẻ với bạn về những gì các mô hình AI thực sự biết, và cũng quan trọng không kém, những gì chúng không biết. Chúng ta sẽ cùng tìm hiểu xem kiến thức của AI đến từ đâu, vì sao nó lại có những ranh giới sắc cạnh, và cách bạn có thể dự đoán chủ đề nào sẽ đáng tin cậy cho công việc của mình, chủ đề nào thì không.

Một mô hình như Claude đã tiếp xúc với lượng dữ liệu lớn hơn nhiều lần so với những gì một con người có thể tiếp thu trong suốt nhiều đời. Điều đó tạo cảm giác như mô hình biết tuốt mọi thứ, nhưng thực tế không phải vậy. Các mô hình AI tạo sinh đều có những khoảng trống kiến thức có thể dự đoán được.

Các mô hình AI học bằng cách đọc một lượng văn bản khổng lồ, chủ yếu thu thập từ internet, các bộ dữ liệu công khai và nhiều nguồn văn bản khác. Trải qua hàng tỷ lượt dự đoán theo kiểu "Với tất cả những gì đã có từ đầu đến giờ, từ tiếp theo là gì?", mô hình xây dựng nên các biểu diễn nội tại về khái niệm, mối quan hệ và sự kiện. Đó là cách mô hình tiếp thu kiến thức, và cũng là cách duy nhất để nó biết mọi thứ.

Mô hình không có trải nghiệm thực tế. Nó cũng không tự duyệt web theo thời gian thực trừ khi sản phẩm cung cấp sẵn cho nó một công cụ tìm kiếm. Và quan trọng hơn, quá trình huấn luyện kết thúc vào một ngày cụ thể. Ngày đó được gọi là "knowledge cutoff" (mốc dừng kiến thức). Mọi thứ xảy ra sau thời điểm đó đơn giản là không tồn tại trong mô hình.

Hãy để tôi minh họa vì sao điều này lại quan trọng trong thực tế. Tôi sẽ hỏi Claude hai câu hỏi. Thứ nhất: "Giải thích cách quang hợp diễn ra." Hãy xem câu trả lời: chi tiết, chính xác và tự tin. Đây là chủ đề đã xuất hiện hàng nghìn lần trong dữ liệu huấn luyện, được mô tả nhất quán và không hề thay đổi.

Giờ đến câu hỏi thứ hai: "Ai là thị trưởng hiện tại của thành phố Toledo?" Mô hình có thể đưa ra một cái tên. Cái tên đó có thể đúng, nhưng cũng có thể là người từng giữ chức vụ đó từ hai năm trước. Mô hình không có cách nào phân biệt được điều này.

Hãy hình dung kiến thức của mô hình như một dải liên tục. Ở một đầu là vùng năng lực: khoa học phổ thông, các ngôn ngữ lập trình phổ biến, lịch sử được ghi chép đầy đủ — những chủ đề xuất hiện thường xuyên, nhất quán và trước mốc dừng kiến thức. Ở vùng này, mô hình hiểu cực kỳ sâu. Ở đầu bên kia là các chủ đề hiếm gặp, sự kiện sau mốc dừng kiến thức, lĩnh vực ngách, kiến thức mang tính địa phương. Càng đi gần về phía rìa này, bạn càng nên thận trọng khi tin vào câu trả lời. Câu hỏi cần đặt ra không phải là "AI có biết điều này không?", mà là "Điều này xuất hiện rõ nét đến mức nào trong những gì nó đã đọc?"

Quá trình huấn luyện này tạo ra những điểm mạnh thực sự. Kiến thức tổng quát của mô hình vô cùng rộng lớn. Nó đạt năng lực rất cao trong các lĩnh vực được phản ánh đầy đủ trong dữ liệu huấn luyện. Ngoài ra, mô hình còn có khả năng liên kết liên ngành vì những khái niệm thường xuất hiện cùng nhau trong văn bản sẽ nằm gần nhau trong biểu diễn nội tại của nó. Đó chính là bản chất của embeddings — các từ ngữ và ý tưởng được ánh xạ thành những điểm trong một không gian toán học rộng lớn, nơi những ý nghĩa tương đồng tập hợp thành cụm gần nhau. Khi bạn hỏi về một khái niệm sinh học, mô hình có thể tự động liên hệ thêm các kiến thức hóa học, lịch sử và kinh tế liên quan mà không cần bạn nhắc.

Nhưng chính quy trình này cũng tạo ra những giới hạn đặc trưng. Thứ nhất là mốc dừng kiến thức: bất kỳ điều gì xảy ra sau giai đoạn huấn luyện đơn giản là không tồn tại đối với mô hình. Thứ hai là thông tin lỗi thời: những thông tin từng đúng tại thời điểm huấn luyện có thể đã thay đổi, nhưng mô hình không có cơ chế nào để tự biết điều đó. Thứ ba là độ phủ không đồng đều: các chủ đề phổ biến được xử lý rất tốt, trong khi các chủ đề hiếm gặp lại kém hơn hẳn. Các ngôn ngữ ít phổ biến, lĩnh vực ngách và những bước phát triển mới đều chịu ảnh hưởng từ hạn chế này.

Thiên kiến kế thừa. Cảm nhận của mô hình về thế nào là bình thường hay mặc định phản ánh những điểm mù trong dữ liệu huấn luyện của nó. Điều đó thể hiện qua các giả định về ngoại hình của một bác sĩ, hình mẫu của một gia đình, hay thế nào mới được coi là một người làm nghề chuyên nghiệp. Chứng quên nguồn gốc. Mô hình thường không thể cho bạn biết một mẩu kiến thức đến từ đâu. Câu nói "tôi đã đọc điều này ở đâu đó" không phải là một trích dẫn.

Đây là lý do các sản phẩm AI hiện đại đi kèm những tính năng được thiết kế để khắc phục các giới hạn này. Tìm kiếm web lấy thông tin hiện tại ngay tại thời điểm phản hồi, giúp vượt qua mốc cắt dữ liệu. Các MCP kết nối mô hình với những tài liệu nó chưa từng được huấn luyện, như wiki của công ty bạn hay một cơ sở dữ liệu chuyên biệt. Các tool cho phép mô hình gọi công cụ tính toán hoặc cơ sở dữ liệu theo thời gian thực thay vì dựa vào các khuôn mẫu đã tiếp thu. Việc công bố rõ mốc cắt dữ liệu chỉ cho bạn biết quá trình huấn luyện kết thúc khi nào, để bạn biết mà kiểm tra lại. Nếu bạn đang dùng các tính năng này, nghĩa là bạn đang mở rộng kiến thức của mô hình ngay tại thời điểm chạy (runtime). Nếu không, bạn đang phụ thuộc hoàn toàn vào những gì nó đã tiếp thu trong quá trình huấn luyện.

Khoảng trống kiến thức dễ xuất hiện nhất khi chủ đề mang tính nhạy cảm về thời gian: sự kiện hiện tại, nghiên cứu gần đây, ai đang giữ một chức vụ nào đó, hay giá cả của một thứ gì đó. Khi lĩnh vực mang tính ngách, địa phương hoặc bằng một ngôn ngữ ít được đại diện hơn. Khi câu hỏi phát sinh sau mốc cắt dữ liệu. Hoặc khi bạn đang dựa vào cảm nhận của mô hình về điều gì là điển hình hay bình thường, hoặc khi tính năng tìm kiếm web bị tắt.

Sau đây là cách để bạn tự bảo vệ mình. Hãy kiểm chứng bất cứ thông tin nào nhạy cảm về thời gian. Hãy mặc định rằng mô hình có thể đã lỗi thời. Hãy kiểm tra trước khi tin tưởng trong một lĩnh vực mới. Sự xuất sắc ở một lĩnh vực không tự động chuyển sang lĩnh vực kế bên. Hãy cảnh giác với những giả định mặc định vốn phản ánh dữ liệu huấn luyện hơn là thực tế. Khi đã có sẵn các công cụ như tìm kiếm hay truy xuất thông tin, hãy sử dụng chúng. Chúng được tạo ra chính là để lấp đầy những khoảng trống này.

Việc hiểu rõ đặc tính về kiến thức sẽ định hình trực tiếp hai trong số bốn năng lực của AI Fluency (sử dụng AI thành thạo). Delegation (Ủy quyền) — trước khi giao một tác vụ cho mô hình, hãy tự hỏi: đây là lĩnh vực mô hình nắm vững, hay là nơi bạn cần tự bổ sung kiến thức thông qua context, tài liệu hoặc tìm kiếm? Discernment (Đánh giá) — khi nhận lại câu trả lời, giờ đây bạn biết khẳng định nào cần được kiểm chứng độc lập. Bất cứ nội dung nào thuộc vùng yếu của mô hình — mới mẻ, hiếm gặp hoặc mang tính địa phương — đều đáng để kiểm tra lại.

Kiến thức của mô hình vừa rộng, vừa sâu, lại vừa bị đóng băng và không hoàn hảo cùng một lúc. Một khi bạn nhìn thấy được ranh giới của nó nằm ở đâu, bạn sẽ không còn bị bất ngờ bởi những giới hạn đó nữa.
