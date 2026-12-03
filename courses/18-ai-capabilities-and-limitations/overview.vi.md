# Năng lực và Giới hạn của AI
**Tên gốc (EN):** AI Capabilities and Limitations

- **Mã khóa:** 18
- **Link khóa học gốc:** https://anthropic.skilljar.com/ai-capabilities-and-limitations
- **Nhóm chủ đề:** AI Fluency Series
- **Nội dung:** **6 chương · 14 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Khóa học nhập môn về cách thức hoạt động của AI

## Giới thiệu khóa học

Trải nghiệm đầu tiên của hầu hết mọi người với một hệ thống AI tạo sinh thường là sự pha trộn giữa thích thú và bối rối. Nó có thể tóm tắt trau chuốt một bản báo cáo dày đặc chỉ trong vài giây, rồi ngay sau đó lại tự tin bịa ra một trích dẫn không hề tồn tại. Nó thực hiện hoàn hảo một chỉ dẫn chi tiết, nhưng lại phớt lờ một yêu cầu đơn giản ở ngay tin nhắn tiếp theo. Nếu không có mô hình tư duy (mental model) về những gì đang diễn ra bên dưới, những khoảnh khắc này có vẻ hoàn toàn ngẫu nhiên — và rất khó để biết liệu có nên tin tưởng kết quả tiếp theo hay làm thế nào để sửa kết quả vừa rồi.

Khóa học này sẽ trang bị cho bạn mô hình tư duy đó. Đây là khóa học song hành cùng AI Fluency: Framework & Foundations: trong khi khóa học kia dạy về các năng lực của con người (Ủy thác - Delegation, Mô tả - Description, Nhận định - Discernment, Cẩn trọng - Diligence), khóa học này dạy về các đặc tính của máy móc mà những năng lực đó tương ứng. Hai khóa học được thiết kế để có thể học theo bất kỳ thứ tự nào, và khi kết hợp lại sẽ tạo nên bức tranh hoàn chỉnh về sự cộng tác hiệu quả giữa người và AI.

Chúng tôi xây dựng khóa học xoay quanh bốn đặc tính định hình những gì một hệ thống AI có thể và không thể làm cho bạn: Dự đoán token tiếp theo — Next Token Prediction (câu trả lời của AI đến từ đâu), Kiến thức — Knowledge (mô hình thực sự biết gì và tại sao nó có thể sai một cách tự tin), Bộ nhớ làm việc — Working Memory (những gì nó đang chú ý ngay lúc này và những gì bị rơi ra ngoài lề), và Khả năng điều hướng — Steerability (chỉ dẫn của bạn thực sự mang lại mức độ kiểm soát đến đâu). Mỗi đặc tính đều nằm trên một dải phổ từ năng lực đến giới hạn, và mỗi phần đều kết hợp phần giải thích ngắn gọn với bài tập thực hành để bạn tự cảm nhận ranh giới của chúng thay vì chỉ đọc lý thuyết.

Phần cuối cùng xem xét điều gì xảy ra khi các đặc tính này va chạm với nhau — bởi trong thực tế sử dụng, chúng luôn diễn ra đồng thời. Một tài liệu dài vừa tạo áp lực lên bộ nhớ làm việc, vừa dễ chạm vào vùng kiến thức mà mô hình không có; một chỉ dẫn mơ hồ thử thách khả năng điều hướng ngay tại thời điểm cơ chế dự đoán token tiếp theo đang tìm kiếm bất cứ thứ gì nghe có vẻ hợp lý nhất. Chúng ta sẽ khép lại bằng một phương pháp chẩn đoán thực tế: cách nhìn vào một kết quả ngoài ý muốn, nhận diện đó là kiểu bất thường nào, xác định sơ bộ tác vụ của bạn đang nằm ở đâu trên dải phổ từ năng lực đến giới hạn, và phản hồi bằng một cách khắc phục có trọng tâm thay vì chỉ thử lại một cách chung chung.

## Yêu cầu kiến thức

