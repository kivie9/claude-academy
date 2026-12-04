# 2.3 — Skills: Hướng dẫn Claude Cowork làm việc theo cách của bạn

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 2:** Tùy biến Claude Cowork cho riêng bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-claude-cowork/444170
- **Bản tiếng Anh gốc:** [`03-skills-teach-claude-cowork-your-way.en.md`](./03-skills-teach-claude-cowork-your-way.en.md)

---

###

## Bạn sẽ học được gì

*Thời gian ước tính: 12 phút*

Sau bài học này, bạn sẽ có thể:

- Định nghĩa được khái niệm skill và giải thích cách Claude sử dụng skill

- Nhận biết được bốn thành phần cấu thành mà một skill có thể bao gồm

- Xây dựng được một skill từ một trong những quy trình lặp đi lặp lại của riêng bạn

## Thực chất skill là gì

Skill là một sổ tay hướng dẫn có thể tái sử dụng — một thư mục chứa các tệp và tài nguyên — giúp dạy Claude cách thực hiện một loại công việc cụ thể đúng theo cách bạn mong muốn. Khi bạn bắt đầu một tác vụ khớp với skill đó, Claude sẽ nạp sổ tay này và làm theo.

Các skill sẽ tự động được sử dụng trong quá trình xử lý tác vụ ngay khi bạn cần. Bạn không cần gọi tên chúng; Claude sẽ nhận biết khi nào một tác vụ khớp với skill bạn đã cài đặt và tự động nạp nó. Bạn cũng có thể chỉ định rõ ràng (*"hãy dùng skill soạn bản ghi nhớ hội đồng quản trị"*) nếu muốn.

## Bên trong một skill có gì

Một skill không chỉ là một bản hướng dẫn dài. Bốn loại tệp mà một skill có thể bao gồm — cùng cách chúng phối hợp với nhau — chính là cách bạn quy chuẩn hóa một quy trình thực tế đủ rõ ràng để Claude có thể vận hành nó giống như đội ngũ của bạn:

- **Instructions** (tệp SKILL.md). Bản hướng dẫn cho Claude biết skill này làm gì, khi nào cần dùng và cách thực hiện. Hãy viết nó giống như khi bạn viết một tài liệu quy trình vận hành (runbook) cho một đồng nghiệp mới\n — đủ cụ thể để họ có thể tự làm được việc.

- **Assets.** Logo, mẫu thương hiệu, slide mẫu (slide master), phông chữ. Đây là những tài nguyên thô mà skill dùng để tạo ra thành phẩm trông chân thực.

- **References.** Các ví dụ về đầu ra đạt chuẩn, hướng dẫn văn phong, thư viện điều khoản, hay những sản phẩm trước đây mà bạn sẽ đưa cho thành viên mới làm thước đo chất lượng. References là cách Claude học được thế nào là "tốt" đối với loại công việc này.

- **Scripts.** Những đoạn mã nhỏ mà Claude có thể chạy cho các phần việc trong quy trình cần diễn ra giống hệt nhau mỗi lần — chẳng hạn như tính toán chênh lệch (variance calculation), so sánh có cấu trúc, định dạng biểu đồ hay định dạng lại tài liệu.

Một skill có thể kết hợp bất kỳ thành phần nào trong số này. Có những skill chỉ gồm một tệp SKILL.md chứa hướng dẫn, và điều đó hoàn toàn phù hợp với một số quy trình. Những skill khác lại có SKILL.md kèm thư mục tài nguyên thương hiệu, hoặc có đầy đủ cả bốn thành phần. Sự kết hợp tùy thuộc vào công việc: chỉ đưa vào những gì thực sự cần thiết, không dư thừa.

Dưới đây là ba ví dụ về skill. Hãy nhấp qua từng ví dụ để hình dung cách ứng dụng và cấu trúc của chúng.

Bên trong một skill

Skill là một thư mục. **Những gì bên trong tùy thuộc vào quy trình.** Chuyển đổi giữa ba ví dụ:

