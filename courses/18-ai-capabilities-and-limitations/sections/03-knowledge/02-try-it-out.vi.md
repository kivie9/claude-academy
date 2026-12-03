# 3.2 — Thực hành

- **Khóa học:** Năng lực và Giới hạn của AI · **Chương 3:** Kiến thức (Knowledge)
- **Link bài học gốc:** https://anthropic.skilljar.com/ai-capabilities-and-limitations/456454
- **Bản tiếng Anh gốc:** [`02-try-it-out.en.md`](./02-try-it-out.en.md)

---

# Trực quan hóa không gian 1024D

Cách hoạt động của khái niệm "độ gần" đa chiều

## Vấn đề với chuỗi ký tự

Tìm kiếm từ "car", bạn sẽ nhận được mọi tài liệu chứa từ "car". Bạn sẽ không tìm thấy "automobile", "vehicle", hay "my Civic needs new brakes" (chiếc Civic của tôi cần thay phanh mới).

Trong nhiều thập kỷ, tìm kiếm hoạt động theo cách đó: trả về kết quả dựa trên sự tương đồng về chuỗi ký tự chứ không phải ý nghĩa. Google đã liên tục cải tiến dần bằng kỹ thuật: từ điển từ đồng nghĩa ánh xạ "car" với "automobile", quy tắc tách gốc từ (stemming) nối "running" với "run", và việc khai thác hành vi nhấp chuột cho thấy những người tìm "NYC apartments" (căn hộ ở NYC) muốn kết quả giống như "Manhattan rentals" (thuê nhà ở Manhattan). Mối liên hệ giữa các chuỗi không khớp nhau ít nhiều đều phải được thiết lập thủ công.

**Embeddings** (vector nhúng) đã thay đổi hoàn toàn cách tiếp cận này với ý tưởng rằng **ý nghĩa** có thể là một *vị trí*. Bằng cách chuyển đổi văn bản thành tọa độ, các khái niệm tương tự nhau sẽ nằm gần nhau. Cách ánh xạ không gian ngữ nghĩa này không hề thủ công, mà **tự hình thành** (emergent) từ dữ liệu huấn luyện.

## Mã hóa (Encoding)

Hãy bắt đầu với một ví dụ đơn giản hóa.

Hãy tưởng tượng bạn chấm điểm mọi tài liệu trong một kho tri thức theo hai chiều: mức độ liên quan đến khủng long và mức độ liên quan đến tàu lượn siêu tốc. Những tài liệu có chủ đề tương tự nhau sẽ nằm gần nhau.

Hãy bắt đầu chỉ với ba nguồn tài liệu. Đặt từng nguồn vào vị trí mà bạn cho là phù hợp.

Mức độ liên quan đến **tàu lượn siêu tốc**? →

hoàn toàn không
          rất nhiều
          rất nhiều
          nhấp để đặt mục đã chọn

Mức độ liên quan đến **khủng long**? →

Các nguồn tài liệu

🦕
          Một cuốn sách thiếu nhi về khủng long nhấp để chọn

🎢
          Trang web về tàu lượn Velocicoaster nhấp để chọn

📚
          Cả một bộ bách khoa toàn thư nhấp để chọn

Bạn vừa ánh xạ ý nghĩa trong không gian 2D, biểu diễn tập hợp các tài liệu của chúng ta dựa trên nội dung của chúng.

## Truy xuất (Retrieval)

Bây giờ hãy tìm kiếm trong không gian này.

Hãy đặt một câu hỏi lên cùng biểu đồ với hai trục tọa độ đó. Bằng cách ánh xạ câu hỏi theo đúng logic bạn đã dùng để ánh xạ các nguồn tài liệu, bạn có thể chắc chắn rằng những mục nằm gần nhất sẽ là những mục liên quan nhất. Tính năng bổ sung: Dùng thanh trượt để điều chỉnh số lượng nguồn được truy xuất.

Số nguồn cần truy xuất (k):

2

Mức độ liên quan đến **tàu lượn siêu tốc**? →

hoàn toàn không
          rất nhiều
          rất nhiều
          nhấp để đặt câu hỏi

🦕🎢📚

Mức độ liên quan đến **khủng long**? →

Câu hỏi

❓ "Tàu lượn siêu tốc chủ đề khủng long nào hay nhất?"

nhấp vào biểu đồ để đặt

Đó chính là nguyên lý cốt lõi của **tìm kiếm tương đồng** (similarity search). Chúng ta biểu diễn câu hỏi lên không gian và tìm k mục gần nhất. Thay vì khớp từ khóa hay dùng bảng từ đồng nghĩa, chúng ta sử dụng khoảng cách gần nhau trong không gian đa chiều.

Hai trục tọa độ là một khởi đầu tốt. Nhưng hai chiều chỉ có thể biểu diễn hai khái niệm. Thế giới thực có nhiều hơn hai chủ đề, vì vậy chúng ta cần thêm nhiều **chiều** (dimensions).

## Thêm nhiều chiều hơn

Điều gì sẽ xảy ra nếu ta thêm trục thứ ba? Hãy thử dùng chủ đề **sinh học**.

