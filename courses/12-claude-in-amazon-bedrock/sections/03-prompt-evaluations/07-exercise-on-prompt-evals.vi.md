# 3.7 — Bài tập về prompt evals

- **Khóa học:** Claude với Amazon Bedrock · **Chương 3:** Đánh giá prompt
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276734
- **Bản tiếng Anh gốc:** [`07-exercise-on-prompt-evals.en.md`](./07-exercise-on-prompt-evals.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng làm một bài tập để cải thiện quy trình đánh giá prompt (prompt eval) của chúng ta. Đây là nhiệm vụ dành cho bạn: mình muốn cải thiện model grader một chút bằng cách cung cấp cho nó thêm ngữ cảnh về việc một giải pháp tốt thực sự trông như thế nào. Thoạt nghe thì có vẻ hơi thử thách một chút, nhưng hóa ra bạn chỉ cần đi qua đúng hai bước để bổ sung phần ngữ cảnh này thôi. Ở bước một, bạn hãy quay lại prompt dùng để tạo dataset, và bên trong prompt đó, hãy thử yêu cầu mô hình đưa thêm các tiêu chí giải pháp (solution criteria) vào mọi test case. Lý tưởng nhất là các test case được xuất ra giờ đây sẽ có thêm một key cho tiêu chí giải pháp, trông tương tự như những gì bạn thấy ngay tại đây.

**[00:40]** Phần này có thể mô tả một giải pháp tốt sẽ như thế nào. Ví dụ như, một giải pháp tốt sẽ bao gồm đặc điểm này, đặc điểm kia và đặc điểm nọ. Khi đã có thêm tiêu chí giải pháp này, chúng ta có thể chèn nó vào trong prompt grade by model. Bạn có thể tìm đến phần hiện có trong prompt đó — nơi chúng ta đặt giải pháp cần đánh giá vào — rồi ngay phía sau, thêm phần tiêu chí giải pháp vừa được tạo ra. Chỉ cần vậy thôi là model grader của chúng ta đã có cái nhìn rõ hơn một chút về việc một giải pháp tốt thực sự trông như thế nào. Như thường lệ, mình khuyến khích bạn tạm dừng video ngay lúc này và tự thử sức với bài tập nhé.

**[01:18]** Còn bây giờ, chúng ta sẽ cùng đi qua lời giải ngay sau đây. Phần lời giải thực ra chỉ gói gọn trong hai bước tách biệt này và khá dễ để bắt đầu. Quay lại bên trong notebook của mình, mình sẽ tìm đến hàm generate data set. Bên trong hàm đó, mình tìm đoạn prompt rất dài mà chúng ta đã đưa vào. Rồi ở chỗ yêu cầu tạo từng test case khác nhau, mình sẽ bổ sung thêm: bên cạnh task và định dạng đầu ra (output format), mình cũng muốn nhận về các tiêu chí giải pháp, sau đó mình điền một chuỗi (string) ngay tại đây để chỉ dẫn cho mô hình biết key này thực chất nên là gì. Cụ thể, mình sẽ yêu cầu các tiêu chí chính để đánh giá giải pháp. Và về cơ bản là xong bước này rồi.

**[02:00]** Giờ mình sẽ chạy lại cell này, rồi chuyển xuống cell bên dưới để tạo lại dataset. Được rồi, chỉ mất vài giây thôi là xong. Xong rồi đấy. Vậy là giờ chúng ta đã có một file dataset JSON được cập nhật. Mình sẽ mở file đó lên và lúc này sẽ thấy các task đã cập nhật bên trong, vẫn giữ nguyên định dạng, nhưng giờ đã có thêm phần tiêu chí giải pháp. Chúng ta có thể đọc lướt qua phần tiêu chí giải pháp này. Tất nhiên kết quả của bạn sẽ khác với của mình, nhưng một lần nữa, nó sẽ gợi ý rõ hơn về việc một giải pháp tốt thực sự trông như thế nào. Tiếp theo là bước thứ hai: chúng ta sẽ tìm đến hàm grade by model, cụ thể là phần prompt bên trong đó.

**[02:41]** Và chúng ta sẽ đưa phần tiêu chí giải pháp vừa tạo này vào, một lần nữa chỉ nhằm cho model grader biết một giải pháp tốt trông như thế nào. Để làm việc đó, mình sẽ quay lại notebook, cuộn xuống dưới và tìm hàm grade by model. Nó ở ngay đây rồi. Mình sẽ tìm đoạn prompt: hiện tại chúng ta đã đưa vào task ban đầu và kết quả đầu ra được tạo ra. Ngay sau phần đó, mình sẽ thêm một đoạn ghi chú cho mô hình, đại ý là: đây là các tiêu chí bạn nên dùng để đánh giá giải pháp. Mình cũng sẽ đặt thêm một số thẻ (tag) vào đây.

**[03:20]** Và mình sẽ giải thích lý do chúng ta thêm các thẻ này ngay sau đây thôi, khi chúng ta bắt đầu thảo luận về prompt engineering. Sau đó, mình sẽ nội suy (interpolate) giá trị tiêu chí giải pháp lấy từ test case vào. Hãy nhớ rằng test case của chúng ta chính là từng object như thế này; nhìn ngay trong file này ta có thể thấy bên trong dictionary đó có một key dành cho tiêu chí giải pháp. Vì vậy, chúng ta sẽ lấy đúng câu văn ở đó và đưa vào ngay tại đây. Được rồi, giờ là lúc chạy cell này, rồi chúng ta sẽ chạy lại toàn bộ pipeline xem mọi thứ hoạt động ra sao.

**[03:58]** Mình sẽ kéo xuống hàm run eval, và ngay bên dưới là chỗ chúng ta thực sự thực thi mọi thứ. Mình sẽ chạy đoạn đó và nhận lại điểm số đã được cập nhật. Giờ mình muốn in nhanh kết quả ra để xem thay đổi này ảnh hưởng thế nào đến đầu ra thực tế. Vì vậy, chúng ta sẽ thực hiện thêm một lệnh print với JSON dumps cho phần kết quả cùng indent bằng 2. Giờ thì ta có thể thấy đầu ra từ mô hình — đó là kết quả thực tế được tạo ra. Đây là test case của chúng ta, ta có thể xem lại task và các tiêu chí giải pháp. Đây là điểm số — trong trường hợp này là 9. Và giờ hy vọng là phần giải thích lập luận (reasoning) do model grader tạo ra sẽ chi tiết và đầy đặn hơn trước, bởi vì chúng ta đã đưa thêm các tiêu chí giải pháp đó vào rồi.
