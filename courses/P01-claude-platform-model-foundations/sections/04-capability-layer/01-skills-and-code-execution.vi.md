# 4.1 — Skills và Code Execution

- **Khóa học:** Nền tảng & Hệ thống Model Claude · **Chương 4:** Lớp tính năng năng lực
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh gốc:** [`01-skills-and-code-execution.en.md`](./01-skills-and-code-execution.en.md)

---

*Bài giảng · Lớp tính năng năng lực · · · 12 phút*

Điểm truy cập quyết định nơi bạn làm việc. Lớp tính năng năng lực quyết định những gì Claude có thể làm được bên trong điểm truy cập đó.

Ba tính năng mở rộng hành vi tạo văn bản mặc định của Claude theo hướng thiết thực cho công việc chuyên môn gồm: **Skills** để chuẩn hóa quy trình, **Code Execution** để tính toán có kiểm chứng và **Memory** để duy trì tính liên tục giữa các phiên.

## Mô hình bốn lớp

Hãy hình dung mối quan hệ giữa các lớp theo cách sau:

Lớp

#### Projects lưu giữ ngữ cảnh

Lật thẻ ↻

Kiến thức nền và các chỉ dẫn cố định áp dụng cho luồng công việc này.

Lớp

#### Skills định nghĩa quy trình

Lật thẻ ↻

Cách một tác vụ cụ thể cần được thực thi một cách nhất quán qua mọi lần chạy.

Lớp

#### Code Execution kiểm chứng phép tính

Lật thẻ ↻

Khi kết quả bắt buộc phải chính xác, không chỉ dừng ở mức có vẻ hợp lý.

Lớp

#### Memory duy trì tính liên tục

Lật thẻ ↻

Các dữ kiện quan trọng được mang sang các phiên tiếp theo mà không cần nhập lại.

Các lớp này hoạt động độc lập với nhau. Bạn có thể kết hợp tùy ý dựa trên yêu cầu tác vụ. Một câu hỏi đơn lẻ không cần lớp nào cả, trong khi một quy trình phân tích lặp lại hằng tuần có thể dùng cả bốn lớp.

### Thẻ: Skills

Skills là các quy trình có thể tái sử dụng. Anthropic cung cấp sẵn các Skill tích hợp cho những tác vụ chuyên môn phổ biến: tạo, chỉnh sửa và phân tích bảng tính Excel, tài liệu Word, slide PowerPoint và tệp PDF. Bạn cũng có thể thêm Custom Skills trong phần cài đặt cho các quy trình đặc thù. Skills được lưu ở cấp độ tài khoản chứ không nằm riêng trong một Project nào, và Claude sẽ tự động kích hoạt chúng khi phù hợp ở bất kỳ cuộc trò chuyện nào, dù trong hay ngoài Project. Cấu hình riêng của Project là chỉ dẫn cố định và kho tri thức; còn một Skill đang bật sẽ hướng dẫn Claude tuân theo một quy trình xác định cho loại tác vụ đó một cách nhất quán ở mọi nơi áp dụng.

**Có hai điều cần lưu ý về Skills:**

Thứ nhất, Skills giúp giảm độ biến thiên nhưng không triệt tiêu hoàn toàn. Một Skill tạo báo cáo tuần theo đúng mẫu cố định vẫn sẽ viết ra câu chữ khác nhau ở mỗi lần chạy. Bước rà soát vẫn cần giữ lại trong quy trình của bạn bất kể Skill được cấu hình tốt đến đâu.

Thứ hai, Skills đòi hỏi bước đánh giá mức độ tin cậy. Một Skill có quyền truy cập vào mọi thứ bạn cấp cho Claude trong phiên làm việc. Trước khi bật một Skill của bên thứ ba, hãy kiểm tra nguồn gốc và các quyền mà nó yêu cầu. Skills do Anthropic cung cấp và Skills được tổ chức của bạn phê duyệt là điểm khởi đầu ít rủi ro hơn. Học phần 6 sẽ trình bày đầy đủ cách đánh giá này.

### Thẻ: Code Execution

Code Execution là môi trường tính toán cô lập (sandbox) của Claude. Claude tự viết và chạy mã nguồn bên trong môi trường này rồi trả về kết quả. Bạn không cần tự viết code.

**Vì sao sự khác biệt này quan trọng:** Claude tạo văn bản bằng cách dự đoán chuỗi từ tiếp theo có xác suất cao nhất. Cơ chế này rất tốt cho tác vụ ngôn ngữ. Nhưng với phép tính, nó có thể sinh ra những con số trông hợp lý nhưng chưa chắc đúng. Code Execution tạo ra kết quả đã kiểm chứng bằng cách thực sự chạy phép tính.

Hãy dùng Code Execution thay vì yêu cầu Claude tự nhẩm tính khi:

- Bất kỳ đầu ra số học nào sẽ được sử dụng hoặc đưa vào báo cáo (phép tính, dự phóng, tổng hợp số liệu)

- Dữ liệu cần được biến đổi hoặc làm sạch (chuẩn hóa ngày tháng, khử trùng lặp, định dạng trường dữ liệu)

- Đầu ra cần là biểu đồ hoặc hình ảnh trực quan hóa

- Đầu ra cần là một tệp thực sự tải xuống được (.xlsx, .pptx, .docx, .pdf)
