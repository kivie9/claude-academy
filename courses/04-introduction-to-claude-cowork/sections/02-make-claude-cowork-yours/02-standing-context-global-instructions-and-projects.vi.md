# 2.2 — Ngữ cảnh thường trực: Global instructions và Projects

- **Khóa học:** Giới thiệu về Claude Cowork · **Chương 2:** Tùy biến Claude Cowork cho riêng bạn
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-claude-cowork/giving-cowork-context
- **Bản tiếng Anh gốc:** [`02-standing-context-global-instructions-and-projects.en.md`](./02-standing-context-global-instructions-and-projects.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Claude Cowork giờ đây chỉ gọi là Claude. Những gì bạn học ở đây vẫn áp dụng được, chỉ cần hỏi Claude

###

## Bạn sẽ học được gì

*Thời lượng ước tính: 16 phút*

Sau bài học này, bạn sẽ có thể:

- Thiết lập global instructions (hướng dẫn chung) để Claude nắm được cách làm việc của bạn ngay từ đầu mỗi phiên

- Quyết định khi nào một đầu việc nên được đặt vào một project

- Lựa chọn giữa ba cách để khởi tạo một project

## Hướng dẫn cộng tác viên mới của bạn

Claude có thể tự ghi nhớ thông tin từ các cuộc hội thoại của bạn, và bộ nhớ đó cũng được áp dụng trong các tác vụ Cowork. Tuy nhiên, loại ngữ cảnh được duy trì một cách đáng tin cậy từ tác vụ này sang tác vụ khác chính là ngữ cảnh bạn chủ động thiết lập: **global instructions** — áp dụng cho mọi phiên làm việc Cowork — và **projects** — nơi Claude tự động tích lũy bộ nhớ từ các cuộc hội thoại diễn ra bên trong. Hầu hết mọi người bắt đầu với global instructions và bổ sung thêm các project khi phát sinh các đầu việc lặp lại.

## Global instructions: bản tóm tắt áp dụng cho mọi phiên làm việc

Global instructions giống như một bản tóm tắt thông tin thường trực. Bạn chỉ cần viết một lần trong Settings (Cài đặt), và Claude sẽ tham chiếu đến chúng trong mọi phiên làm việc — từ mỗi cuộc trò chuyện cho đến mọi tác vụ được lên lịch.

Để thiết lập:

- Mở **Settings** trong Claude và tìm mục **Global instructions** (được gọi là **Instructions for Claude** ở một số phiên bản ứng dụng).

- Viết bản tóm tắt của bạn rồi lưu lại.

Những nội dung nên đưa vào: bạn là ai và làm công việc gì; các từ viết tắt hoặc cách gọi ngắn mà bạn thường dùng (để Claude không phải hỏi lại "bộ slide QBR" là gì); và cách bạn muốn kết quả đầu ra được trình bày (định dạng, độ dài, giọng văn, v.v.). Phần tương tác bên dưới minh họa một vài ví dụ thực tế theo từng vai trò khác nhau.

Global instructions

Quản lý sản phẩmTài chínhPháp chế

Instructions for Claude

Claude sẽ ghi nhớ những thông tin này xuyên suốt các cuộc trò chuyện và Cowork trong phạm vi nguyên tắc của Anthropic. Tìm hiểu thêm

Tôi phụ trách mảng sản phẩm cho một công ty B2B SaaS quy mô 200 nhân sự đang ở giai đoạn tăng trưởng cuối.
Nhóm của tôi thường xuyên xuất bản các tài liệu PRD, bản tóm tắt ra mắt sản phẩm (launch brief) và lộ trình hàng quý.
Mặc định sử dụng lối viết súc tích, hướng đến việc ra quyết định — luôn nêu vấn đề của người dùng trước khi trình bày giải pháp.
Khi trích dẫn một chỉ số, hãy nêu rõ tên tài liệu nguồn.
Luôn đánh dấu các giả định mà tôi cần kiểm chứng kỹ trước khi chia sẻ.

Lợi ích mang lại

Mặc định sử dụng định dạng PRD và bản tóm tắt mà không cần bạn phải nhắc lại.

Luôn mở đầu bằng vấn đề của người dùng trước khi đi vào giải pháp.

Trích dẫn tài liệu nguồn cho mọi chỉ số.

Global instructions của bạn không cần phải hoàn hảo ngay từ ngày đầu tiên. Khi làm việc nhiều hơn với Cowork, bạn sẽ nhận ra những điểm chỉnh sửa mình hay lặp lại (*"hãy đưa kết luận chính lên đầu câu trả lời"* hoặc *"không dùng dấu phẩy Oxford"*) — đó chính là những nội dung lý tưởng để đưa vào global instructions.

## Projects: không gian làm việc riêng cho một luồng công việc

Global instructions mô tả về *bạn*. Còn Projects mô tả về *những gì bạn đang làm*.

Một project là một không gian làm việc gắn với một luồng công việc cụ thể — chẳng hạn một khách hàng, một đầu ra định kỳ, hoặc một đợt ra mắt sản phẩm. Bên trong một project có ba yếu tố bạn có thể thiết lập và một yếu tố do Claude tự xây dựng cho bạn:

- **Instructions** (Hướng dẫn) — tương tự như global instructions, nhưng chỉ áp dụng trong phạm vi project này. ("Project này dành cho các cuộc họp hàng tuần của nhóm chuyển đổi. Mục tiêu là thu thập dữ liệu từ khắp tổ chức và chắt lọc thành một bộ slide mỗi tuần.")

- **Scheduled tasks** (Tác vụ định kỳ) — các lượt chạy lặp lại bạn thiết lập riêng cho project: tổng hợp tiến độ vào thứ Sáu, tóm tắt trước cuộc họp, hoặc báo cáo tổng kết cuối tháng. Bạn thiết lập chúng ngay từ một cuộc hội thoại trong project, và mỗi lần chạy chúng đều sử dụng đầy đủ ngữ cảnh của project đó.

- **Context** (Ngữ cảnh) — một hoặc nhiều thư mục hay đường liên kết mà Claude cần dựa vào để làm việc. Mọi cuộc hội thoại trong project đều có quyền truy cập vào chúng.

- **Memory** (Bộ nhớ) — những gì Claude học được từ các cuộc hội thoại của bạn bên trong project. Phần này được tích lũy dần theo quá trình bạn làm việc; bạn không cần tự viết.

Yếu tố cuối cùng đó chính là điểm tạo nên sự khác biệt của Projects. Bên ngoài project, mỗi phiên làm việc đều bắt đầu lại từ đầu (ngoại trừ phần global instructions của bạn). Bên trong project, mỗi cuộc hội thoại lại bồi đắp thêm kiến thức cho Claude — nhờ vậy, tác vụ tiếp theo đã có sẵn thông tin về tình hình của khách hàng, các quyết định từ tuần trước và những việc còn dang dở.

Hãy xem qua các ví dụ dưới đây để hình dung cấu trúc của một project trong Cowork.

Ba luồng công việc, ba cách thiết lập project

Một tài khoản khách hàngMột đầu ra định kỳMột đợt ra mắt

### Northwind — tài khoản khách hàng

Instructions

Giọng văn trang trọng. Gọi tên người ra quyết định chính (EB) là Sarah Chen, Phó Chủ tịch Vận hành (VP Ops). Luôn kết thúc bằng cụm “bản nháp chờ duyệt”.

Đã lên lịch

- Thứ Hai 8:00 sángLấy dữ liệu hoạt động cuối tuần của Northwind từ CRM và soạn bản cập nhật tài khoản gồm 3 dòng

- Trước ngày gia hạn 30 ngàySoạn bản tóm tắt chuẩn bị gia hạn hợp đồng

Context

Trên máy tính của bạn

Clients/Northwind/

QBR-prep/

Memory

Memory

eb-prefs-sarah-chen.md

renewal-march-15.md

qbr-price-sensitivity.md

Liên kết

Salesforce / Tài khoản Northwind

Notion / Hồ sơ khách hàng Northwind

Một project dành cho **một tài khoản khách hàng** — một thư mục, một người ra quyết định (EB), một bộ nguyên tắc chung. Cowork sẽ không còn phải hỏi “việc này làm cho ai?” mỗi lần nữa.

Một số luồng công việc phù hợp để tạo project:

- **Một khách hàng hoặc tài khoản.** Bao gồm thư mục ghi chú cuộc họp, các sản phẩm bàn giao và hướng dẫn thường trực cho khách hàng đó. Mọi khâu chuẩn bị họp, theo dõi sau họp và bản nháp rà soát đều diễn ra trong project, giúp Claude nắm bắt dần mối quan hệ hợp tác theo thời gian.

- **Một đầu ra định kỳ.** Báo cáo hàng tháng, đánh giá hàng quý, hoặc bản cập nhật hàng tuần cho ban lãnh đạo. Mỗi chu kỳ mới là một cuộc hội thoại mới trong cùng project đó, tự động kế thừa các thông tin chi tiết từ lần trước.

- **Một đợt ra mắt hoặc sáng kiến.** Dự án thiết kế lại, chuyển đổi hệ thống (migration), hay triển khai chương trình mới. Bản tóm tắt, các quyết định, cập nhật tiến độ — toàn bộ mạch công việc được lưu giữ tại một nơi cho đến khi hoàn tất.

## Ba cách để bắt đầu một project

Có ba cách để tạo một project, tùy thuộc vào nơi tài liệu của bạn đang được lưu trữ:

- **Bắt đầu từ đầu (From scratch)** — khởi tạo một project trống, thêm hướng dẫn và ngữ cảnh dần trong quá trình làm việc.

- **Từ một thư mục có sẵn trên máy tính** — trỏ project vào thư mục bạn đang làm việc. Thư mục đó sẽ trở thành thư mục làm việc (working directory) của project.

- **Từ một project có sẵn** — nếu bạn đã xây dựng một project trong các cuộc hội thoại trước với Claude, hãy bắt đầu từ đó để kế thừa toàn bộ hướng dẫn và kiến thức hiện có.

Để tạo mới, hãy nhấp vào **Projects** ở thanh bên (sidebar), chọn **New project**, rồi chọn tùy chọn thuận tiện nhất cho việc thiết lập của bạn. Bạn có thể thay đổi thư mục làm việc, hướng dẫn và Connectors bất cứ lúc nào.

## Thực hành ngay

Hãy thiết lập cả hai lớp ngữ cảnh — global instructions cho bản thân bạn và một project cho luồng công việc bạn đang triển khai hiện tại.

- **Viết phiên bản đầu tiên cho phần global instructions.** Đừng cầu toàn quá — chỉ cần bắt đầu bằng vài câu ngắn gọn.

Một mẫu khởi đầu hữu ích:

Tôi là [vai trò] tại [công ty], đang phụ trách [1–2 luồng công việc chính]. Dưới đây là một số [từ viết tắt/ký hiệu] phổ biến bạn cần biết. Phần lớn sản phẩm đầu ra của tôi là [tài liệu, slide thuyết trình, bản tóm tắt, mô hình — tùy công việc]. Tôi muốn các bản cập nhật và tóm tắt thật súc tích — đưa đề xuất lên đầu và gói gọn phần bối cảnh trong một đoạn. Tôi muốn xem trước bản nháp .md trước khi tạo tệp tài liệu hoàn chỉnh.

- **Tạo một project cho một luồng công việc.** Chọn một đầu việc có tính lặp lại — một tài khoản khách hàng, một báo cáo hàng tháng hoặc một sáng kiến đang thực hiện. Trỏ project vào thư mục đã chứa sẵn tài liệu, hoặc bắt đầu từ đầu nếu bạn chưa có thư mục nào.

## Tiếp theo

Trong bài học tiếp theo, bạn sẽ làm quen với Skills — cách hướng dẫn Claude những quy trình mà bạn và nhóm của mình thường sử dụng, giúp các công việc chuyên môn được thực hiện một cách tự động.
