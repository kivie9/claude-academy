# 6.1 — Giới thiệu về Retrieval Augmented Generation

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276780
- **Bản tiếng Anh gốc:** [`01-introducing-retrieval-augmented-generation.en.md`](./01-introducing-retrieval-augmented-generation.en.md)

---

Retrieval Augmented Generation (RAG — tạo sinh tăng cường truy xuất) là một kỹ thuật giúp bạn làm việc với các tài liệu lớn bằng cách chia nhỏ chúng thành nhiều phần và chỉ đưa cho Claude những đoạn (chunk) liên quan nhất cho từng câu hỏi. Thay vì làm mô hình bị quá tải với toàn bộ báo cáo tài chính dài 800 trang, RAG cho phép bạn trích xuất đúng những phần cần thiết để trả lời các truy vấn cụ thể.

## Vấn đề với các tài liệu lớn

Khi bạn có một tài liệu khổng lồ và muốn hỏi Claude những câu hỏi cụ thể về nó, bạn sẽ đối mặt với một thách thức cơ bản: làm sao để cung cấp đúng thông tin cho Claude mà không chạm ngưỡng giới hạn hay làm giảm hiệu năng?

Hãy thử đặt câu hỏi "Công ty này có những yếu tố rủi ro nào?" đối với một tài liệu tài chính dài. Tài liệu đó có chứa câu trả lời, nhưng Claude cần tiếp cận được phần nội dung liên quan mới có thể hỗ trợ bạn.

## Phương án 1: Đưa toàn bộ nội dung vào prompt

Cách tiếp cận đơn giản nhất là trích xuất toàn bộ văn bản từ tài liệu và nhồi hết vào một prompt duy nhất:

Phương pháp này có những hạn chế nghiêm trọng:

- Giới hạn token cứng đồng nghĩa với việc các tài liệu quá dài đơn giản là sẽ không thể chứa hết

- Claude hoạt động kém hiệu quả hơn khi xử lý các prompt cực kỳ dài

- Prompt càng lớn thì chi phí càng cao và thời gian xử lý càng lâu

- Hiệu năng giảm sút khi có quá nhiều thông tin cần phải sàng lọc

## Phương án 2: Chia nhỏ tài liệu thành các chunk

RAG áp dụng một hướng tiếp cận thông minh hơn bằng cách tiền xử lý tài liệu thành các phần dễ quản lý, sau đó chỉ truy xuất những chunk liên quan cho từng câu hỏi.

Cách hoạt động như sau:

- Chia tài liệu thành các chunk nhỏ hơn (Triển vọng chiến lược, Yếu tố rủi ro, Bảng cân đối kế toán, v.v.)

- Khi người dùng đặt câu hỏi, phân tích xem họ đang tìm kiếm điều gì

- Tìm các chunk liên quan nhất đến câu hỏi đó

- Chỉ đưa các chunk liên quan đó vào prompt gửi cho Claude

Với câu hỏi về rủi ro của công ty, hệ thống sẽ xác định và truy xuất chunk "Yếu tố rủi ro" (Risk Factors), cung cấp cho Claude ngữ cảnh tập trung và phù hợp thay vì toàn bộ tài liệu.

## Lợi ích của RAG

- Claude có thể tập trung vào đúng phần nội dung liên quan nhất

- Mở rộng quy mô tốt cho các tài liệu rất lớn và nhiều tài liệu cùng lúc

- Hoạt động trên cả bộ sưu tập tài liệu chứ không chỉ từng tệp đơn lẻ

- Prompt nhỏ hơn đồng nghĩa với việc xử lý nhanh hơn và chi phí thấp hơn

## Thách thức khi dùng RAG

RAG kéo theo những độ phức tạp mới mà bạn cần quản lý:

- Đòi hỏi bước tiền xử lý để chia nhỏ tài liệu thành các chunk

- Cần một cơ chế tìm kiếm để xác định các chunk liên quan

- Các chunk được truy xuất có thể không chứa đầy đủ ngữ cảnh cần thiết

- Có nhiều cách khác nhau để chia nhỏ văn bản (chunk) — cách tiếp cận nào hiệu quả nhất?

Bạn có thể chia chunk tài liệu theo các phần bằng nhau, theo tiêu đề và đề mục, theo ngữ nghĩa, hoặc theo các chiến lược khác. Mỗi cách tiếp cận đều có những đánh đổi riêng mà bạn cần cân nhắc cho trường hợp sử dụng cụ thể của mình.

## Khi nào nên sử dụng RAG

RAG phát huy thế mạnh khi bạn làm việc với các tài liệu lớn hoặc bộ sưu tập tài liệu, nơi người dùng đặt những câu hỏi cụ thể chỉ cần đến một phần nội dung. Độ phức tạp ở khâu tiền xử lý sẽ hoàn toàn xứng đáng khi bạn cần mở rộng vượt quá giới hạn của một prompt đơn lẻ, khi muốn phản hồi nhanh hơn, hoặc khi cần kiểm soát chi phí trên nhiều lượt truy vấn.

Điểm mấu chốt là phân tích xem chi phí kỹ thuật phát sinh khi triển khai chia chunk, tìm kiếm và truy xuất có hợp lý cho ứng dụng cụ thể của bạn hay không. Đôi khi cách tiếp cận đơn giản "đổ mọi thứ vào một prompt" đã hoạt động ổn thỏa — nhưng trong những trường hợp khác, RAG lại trở nên thiết yếu để hệ thống của bạn khả thi và đạt hiệu năng cao.
