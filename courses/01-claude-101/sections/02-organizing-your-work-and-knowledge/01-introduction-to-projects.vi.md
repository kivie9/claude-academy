# 2.1 — Giới thiệu về Projects

- **Khóa học:** Claude 101 · **Chương 2:** Tổ chức công việc và kiến thức của bạn
- **Link bài học gốc:** https://academy.claude.com/courses/claude-101/introduction-to-projects
- **Bản tiếng Anh gốc:** [`01-introduction-to-projects.en.md`](./01-introduction-to-projects.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Mẹo hay
> Hãy đặt tên file thật mô tả rõ nội dung. Claude sử dụng tên file để hiểu và
> truy xuất đúng thông tin, nên tên như "Q4-2024-Brand-Guidelines.pdf" sẽ hữu ích hơn
> nhiều so với "document1.pdf."

## Bạn sẽ học được gì

*Thời lượng dự kiến: 14 phút*

Sau khi hoàn thành bài học này, bạn sẽ có thể:

- Giải thích được Projects là gì và khi nào nên sử dụng chúng

- Tạo một project mới với tên, mô tả và thiết lập quyền hiển thị

- Thêm tài liệu và tệp tin vào cơ sở tri thức (knowledge base) của project

- Viết hướng dẫn (instructions) hiệu quả cho project để định hướng hành vi của Claude

- Chia sẻ Projects với đồng đội (dành cho người dùng gói Claude for Work — Team và Enterprise)

## Video

## Điểm chính cần nhớ

- **Projects là các không gian làm việc độc lập** với bộ nhớ, lịch sử trò chuyện, cơ sở tri thức và hướng dẫn tùy chỉnh riêng. Hãy xem chúng như những môi trường chuyên biệt dành cho từng luồng công việc cụ thể.

- **Tri thức của project (project knowledge) giúp nâng cao khả năng thấu hiểu của Claude** bằng cách cho phép bạn tải lên các tài liệu liên quan để Claude tham chiếu xuyên suốt mọi cuộc trò chuyện trong project đó. Bạn không cần phải tải lại cùng một file mỗi lần nữa.

- **Hướng dẫn của project (project instructions) định hướng cách Claude hành xử**—bạn có thể chỉ định giọng điệu, mức độ chuyên môn, phong cách phản hồi và nhiều yếu tố khác. Những hướng dẫn này được áp dụng cho mọi cuộc hội thoại trong project.

- **Projects tự động mở rộng quy mô.** Khi cơ sở tri thức của bạn tiệm cận giới hạn ngữ cảnh, Claude sẽ chuyển sang tìm kiếm trong tri thức project và chỉ nạp vào những phần liên quan, giúp mở rộng sức chứa lên đến 10 lần mà vẫn duy trì chất lượng phản hồi.

- **Với người dùng Claude for Work, Projects hỗ trợ cộng tác nhóm.** Hãy chia sẻ Projects với đồng đội để mọi người cùng tận dụng chung một ngữ cảnh, bộ hướng dẫn và lượng tri thức đã tích lũy.

## Projects là gì?

Projects là lựa chọn lý tưởng để lưu trữ tri thức mà Claude cần tham chiếu, sắp xếp các cuộc trò chuyện liên quan xoay quanh một chủ đề hoặc mảng công việc cụ thể, và cộng tác với các thành viên trong nhóm cần dùng chung một ngữ cảnh.

### Khi nào nên sử dụng Projects

Projects đặc biệt hữu ích khi bạn làm việc trên một đầu việc liên tục—chứ không chỉ là một câu hỏi đơn lẻ. Hãy cân nhắc tạo một project khi quy trình làm việc của bạn có:

- **Tài liệu tham khảo dùng lặp đi lặp lại** (ghi chú cuộc họp, kết quả khảo sát, báo cáo, dữ liệu lịch sử, v.v.)

- **Yêu cầu nhất quán** về cách Claude phản hồi (luôn dùng ngôn ngữ trang trọng, luôn trích dẫn nguồn, luôn tuân theo mẫu có sẵn)

- **Nhu cầu cộng tác nhóm**, nơi nhiều người cần làm việc dựa trên cùng một nền tảng thông tin

## Tạo project đầu tiên của bạn

Việc thiết lập một project chỉ mất vài phút. Dưới đây là các bước để bắt đầu:

### Bước 1: Thiết lập project

- Di chuột qua thanh bên trái và nhấp vào "Projects", hoặc truy cập trực tiếp vào claude.ai/projects

- Nhấp vào "+ New Project" ở góc trên bên phải

- Đặt cho project một cái tên mô tả rõ ràng (ví dụ: "Q4 Marketing Campaign" hoặc "Product Documentation")

- Thêm mô tả ngắn gọn về những gì bạn đang thực hiện. Dù Claude không trực tiếp đọc phần mô tả này, nó giúp bạn và đồng đội hiểu rõ mục đích của project.

- Chọn thiết lập quyền hiển thị: giữ ở chế độ riêng tư hoặc chia sẻ với tổ chức của bạn (dành cho người dùng Claude for Work)

### Bước 2: Thêm hướng dẫn cho project

Hướng dẫn của project cho Claude biết cách hành xử xuyên suốt mọi cuộc hội thoại trong project này. Nhấp vào "Instructions" để mở bảng nhập hướng dẫn.

Một bộ hướng dẫn project tốt thường bao gồm:

- **Ngữ cảnh về công việc bạn đang làm:** "Project này dùng để tạo nội dung marketing cho sản phẩm phần mềm B2B của chúng tôi."

- **Hướng dẫn quy trình:** "Trước tiên hãy lên cấu trúc bài blog thu hút nhóm độc giả này, sau đó mới viết bản nháp."

- **Sở thích về giọng điệu và văn phong:** "Sử dụng giọng văn chuyên nghiệp nhưng gần gũi. Tránh dùng từ ngữ chuyên ngành quá mức khi có thể."

- **Các yêu cầu cụ thể:** "Luôn thêm lời kêu gọi hành động (call-to-action) ở cuối nội dung marketing."

Sau khi viết xong hướng dẫn, hãy nhấp vào "Save instructions." Các hướng dẫn này sẽ áp dụng cho mọi cuộc trò chuyện trong project và hoạt động song song với bất kỳ tùy chọn người dùng và phong cách nào bạn đã thiết lập.

Bạn cũng có thể dùng hướng dẫn của project để tự động hóa quy trình — ví dụ: "Khi tôi tải lên bản ghi cuộc họp, hãy tạo bản tóm tắt có cấu trúc theo mẫu này." Hãy xem phần hướng dẫn như cách lập trình hành vi của Claude riêng cho project này.

### Bước 3: Xây dựng cơ sở tri thức

Cơ sở tri thức của project là nơi bạn tải lên các tài liệu mà Cla

- Tài liệu tham khảo (bộ nhận diện thương hiệu, hướng dẫn văn phong, biểu mẫu)

- Tài liệu nền (báo cáo nghiên cứu, ghi chú cuộc họp, tài liệu yêu cầu)

- Các bài mẫu mà bạn muốn Claude mô phỏng theo

- Tài liệu kỹ thuật hoặc đặc tả hệ thống

Mẹo hay

Hãy đặt tên file thật mô tả rõ nội dung. Claude sử dụng tên file để hiểu và
truy xuất đúng thông tin, nên tên như "Q4-2024-Brand-Guidelines.pdf" sẽ hữu ích hơn
nhiều so với "document1.pdf."

### Cách Projects xử lý các cơ sở tri thức lớn

Có thể bạn thắc mắc điều gì sẽ xảy ra khi bạn tải lên rất nhiều nội dung. Projects tự động mở rộng quy mô để xử lý khối lượng dữ liệu lớn thông qua một quy trình gọi là Retrieval Augmented Generation (RAG - Tạo sinh tăng cường truy xuất). Hiểu đơn giản là Claude có thể tự động tìm và sử dụng những phần liên quan nhất trong các tài liệu bạn đã tải lên khi trả lời, mà bạn không cần phải chỉ đích danh file nào để xem.

Khi tri thức của project tiệm cận giới hạn **context window** (cửa sổ ngữ cảnh), Claude sẽ ngừng nạp toàn bộ nội dung cùng lúc và chuyển sang tìm kiếm trong các file của project, chỉ truy xuất những phần liên quan đến câu hỏi của bạn. Điều này giúp mở rộng sức chứa của project lên đến 10 lần mà vẫn giữ vững chất lượng phản hồi.

Bạn sẽ thấy một chỉ báo trực quan khi project của mình được bật RAG, nhưng trải nghiệm sử dụng vẫn không thay đổi—bạn vẫn có thể tải tài liệu lên, trò chuyện với Claude và nhận các câu trả lời bám sát ngữ cảnh.

## Làm việc trong project của bạn

Sau khi thiết lập xong project, bạn có thể bắt đầu trò chuyện với Claude. Mỗi cuộc hội thoại trong project sẽ tự động có quyền truy cập vào cơ sở tri thức và tuân theo hướng dẫn của project.

## Tính năng cộng tác

Đối với người dùng các gói Claude for Work (Team và Enterprise), Projects còn trở nên mạnh mẽ hơn nữa nhờ các tính năng cộng tác.

### Các cấp độ phân quyền

Khi chia sẻ một project, bạn có thể chọn một trong ba cấp độ quyền hạn:

- **Can view (Có thể xem):** Thành viên có thể xem nội dung project, truy cập tri thức và trò chuyện—nhưng không thể chỉnh sửa. Hãy coi đây là quyền chỉ đọc kèm quyền thảo luận.

- **Can edit (Có thể chỉnh sửa):** Thành viên có toàn quyền cộng tác. Họ có thể sửa hướng dẫn, cập nhật tri thức, quản lý các thành viên khác và chủ động đóng góp vào project.

- **Owner (Chủ sở hữu):** Người tạo project kiểm soát mọi thứ, bao gồm cả việc ai được nhìn thấy project. Họ có thể chia sẻ với từng cá nhân cụ thể hoặc mở hiển thị cho toàn bộ tổ chức.

### Chia sẻ project của bạn

Để chia sẻ một project:

- Mở project bạn muốn chia sẻ

- Nhấp vào nút "Share project" ở bên phải tên project

- Thêm từng thành viên bằng tên hoặc email của họ, hoặc sao chép và dán danh sách địa chỉ email để chia sẻ hàng loạt (trong trường hợp này, project sẽ xuất hiện trong mục "Shared with you" của họ)

- Hoặc chia sẻ với "Everyone at [your organization]" để mọi người có thể tìm thấy project của bạn trong tab Team

Các thành viên trong nhóm sẽ nhận được email thông báo khi bạn chia sẻ project với họ, và họ có thể tìm thấy các project được chia sẻ trong tab "Shared with me" của mình.

## Một số project mẫu gợi ý cho bạn

Chưa biết bắt đầu từ đâu? Dưới đây là một số dạng project phổ biến thuộc các bộ phận khác nhau:

- **Ra mắt sản phẩm quý 4:** Tải lên tài liệu đặc tả sản phẩm, phân tích đối thủ cạnh tranh và ghi chú lên ý tưởng thông điệp. Claude sẽ luôn nắm sẵn ngữ cảnh này cho bất kỳ câu hỏi hay bản nháp tài liệu nào.

- **Hỗ trợ nghiên cứu:** Tập trung các đánh giá đối thủ, dữ liệu nghiên cứu người dùng và phản hồi khách hàng vào một nơi. Claude có thể giúp bạn tổng hợp nguồn tài liệu, soạn thảo báo cáo và giữ sự nhất quán giữa các đề xuất.

- **Trung tâm quản lý khách hàng:** Lưu giữ bộ nhận diện thương hiệu của khách hàng, các sản phẩm bàn giao trước đây và lịch sử trao đổi tại một nơi duy nhất. Thiết lập hướng dẫn để Claude dùng đúng giọng văn của họ và tham chiếu đúng ngữ cảnh riêng khi tạo đề xuất (proposal) hoặc báo cáo.

- **Không gian lập kế hoạch sự kiện:** Tải lên hợp đồng địa điểm, tiểu sử diễn giả và dữ liệu người tham dự. Claude có thể hỗ trợ tạo kịch bản chương trình (run-of-show), thông báo gửi người tham dự và báo cáo sau sự kiện nhất quán với chủ đề của sự kiện.

- **Trình tạo mô tả công việc (JD):** Tập hợp các bản mô tả công việc trước đây, điều lệ nhóm (team charter) và tài liệu đề xuất tuyển dụng nội bộ. Làm việc cùng Claude để soạn thảo những bản mô tả công việc phản ánh sát công việc thực tế và văn hóa của nhóm bạn.

## Các phương pháp hay nhất (best practices) cho Projects

Để khai thác tối đa hiệu quả của Projects:

- **Bắt đầu tập trung, rồi mở rộng dần.** Hãy bắt đầu từ một trường hợp sử dụng cụ thể thay vì cố tạo một project duy nhất cho mọi thứ. Bạn luôn có thể bổ sung thêm nội dung trong quá trình làm việc.

- **Giữ cho cơ sở tri thức luôn được cập nhật.** Tài liệu lỗi thời có thể dẫn đến các phản hồi lỗi thời. Hãy định kỳ rà soát và cập nhật tri thức cho project của bạn.

- **Viết chỉ dẫn rõ ràng.** Hãy nêu cụ thể điều bạn muốn. Các chỉ dẫn mơ hồ sẽ dẫn đến kết quả thiếu nhất quán.

- **Đặt tên tài liệu mang tính mô tả.** (ví dụ: 'Q4-2025-Sales-Report.pdf' thay vì 'report.pdf') và nhóm các tệp liên quan lại với nhau. Claude sử dụng tên tệp và sự sắp xếp gần nhau để hiểu mối quan hệ giữa các tài liệu.

- **Đề cập tài liệu theo tên.** Khi đặt câu hỏi, bạn có thể nhắc đến các tài liệu cụ thể để giúp Claude tập trung tìm kiếm: "Dựa trên báo cáo Q3 của chúng ta, đâu là những vấn đề khách hàng quan tâm hàng đầu?"

## Nhìn lại bài học

Trước khi chuyển sang phần tiếp theo, hãy cân nhắc:

- Công việc đang triển khai nào có thể hưởng lợi từ việc có một project riêng với ngữ cảnh được duy trì liên tục?

- Những tài liệu nào bạn dự kiến sẽ phải tải lên lại hoặc giải thích lại cho Claude một cách thường xuyên?

- Nếu bạn làm việc theo nhóm, có project nào sẽ hưởng lợi từ việc chia sẻ kiến thức và chỉ dẫn chung không?

## Nội dung tiếp theo

Trong bài học tiếp theo, chúng ta sẽ tìm hiểu về Artifacts — các bản thiết kế, bộ slide thuyết trình, tài liệu và trang tương tác mà Claude cùng bạn tạo ra, được lưu lại để bạn có thể tiếp tục chỉnh sửa và chia sẻ.

Để biết thêm thông tin về cách bắt đầu với Projects, hãy truy cập [Trung tâm Trợ giúp Anthropic](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects).