- Không có. Khóa học này không yêu cầu nền tảng kỹ thuật hay kinh nghiệm sử dụng công cụ AI trước đó. Nếu bạn đã hoàn thành khóa AI Fluency: Framework & Foundations, bạn sẽ nhận ra điểm kết nối giữa từng đặc tính với mô hình 4D — nhưng điều này không bắt buộc.

## Đối tượng phù hợp

- Bất kỳ ai đang sử dụng hoặc sắp bắt đầu sử dụng AI tạo sinh trong công việc, học tập và muốn hiểu lý do đằng sau cách hành xử của nó. Giảng viên, học sinh - sinh viên, người làm công việc tri thức (knowledge worker) và trưởng nhóm đều sẽ thấy cùng một mô hình cốt lõi này hữu ích, vì các đặc tính mà nó mô tả không hề thay đổi qua các tình huống sử dụng khác nhau.

## Đề cương chi tiết

### Chương 1: Bắt đầu (3 bài)

Từ 'AI' bao hàm rất nhiều khái niệm rộng lớn. Phần này sẽ thu hẹp phạm vi về loại hệ thống mà bạn thực sự sẽ làm việc cùng — các mô hình ngôn ngữ lớn (large language model) — và giải thích cách hai giai đoạn huấn luyện, tiền huấn luyện (pretraining) và tinh chỉnh (fine-tuning), biến một bộ dự đoán văn bản thô thành trợ lý hữu ích mà bạn tương tác hằng ngày. Qua đó, bạn cũng sẽ làm quen với khung bốn đặc tính làm nền tảng cho phần còn lại của khóa học.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Giới thiệu về Năng lực và Giới hạn của AI | Intro to AI Capabilities and Limitations | [`Đọc tiếng Việt`](./sections/01-getting-started/01-intro-to-ai-capabilities-and-limitations.vi.md) |
| 1.2 | Chúng ta hiểu thế nào về AI | What We Mean by AI | [`Đọc tiếng Việt`](./sections/01-getting-started/02-what-we-mean-by-ai.vi.md) |
| 1.3 | AI hình thành tính cách như thế nào | How AI Gets Its Character | [`Đọc tiếng Việt`](./sections/01-getting-started/03-how-ai-gets-its-character.vi.md) |

### Chương 2: Dự đoán token tiếp theo (Next Token Prediction) (2 bài)

Mọi câu trả lời mà AI đưa ra đều được xây dựng từng token một, bằng cách dự đoán phần tiếp theo nên là gì. Phần này cho thấy ý nghĩa của cơ chế đó trong thực tế: tại sao mô hình làm rất tốt ở những lối mòn quen thuộc như tóm tắt hoặc định dạng lại văn bản, tại sao nó có thể tạo ra những thông tin nghe như thật nhưng lại sai sự thật, và làm sao để nhận ra khi nào một tác vụ đang đi vào vùng mà chỉ riêng việc dự đoán thôi là chưa đủ.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Dự đoán token tiếp theo (Next Token Prediction) | Next Token Prediction | [`Đọc tiếng Việt`](./sections/02-next-token-prediction/01-next-token-prediction.vi.md) |
| 2.2 | Thử ngay | Try it out | [`Đọc tiếng Việt`](./sections/02-next-token-prediction/02-try-it-out.vi.md) |

### Chương 3: Kiến thức (Knowledge) (2 bài)

Mô hình biết những gì từng xuất hiện trong dữ liệu huấn luyện của nó — với tần suất cao, gần đây và nhất quán. Phần này phân tích hệ quả của điều đó: mô hình mạnh ở các chủ đề phổ thông và ngôn ngữ phổ biến, nhưng yếu hơn với bất kỳ nội dung nào hiếm gặp, mới xuất hiện, chuyên biệt hoặc còn đang tranh cãi. Bạn sẽ thực hành đánh giá xem một câu hỏi nằm ở đâu trên dải phổ đó, để biết khi nào nên tin vào câu trả lời và khi nào cần tự cung cấp nguồn tài liệu của mình.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Kiến thức | Knowledge | [`Đọc tiếng Việt`](./sections/03-knowledge/01-knowledge.vi.md) |
| 3.2 | Thực hành | Try it out | [`Đọc tiếng Việt`](./sections/03-knowledge/02-try-it-out.vi.md) |

