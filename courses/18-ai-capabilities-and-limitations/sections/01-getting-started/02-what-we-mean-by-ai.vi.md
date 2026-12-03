# 1.2 — Chúng ta hiểu thế nào về AI

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 1:** Bắt đầu
- **Link bài học gốc:** https://academy.claude.com/courses/ai-capabilities-and-limitations/what-we-mean-by-ai
- **Bản tiếng Anh gốc:** [`02-what-we-mean-by-ai.en.md`](./02-what-we-mean-by-ai.en.md)

---

## Bạn sẽ học được gì

*Thời lượng ước tính: 20 phút*

Sau bài học này, bạn sẽ có thể:

- Phân biệt AI tạo sinh (generative AI) với các hệ thống AI phân loại và dự đoán mà bạn vốn đã tiếp xúc hằng ngày

- Hiểu rằng các đặc tính của AI tạo sinh tồn tại trên một dải phổ liên tục từ năng lực đến giới hạn

- Điểm qua bốn đặc tính cốt lõi mà bạn sẽ khám phá chuyên sâu: Dự đoán token tiếp theo (Next Token Prediction), kiến thức (knowledge), bộ nhớ làm việc (working memory) và khả năng điều hướng (steerability)

## Chúng ta hiểu thế nào về AI tạo sinh

*(4 phút)*

[Embedded: iframe](https://www.youtube.com/embed/AiiiyYiEJa4)

Phần lớn AI trên thế giới (bộ lọc thư rác, hệ thống gợi ý, phát hiện gian lận) không phải là AI tạo sinh. Khóa học này tập trung vào loại AI tạo sinh: các mô hình văn bản dựa trên kiến trúc transformer, tạo ra nội dung mới từng token một.

## Xây dựng mô hình tư duy về cỗ máy AI

Khung Năng lực & Giới hạn của AI

Bốn đặc tính định hình những gì AI có thể và không thể làm cho bạn. Mỗi đặc tính nằm trên một dải phổ — càng tiến về bên phải, bạn càng cần kiểm chứng và bù đắp nhiều hơn.

Năng lực

Giới hạn

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568560%2FpictoInference.1774568559957.png)

Dự đoán token tiếp theo (Next Token Prediction)

Câu trả lời của AI đến từ đâu?

Những lối mòn quen thuộc: tóm tắt, định dạng lại, giải thích các khái niệm phổ biến | Lĩnh vực mới mẻ, ít mẫu dữ liệu, "đúng sự thật so với nghe có vẻ đúng"

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568560%2FpictoGlobe.1774568560630.png)

Kiến thức (Knowledge)

AI thực sự biết những gì?

Xuất hiện thường xuyên, mới trong dữ liệu huấn luyện, nhất quán: chủ đề phổ thông, ngôn ngữ phổ biến | Chủ đề hiếm gặp, sau mốc thời gian huấn luyện (post-cutoff), ngách, mang tính địa phương hoặc còn gây tranh cãi

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568561%2FpictoChip.1774568561218.png)

Bộ nhớ làm việc (Working Memory)

AI đang chú ý đến điều gì ngay lúc này?

Tài liệu nằm gọn trong giới hạn, cùng một phiên làm việc hiện tại, bạn cung cấp ngữ cảnh liên quan | Tài liệu/hội thoại quá dài, kỳ vọng tính liên tục xuyên suốt nhiều phiên (ngưỡng đứt gãy)

![](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F6rh0oaxpxl8bv3641a1ejj76o%2Fpublic%2F1774568561%2FpictoKnobs.1774568561703.png)

Khả năng điều hướng (Steerability)

Tôi kiểm soát được bao nhiêu?

Chỉ dẫn ngắn gọn, cụ thể, dễ kiểm chứng ("trả lời dưới dạng bảng", "dưới 100 từ") | Chuỗi suy luận dài, yêu cầu trừu tượng, đòi hỏi độ chính xác tự thân

#### Điểm chính cần nhớ

- **AI tạo sinh tạo ra nội dung mới** thay vì chỉ phân loại nội dung có sẵn.

- **AI không đồng đều về năng lực hay mức độ thiếu tin cậy.** Nó có điểm mạnh và điểm yếu dọc theo bốn trục có thể dự đoán trước: Dự đoán token tiếp theo, Kiến thức, Bộ nhớ làm việc và Khả năng điều hướng.

- **Mỗi đặc tính là một dải phổ liên tục.** Chính cùng một cơ chế tạo nên cả năng lực lẫn giới hạn.

