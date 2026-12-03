# 2.2 — Thử ngay

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 2:** Dự đoán token tiếp theo (Next Token Prediction)
- **Link bài học gốc:** https://anthropic.skilljar.com/ai-capabilities-and-limitations/456450
- **Bản tiếng Anh gốc:** [`02-try-it-out.en.md`](./02-try-it-out.en.md)

---

# Nhắn tin với người bạn Markov

Trình tạo token tiếp theo có thể giải thích 100%

## Gửi tin nhắn

Ngày trước, tôi và đám bạn hay chơi trò cầm điện thoại lên rồi soạn tin nhắn cho một người bạn chỉ bằng các từ gợi ý tiếp theo. Có lẽ bạn cũng từng thử trò này rồi.

Dưới đây là trình mô phỏng đã được "huấn luyện" trên một lượng nội dung nhỏ. Hãy thử trải nghiệm xem sao!

hey does anyone know how to fix the build

i think |

wethethat

Chúng tôi thường nói về nó như một "bot bản sao của mình". Chúng tôi biết nó gợi ý từ dựa trên thói quen sử dụng riêng của mỗi người, và có thể nhận ra giọng điệu của chính mình trong những gợi ý được cá nhân hóa đó.

Hồi đó, chúng tôi cứ vui vẻ coi đó là phép màu công nghệ. Tôi không nghĩ lúc ấy mình nhận ra thuật toán đằng sau có thể đơn giản đến vậy.

Hãy đọc tiếp nếu bạn muốn cùng tôi tự tay xây dựng một cái như vậy nhé :)

## "Huấn luyện" mô hình của bạn

Hãy thử huấn luyện trên một vài tin nhắn ngắn. Tất cả những gì chúng ta cần làm là thống kê sự liên kết giữa các từ. Hãy làm từng tin nhắn một.

1. "i think we should probably ship it"

2. "i think that sounds good"

3. "i think we should probably wait"

4. "we should check with the team"

5. "that sounds good to me"

+ Thêm tin nhắn 1

### Ma trận chuyển tiếp

Thêm các tin nhắn ở trên để bắt đầu xây dựng ma trận.

Bản đồ hoàn chỉnh về các liên kết giữa các từ này được gọi là **frequency table** (bảng tần suất). Chuẩn hóa từng hàng, bạn sẽ có được phân phối xác suất cho từ tiếp theo.

Hành động chọn từ tiếp theo dựa trên những gì bạn đang có được gọi là **sampling** (lấy mẫu). Chúng ta cũng dùng đúng thuật ngữ này cho quy trình tương tự ở các mô hình ngôn ngữ hiện đại như Claude.

## Thử thực hiện sampling

Sử dụng chính ma trận từ 5 tin nhắn đó, hãy thử chơi lại trò chơi một cách có cơ sở hơn. Chúng tôi sẽ hiển thị các mức xác suất cho bạn.

i _

think
          100%

Hàng được tô sáng là ngữ cảnh hiện tại của bạn. Hãy chọn một từ trong các lựa chọn sẵn có để tiếp tục.

## Mở rộng quy mô

Năm tin nhắn chỉ tạo ra một ma trận nhỏ xíu và vài dự đoán ít ỏi. Điều gì sẽ xảy ra khi có nhiều dữ liệu hơn?

+ 1 tin nhắn
        + 10
        + 50
        Tất cả 222

5 tin nhắn

17 từ duy nhất

13 ngữ cảnh

24 bước chuyển

2 lựa chọn tối đa

Sau "probably""should""think":

ship *50%*

wait *50%*

## Các nút điều chỉnh

Khi thực hiện sampling, bạn nhìn thấy các xác suất, nhưng đồng thời cũng dựa vào trực giác để chọn xem từ nào "nghe hợp lý".

Nếu phải viết *code* để đưa ra những lựa chọn đó thay vì dựa vào cảm tính, **bạn nghĩ quy tắc nào được lập trình sẵn sẽ tạo ra kết quả tốt nhất?**

Luôn chọn từ có xác suất cao nhất
         Chọn bán ngẫu nhiên theo phân phối xác suất
         Chọn theo xác suất, nhưng ưu tiên tăng trọng số cho các lựa chọn khả dĩ nhất
         Bỏ qua mọi lựa chọn có xác suất dưới một ngưỡng nhất định
         Chỉ xem xét N lựa chọn hàng đầu
         Chế độ ngẫu hứng (Goblin mode) — bỏ qua xác suất và chọn bừa một từ ngẫu nhiên

Hiển thị các nút điều chỉnh

## Cầu nối

Các chiến lược sampling bạn vừa dùng gần như tương tự với các ràng buộc sampling mà lập trình viên truyền vào cho Claude. Tuy nhiên, với LLM, có một vài điểm khác biệt.

Chuỗi Markov

LLM

1 Đọc ngữ cảnh

từ cuối: **"think"**

1 Đọc ngữ cảnh

toàn bộ cuộc hội thoại tính đến hiện tại

2 Tính phân phối xác suất

tra cứu một hàng trong bảng

2 Tính phân phối xác suất

lan truyền xuôi (forward pass) qua hàng tỷ tham số — attention, embeddings, lớp feedforward, kết nối dư (residual connections), chuẩn hóa lớp (layer norms)...

3 Lấy mẫu token tiếp theo

we *32%*
            the *16%*
            i *11%*

3 Lấy mẫu token tiếp theo cùng quy trình

we *32%*
            the *16%*
            i *11%*

Việc tra cứu bảng Markov là một thao tác cực kỳ đơn giản và dễ giải thích. Quá trình forward pass qua mạng nơ-ron phức tạp hơn nhiều. Nhưng ở cả hai trường hợp, đầu ra đều giống nhau: một phân phối xác suất của các từ hoặc token có khả năng xuất hiện tiếp theo.

Dù bước sampling giống nhau, quá trình huấn luyện lại hoàn toàn khác biệt. Bức tường tăng trưởng theo hàm mũ như trước đây (vocabularyN hàng) không còn áp dụng nữa. LLM đánh đổi tính dễ giải thích của việc đếm từ đơn thuần để có được ngữ cảnh rộng hơn nhiều và năng lực vượt trội hơn hẳn.

## Công nghệ 100 năm tuổi

*"Đây có phải công nghệ thật không?" Một câu hỏi rất hay đấy, bạn đọc ạ.*

Markov công bố ý tưởng này vào năm 1906. Một thế kỷ sau, vào năm 2010, các mô hình n-gram tương tự như thế này đã vận hành tính năng dự đoán từ tiếp theo trên điện thoại của bạn (SwiftKey, rồi đến QuickType của Apple). Khoảng năm 2015, mạng nơ-ron — đầu tiên là RNN, sau đó là transformer vào năm 2017 — bắt đầu thay thế cách tiếp cận tra cứu bảng bằng một hàm học được từ dữ liệu, và phần còn lại... chính là những gì chúng ta đang làm việc cùng hiện nay.
