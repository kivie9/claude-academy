# 2.2 — Try it out
**Tiêu đề (VI):** Thử ngay
- **Khóa học:** AI Capabilities and Limitations · **Chương 2:** Next Token Prediction
- **Link bài học gốc:** https://anthropic.skilljar.com/ai-capabilities-and-limitations/456450
- **Bản tiếng Anh nguyên gốc:** [`02-try-it-out.en.md`](./02-try-it-out.en.md)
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
> i think |

**VI:** i think |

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
> i _

**VI:** i _

> **EN:**
> think
>           100%

**VI:** think
          100%

> **EN:**
> The highlighted row is your current context. Pick a word from the available choices to continue.

**VI:** Hàng được tô sáng là ngữ cảnh hiện tại của bạn. Hãy chọn một từ trong các lựa chọn sẵn có để tiếp tục.

## Scale it up
## Mở rộng quy mô

> **EN:**
> Five messages gave us a tiny matrix and a handful of predictions. What happens with more data?

**VI:** Năm tin nhắn chỉ tạo ra một ma trận nhỏ xíu và vài dự đoán ít ỏi. Điều gì sẽ xảy ra khi có nhiều dữ liệu hơn?

> **EN:**
> + 1 message
>         + 10
>         + 50
>         All 222

**VI:** + 1 tin nhắn
        + 10
        + 50
        Tất cả 222

> **EN:**
> 5messages

**VI:** 5 tin nhắn

> **EN:**
> 17unique words

**VI:** 17 từ duy nhất

> **EN:**
> 13contexts

**VI:** 13 ngữ cảnh

> **EN:**
> 24transitions

**VI:** 24 bước chuyển

> **EN:**
> 2max options

**VI:** 2 lựa chọn tối đa

> **EN:**
> After "probably""should""think":

**VI:** Sau "probably""should""think":

> **EN:**
> ship *50%*

**VI:** ship *50%*

> **EN:**
> wait *50%*

**VI:** wait *50%*

## The knobs
## Các nút điều chỉnh

> **EN:**
> When you were sampling, you could see probabilities, but you also used your instincts about which words "felt right."

**VI:** Khi thực hiện sampling, bạn nhìn thấy các xác suất, nhưng đồng thời cũng dựa vào trực giác để chọn xem từ nào "nghe hợp lý".

> **EN:**
> If you had to write *code* to make those choices instead of using your gut, **what encoded rule do you think would create the best result?**

**VI:** Nếu phải viết *code* để đưa ra những lựa chọn đó thay vì dựa vào cảm tính, **bạn nghĩ quy tắc nào được lập trình sẵn sẽ tạo ra kết quả tốt nhất?**

> **EN:**
> Always pick the highest-probability word
>          Pick semi-randomly, according to probabilities
>          Pick according to probabilities, but also boost the most likely choices
>          Ignore anything below a certain probability threshold
>          Only consider the top N options
>          Goblin mode — ignore the probabilities and pick something random

**VI:** Luôn chọn từ có xác suất cao nhất
         Chọn bán ngẫu nhiên theo phân phối xác suất
         Chọn theo xác suất, nhưng ưu tiên tăng trọng số cho các lựa chọn khả dĩ nhất
         Bỏ qua mọi lựa chọn có xác suất dưới một ngưỡng nhất định
         Chỉ xem xét N lựa chọn hàng đầu
         Chế độ ngẫu hứng (Goblin mode) — bỏ qua xác suất và chọn bừa một từ ngẫu nhiên

> **EN:**
> Show me the knobs

**VI:** Hiển thị các nút điều chỉnh

## The bridge
## Cầu nối

> **EN:**
> The sampling strategies you just used are more or less the same sampling constraints that developers pass to Claude. For LLMs, a few things differ.

**VI:** Các chiến lược sampling bạn vừa dùng gần như tương tự với các ràng buộc sampling mà lập trình viên truyền vào cho Claude. Tuy nhiên, với LLM, có một vài điểm khác biệt.

