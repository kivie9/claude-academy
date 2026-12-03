# 1.3 — Chọn model phù hợp

- **Khóa học:** Claude Platform 101 · **Chương 1:** Claude Platform là gì?
- **Link bài học gốc:** https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model
- **Bản tiếng Anh gốc:** [`03-choosing-the-right-model.en.md`](./03-choosing-the-right-model.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Video và hình minh họa ba thẻ phân cấp model bên dưới đều chưa bao gồm Claude Fable. Video và ảnh chụp terminal trong bài học này được ghi lại với các model cũ hơn (Claude Opus 4.7 và Claude Sonnet 4.6). Thời gian phản hồi (latency) và số lượng token thực tế của bạn sẽ khác.

### Chọn model phù hợp

Bạn đang chuẩn bị ra mắt một ứng dụng dùng Claude. Vậy bạn nên chọn model nào? Nếu mặc định chọn model thông minh nhất, hóa đơn API sẽ khiến bạn giật mình. Còn nếu chọn model rẻ nhất, kết quả đầu ra có thể không đáp ứng được yêu cầu. Mỗi model đều có những đánh đổi riêng, và việc chọn đúng model sẽ ảnh hưởng đến cả **chất lượng** lẫn **chi phí**.

## Các phân cấp model

Anthropic hiện cung cấp bốn phân cấp model, và bạn có thể lựa chọn giữa chúng thông qua tham số `model` trong lời gọi API.

*Lưu ý rằng Claude Fable 5.1 đã ra mắt rộng rãi từ ngày 1 tháng 9 năm 2026 nhưng chưa xuất hiện trong video trên, và hình minh họa ba thẻ phân cấp model bên dưới hiển thị danh mục từ thời điểm trước Fable 5.1. Tìm hiểu thêm về Claude Fable 5.1 và Claude Mythos 5.1 [tại đây](https://www.anthropic.com/claude-fable-and-mythos-5-1). Video và ảnh chụp terminal trong bài học này được ghi lại với các model cũ hơn (Claude Opus 4.7 và Claude Sonnet 4.6). Đoạn mã bên dưới sử dụng các model ID hiện tại; thời gian phản hồi (latency) và số lượng token thực tế của bạn sẽ khác.*

- **Claude Fable** là model mạnh mẽ nhất từ trước đến nay của chúng tôi — một phân cấp mới nằm trên Opus, được xây dựng cho những thách thức khó nhằn nhất của bạn. Model này có chi phí cao hơn Opus, vì vậy hãy dành riêng cho những tác vụ mà năng lực vượt trội đó thực sự xứng đáng với mức giá. Model Fable hiện tại là Claude Fable 5.1 (`claude-fable-5-1`).

- **Claude Opus** là model mạnh mẽ nhất trong ba dòng model cốt lõi, nhưng cũng chậm nhất và có chi phí cao nhất trong ba dòng. Hãy dùng Opus cho các bài toán suy luận sâu, phân tích phức tạp, lập trình nhiều bước và viết lách đòi hỏi sự tinh tế. Model Opus hiện tại là Claude Opus 5.5 (`claude-opus-5-5`).

- **Claude Haiku** là model nhanh nhất và chi phí thấp nhất, được tối ưu cho tốc độ và hiệu quả chi phí thay vì trí thông minh tối đa. Hãy dùng Haiku cho các tác vụ khối lượng lớn, độ phức tạp thấp như phân loại, trích xuất dữ liệu và điều hướng (routing). Model Haiku hiện tại là Claude Haiku 4.5 (`claude-haiku-4-5`).

- **Claude Sonnet** nằm ở điểm cân bằng lý tưởng: kết hợp hài hòa giữa trí thông minh, tốc độ và chi phí, phù hợp với hầu hết các tác vụ trên môi trường production. Model Sonnet hiện tại là Claude Sonnet 5 (`claude-sonnet-5`).

![Three cards from before Claude Fable 5.1, comparing three of the four Claude model tiers: Haiku (fastest, lowest cost, for classification and routing), Sonnet (capable and fast, for most production work), and Opus (labeled most intelligent and highest cost, for deep reasoning and complex analysis). The fourth tier, Claude Fable, now sits above Opus in capability and cost and is not shown.](https://academy.claude.com/assets/media/ee696666d9ca0b3bb8944eb4764fc2c9c97ec6eec6ad632e462e97459d16f9a2.png)

## Bắt đầu với một bài đánh giá đơn giản

Trước khi viết code cho môi trường production, hãy thiết lập một **evaluation** (bài đánh giá) đơn giản: một tập hợp các đầu vào mẫu để bạn chạy qua từng model và chấm điểm dựa trên tiêu chuẩn kết quả tốt cho trường hợp sử dụng của mình. Bạn không cần gì cầu kỳ — 20 hoặc 30 ví dụ tiêu biểu từ khối lượng công việc thực tế là đủ để bắt đầu.

Sau đó, thử nghiệm lần lượt từ phân cấp thấp lên cao:

- Chạy các ví dụ mẫu qua **Haiku** trước. Nếu chất lượng đạt yêu cầu, bạn đã xong — và vừa tiết kiệm được rất nhiều chi phí.

- Nếu chưa đạt, hãy nâng lên **Sonnet**.

- Chỉ dùng đến **Opus** khi tác vụ thực sự cần thiết.

## So sánh trực tiếp các phân cấp

Hãy xem sự khác biệt thực tế giữa các phân cấp thay vì chỉ nói suông. Chúng ta sẽ gửi cùng một prompt qua cả ba model và quan sát latency cũng như số lượng token:

```
models = ["claude-haiku-4-5", "claude-sonnet-5", "claude-opus-5-5"]

for model in models:
    response = client.messages.create(
        model=model,
        max_tokens=300,
        messages=[{"role": "user", "content": prompt}],
    )
    print(model, response.usage)
```

Có hai điểm đáng chú ý ở đây:

- Vòng lặp thay đổi trường `model` trên mỗi request. Cùng một prompt, cùng mức max tokens — chỉ có model thay đổi.

- `response.usage` trả về trực tiếp số lượng input token và output token từ API, đây chính là cơ sở để tính hóa đơn của bạn.

![Terminal output from running the same prompt through Opus, Sonnet, and Haiku, showing each model](https://academy.claude.com/assets/media/f2fcad36116d737b93f677526df1b0af5c4be6477b87b4797e8700751c97ac56.png)

Chạy đoạn mã và bạn sẽ thấy ba model cùng ba bộ thông số. **Opus** mất nhiều thời gian nhất và câu chữ trau chuốt nhất — nhưng chỉ để viết một định nghĩa dài hai câu thì sự trau chuốt đó là dư thừa. **Sonnet** viết cô đọng hơn một chút. Còn **Haiku** phản hồi, thường dưới một giây, với một câu trả lời hai câu rất đạt yêu cầu. Thành thực mà nói, Haiku hoàn hảo cho kịch bản này.

Và đó chính là mấu chốt: **model phù hợp là model rẻ nhất cho ra kết quả mà bạn thực sự sẵn sàng đưa lên production.** Với một định nghĩa ngắn, Haiku là quá đủ. Còn để soạn thảo văn bản phản hồi cơ quan quản lý, bạn vẫn chạy phép so sánh tương tự và có lẽ sẽ chốt dùng Opus. Quy trình eval luôn có cấu trúc giống nhau trong mọi trường hợp.

## Điều hướng các tác vụ khác nhau tới các model khác nhau

Trong ứng dụng thực tế, bạn sẽ điều hướng (route) các loại công việc khác nhau tới các model khác nhau ngay trong cùng một endpoint. Hãy lấy ví dụ một bảng điều khiển vận hành có luồng xử lý tài liệu:

- Mọi tệp gửi đến đều được **phân loại bằng Haiku**.

- Các bản cập nhật cho khách hàng được **soạn thảo bằng Sonnet**.

- Chỉ các phản hồi hồ sơ mời thầu (RFP) mới **dùng đến Opus**.

Một hàng đợi, ba model, được chọn theo từng tác vụ.

## Tóm tắt

- Anthropic cung cấp bốn phân cấp model: **Fable** cho năng lực cao nhất hiện có, **Opus** cho các bài toán khó, **Sonnet** cho công việc hằng ngày và **Haiku** cho tác vụ số lượng lớn.

- Thiết lập một bài đánh giá đơn giản — gồm 20 hoặc 30 ví dụ tiêu biểu từ khối lượng công việc thực tế — trước khi viết code production.

- Chạy eval từ Haiku trở lên và dừng lại ở model rẻ nhất cho ra kết quả đạt chuẩn để đưa vào sử dụng.

- `response.usage` báo cáo số lượng input token và output token, là cơ sở tính chi phí của bạn.

- Trong môi trường production, hãy điều hướng các tác vụ khác nhau tới các model khác nhau trong cùng một endpoint thay vì dùng một model cho mọi việc.
