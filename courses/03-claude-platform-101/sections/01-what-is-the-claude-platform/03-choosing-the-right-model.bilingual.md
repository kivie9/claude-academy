# 1.3 — Choosing the right model
**Tiêu đề (VI):** Chọn model phù hợp
- **Khóa học:** Claude Platform 101 · **Chương 1:** What is the Claude Platform?
- **Link bài học gốc:** https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model
- **Bản tiếng Anh nguyên gốc:** [`03-choosing-the-right-model.en.md`](./03-choosing-the-right-model.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> The video and the three-card tier graphic below both leave out Claude Fable. The video and
> terminal screenshot in this lesson were recorded with earlier models (Claude
> Opus 4.7 and Claude Sonnet 4.6). Your latency and token numbers will differ.

**Bản dịch ghi chú cập nhật (VI):** Video và hình minh họa ba thẻ phân cấp model bên dưới đều chưa bao gồm Claude Fable. Video và ảnh chụp terminal trong bài học này được ghi lại với các model cũ hơn (Claude Opus 4.7 và Claude Sonnet 4.6). Thời gian phản hồi (latency) và số lượng token thực tế của bạn sẽ khác.

## Nội dung bài học (Song ngữ EN / VI)

### Choosing the right model
### Chọn model phù hợp

> **EN:**
> You're shipping an app with Claude. Which model do you pick? If you default
> to the smartest one, your API bill will surprise you. Pick the cheapest one,
> and the output might not hold up. Each model has different trade-offs, and
> picking the right one affects both **quality** and **cost**.

**VI:** Bạn đang chuẩn bị ra mắt một ứng dụng dùng Claude. Vậy bạn nên chọn model nào? Nếu mặc định chọn model thông minh nhất, hóa đơn API sẽ khiến bạn giật mình. Còn nếu chọn model rẻ nhất, kết quả đầu ra có thể không đáp ứng được yêu cầu. Mỗi model đều có những đánh đổi riêng, và việc chọn đúng model sẽ ảnh hưởng đến cả **chất lượng** lẫn **chi phí**.

## The model tiers
## Các phân cấp model

> **EN:**
> Anthropic currently offers four model tiers, and you choose between them with the `model` parameter in your API call.

**VI:** Anthropic hiện cung cấp bốn phân cấp model, và bạn có thể lựa chọn giữa chúng thông qua tham số `model` trong lời gọi API.

> **EN:**
> *Note that Claude Fable 5.1 has been generally available since September 1,
> 2026, but is not reflected in the video above, and the three-card tier
> graphic below shows the lineup from before Fable 5.1. Learn more about Claude
> Fable 5.1 and Claude Mythos 5.1
> [here](https://www.anthropic.com/claude-fable-and-mythos-5-1). The video and
> terminal screenshot in this lesson were recorded with earlier models (Claude
> Opus 4.7 and Claude Sonnet 4.6). The code below uses the current model IDs;
> your latency and token numbers will differ.*

**VI:** *Lưu ý rằng Claude Fable 5.1 đã ra mắt rộng rãi từ ngày 1 tháng 9 năm 2026 nhưng chưa xuất hiện trong video trên, và hình minh họa ba thẻ phân cấp model bên dưới hiển thị danh mục từ thời điểm trước Fable 5.1. Tìm hiểu thêm về Claude Fable 5.1 và Claude Mythos 5.1 [tại đây](https://www.anthropic.com/claude-fable-and-mythos-5-1). Video và ảnh chụp terminal trong bài học này được ghi lại với các model cũ hơn (Claude Opus 4.7 và Claude Sonnet 4.6). Đoạn mã bên dưới sử dụng các model ID hiện tại; thời gian phản hồi (latency) và số lượng token thực tế của bạn sẽ khác.*

> **EN:**
> - **Claude Fable** is our most capable model yet — a new tier that sits above Opus, built for your toughest challenges. It comes at a higher cost than Opus, so reserve it for work where that extra capability is worth paying for. The current Fable model is Claude Fable 5.1 (`claude-fable-5-1`).

**VI:** - **Claude Fable** là model mạnh mẽ nhất từ trước đến nay của chúng tôi — một phân cấp mới nằm trên Opus, được xây dựng cho những thách thức khó nhằn nhất của bạn. Model này có chi phí cao hơn Opus, vì vậy hãy dành riêng cho những tác vụ mà năng lực vượt trội đó thực sự xứng đáng với mức giá. Model Fable hiện tại là Claude Fable 5.1 (`claude-fable-5-1`).

> **EN:**
> - **Claude Opus** is the most capable of the three core model families, but also the slowest and highest cost of the three. Use it for deep reasoning, complex analysis, multi-step coding, and nuanced writing. The current Opus model is Claude Opus 5.5 (`claude-opus-5-5`).

**VI:** - **Claude Opus** là model mạnh mẽ nhất trong ba dòng model cốt lõi, nhưng cũng chậm nhất và có chi phí cao nhất trong ba dòng. Hãy dùng Opus cho các bài toán suy luận sâu, phân tích phức tạp, lập trình nhiều bước và viết lách đòi hỏi sự tinh tế. Model Opus hiện tại là Claude Opus 5.5 (`claude-opus-5-5`).

> **EN:**
> - **Claude Haiku** is the fastest and lowest cost, optimized for speed and cost efficiency rather than maximum intelligence. Use it for high-volume, low-complexity work like classification, extraction, and routing. The current Haiku model is Claude Haiku 4.5 (`claude-haiku-4-5`).

**VI:** - **Claude Haiku** là model nhanh nhất và chi phí thấp nhất, được tối ưu cho tốc độ và hiệu quả chi phí thay vì trí thông minh tối đa. Hãy dùng Haiku cho các tác vụ khối lượng lớn, độ phức tạp thấp như phân loại, trích xuất dữ liệu và điều hướng (routing). Model Haiku hiện tại là Claude Haiku 4.5 (`claude-haiku-4-5`).

> **EN:**
> - **Claude Sonnet** sits in the sweet spot: a balanced combination of intelligence, speed, and cost that works well for most production work. The current Sonnet model is Claude Sonnet 5 (`claude-sonnet-5`).

**VI:** - **Claude Sonnet** nằm ở điểm cân bằng lý tưởng: kết hợp hài hòa giữa trí thông minh, tốc độ và chi phí, phù hợp với hầu hết các tác vụ trên môi trường production. Model Sonnet hiện tại là Claude Sonnet 5 (`claude-sonnet-5`).

![Three cards from before Claude Fable 5.1, comparing three of the four Claude model tiers: Haiku (fastest, lowest cost, for classification and routing), Sonnet (capable and fast, for most production work), and Opus (labeled most intelligent and highest cost, for deep reasoning and complex analysis). The fourth tier, Claude Fable, now sits above Opus in capability and cost and is not shown.](https://academy.claude.com/assets/media/ee696666d9ca0b3bb8944eb4764fc2c9c97ec6eec6ad632e462e97459d16f9a2.png)

## Start with a simple evaluation
## Bắt đầu với một bài đánh giá đơn giản

> **EN:**
> Before you write production code, set up a simple **evaluation**: a set of example inputs that you run through each model and score against what good output means for your use case. You don't need anything fancy — 20 or 30 representative examples from your actual workload is enough to start.

**VI:** Trước khi viết code cho môi trường production, hãy thiết lập một **evaluation** (bài đánh giá) đơn giản: một tập hợp các đầu vào mẫu để bạn chạy qua từng model và chấm điểm dựa trên tiêu chuẩn kết quả tốt cho trường hợp sử dụng của mình. Bạn không cần gì cầu kỳ — 20 hoặc 30 ví dụ tiêu biểu từ khối lượng công việc thực tế là đủ để bắt đầu.

> **EN:**
> Then work your way up the tiers:

**VI:** Sau đó, thử nghiệm lần lượt từ phân cấp thấp lên cao:

> **EN:**
> - Run your examples through **Haiku** first. If the quality holds, you're done — and you just saved a lot of money.

**VI:** - Chạy các ví dụ mẫu qua **Haiku** trước. Nếu chất lượng đạt yêu cầu, bạn đã xong — và vừa tiết kiệm được rất nhiều chi phí.

> **EN:**
> - If it doesn't, step up to **Sonnet**.

**VI:** - Nếu chưa đạt, hãy nâng lên **Sonnet**.

> **EN:**
> - Only reach for **Opus** when the task needs it.

**VI:** - Chỉ dùng đến **Opus** khi tác vụ thực sự cần thiết.

## Comparing the tiers side by side
## So sánh trực tiếp các phân cấp

> **EN:**
> Let's see the difference between the tiers, not just talk about it. We'll send the same prompt through all three models and watch the latency and token counts:

**VI:** Hãy xem sự khác biệt thực tế giữa các phân cấp thay vì chỉ nói suông. Chúng ta sẽ gửi cùng một prompt qua cả ba model và quan sát latency cũng như số lượng token:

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

> **EN:**
> Two things are going on here:

**VI:** Có hai điểm đáng chú ý ở đây:

> **EN:**
> - The loop swaps the `model` field on each request. Same prompt, same max tokens — only the model changes.

**VI:** - Vòng lặp thay đổi trường `model` trên mỗi request. Cùng một prompt, cùng mức max tokens — chỉ có model thay đổi.

> **EN:**
> - `response.usage` gives you the input and output tokens straight back from the API, which is what your bill is calculated on.

**VI:** - `response.usage` trả về trực tiếp số lượng input token và output token từ API, đây chính là cơ sở để tính hóa đơn của bạn.

![Terminal output from running the same prompt through Opus, Sonnet, and Haiku, showing each model](https://academy.claude.com/assets/media/f2fcad36116d737b93f677526df1b0af5c4be6477b87b4797e8700751c97ac56.png)

> **EN:**
> Run it and you'll see three models and three sets of numbers. **Opus** takes the longest and reads the most polished — but for a two-sentence definition, that polish is wasted. **Sonnet** tightens the writing up a little. And **Haiku** comes back, often in under a second, with a very competent two-sentence answer. It's honestly perfect for this kind of scenario.

**VI:** Chạy đoạn mã và bạn sẽ thấy ba model cùng ba bộ thông số. **Opus** mất nhiều thời gian nhất và câu chữ trau chuốt nhất — nhưng chỉ để viết một định nghĩa dài hai câu thì sự trau chuốt đó là dư thừa. **Sonnet** viết cô đọng hơn một chút. Còn **Haiku** phản hồi, thường dưới một giây, với một câu trả lời hai câu rất đạt yêu cầu. Thành thực mà nói, Haiku hoàn hảo cho kịch bản này.

> **EN:**
> And that's the whole point: **the right model is the cheapest one whose output you'd actually ship.** For a definition, Haiku is plenty. For drafting a regulatory response, you'd run the same comparison and probably end up on Opus. The eval is the same shape every single time.

**VI:** Và đó chính là mấu chốt: **model phù hợp là model rẻ nhất cho ra kết quả mà bạn thực sự sẵn sàng đưa lên production.** Với một định nghĩa ngắn, Haiku là quá đủ. Còn để soạn thảo văn bản phản hồi cơ quan quản lý, bạn vẫn chạy phép so sánh tương tự và có lẽ sẽ chốt dùng Opus. Quy trình eval luôn có cấu trúc giống nhau trong mọi trường hợp.

## Routing different work to different models
## Điều hướng các tác vụ khác nhau tới các model khác nhau

> **EN:**
> In a real app, you'd route different kinds of work to different models inside the same endpoint. Take an operations dashboard with a document processing route:

**VI:** Trong ứng dụng thực tế, bạn sẽ điều hướng (route) các loại công việc khác nhau tới các model khác nhau ngay trong cùng một endpoint. Hãy lấy ví dụ một bảng điều khiển vận hành có luồng xử lý tài liệu:

> **EN:**
> - Every incoming file gets **classified with Haiku**.

**VI:** - Mọi tệp gửi đến đều được **phân loại bằng Haiku**.

> **EN:**
> - Client updates get **drafted with Sonnet**.

**VI:** - Các bản cập nhật cho khách hàng được **soạn thảo bằng Sonnet**.

> **EN:**
> - Only RFP responses **reach for Opus**.

**VI:** - Chỉ các phản hồi hồ sơ mời thầu (RFP) mới **dùng đến Opus**.

> **EN:**
> One queue, three models, picked per task.

**VI:** Một hàng đợi, ba model, được chọn theo từng tác vụ.

## Recap
## Tóm tắt

> **EN:**
> - Anthropic offers four model tiers: **Fable** for the highest available capability, **Opus** for hard problems, **Sonnet** for daily work, and **Haiku** for volume.

**VI:** - Anthropic cung cấp bốn phân cấp model: **Fable** cho năng lực cao nhất hiện có, **Opus** cho các bài toán khó, **Sonnet** cho công việc hằng ngày và **Haiku** cho tác vụ số lượng lớn.

> **EN:**
> - Set up a simple evaluation — 20 or 30 representative examples from your real workload — before writing production code.

**VI:** - Thiết lập một bài đánh giá đơn giản — gồm 20 hoặc 30 ví dụ tiêu biểu từ khối lượng công việc thực tế — trước khi viết code production.

> **EN:**
> - Run the eval from Haiku upward and stop at the cheapest model whose output you'd actually ship.

**VI:** - Chạy eval từ Haiku trở lên và dừng lại ở model rẻ nhất cho ra kết quả đạt chuẩn để đưa vào sử dụng.

> **EN:**
> - `response.usage` reports input and output tokens, which is what your bill is based on.

**VI:** - `response.usage` báo cáo số lượng input token và output token, là cơ sở tính chi phí của bạn.

> **EN:**
> - In production, route different tasks to different models inside the same endpoint instead of picking one model for everything.

**VI:** - Trong môi trường production, hãy điều hướng các tác vụ khác nhau tới các model khác nhau trong cùng một endpoint thay vì dùng một model cho mọi việc.
