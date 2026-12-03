# 2.2 — Khám phá!

- **Khóa học:** Thành thạo AI cho doanh nghiệp nhỏ · **Chương 2:** Cách AI hoạt động
- **Link bài học gốc:** https://anthropic.skilljar.com/ai-fluency-for-small-businesses/485884
- **Bản tiếng Anh gốc:** [`02-explore.en.md`](./02-explore.en.md)

---

# Nhắn tin với người bạn Markov

Trình tạo token tiếp theo có thể giải thích 100%

## Gửi tin nhắn

Ngày trước, tôi và đám bạn hay chơi trò cầm điện thoại lên rồi soạn tin nhắn cho một người bạn chỉ bằng các từ gợi ý tiếp theo. Có lẽ bạn cũng từng thử trò này rồi.

Dưới đây là trình mô phỏng đã được "huấn luyện" trên một lượng nội dung nhỏ. Hãy thử trải nghiệm xem sao!

hey does anyone know how to fix the build

tôi nghĩ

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

tôi

think
          100%

Hàng được tô sáng là ngữ cảnh hiện tại của bạn. Hãy chọn một từ trong các lựa chọn sẵn có để tiếp tục.

## Công nghệ 100 năm tuổi

*"Đây có phải công nghệ thật không?" Một câu hỏi rất hay đấy, bạn đọc ạ.*

Markov công bố ý tưởng này vào năm 1906. Một thế kỷ sau, vào năm 2010, các mô hình n-gram tương tự như thế này đã vận hành tính năng dự đoán từ tiếp theo trên điện thoại của bạn (SwiftKey, rồi đến QuickType của Apple). Khoảng năm 2015, mạng nơ-ron — đầu tiên là RNN, sau đó là transformer vào năm 2017 — bắt đầu thay thế cách tiếp cận tra cứu bảng bằng một hàm học được từ dữ liệu, và phần còn lại... chính là những gì chúng ta đang làm việc cùng hiện nay.