> **EN:**
> Markov chain

**VI:** Chuỗi Markov

> **EN:**
> LLM

**VI:** LLM

> **EN:**
> 1 Read context

**VI:** 1 Đọc ngữ cảnh

> **EN:**
> last word: **"think"**

**VI:** từ cuối: **"think"**

> **EN:**
> 1 Read context

**VI:** 1 Đọc ngữ cảnh

> **EN:**
> entire conversation so far

**VI:** toàn bộ cuộc hội thoại tính đến hiện tại

> **EN:**
> 2 Compute distribution

**VI:** 2 Tính phân phối xác suất

> **EN:**
> look up one row in a table

**VI:** tra cứu một hàng trong bảng

> **EN:**
> 2 Compute distribution

**VI:** 2 Tính phân phối xác suất

> **EN:**
> forward pass through billions of parameters — attention, embeddings, feedforward layers, residual connections, layer norms...

**VI:** lan truyền xuôi (forward pass) qua hàng tỷ tham số — attention, embeddings, lớp feedforward, kết nối dư (residual connections), chuẩn hóa lớp (layer norms)...

> **EN:**
> 3 Sample next token

**VI:** 3 Lấy mẫu token tiếp theo

> **EN:**
> we *32%*
>             the *16%*
>             i *11%*

**VI:** we *32%*
            the *16%*
            i *11%*

> **EN:**
> 3 Sample next token same process

**VI:** 3 Lấy mẫu token tiếp theo cùng quy trình

> **EN:**
> we *32%*
>             the *16%*
>             i *11%*

**VI:** we *32%*
            the *16%*
            i *11%*

> **EN:**
> The Markov table lookup is a really simple and explainable operation. A forward pass through a neural network is quite a bit more complex. But in either case, the output is the same: a probability distribution of likely next words or tokens.

**VI:** Việc tra cứu bảng Markov là một thao tác cực kỳ đơn giản và dễ giải thích. Quá trình forward pass qua mạng nơ-ron phức tạp hơn nhiều. Nhưng ở cả hai trường hợp, đầu ra đều giống nhau: một phân phối xác suất của các từ hoặc token có khả năng xuất hiện tiếp theo.

> **EN:**
> While sampling is the same, training is radically different. The exponential wall from before (vocabularyN rows) doesn't apply. LLMs trade the explainability of simply tallying words for far more context and far greater capabilities.

**VI:** Dù bước sampling giống nhau, quá trình huấn luyện lại hoàn toàn khác biệt. Bức tường tăng trưởng theo hàm mũ như trước đây (vocabularyN hàng) không còn áp dụng nữa. LLM đánh đổi tính dễ giải thích của việc đếm từ đơn thuần để có được ngữ cảnh rộng hơn nhiều và năng lực vượt trội hơn hẳn.

## 100-year-old Tech
## Công nghệ 100 năm tuổi

> **EN:**
> *"Is this real tech?" Great question, reader.*

**VI:** *"Đây có phải công nghệ thật không?" Một câu hỏi rất hay đấy, bạn đọc ạ.*

> **EN:**
> Markov published this idea in 1906. A century later in 2010, n-gram models like this were powering next-word prediction on your phone (SwiftKey, then Apple's QuickType). Around 2015, neural networks — first RNNs, then transformers in 2017 — began to replace the table lookup approach with a learned function, and the rest is... well, it's what we're working on now.

**VI:** Markov công bố ý tưởng này vào năm 1906. Một thế kỷ sau, vào năm 2010, các mô hình n-gram tương tự như thế này đã vận hành tính năng dự đoán từ tiếp theo trên điện thoại của bạn (SwiftKey, rồi đến QuickType của Apple). Khoảng năm 2015, mạng nơ-ron — đầu tiên là RNN, sau đó là transformer vào năm 2017 — bắt đầu thay thế cách tiếp cận tra cứu bảng bằng một hàm học được từ dữ liệu, và phần còn lại... chính là những gì chúng ta đang làm việc cùng hiện nay.