Cuốn sách thiếu nhi đạt điểm cao (loài, môi trường sống, chế độ ăn). Bộ bách khoa toàn thư có đề cập một phần. Còn trang web Velocicoaster hầu như không nhắc tới.

Kéo để xoay.

Ba chiều, mỗi tài liệu có ba tọa độ. Trang web Velocicoaster giờ đây có tọa độ là (0.50, 0.90, 0.05) thay vì (0.50, 0.90).

Bây giờ hãy thử hình dung đến trục thứ tư.

Vì bản thân tôi chỉ tồn tại trong không gian 3 chiều nên tôi không thể tự hình dung được 😔 nhưng điều đó thực ra không quan trọng! Mỗi chiều mới chỉ đơn giản là thêm một tọa độ vào mỗi điểm và thêm một số hạng bình phương vào công thức tính khoảng cách. Khả năng biểu diễn trực quan trong không gian dừng lại ở 4D, nhưng toán học thì vẫn tiếp tục hoạt động.

Chúng ta sẽ phải tiến xa hơn rất nhiều so với 4D, vì các **embedding model** (mô hình nhúng) thực tế sử dụng khoảng một nghìn chiều. Mỗi tài liệu và mỗi truy vấn trở thành một điểm trong không gian nghìn chiều đó. "Tìm các tài liệu gần nhất" vẫn mang đúng ý nghĩa như trên biểu đồ 2D, chỉ là phép tính khoảng cách dài hơn mà thôi.

## Các trục không nhãn

Chúng ta đã tự chọn các trục: khủng long, tàu lượn siêu tốc, sinh học. Nhưng ai là người quyết định xem 1.024 chủ đề nào sẽ được đưa vào một embedding model thực tế?

Thực tế là không ai quyết định cả. Ý nghĩa của từng trục tự hình thành trong quá trình huấn luyện và giống như một hộp đen. Bạn không thể nhìn vào chiều thứ 847 và nói "đó là trục khủng long". Các chiều này không tương ứng với bất kỳ khái niệm cụ thể nào mà con người có thể gọi tên.

Điều này khiến việc suy luận về không gian trở nên khó khăn hơn. Chúng ta không thể kiểm tra chiều thứ 847 để hiểu tại sao hai đoạn văn bản lại nằm gần nhau, hay tại sao thứ chúng ta nghĩ lẽ ra phải gần lại nằm cách xa nhau.

## Văn bản dưới dạng tọa độ

Vậy ai là người gán các tọa độ đó? Đó là **embedding model**. Đầu vào là bất kỳ chuỗi văn bản nào, đầu ra là một danh sách các con số có độ dài cố định.

Văn bản
          "làm việc tại nhà"

→

Embedding
          [0.23, -0.87, 0.41, ...]

1.024 giá trị

Văn bản
          "Nhân viên có thể làm việc từ xa tối đa hai ngày mỗi tuần khi có sự chấp thuận của quản lý."

→

Embedding
          [0.71, 0.09, -0.33, ...]

1.024 giá trị

Đầu ra luôn có cùng độ dài (1.024 giá trị trong trường hợp cụ thể này, vì chúng ta đang sử dụng mô hình embeddings của VoyageAI) và điều này đúng bất kể đầu vào là ba từ hay ba đoạn văn. Một đoạn văn bản tương ứng với một điểm trong không gian. Embedding model đọc văn bản và xuất ra một **vector** duy nhất.

Những bạn rành toán sẽ nhận ra rằng "vector" và "tập tọa độ" thực chất không hoàn toàn thay thế cho nhau được, nhưng trong phạm vi bài học này, bạn có thể hình dung vector như địa chỉ nơi đoạn văn bản đó cư ngụ so với mọi thứ khác.

## Độ tương đồng

"Gần nhất" trên biểu đồ 2D của chúng ta có nghĩa là khoảng cách đường thẳng. Trong thực tế, tìm kiếm tương đồng sử dụng **cosine similarity** (độ tương đồng cosin) để thay thế. Cosine similarity đơn giản là một thước đo khác về mức độ giống nhau giữa hai đoạn văn bản, dựa trên hướng mà các vector trỏ tới thay vì khoảng cách giữa chúng.

Hãy tự mình thử xem! Chọn hai nguồn tài liệu để xem độ tương đồng cosin của chúng.

Nguồn A

❓
            🦕
            🎢
            📚

❓ Tàu lượn khủng long hay nhất?

0.420.81-0.120.330.67-0.050.28...0.59

Nguồn B

❓
            🦕
            🎢
            📚

🦕 Sách thiếu nhi về khủng long

0.850.110.63-0.220.140.71-0.08...0.33

Độ tương đồng cosin
          0.2894

-1 *trái ngược*
            0 *không liên quan*
            1 *giống hệt*

Hãy thử so sánh trang web Velocicoaster với cuốn sách về khủng long — hai vector của chúng trỏ theo những hướng rất khác nhau. Bộ bách khoa toàn thư nằm ở khoảng giữa mọi thứ, điều này hoàn toàn hợp lý vì nó cái gì cũng biết một chút nhưng không chuyên sâu vào lĩnh vực nào cả.