### Chương 4: Bộ nhớ làm việc (Working Memory) (2 bài)

Context window (cửa sổ ngữ cảnh) chính là bộ nhớ làm việc của mô hình: tất cả những gì nó có thể chú ý ngay lúc này, và không gì hơn thế. Phần này đề cập đến những gì vừa vặn trong giới hạn, những gì âm thầm trôi ra ngoài, tại sao mức độ chú ý không đồng đều xuyên suốt một tài liệu dài, và tại sao một phiên làm việc mới lại không nhớ phiên trước đó. Bạn sẽ học cách ước lượng quy mô tác vụ so với context window trước khi bắt đầu, thay vì phát hiện ra giới hạn ở giữa cuộc trò chuyện.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Bộ nhớ làm việc | Working Memory | [`Đọc tiếng Việt`](./sections/04-working-memory/01-working-memory.vi.md) |
| 4.2 | Thử nghiệm | Try it out | [`Đọc tiếng Việt`](./sections/04-working-memory/02-try-it-out.vi.md) |

### Chương 5: Khả năng điều hướng (Steerability) (2 bài)

Chỉ dẫn của bạn là cách bạn điều hướng mô hình — nhưng không phải mọi chỉ dẫn đều mang lại hiệu quả như nhau. Những yêu cầu ngắn gọn, cụ thể và có thể kiểm chứng ('trả lời dưới dạng bảng', 'dưới 100 từ') hoạt động rất ổn định; còn các chuỗi lập luận dài, yêu cầu trừu tượng và đòi hỏi độ chính xác tự nhiên là nơi khả năng điều hướng bắt đầu trượt dốc. Phần này giúp bạn phân biệt sự khác nhau đó và viết lại một chỉ dẫn thiếu chắc chắn thành chỉ dẫn mà mô hình thực sự có thể làm theo.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 5.1 | Khả năng điều hướng | Steerability | [`Đọc tiếng Việt`](./sections/05-steerability/01-steerability.vi.md) |
| 5.2 | Thực hành thử | Try it out | [`Đọc tiếng Việt`](./sections/05-steerability/02-try-it-out.vi.md) |

### Chương 6: Tổng hợp và các bước tiếp theo (3 bài)

Các tác vụ thực tế hiếm khi chỉ thử thách một đặc tính tại một thời điểm. Việc rà soát một hợp đồng dài vừa gây áp lực lên bộ nhớ làm việc, vừa chạm tới vùng vượt quá kiến thức của mô hình; một bản tóm tắt yêu cầu sáng tạo mơ hồ lại thử thách khả năng điều hướng ngay tại nơi mà cơ chế dự đoán token tiếp theo muốn tự điền vào thứ gì đó nghe hợp lý. Phần này cho bạn thấy bốn đặc tính va chạm với nhau như thế nào, đồng thời cung cấp quy trình chẩn đoán cho mọi kết quả ngoài ý muốn: gọi tên đặc tính đang chi phối, định vị tác vụ trên dải phổ của nó và áp dụng cách khắc phục đúng trọng tâm thay vì chỉ thử lại.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 6.1 | Khi các đặc tính va chạm | When Properties Collide | [`Đọc tiếng Việt`](./sections/06-putting-it-all-together-and-next-steps/01-when-properties-collide.vi.md) |
| 6.2 | Các bước tiếp theo | Next Steps | [`Đọc tiếng Việt`](./sections/06-putting-it-all-together-and-next-steps/02-next-steps.vi.md) |
| 6.3 | Bài kiểm tra khóa học | Course Quiz | [`Đọc tiếng Việt`](./sections/06-putting-it-all-together-and-next-steps/03-course-quiz.vi.md) |
