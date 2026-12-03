# 2.2 — Explore!
**Tiêu đề (VI):** Khám phá!
- **Khóa học:** AI Fluency for Small Businesses · **Chương 2:** How AI works
- **Link bài học gốc:** https://anthropic.skilljar.com/ai-fluency-for-small-businesses/485884
- **Bản tiếng Anh nguyên gốc:** [`02-explore.en.md`](./02-explore.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

# Text Your Friend Markov
# Nhắn tin với người bạn Markov

> **EN:**
> The 100% interpretable next-token generator

**VI:** Trình tạo token tiếp theo có thể giải thích 100%

## Send a Text
## Gửi tin nhắn

> **EN:**
> Long ago, my friends and I would play this game where you'd grab your phone and craft a message to a friend using only the recommended next words. Maybe you did this too.

**VI:** Ngày trước, tôi và đám bạn hay chơi trò cầm điện thoại lên rồi soạn tin nhắn cho một người bạn chỉ bằng các từ gợi ý tiếp theo. Có lẽ bạn cũng từng thử trò này rồi.

> **EN:**
> Here's a simulator that was "trained" on a bit of content. Have a play!

**VI:** Dưới đây là trình mô phỏng đã được "huấn luyện" trên một lượng nội dung nhỏ. Hãy thử trải nghiệm xem sao!

> **EN:**
> hey does anyone know how to fix the build

**VI:** hey does anyone know how to fix the build

> **EN:**
> i think

**VI:** tôi nghĩ

> **EN:**
> wethethat

**VI:** wethethat

> **EN:**
> We talked about this as if it were a "Me-bot". We knew it was recommending words based on our individual usage patterns, and we could see our voices in our personalized recommendations.

**VI:** Chúng tôi thường nói về nó như một "bot bản sao của mình". Chúng tôi biết nó gợi ý từ dựa trên thói quen sử dụng riêng của mỗi người, và có thể nhận ra giọng điệu của chính mình trong những gợi ý được cá nhân hóa đó.

> **EN:**
> At the time, we were happy to dismiss it as tech magic. I don't think we realized how simple the algorithm might be.

**VI:** Hồi đó, chúng tôi cứ vui vẻ coi đó là phép màu công nghệ. Tôi không nghĩ lúc ấy mình nhận ra thuật toán đằng sau có thể đơn giản đến vậy.

> **EN:**
> Keep reading if you want to build one with me :)

**VI:** Hãy đọc tiếp nếu bạn muốn cùng tôi tự tay xây dựng một cái như vậy nhé :)

## "Training" Your Model
## "Huấn luyện" mô hình của bạn

> **EN:**
> Let's train on a handful of messages. All we need to do is tally the connections between words. Let's do this one message at a time.

**VI:** Hãy thử huấn luyện trên một vài tin nhắn ngắn. Tất cả những gì chúng ta cần làm là thống kê sự liên kết giữa các từ. Hãy làm từng tin nhắn một.

> **EN:**
> 1. "i think we should probably ship it"

**VI:** 1. "i think we should probably ship it"

> **EN:**
> 2. "i think that sounds good"

**VI:** 2. "i think that sounds good"

> **EN:**
> 3. "i think we should probably wait"

**VI:** 3. "i think we should probably wait"

> **EN:**
> 4. "we should check with the team"

**VI:** 4. "we should check with the team"

> **EN:**
> 5. "that sounds good to me"

**VI:** 5. "that sounds good to me"

> **EN:**
> + Add message 1

**VI:** + Thêm tin nhắn 1

### The Transition Matrix
### Ma trận chuyển tiếp

> **EN:**
> Add messages above to start building the matrix.

**VI:** Thêm các tin nhắn ở trên để bắt đầu xây dựng ma trận.

> **EN:**
> This finished map of connections between words is called a **frequency table**. Normalize each row and you get a probability distribution of what comes next.

**VI:** Bản đồ hoàn chỉnh về các liên kết giữa các từ này được gọi là **frequency table** (bảng tần suất). Chuẩn hóa từng hàng, bạn sẽ có được phân phối xác suất cho từ tiếp theo.

> **EN:**
> The act of picking a next word based on what you have so far is called **sampling**. We use that same term for this process with modern language models like Claude.

**VI:** Hành động chọn từ tiếp theo dựa trên những gì bạn đang có được gọi là **sampling** (lấy mẫu). Chúng ta cũng dùng đúng thuật ngữ này cho quy trình tương tự ở các mô hình ngôn ngữ hiện đại như Claude.

## Do Some Sampling
## Thử thực hiện sampling

> **EN:**
> Using the same matrix based on 5 texts, go ahead and have a more informed play at our game. We'll show you the probabilities.

**VI:** Sử dụng chính ma trận từ 5 tin nhắn đó, hãy thử chơi lại trò chơi một cách có cơ sở hơn. Chúng tôi sẽ hiển thị các mức xác suất cho bạn.

> **EN:**
> i

**VI:** tôi

> **EN:**
> think
>           100%

**VI:** think
          100%

> **EN:**
> The highlighted row is your current context. Pick a word from the available choices to continue.

**VI:** Hàng được tô sáng là ngữ cảnh hiện tại của bạn. Hãy chọn một từ trong các lựa chọn sẵn có để tiếp tục.

## 100-year-old Tech
## Công nghệ 100 năm tuổi

> **EN:**
> *"Is this real tech?" Great question, reader.*

**VI:** *"Đây có phải công nghệ thật không?" Một câu hỏi rất hay đấy, bạn đọc ạ.*

> **EN:**
> Markov published this idea in 1906. A century later in 2010, n-gram models like this were powering next-word prediction on your phone (SwiftKey, then Apple's QuickType). Around 2015, neural networks — first RNNs, then transformers in 2017 — began to replace the table lookup approach with a learned function, and the rest is... well, it's what we're working on now.

**VI:** Markov công bố ý tưởng này vào năm 1906. Một thế kỷ sau, vào năm 2010, các mô hình n-gram tương tự như thế này đã vận hành tính năng dự đoán từ tiếp theo trên điện thoại của bạn (SwiftKey, rồi đến QuickType của Apple). Khoảng năm 2015, mạng nơ-ron — đầu tiên là RNN, sau đó là transformer vào năm 2017 — bắt đầu thay thế cách tiếp cận tra cứu bảng bằng một hàm học được từ dữ liệu, và phần còn lại... chính là những gì chúng ta đang làm việc cùng hiện nay.
