# 4.7 — Bài tập về prompt evals

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 4:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287738
- **Bản tiếng Anh gốc:** [`07-exercise-on-prompt-evals.en.md`](./07-exercise-on-prompt-evals.en.md)

---

#### Tải xuống

- [001_prompt_evals_complete.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287738) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng thử làm một bài tập để cải thiện quy trình đánh giá prompt (prompt evaluation) của chúng ta. Nhiệm vụ mình giao cho bạn như sau: mình muốn cải thiện model grader (bộ chấm điểm bằng mô hình) một chút bằng cách cung cấp cho nó thêm ngữ cảnh về việc một giải pháp tốt thực sự trông như thế nào. Thoạt nhìn, điều này có vẻ hơi thử thách, nhưng thực tế bạn chỉ cần thực hiện hai bước để bổ sung phần ngữ cảnh này. Ở bước một, mình khuyến khích bạn quay lại prompt dùng để tạo dataset của chúng ta. Bên trong prompt đó, hãy thử yêu cầu mô hình đưa thêm một số tiêu chí giải pháp (solution criteria) vào trong mọi test case. Lý tưởng nhất là các test case được xuất ra giờ đây sẽ có thêm một key cho tiêu chí giải pháp, trông giống như những gì bạn thấy ở đây. Nó có thể mô tả một giải pháp tốt trông sẽ như thế nào — chẳng hạn như một giải pháp tốt cần bao gồm đặc điểm này, đặc điểm kia và đặc điểm nọ. Khi đã có phần tiêu chí giải pháp bổ sung này, chúng ta có thể chèn nó vào prompt chấm điểm bằng mô hình (grade by model). Bạn hãy tìm vị trí hiện tại trong prompt nơi chúng ta đưa vào giải pháp cần đánh giá, rồi thêm ngay sau đó phần

**[01:04]** tiêu chí giải pháp mới được tạo. Và chỉ cần như vậy là đủ để giúp model grader hình dung rõ hơn một giải pháp tốt thực sự trông như thế nào. Như thường lệ, mình khuyến khích bạn tạm dừng video ngay bây giờ và tự thử làm bài tập này. Nếu không, chúng ta sẽ cùng xem lời giải ngay sau đây. Cách giải thực chất chỉ gồm hai bước tách biệt như vậy thôi, khá đơn giản. Để bắt đầu, quay lại trong notebook của mình, mình sẽ tìm hàm generate dataset. Bên trong đó là prompt rất dài mà chúng ta đã viết vào. Khi yêu cầu tạo từng test case khác nhau, mình sẽ nói thêm rằng bên cạnh task và định dạng đầu ra, mình cũng muốn nhận về các tiêu chí giải pháp (solution criteria).

**[01:45]** Sau đó, mình sẽ đặt một chuỗi ngay tại đây để gợi ý cho mô hình biết key này thực chất nên chứa gì — cụ thể là mình sẽ yêu cầu một số tiêu chí chính để đánh giá giải pháp. Về cơ bản là xong phần đó. Giờ mình sẽ chạy lại cell này, rồi chuyển xuống cell bên dưới để tạo lại dataset. Được rồi, chỉ mất vài giây là xong. Đây rồi. Giờ chúng ta đã có một file `dataset.json` được cập nhật. Mình sẽ mở file đó lên. Mình thấy các task đã được cập nhật trong đây, vẫn giữ nguyên định dạng trước đó, nhưng giờ đã có thêm phần solution criteria. Chúng ta có thể đọc lướt qua các tiêu chí giải pháp này — tất nhiên kết quả của bạn sẽ khác của mình, nhưng một lần nữa nó sẽ giúp gợi ý xem một giải pháp tốt thực sự trông như thế nào. Tiếp theo là bước số hai: chúng ta sẽ tìm hàm grade by model, cụ thể là phần prompt bên trong hàm đó.

**[02:42]** Và chúng ta sẽ đưa phần solution criteria mới được tạo này vào, một lần nữa để cho model grader biết một giải pháp tốt trông như thế nào. Để làm vậy, mình sẽ quay lại notebook, cuộn xuống và tìm hàm grade by model. Nó nằm ngay đây rồi. Mình sẽ tìm đến phần prompt. Hiện tại chúng ta đã đưa vào task gốc và kết quả đầu ra được sinh ra. Ngay sau đó, mình sẽ thêm một ghi chú cho mô hình, đại ý là: đây là các tiêu chí bạn nên dùng để đánh giá giải pháp. Mình sẽ bọc nó bằng một số thẻ (tag). Và mình sẽ sớm giải thích lý do chúng ta thêm các thẻ này khi bắt đầu thảo luận về prompt engineering.

**[03:27]** Sau đó, mình sẽ nội suy (interpolate) giá trị solution criteria từ test case vào đây. Hãy nhớ rằng mỗi test case của chúng ta thực chất là từng object như thế này. Như chúng ta thấy ngay trong file này, bên trong dictionary đó có một key là solution criteria. Vậy nên chúng ta sẽ lấy câu mô tả tiêu chí ở đó và đưa vào ngay tại đây. Được rồi, giờ là lúc chạy cell này. Chúng ta sẽ chạy lại toàn bộ pipeline để xem mọi thứ hoạt động ra sao. Mình sẽ kéo xuống hàm run eval, và ngay bên dưới là chỗ chúng ta thực sự thực thi mọi thứ. Giờ mình sẽ chạy nó.

**[04:08]** Và chúng ta nhận lại được điểm số đã cập nhật. Bây giờ, mình muốn in nhanh kết quả ra để xem thay đổi này ảnh hưởng thế nào đến đầu ra thực tế. Chúng ta sẽ gọi lệnh print với `json.dumps` cho results kèm indent bằng 2. Giờ đây chúng ta có thể thấy đầu ra từ mô hình — tức là kết quả thực tế được tạo ra. Đây là test case của chúng ta, để bạn xem lại phần task và solution criteria. Còn đây là điểm số — trong trường hợp này là 9 — và giờ hy vọng phần lập luận (reasoning) do model grader tạo ra sẽ chi tiết và đầy đủ hơn trước vì chúng ta đã đưa thêm solution criteria vào.
