# 1.1 — Khi nào nên dùng model nào

- **Khóa học:** Giới thiệu về eval · **Chương 1:** Trước khi ra mắt
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model
- **Bản tiếng Anh gốc:** [`01-when-to-use-what-model.en.md`](./01-when-to-use-what-model.en.md)

---

*Bản demo trong video này được ghi hình vào tháng 8 năm 2026, chạy trên Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5. Kết quả sẽ khác nhau trên các model mới hơn. Bản demo của mỗi bài học là một lần chạy eval riêng biệt, nên điểm số và chi phí sẽ không trùng khớp với các bài học khác.*

Khi chọn một model Claude cho một tác vụ, có lẽ bạn thường dựa vào trực giác hoặc lời khuyên của đồng nghiệp. Các model của Claude thực sự khác nhau về [năng lực, tốc độ và chi phí](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model), nhưng không có bảng so sánh công khai nào từng chạy thử trên prompt cụ thể của bạn, vì vậy không tài liệu nào cho bạn biết trước một model sẽ hoạt động ra sao trên tác vụ của bạn. **Cách lựa chọn đúng là đo lường tần suất mỗi model xử lý chính xác tác vụ của bạn, rồi mới xét đến chi phí của từng model.**

Điều này cũng giống như việc mua một chiếc thang để trèo lên đỉnh bức tường. Trước khi nhìn vào bảng giá, bạn phải biết bức tường cao bao nhiêu, vì một chiếc thang quá ngắn thì dù rẻ đến mấy cũng vô dụng. Đoán mò sẽ không cho bạn biết chiếc thang nào đủ tầm, nên bạn phải đo thử, rồi trong số những chiếc đạt độ cao, hãy chọn chiếc rẻ nhất. Bức tường cao hơn đòi hỏi một chiếc thang dài hơn, và đó mới là lựa chọn đúng đắn dù giá có đắt hơn.

Với các model, việc đo lường đó được thực hiện thông qua một **eval** (bộ đánh giá) — tức là tập hợp các case (tình huống kiểm thử) mà bạn cho mọi model chạy qua. Mỗi case gồm một đầu vào mà prompt của bạn sẽ nhận và đáp án kỳ vọng tương ứng, do con người tự viết từ đầu vào trước khi bất kỳ model nào chạy. Sau đó, mỗi lượt chạy sẽ nhận một điểm số dựa trên số lượng case mà model trả lời đúng.

Bài học này theo sát ví dụ của Meridian. Mỗi tháng họ nhận 50 báo cáo dự án ở định dạng Markdown, và một prompt sẽ trích xuất ba trường từ mỗi báo cáo: mã dự án, trạng thái tiến độ và rủi ro lớn nhất. Bộ case của họ chính là 50 báo cáo trong một tháng, và điều họ chưa biết là nên dùng model nào để chạy prompt đó.

Meridian giải quyết bài toán này qua năm bước, và bạn cũng có thể áp dụng quy trình tương tự cho prompt của mình:

- Xác định mức độ chính xác tối thiểu của model

- Chấm điểm từng model trên cùng bộ case

- Tính chi phí cho một lần gọi

- So sánh các model dựa trên chi phí mỗi tác vụ hoàn thành

- Chọn model đạt độ chính xác cần thiết với chi phí thấp nhất

## Xác định mức độ chính xác tối thiểu của model

Đây chính là "chiều cao bức tường", và bạn cần chốt con số này trước khi nhìn vào bất kỳ mức giá nào. **Ngưỡng độ chính xác** (accuracy floor) là tỷ lệ case tối thiểu mà một model phải làm đúng trước khi bạn chấp nhận đưa vào sử dụng. **Để đặt ngưỡng này, hãy tính xem một câu trả lời sai khiến bạn thiệt hại bao nhiêu, vì thiệt hại càng lớn thì ngưỡng cần đặt càng cao.**

Với Meridian, một câu trả lời sai đồng nghĩa với việc ai đó phải tự kiểm tra lại báo cáo bằng tay, mất khoảng 5 phút. Đội ngũ kỹ sư của họ có thể gánh tối đa 5 lần kiểm tra như vậy mỗi tháng; vì 5 trên 50 là 10%, nên ngưỡng độ chính xác của Meridian là 90%.