- **Niềm tin được hiệu chỉnh (calibrated trust)** nghĩa là xác định vị trí tác vụ của bạn trên dải phổ, chứ không phải tin tưởng tuyệt đối hay nghi ngờ hoàn toàn.

## Bài tập

**Bài tập: Có phải AI tạo sinh không?**

*Tại sao cần làm bài này? Bạn vừa học rằng AI tạo sinh khác biệt về bản chất so với loại AI lọc thư rác hay gợi ý video tiếp theo. Bây giờ bạn sẽ áp dụng sự phân biệt đó vào chính trải nghiệm của mình.*

- **Liệt kê năm tính năng ứng dụng AI mà bạn đã tương tác trong tuần này.** Hãy nghĩ rộng ra: tự động hoàn thành văn bản, gắn thẻ ảnh, lọc thư rác, câu trả lời từ chatbot, dịch thuật, gợi ý sản phẩm, trợ lý giọng nói.

- **Với mỗi tính năng, hãy ghi nhanh nhận định của bạn:** nó đang tạo ra nội dung mới, hay đang sắp xếp, xếp hạng và phân loại nội dung có sẵn?

- **Chia sẻ danh sách của bạn với một AI và nhờ nó kiểm tra nhận định của bạn.** Với bất kỳ mục nào bạn đoán sai (hoặc chưa chắc chắn), hãy yêu cầu AI giải thích sự khác biệt trong một câu. Sau đó hỏi thêm: "Trong năm tính năng này, tính năng nào dễ gặp kiểu lỗi (failure mode) mà khóa học này sẽ giúp tôi hiểu rõ nhất?"

- **Quay lại danh sách tác vụ ở Bài 1 của bạn.** Với mỗi tác vụ, hãy gắn thẻ câu hỏi đặc tính mà bạn thấy liên quan nhất lúc này: Câu trả lời đến từ đâu? (Dự đoán token tiếp theo)

- Nó biết những gì? (Kiến thức)

- Nó đang chú ý đến điều gì? (Bộ nhớ làm việc)

- Tôi kiểm soát được bao nhiêu? (Khả năng điều hướng)

Bạn không cần phải gắn thẻ đúng hết ngay lúc này. Bạn đang tạo ra các dự đoán để tự kiểm chứng qua bốn bài học tiếp theo.

## Chiêm nghiệm sau bài học

- Việc phân biệt AI tạo sinh và AI phân loại có làm thay đổi cách bạn nhìn nhận bất kỳ công cụ nào mình đang dùng không?

- Hãy nhìn lại cách bạn gắn thẻ cho danh sách tác vụ. Có tác vụ nào khiến bạn cảm thấy nó có thể thuộc về nhiều hơn một đặc tính không?

## Bước tiếp theo

Trước khi đi sâu vào bốn đặc tính, chúng ta sẽ dành một bài học để tìm hiểu bằng cách nào một hệ thống AI lại có "tính cách" ngay từ đầu: tại sao nó lịch sự, hữu ích, trung thực, tại sao đôi khi nó đồng tình quá dễ dàng, và tại sao nó từ chối một số yêu cầu nhất định. Quá trình định hình đó để lại dấu ấn lên mọi hành vi tiếp theo của AI.

#### Phản hồi

Trong quá trình bạn học khóa học này, chúng tôi rất mong nhận được chia sẻ về cách bạn áp dụng các khái niệm trong khóa học vào công việc, cũng như bất kỳ góp ý nào của bạn. Gửi phản hồi của bạn [tại đây](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform).

#### Lời cảm ơn và giấy phép

*Bản quyền 2026 Anthropic. Tác phẩm gốc được xây dựng dựa trên Khung Năng lực AI (AI Fluency Framework) do GS. Rick Dakan (Ringling College of Art and Design) và GS. Joseph Feller (University College Cork) phát triển. Phát hành theo giấy phép CC BY-NC-SA 4.0.*

---

## Phụ đề / Lời giảng Video

Trước khi đi vào chi tiết, hãy làm rõ khái niệm AI mà chúng ta đang nói đến, bởi đây thực chất là một thuật ngữ rất rộng, bao hàm nhiều thứ khác nhau. Công cụ gợi ý chọn video tiếp theo cho bạn, bộ lọc thư rác trong hộp thư đến, mô hình phát hiện gian lận cảnh báo một giao dịch đáng ngờ trên thẻ của bạn, hay hệ thống điều hướng cuộc gọi chăm sóc khách hàng — tất cả đều là AI. Tuy nhiên, không hệ thống nào trong số đó là AI tạo sinh. Chúng chỉ sắp xếp, xếp hạng, phân loại và dự đoán. Chúng cực kỳ hữu ích và luôn âm thầm vận hành trong cuộc sống hằng ngày của bạn. Nhưng chúng không phải là trọng tâm của loạt bài này.

