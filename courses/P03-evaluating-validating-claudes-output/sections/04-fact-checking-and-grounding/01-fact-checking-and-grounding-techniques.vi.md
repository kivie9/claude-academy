# 4.1 — Kỹ thuật Kiểm chứng Dữ kiện & Neo nguồn (Grounding)

- **Khóa học:** Đánh giá & Thẩm định Đầu ra của Claude · **Chương 4:** Kiểm chứng Dữ kiện & Neo nguồn
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluating-validating-claudes-output/486637/scorm/38okzl3o5djsl
- **Bản tiếng Anh gốc:** [`01-fact-checking-and-grounding-techniques.en.md`](./01-fact-checking-and-grounding-techniques.en.md)

---

*Bài giảng · Kiểm chứng Dữ kiện & Neo nguồn · · · 10 phút*

Lớp kiểm chứng mạnh nhất là lớp được cài sẵn ngay trong prompt, trước cả khi đầu ra hình thành.

Chỉ cần vài thói quen viết prompt là bạn đã chặn được ảo giác từ gốc thay vì chạy theo sửa sau khi xong việc, đồng thời khiến phần còn lại dễ kiểm toán hơn rất nhiều.

### Thẻ: Viết prompt để dễ kiểm chứng

**Cho phép nói "Tôi không biết".** Nêu rõ với Claude rằng thừa nhận sự không chắc chắn là hoàn toàn chấp nhận được. Nếu thiếu sự cho phép đó, một model chịu áp lực phải trả lời sẽ dễ điền vào chỗ trống bằng thông tin tự suy diễn.

**Giới hạn trong nguồn được cung cấp.** Khi làm việc với tài liệu, hãy chỉ dẫn Claude chỉ trả lời dựa trên tài liệu bạn đưa và gắn cờ mọi điểm mà tài liệu không đề cập. Cách này chuyển tác vụ từ sinh văn bản mở sang truy xuất có giới hạn.

**Yêu cầu trích dẫn kiểm chứng được.** Đòi hỏi nguồn cụ thể và vị trí chính xác đứng sau mỗi nhận định ở dạng bạn có thể tự tra cứu lại. Một trích dẫn không truy vết được thì không phải là trích dẫn.

### Thẻ: Kỹ thuật neo nguồn (Grounding)

**Trích dẫn trước, phân tích sau.** Với tài liệu dài, hãy yêu cầu Claude trích xuất nguyên văn các đoạn làm căn cứ trước khi rút ra kết luận. Neo phần phân tích vào các câu trích dẫn giúp cả mạch lập luận lẫn sai sót đều hiện rõ.

**So sánh Best-of-N.** Chạy lại cùng một yêu cầu và đối chiếu kết quả. Chỗ nào các lần chạy trùng khớp thì độ tin cậy tăng lên; chỗ nào phân kỳ thì đó chính là điểm mờ cần con người xem kỹ.

**Đối chiếu với nguồn thẩm quyền.** Với các nhận định quan trọng, hãy kiểm tra bằng nguồn tham chiếu tin cậy bên ngoài thay vì một câu trả lời thứ hai của Claude. Các công cụ tích hợp trong sản phẩm cũng hỗ trợ bước này: Claude for Excel có thể tạo trích dẫn tới từng ô tính, nối thẳng con số về dữ liệu đầu vào.

### Thẻ: Câu prompt mẫu nguyên văn

## Các kỹ thuật dưới dạng prompt dùng ngay

Mỗi kỹ thuật là một cụm câu bạn có thể dán vào dùng ngay. Cách chọn từ ngữ chính là kỹ năng.

Cho phép không biết

"Nếu câu trả lời không được chứng minh bởi các tài liệu tôi đã cung cấp, hãy nói rõ điều đó thay vì tự ước lượng. Bạn hoàn toàn có thể trả lời 'các tài liệu được cung cấp không đề cập đến nội dung này.'"

Giới hạn nguồn tài liệu

"Chỉ trả lời bằng thông tin trong hợp đồng đính kèm. Không sử dụng kiến thức tổng quát bên ngoài. Với bất kỳ nội dung nào hợp đồng không đề cập, hãy liệt kê dưới mục 'Không nằm trong phạm vi tài liệu này.'"

Trích dẫn kiểm toán được

"Với mỗi nhận định, hãy trích dẫn số mục và số điều khoản tương ứng trong ngoặc đơn để tôi có thể đối chiếu lại với tài liệu gốc."

Neo theo trích dẫn nguyên văn

"Trước khi phân tích, hãy trích xuất nguyên văn các câu trong tài liệu có liên quan trực tiếp đến câu hỏi của tôi. Sau đó chỉ xây dựng phần phân tích dựa trên các trích dẫn đó."

Danh sách kiểm tra trước khi tin dùng

Trước khi dựa vào một đầu ra: tôi đã cho phép Claude thừa nhận sự bất định chưa, đã giới hạn phạm vi nguồn khi cần chưa, đã yêu cầu trích dẫn kiểm toán được chưa, và đã kiểm chứng các nhận định quan trọng bằng nguồn có thẩm quyền chưa? Cài sẵn những điều này vào prompt luôn rẻ hơn việc đi khôi phục niềm tin sau khi đầu ra gặp sự cố.