Một tác vụ khác có thể đẩy ngưỡng này lên cao hơn nhiều. Giả sử một câu trả lời sai gây thiệt hại $1,000, chẳng hạn vì dữ liệu sai đó đã gửi tới khách hàng. Khi ấy ngưỡng sẽ lên tới 100%, và chi phí của model gần như không còn quan trọng nữa.

## Chấm điểm từng model trên cùng bộ case

Ngưỡng độ chính xác chỉ là một con số vô nghĩa cho đến khi bạn đo lường các model dựa trên nó. **Hãy chạy mọi model trên cùng một bộ case với cùng một prompt, sao cho model là yếu tố duy nhất thay đổi giữa các lượt chạy.** Meridian đã chạy 50 báo cáo qua cùng một prompt trên ba model: Claude Haiku 4.5, Claude Sonnet 5 và Claude Opus 5.

Một script của Meridian đối chiếu từng trường với đáp án kỳ vọng. Mã dự án và trạng thái tiến độ phải khớp chính xác tuyệt đối, còn rủi ro lớn nhất là một câu văn nên script so sánh thoáng hơn và chấp nhận sai khác nhẹ về cách diễn đạt. Mỗi case là một tác vụ — với Meridian là một báo cáo cần trích xuất đủ ba trường. Một model chỉ được tính là hoàn thành tác vụ khi trả lời đúng cả ba trường.

Trong 50 case, có 30 báo cáo thông thường, 10 báo cáo gộp nhiều dự án cùng lúc và 10 báo cáo không có mục rủi ro. Bảng dưới đây phân tách điểm số của từng model theo ba loại báo cáo đó.

| Model | Thông thường | Đa dự án | Thiếu rủi ro | Tổng thể |
| --- | --- | --- | --- | --- |
| Haiku 4.5 | 90% | 100% | 50% | 84% |
| Sonnet 5 | 100% | 100% | 100% | 100% |
| Opus 5 | 100% | 100% | 100% | 100% |

*Tỷ lệ case mỗi model làm đúng theo từng loại báo cáo, với cùng một prompt và ngưỡng 90%*

Cả Sonnet 5 và Opus 5 đều làm đúng toàn bộ 50 case. Haiku 4.5 đúng 42 trên 50 case, đạt 84%, nên với tác vụ và prompt này, nó không vượt qua được ngưỡng đặt ra.

## Tính chi phí cho một lần gọi

Giờ đã có hai model vượt ngưỡng, yếu tố chi phí bắt đầu được xét đến. Bạn được tính phí theo token — một đơn vị văn bản mà model xử lý — và mọi phản hồi từ Messages API đều có khối `usage` chứa chính xác số token bạn bị tính phí. Ví dụ minh họa dưới đây là một lần gọi Sonnet 5 có kích thước tương đương một báo cáo của Meridian, với 780 input token và 41 output token.

json

```
"usage": {
  "input_tokens": 780,
  "output_tokens": 41
}
```