Điều thay đổi gần đây chính là sự trỗi dậy của AI tạo sinh (generative AI). Đây là những hệ thống tạo ra nội dung mới thay vì phân loại nội dung có sẵn: từ văn bản, hình ảnh, mã nguồn cho đến âm thanh và video. AI tạo sinh được xây dựng qua hai giai đoạn. Đầu tiên, mô hình được huấn luyện trên lượng dữ liệu khổng lồ để học các quy luật — đó là tiền huấn luyện (pre-training). Sau đó, mô hình được tinh chỉnh để trở nên an toàn, có đạo đức và hữu ích trên diện rộng — đó là tinh chỉnh (fine-tuning). Bạn sẽ tìm hiểu kỹ hơn về các giai đoạn này ở bài học tiếp theo.

Về cốt lõi, AI tạo sinh là một hệ thống dự đoán. AI không đồng đều về năng lực hay mức độ thiếu tin cậy. Nó mạnh và yếu dọc theo những trục cụ thể, có thể dự đoán trước. Và phần lớn thời gian, điểm mạnh lẫn điểm yếu đều bắt nguồn từ cùng một đặc tính nền tảng của cỗ máy. Một AI có thể viết lách đầy thuyết phục chính vì nó là một cỗ máy dự đoán. Nó cũng bịa đặt thông tin (hallucinate) chính vì nó là một cỗ máy dự đoán. Một đầu là vùng năng lực. Đầu kia là vùng giới hạn. Bản thân cơ chế luôn vận hành theo cùng một cách. Điều thay đổi là tác vụ cụ thể của bạn nằm ở đâu trên dải phổ đó. Kỹ năng bạn rèn luyện trong loạt bài này là học cách cảm nhận xem những ranh giới đó nằm ở đâu.

Hãy điểm nhanh qua bốn đặc tính của AI tạo sinh mà bạn sẽ học trong khóa học này. "Dự đoán token tiếp theo" (Next token prediction). Các câu trả lời thực sự đến từ đâu? Trừ khi bạn đã bật hoặc chỉ định cho mô hình sử dụng nguồn bên ngoài, mô hình không hề đi tra cứu thông tin. Nó chỉ đang viết ra phần tiếp theo dựa trên dữ liệu đã được huấn luyện, từng mảnh nhỏ một.

"Kiến thức" (Knowledge). Mô hình thực sự biết những gì? Kiến thức của nó rất rộng nhưng không đồng đều, bị đóng băng tại mốc thời gian huấn luyện (training cutoff) và được định hình bởi mọi dữ liệu mà nó đã học.

"Bộ nhớ làm việc" (Working memory). Mô hình đang chú ý đến điều gì ngay lúc này? Cũng giống như con người, các mô hình không có trí nhớ vô hạn. Những gì nằm trong context window (cửa sổ ngữ cảnh) chính là những gì sẵn có cho AI sử dụng.

"Khả năng điều hướng" (Steerability). Bạn kiểm soát được bao nhiêu? Các hệ thống này có khả năng tiếp nhận chỉ dẫn đáng kinh ngạc. Nhưng vẫn có thể tồn tại khoảng cách giữa điều bạn dự định và kết quả thực sự nhận được.

Chúng ta sẽ đi sâu vào từng đặc tính này và cách việc nắm rõ chúng giúp bạn đưa ra những quyết định sáng suốt khi sử dụng AI. Mục tiêu ở đây không phải là khiến bạn nghi ngờ AI. Cũng không phải là khiến bạn giao phó hoàn toàn mọi công việc cho nó. Mục tiêu là niềm tin được hiệu chỉnh — không tin tưởng mù quáng, cũng không bác bỏ hoàn toàn.

Đến cuối khóa học, bạn sẽ có thể tự hỏi: "Tác vụ của mình nằm ở đâu trên dải phổ của từng đặc tính AI tạo sinh?", "Đây là vùng kiến thức quen thuộc, hay mình đang tiến sát ranh giới?", "Rủi ro là gì nếu kết quả bị sai?". Với mô hình tư duy này, hành vi của AI tạo sinh sẽ dần trở nên có thể dự đoán được, và điều đó đặt quyền kiểm soát vào tay bạn.