meeting-recapboard-memovariance-analysis

meeting-recap/

SKILL.md

Nhấp vào SKILL.md trong thư mục meeting-recap để xem chức năng của nó.

Đây chính là điều khiến skill trở nên cực kỳ hữu ích để chuẩn hóa cách làm việc của đội ngũ bạn. Cowork giống như một đồng nghiệp có thể thay bạn hành động — và skill là cách bạn giúp nó thực hiện công việc đúng chuẩn mực. Instructions cho nó biết cần làm gì; assets cung cấp tài nguyên thô; references chỉ ra thế nào là kết quả tốt; còn scripts giúp nó chạy các phần lặp lại giống hệt nhau qua từng lần.

## Xây dựng skill cùng Claude

Cách nhanh nhất để xây dựng một skill là làm cùng Claude.

Hãy bắt đầu một cuộc trò chuyện mới trong Cowork và nói đại ý như sau:

Tôi muốn xây dựng một skill cho [quy trình lặp đi lặp lại mà bạn đã chán ngấy việc phải giải thích lại]. Hãy hỏi tôi những thông tin bạn cần biết.

[Mở trong Cowork](https://claude.ai/new?surface=cowork&q=I%20want%20to%20build%20a%20skill%20for%20%5Bthe%20recurring%20process%20you%27re%20tired%20of%20re-explaining%5D.%20Walk%20me%20through%20what%20you%20need%20to%20know.)

Claude sẽ hỏi một vài câu: skill này cần làm gì, khi nào nó nên được kích hoạt, đầu ra đạt chuẩn trông như thế nào, và nó nên dùng những tài nguyên nào làm cơ sở. Hãy trả lời càng cụ thể càng tốt — chỉ rõ các ví dụ công việc thực tế, các mẫu thật và các sản phẩm đầu ra trước đây. Kết quả nhận được sẽ là một thư mục skill gồm tệp SKILL.md cùng mọi tệp assets, references và scripts cần thiết, sẵn sàng để cài đặt.

Sau khi cài đặt, bạn có thể tìm thấy skill đó trong mục **Customize**. Nếu muốn điều chỉnh bất kỳ điểm nào của skill, bạn chỉ cần đưa ra phần chỉnh sửa cho Claude và yêu cầu cập nhật lại skill. *"Thêm một bước gắn cờ mọi thương vụ trên $100K bị trượt hai giai đoạn — việc này luôn rất quan trọng."* Claude sẽ cập nhật trực tiếp vào skill đó.

Các skill hoạt động tương tự nhau trong mọi cuộc trò chuyện, kể cả những cuộc trò chuyện nằm trong một project. Vì vậy, một skill bạn tạo cho việc phân tích chênh lệch (variance analysis) sẽ xuất hiện bất cứ khi nào tác vụ liên quan đến phân tích chênh lệch — dù bạn đang làm việc trong phiên Cowork mặc định hay trong một project tài chính cụ thể.

## Suy ngẫm sau bài học

Hãy nghĩ về một quy trình bạn thường xuyên lặp lại — một báo cáo bạn hay chạy, một định dạng bạn luôn sử dụng, hoặc một danh sách kiểm tra (checklist) bạn hay làm theo. Hãy ghi chú nó lại. Đó chính là ứng viên skill đầu tiên của bạn. Bạn chưa cần xây dựng nó ngay lúc này. Hãy quay lại và cùng Claude tạo ra nó khi bạn có thời gian.

## Tiếp theo

Skills đóng gói các quy trình làm việc cụ thể của bạn để bất kỳ ai trong đội ngũ cũng có thể chạy và đạt được chất lượng kết quả đồng nhất. Trong khi đó, Plugins gộp nhiều skill và connectors thành một gói có thể cài đặt, được xây dựng xoay quanh một vai trò công việc. Đó sẽ là nội dung của bài học tiếp theo.
