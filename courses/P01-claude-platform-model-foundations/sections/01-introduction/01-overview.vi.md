# 1.1 — Tổng quan

- **Khóa học:** Nền tảng & Hệ thống Model Claude · **Chương 1:** Giới thiệu
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh gốc:** [`01-overview.en.md`](./01-overview.en.md)

---

*Học phần 1 · Giới thiệu · · · 5 phút*

Phần lớn người dùng chuyên nghiệp bắt đầu với Claude bằng cách tìm hiểu một vài việc mà công cụ này làm tốt. Cách tiếp cận đó mang lại kết quả ổn với những tác vụ đơn giản.

Tuy nhiên, với các công việc lặp lại hằng ngày, dự án nhóm và những sản phẩm đầu ra cần vượt qua khâu thẩm định nghiêm ngặt, các quyết định lựa chọn tính năng trong Claude *trước khi* viết bất kỳ prompt nào mới là yếu tố quyết định giới hạn chất lượng cho kết quả của phiên làm việc.

Học phần này xây dựng khung tư duy cho bốn quyết định cốt lõi đứng trước mỗi lần tương tác với Claude: chọn điểm truy cập (entry point) nào, kích hoạt tính năng năng lực nào, chọn model nào và quản lý ngữ cảnh xuyên suốt phiên làm việc ra sao. Bốn quyết định này phân định rõ giữa một phiên làm việc kế thừa mượt mà từ công việc trước đó với một phiên phải thiết lập lại liên tục từ đầu.

## Sau khi hoàn thành học phần này, bạn sẽ có thể:

- 1. Chọn đúng điểm truy cập (entry point) và bộ tính năng của Claude phù hợp cho từng tác vụ chuyên môn.
- 2. Phân biệt Haiku, Sonnet và Opus dựa trên đặc điểm năng lực và mức độ phù hợp với tác vụ.
- 3. Đối chiếu việc lựa chọn model với yêu cầu tác vụ, bao gồm sự đánh đổi giữa chất lượng, tốc độ và khối lượng xử lý.
- 4. Kiểm soát giới hạn ngữ cảnh và sử dụng tính năng Memory để duy trì tính liên tục giữa các phiên làm việc.

Nội dung học phần này bao gồm

Bốn quyết định định hình giới hạn chất lượng cho mọi phiên làm việc với Claude: điểm truy cập, lớp năng lực, model và quản lý ngữ cảnh. Học phần này xây dựng khung tư duy cho cả bốn yếu tố. Mọi học phần tiếp theo đều mặc định bạn đã có thể tự đưa ra các quyết định này mà không cần quay lại xem lại.

Tuyên bố miễn trừ trách nhiệm / Lưu ý về Nội dung Đào tạo

Chúng tôi xây dựng khóa học Associate — Học phần 1: Claude Platform & Model Foundations nhằm giúp bạn giải quyết công việc thực tế với Claude; vui lòng xem đây là tài liệu mang tính đào tạo. Nội dung không cấu thành tư vấn pháp lý, tài chính hay tư vấn chuyên môn khác, vì vậy hãy điều chỉnh kiến thức cho phù hợp với hoàn cảnh cụ thể của bạn. Sản phẩm và dịch vụ của chúng tôi phát triển rất nhanh nên một số nội dung có thể sai sót hoặc lỗi thời; hãy nhớ kiểm chứng lại trên trang web hoặc tài liệu chính thức của Anthropic. Các ví dụ và kịch bản trong khóa học chỉ mang tính minh họa và thường là hư cấu. Việc nhắc tới một công ty hay sản phẩm nào đó không đồng nghĩa với việc Anthropic bảo chứng cho họ, họ bảo chứng cho Anthropic, hay hai bên có quan hệ liên kết. Ngoài ra, việc bạn sử dụng sản phẩm và dịch vụ của Anthropic chịu sự điều chỉnh của các điều khoản, chính sách và tài liệu chính thức của chúng tôi; nếu có bất kỳ mâu thuẫn nào với nội dung khóa học, các văn bản đó sẽ được ưu tiên áp dụng.
