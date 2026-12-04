# 3.2 — Phân rã một Tình huống Song song

- **Khóa học:** Viết Prompt & Thực thi Tác vụ · **Chương 3:** Phân rã Tác vụ
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/prompting-task-execution/486636/scorm/2dk4fzu1k4lj
- **Bản tiếng Anh gốc:** [`02-decompose-a-parallel-case.en.md`](./02-decompose-a-parallel-case.en.md)

---

*Bài giảng · Phân rã Tác vụ · · · nằm trong Bài 3*

Ba sản phẩm đầu ra, một nền tảng chung: hãy chạy bước trích xuất dùng chung trước.

Kịch bản

Một quản lý truyền thông cần chuyển một tài liệu thay đổi chính sách dày đặc dài 20 trang thành: một thông báo nội bộ, một bộ câu hỏi thường gặp (FAQ) cho nhân viên và một bản tóm tắt ngắn cho ban điều hành. Trước khi đọc tiếp, hãy thử tự phân rã công việc này thành chuỗi các bước có thứ tự để chạy cùng Claude.

## Cách phân rã mẫu

**Bước 1:** Trích xuất các thay đổi cốt lõi từ tài liệu chính sách và ý nghĩa thực tế của từng thay đổi.

**Bước 2:** Xác nhận bản trích xuất đã đầy đủ và chính xác trước khi xây dựng bất kỳ nội dung nào dựa trên nó.

**Bước 3:** Soạn thông báo cho nhân viên từ danh sách thay đổi đã xác nhận, điều chỉnh giọng điệu cho đối tượng đại chúng.

**Bước 4:** Soạn bộ FAQ, dự đoán trước những câu hỏi nhân viên nhiều khả năng sẽ thắc mắc về các thay đổi đó.

**Bước 5:** Soạn bản tóm tắt cho ban điều hành, cô đọng lại thành các quyết định và mức độ tác động.

## Vì sao lại sắp xếp theo thứ tự này

Bước 1 và Bước 2 xây dựng một nền tảng đã kiểm chứng để cả ba sản phẩm đầu ra cùng dựa vào. Nếu vội soạn bất kỳ tài liệu nào trước khi danh sách thay đổi được xác nhận, bạn có nguy cơ nhân bản cùng một lỗi đọc hiểu sang cả ba tài liệu. Hãy xếp bước trích xuất dùng chung có độ rủi ro cao lên đầu tiên, rồi mới đến các bản nháp song song phía sau.
