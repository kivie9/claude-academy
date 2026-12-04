# 8.1 — Bài kiểm tra Học phần 1 · Lựa chọn Nền tảng & Model

- **Khóa học:** Nền tảng & Hệ thống Model Claude · **Chương 8:** Học phần 1
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh gốc:** [`01-module-1-quiz-platform-and-model-selection.en.md`](./01-module-1-quiz-platform-and-model-selection.en.md)

---

*Bài kiểm tra · Học phần 1 · · · 5 phút*

Năm câu hỏi tình huống. Mỗi câu đưa ra một bối cảnh công việc chuyên môn; hãy chọn phương án áp dụng đúng nhất khung lựa chọn của học phần. Thời lượng khoảng năm phút.

Câu 1

Một chuyên viên phân tích vận hành thực hiện đối soát tồn kho hằng tuần. Mỗi tuần, cô tải lên một tệp tồn kho mới, đối chiếu với tài liệu ngưỡng đặt hàng lại vốn không hề thay đổi suốt một năm qua, và xuất ra một báo cáo ngoại lệ theo định dạng chuẩn. Cấu hình nào phù hợp nhất với quy trình này?

A. Mở một cuộc trò chuyện Chat mới mỗi tuần, dán tài liệu ngưỡng và tệp tồn kho vào

B. Tạo một Project với tài liệu ngưỡng nằm trong kho tri thức, chỉ dẫn cố định cho định dạng báo cáo ngoại lệ và Code Execution cho các phép tính đối chiếu

C. Dùng Research với tệp tồn kho tải lên mỗi tuần

D. Lưu lại các Artifacts từ phiên mỗi tuần làm cơ chế duy trì ngữ cảnh chính

Tác vụ lặp lại (Project), tài liệu tham chiếu ổn định (kho tri thức), định dạng đầu ra nhất quán (chỉ dẫn cố định hoặc Skill) và đối chiếu số liệu chính xác (Code Execution).

Câu 2

Một chuyên viên hoạch định tài chính yêu cầu Claude tính lãi kép cho một kịch bản danh mục đầu tư với năm biến đầu vào. Cách tiếp cận nào cho ra kết quả đáng tin cậy nhất?

A. Yêu cầu Claude tính trực tiếp trong một cuộc trò chuyện Chat rồi tự kiểm tra lại kết quả thủ công

B. Tải các biến số lên một Project và yêu cầu Claude ước lượng con số

C. Dùng Code Execution để chạy phép tính và trả về kết quả đã được kiểm chứng

D. Dùng Research để tìm các kịch bản danh mục tương đồng từ nguồn công khai

Code Execution tạo ra kết quả tính toán đã kiểm chứng. Việc sinh văn bản thông thường chỉ cho ra ước lượng nghe có lý nhưng dễ sai sót.

Câu 3

Một nhóm pháp chế cần rà soát 500 hợp đồng nhà cung cấp tiêu chuẩn và phân loại từng hợp đồng theo mức rủi ro thấp, trung bình hoặc cao dựa trên một bảng tiêu chí rõ ràng, rành mạch. Tiêu chí phân loại không có điểm mơ hồ và tác vụ sẽ chạy xong trọn vẹn trong một phiên. Model nào phù hợp nhất?

A. Opus, để đạt độ chính xác cao nhất trên nội dung pháp lý

B. Sonnet, để đạt hiệu năng cân bằng cho mọi tác vụ chuyên môn

C. Haiku, để phân loại có cấu trúc nhanh chóng và tiết kiệm ở khối lượng lớn

D. Model mặc định, vì không thể điều chỉnh lựa chọn model cho loại tác vụ này

Phân loại có cấu trúc ở khối lượng lớn với bảng tiêu chí rõ ràng là bài toán điển hình của Haiku. Opus chỉ phù hợp khi việc phân loại đòi hỏi phán đoán tinh tế.

Câu 4

Một chuyên gia tư vấn đã làm việc trong một phiên Claude duy nhất suốt hai tiếng cho một bài phân tích phức tạp. Trong 30 phút gần đây, câu trả lời không còn bám theo khung phân tích mà cô đã thiết lập từ đầu phiên. Cách ứng phó phù hợp nhất là gì?

A. Nâng cấp model lên Opus để khôi phục chất lượng đầu ra

B. Nhắc lại khung phân tích trong cuộc trò chuyện hiện tại để khôi phục ngữ cảnh

C. Mở một cuộc trò chuyện mới, dán bản tóm tắt các quyết định và tiến độ hiện tại rồi tiếp tục từ đó

D. Bật Research để cung cấp thêm ngữ cảnh bên ngoài cho Claude

Phiên làm việc đã gặp tình trạng suy giảm ngữ cảnh. Bắt đầu cuộc trò chuyện mới từ bản tóm tắt là phản ứng đúng. Nhắc lại chỉ dẫn (B) chỉ kéo dài thêm một phiên đã suy giảm. Đổi cấp model (A) không giải quyết được vấn đề cạn kiệt ngữ cảnh.

Câu 5

Một chuyên gia tư vấn làm việc đồng thời cho hai khách hàng riêng biệt trên Claude và muốn đảm bảo ngữ cảnh từ các phiên của Khách hàng A không xuất hiện trong các phiên của Khách hàng B. Cấu hình đúng là gì?

A. Dùng chế độ ẩn danh (Incognito mode) cho mọi phiên để chặn hoàn toàn việc lưu Memory

B. Xóa Memory thủ công vào đầu mỗi phiên trước khi chuyển khách hàng

C. Thiết lập Project riêng cho từng tài khoản khách hàng và sử dụng Memory theo phạm vi Project

D. Dùng một cấp model khác nhau cho mỗi khách hàng để tách biệt ngữ cảnh

Memory theo phạm vi Project giữ cho ngữ cảnh Memory của từng Project tách biệt nhau. Tạo Project riêng cho từng khách hàng kết hợp Memory theo phạm vi Project là cấu hình đúng.

Nộp bài kiểm tra Bỏ qua lúc này
