# 1.2 — Tổng quan về các mô hình Claude

- **Khóa học:** Claude với Amazon Bedrock · **Chương 1:** Giới thiệu khóa học
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/303332
- **Bản tiếng Anh gốc:** [`02-overview-of-claude-models.en.md`](./02-overview-of-claude-models.en.md)

---

Claude cung cấp ba dòng mô hình cốt lõi — Opus, Sonnet và Haiku — mỗi dòng được tối ưu cho những ưu tiên khác nhau, cùng với Claude Fable 5, một phân khúc mô hình mới cao cấp hơn Claude Opus. Tất cả các mô hình này đều sở hữu những năng lực cốt lõi của Claude: chúng có thể xử lý tạo văn bản, lập trình, phân tích hình ảnh và nhiều tác vụ khác. Điểm khác biệt chính nằm ở cách chúng cân bằng giữa trí thông minh, tốc độ và chi phí.

## Claude Fable 5

Claude Fable 5 là mô hình có năng lực mạnh mẽ nhất của chúng tôi từ trước đến nay. Đây là một phân khúc mô hình mới cao cấp hơn Claude Opus, được xây dựng cho những thách thức hóc búa nhất của bạn. Anthropic đã ra mắt dòng mô hình mới này vào tháng 6 năm 2026 — [đọc thêm trong thông báo ra mắt](https://www.anthropic.com/news/claude-fable-5-mythos-5).

Fable 5 không phải là mô hình thay thế cho các dòng cốt lõi và cũng không phải là lựa chọn mặc định cho hầu hết công việc. Nó có chi phí cao hơn đáng kể so với Opus, vì vậy tốt nhất nên dành cho những tác vụ mà năng lực vượt trội đó thực sự xứng đáng với mức chi phí bỏ ra.

Trên Amazon Bedrock, Fable 5 khả dụng với model ID `anthropic.claude-fable-5`.

## Claude Opus

Opus là dòng mô hình có năng lực mạnh mẽ nhất trong ba dòng mô hình cốt lõi của Claude. Nó được thiết kế cho các kịch bản phức tạp đòi hỏi khả năng suy luận (reasoning) và lập kế hoạch chuyên sâu.

Opus vượt trội khi làm việc độc lập trên các dự án phức tạp trong thời gian dài. Mô hình này có thể quản lý các quy trình nhiều bước và đáp ứng các yêu cầu khác nhau mà không cần nhiều sự can thiệp của con người. Opus hỗ trợ khả năng suy luận, nghĩa là nó có thể phản hồi nhanh cho các tác vụ đơn giản hoặc dành thời gian suy nghĩ thấu đáo cho những vấn đề phức tạp hơn.

Sự đánh đổi là độ trễ ở mức trung bình và chi phí cao hơn. Bạn chấp nhận trả nhiều chi phí hơn và chờ đợi lâu hơn để đổi lấy trí thông minh vượt trội đó.

## Claude Sonnet

Sonnet nằm ở điểm cân bằng lý tưởng trong danh mục mô hình của Claude, mang lại sự kết hợp hài hòa giữa trí thông minh, tốc độ và chi phí, phù hợp với hầu hết các ứng dụng thực tế.

Điều làm nên giá trị đặc biệt của Sonnet là năng lực lập trình mạnh mẽ kết hợp với tốc độ tạo văn bản nhanh chóng. Nhiều lập trình viên đánh giá cao khả năng thực hiện các chỉnh sửa chính xác trên những codebase phức tạp mà không làm hỏng các chức năng hiện có.

## Claude Haiku

Haiku là mô hình nhanh nhất của Claude, được xây dựng chuyên biệt cho các ứng dụng đòi hỏi thời gian phản hồi tối quan trọng. Nó được tối ưu cho tốc độ và hiệu quả chi phí thay vì trí thông minh tối đa.

Một hạn chế quan trọng: Haiku không hỗ trợ các khả năng suy luận (reasoning) như Opus và Sonnet. Điều này khiến nó lý tưởng cho các ứng dụng hướng tới người dùng cần tương tác theo thời gian thực, nhưng ít phù hợp hơn cho các tác vụ giải quyết vấn đề phức tạp.

## Chọn mô hình phù hợp

Việc lựa chọn mô hình phụ thuộc vào việc hiểu rõ sự đánh đổi giữa trí thông minh với chi phí/tốc độ. Dưới đây là cách để bạn quyết định:

- Chọn Fable 5 cho những thách thức khó nhằn nhất của bạn. Nếu một tác vụ vượt quá khả năng xử lý của Opus và kết quả mang lại xứng đáng với chi phí cao hơn, Fable 5 là lựa chọn mạnh mẽ nhất hiện có.

- Chọn Opus cho các tác vụ phức tạp đòi hỏi khả năng suy luận mạnh mẽ. Trong các dòng mô hình cốt lõi, đây là lựa chọn ưu tiên chất lượng hơn tốc độ và chi phí.

- Chọn Haiku khi tốc độ là yếu tố quan trọng nhất, dành cho các tương tác người dùng theo thời gian thực hoặc xử lý khối lượng lớn cần phản hồi nhanh nhất có thể.

- Chọn Sonnet khi bạn cần sự cân bằng. Hầu hết các ứng dụng đều hưởng lợi từ sự kết hợp giữa trí thông minh, tốc độ và chi phí hợp lý của Sonnet.

## Sử dụng kết hợp nhiều mô hình

Nhiều đội ngũ không chỉ gắn bó với một mô hình duy nhất. Thay vào đó, họ sử dụng các mô hình khác nhau cho từng phần trong cùng một ứng dụng:

- Haiku cho các tương tác trực tiếp với người dùng, nơi tốc độ là yếu tố then chốt

- Sonnet cho phần logic nghiệp vụ chính

- Opus cho các tác vụ phức tạp đòi hỏi khả năng suy luận sâu hơn

- Fable 5, dùng có chọn lọc, cho những bài toán khó nhất mà năng lực vượt trội xứng đáng với chi phí

Cách tiếp cận này giúp bạn tối ưu từng phần của ứng dụng theo yêu cầu riêng, đồng thời kiểm soát tốt chi phí và hiệu năng tổng thể.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ cùng tìm hiểu ba dòng mô hình của Claude và xác định đâu là lựa chọn phù hợp nhất cho từng trường hợp sử dụng (use case) cụ thể của bạn. Để giúp bạn nắm rõ sự khác biệt giữa chúng, tôi sẽ lần lượt điểm qua các đặc điểm chính của từng mô hình, sau đó giới thiệu một khung lựa chọn đơn giản để bạn chọn đúng mô hình mình cần. Trước khi đi vào chi tiết, có một điểm cần làm rõ: cả ba mô hình này đều chia sẻ các năng lực cốt lõi của Claude, nên đều có thể xử lý tốt việc tạo văn bản, lập trình, phân tích hình ảnh cùng nhiều tác vụ khác. Điểm khác biệt thực sự nằm ở cách chúng được tối ưu hóa: một mô hình tập trung vào trí thông minh, một mô hình tối ưu cho tốc độ và hiệu quả chi phí, và mô hình còn lại hướng đến sự cân bằng giữa trí thông minh và tốc độ. Đầu tiên là Opus. Opus là mô hình mạnh mẽ nhất của Claude — theo nghĩa đây là mô hình mang lại mức độ thông minh cao nhất mà bạn có thể khai thác từ Claude. Trên thực tế, Opus được thiết kế cho những tình huống có yêu cầu phức tạp, đòi hỏi khả năng tư duy và lập kế hoạch ở mức cao để hoàn thành. Mô hình này có thể làm việc độc lập trên các dự án phức tạp trong thời gian dài, chẳng hạn như những tác vụ kéo dài nhiều giờ liền mà mô hình cần tự quản lý các quy trình nhiều bước và xử lý

**[01:04]** hàng loạt yêu cầu khác nhau mà không cần nhiều sự can thiệp của con người. Opus hỗ trợ khả năng suy luận (reasoning), nghĩa là nó có thể phản hồi nhanh với các tác vụ đơn giản hoặc dành thời gian suy nghĩ sâu hơn cho những tác vụ phức tạp. Nhược điểm của Opus là độ trễ (latency) ở mức trung bình và chi phí cao hơn — đó chính là sự đánh đổi bạn cần cân nhắc. Đổi lại cho trí thông minh vượt trội, mỗi yêu cầu bạn gửi đi sẽ tốn nhiều thời gian và chi phí hơn một chút. Tiếp theo là Sonnet. Sonnet nằm ở điểm cân bằng lý tưởng trong dải sản phẩm của Claude. Mô hình này kết hợp hài hòa giữa trí thông minh, tốc độ và chi phí, khiến nó trở nên cực kỳ hữu ích cho hầu hết các ứng dụng thực tế. Điểm nổi bật của Sonnet là năng lực lập trình mạnh mẽ cùng tốc độ tạo văn bản nhanh. Nhiều lập trình viên đánh giá cao khả năng chỉnh sửa chính xác trên các codebase phức tạp của Sonnet, tức là nó có thể thay đổi dự án mà không làm hỏng các tính năng hiện có. Cuối cùng là Haiku. Haiku là mô hình nhanh nhất của Claude, được thiết kế riêng cho các ứng dụng đòi hỏi thời gian phản hồi cực nhanh. Một lưu ý quan trọng về Haiku là mô hình này không hỗ trợ khả năng reasoning như Opus và Sonnet. Thay vào đó,

**[02:09]** Haiku được tối ưu hóa cho tốc độ và hiệu quả chi phí. Điều này giúp Haiku trở thành lựa chọn tuyệt vời cho các ứng dụng tương tác trực tiếp với người dùng cần xử lý theo thời gian thực. Bây giờ, hãy nói về cách bạn quyết định nên chọn mô hình nào trong ba mô hình này cho ứng dụng của mình. Việc lựa chọn mô hình thực chất xoay quanh việc hiểu rõ sự đánh đổi giữa chúng: một đầu là trí thông minh vượt trội, đầu còn lại là chi phí tối ưu và tốc độ cao. Opus nằm ở phía trí thông minh — cực kỳ thông minh, chi phí cao hơn và độ trễ cũng lớn hơn. Haiku nằm ở phía chi phí và tốc độ — có mức độ thông minh vừa phải, chi phí thấp và tốc độ nhanh nhất. Còn Sonnet nằm ngay ở khoảng giữa, tạo ra sự cân bằng hợp lý giữa các yếu tố đó. Vậy cách quyết định chọn mô hình nào là gì? Bạn cần xác định yếu tố quan trọng nhất đối với use case cụ thể của mình. Nếu trí thông minh là ưu tiên hàng đầu — tức bạn có một tác vụ phức tạp đòi hỏi khả năng reasoning thực sự mạnh mẽ — thì bạn nên dùng Opus. Khi đó, bạn đang ưu tiên chất lượng hơn tốc độ và chi phí. Nếu tốc độ là ưu tiên chính — chẳng hạn bạn có các tương tác người dùng theo thời gian thực hoặc cần xử lý khối lượng dữ liệu lớn, nơi bạn phải nhận được

**[03:13]** phản hồi nhanh nhất có thể, thì Haiku chính là lựa chọn dành cho bạn. Nếu bạn cần sự cân bằng giữa trí thông minh, tốc độ và chi phí — điều thường gặp ở đa số ứng dụng — thì Sonnet có lẽ là lựa chọn tốt nhất. Một điểm quan trọng cần lưu ý là nhiều đội ngũ phát triển không chỉ chọn một mô hình duy nhất rồi gắn bó cố định với nó. Thay vào đó, bạn có thể kết hợp nhiều mô hình khác nhau trong cùng một ứng dụng: dùng Haiku cho các tương tác trực tiếp với người dùng nơi tốc độ là yếu tố then chốt, dùng Sonnet cho phần logic nghiệp vụ chính, và dùng Opus cho những tác vụ thực sự phức tạp đòi hỏi khả năng reasoning chuyên sâu hơn. Như vậy, chúng ta đã điểm qua ba dòng mô hình của Claude cùng cách lựa chọn giữa chúng. Bật mí thêm là trong khóa học này, chúng ta sẽ chủ yếu sử dụng Claude Sonnet vì nó mang lại sự cân bằng tuyệt vời giữa cả ba yếu tố trên.