Hãy đọc các con số đó từ `usage` cho từng model thay vì tự ước lượng từ văn bản của bạn. **Tokenizer** (bộ tách token) của mỗi model là thành phần chịu trách nhiệm chia văn bản thành các token, và không phải model nào cũng dùng cùng một tokenizer. Vì thế, cùng một đoạn văn bản có thể cho ra số lượng token khác nhau trên các model khác nhau. Sonnet 5 và Opus 5 sử dụng [một tokenizer mới hơn tạo ra nhiều hơn khoảng 30% số token cho cùng một văn bản](https://platform.claude.com/docs/en/about-claude/pricing#model-pricing), còn Haiku 4.5 dùng tokenizer trước đó.

Input token và output token có đơn giá riêng, mỗi mức được tính trên một triệu token. Bảng sau hiển thị mức giá của ba model được niêm yết vào tháng 8 năm 2026 — thời điểm Meridian chạy eval — và [trang bảng giá của Claude](https://claude.com/pricing) luôn có mức giá áp dụng ở thời điểm hiện tại.

| Model | Input | Output |
| --- | --- | --- |
| Haiku 4.5 | $1 | $5 |
| Sonnet 5 | $2 | $10 |
| Opus 5 | $5 | $25 |

*Đơn giá của từng model trên một triệu input token và output token, theo niêm yết tháng 8 năm 2026*

**Chi phí của một lần gọi bằng số input token nhân với đơn giá input, cộng với số output token nhân với đơn giá output.** Ví dụ trên là một lần gọi Sonnet 5, nên nó áp dụng đơn giá của Sonnet 5 từ bảng đó.

text

```
780 input tokens  × $2 per million  = $0.0016
 41 output tokens × $10 per million = $0.0004
                              total = $0.0020
```

## So sánh các model dựa trên chi phí mỗi tác vụ hoàn thành

Cộng chi phí của mọi lần gọi trong một lượt chạy, tổng đó được gọi là chi phí lượt chạy (run cost). **Lấy chi phí lượt chạy chia cho số tác vụ mà model đã hoàn thành chính xác, bạn sẽ có chi phí mỗi tác vụ hoàn thành — đây là chỉ số để bạn [so sánh các model với nhau](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence#compare-models-on-cost-per-task).**

Bạn chia cho số tác vụ hoàn thành, chứ không phải chia cho số lần gọi. Lý do là mọi lần gọi đều bị tính phí, kể cả những lần xử lý sai tác vụ. Vì vậy, những câu trả lời sai của một model sẽ đội thêm chi phí vào mỗi tác vụ mà chính model đó hoàn thành được.

| Model | Hoàn thành | Chi phí lượt chạy | Chi phí mỗi tác vụ hoàn thành |
| --- | --- | --- | --- |
| Haiku 4.5 | 42/50 | $0.0380 | $0.0009 |
| Sonnet 5 | 50/50 | $0.0984 | $0.0020 |
| Opus 5 | 50/50 | $0.2323 | $0.0046 |

*Chi phí lượt chạy và chi phí mỗi tác vụ hoàn thành cho 50 case, theo mức giá niêm yết tháng 8 năm 2026*

## Chọn model đạt độ chính xác cần thiết với chi phí thấp nhất

**Ngưỡng độ chính xác giúp bạn lọc ra các model đạt chuẩn, và trong nhóm đó hãy chọn model có chi phí mỗi tác vụ hoàn thành thấp nhất.** Sonnet 5 và Opus 5 đều hoàn thành 50 trên 50 case, với mức chi phí lần lượt là $0.0020 và $0.0046 mỗi tác vụ hoàn thành, nên với tác vụ này Meridian chọn Sonnet 5. Mức $0.0009 của Haiku 4.5 là thấp nhất bảng, nhưng nó không phải ứng viên hợp lệ vì không vượt qua được ngưỡng.

Ở một tác vụ khó hơn, model mạnh nhất có thể là lựa chọn duy nhất vượt qua được ngưỡng, và khi đó nó chính là lựa chọn đúng đắn. Mỗi kết quả cũng gắn chặt với prompt và bộ case mà eval đã dùng. Chỉ cần thay đổi prompt hoặc bộ case, model phù hợp nhất cũng có thể thay đổi theo, vì vậy hãy chạy lại eval mỗi khi bạn chỉnh sửa một trong hai yếu tố này.

Eval này không đo độ trễ (latency). Nếu người dùng của bạn phải chờ câu trả lời, hãy đo thời gian phản hồi trên chính bộ case của bạn, tương tự như cách bạn chấm điểm ở đây.

## Giảm chi phí chạy eval

Năm bước trên giúp bạn chọn được model phù hợp, và còn một cách nữa để giảm chi phí cho chính quá trình chạy eval. Không ai ngồi chờ trực tiếp kết quả của một eval, nên bạn có thể gửi nó qua [Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing) để xử lý bất đồng bộ. **Batch API chạy cùng các model đó với [mức giá chỉ bằng một nửa cho cả input token và output token](https://platform.claude.com/docs/en/about-claude/pricing#batch-processing).**

Khi so sánh các model, đừng trộn lẫn giá batch và giá tiêu chuẩn trong cùng một phép so sánh. Hãy tính chi phí của mọi model theo giá batch, hoặc tất cả theo giá tiêu chuẩn.

## Tóm lại

- Đặt ngưỡng độ chính xác trước tiên, dựa trên thiệt hại mà một câu trả lời sai gây ra cho bạn.

- Chạy mọi model trên cùng bộ case, và loại bỏ bất kỳ model nào đạt điểm dưới ngưỡng.

- Lấy chi phí của mỗi lần gọi từ khối `usage`, sau đó chia chi phí lượt chạy cho số tác vụ mà model hoàn thành.

- Trong các model đạt từ ngưỡng trở lên, hãy chọn model có chi phí mỗi tác vụ hoàn thành thấp nhất.
