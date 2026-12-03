# 9.3 — Claude Code trong thực tế

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811
- **Bản tiếng Anh gốc:** [`03-claude-code-in-action.en.md`](./03-claude-code-in-action.en.md)

---

Claude Code không chỉ là một công cụ viết mã — nó được thiết kế để trở thành người bạn đồng hành lập trình của bạn trong suốt vòng đời dự án. Từ khâu thiết lập ban đầu cho đến triển khai và bảo trì, Claude có thể hỗ trợ mọi bước trong quy trình phát triển phần mềm.

## Lệnh /init

Khi bắt đầu một dự án mới, lệnh `/init` chính là bước đầu tiên. Claude Code sẽ quét toàn bộ codebase của bạn, ghi nhận cấu trúc dự án, các dependency, các câu lệnh và những mẫu thiết kế mã nguồn (coding pattern). Những thông tin này sẽ được tổng hợp vào tệp `CLAUDE.md` để Claude tự động đọc trong các cuộc hội thoại sau này.

Bạn có thể có nhiều tệp CLAUDE.md cho các phạm vi khác nhau:

- Project - được đưa vào Git, dùng chung giữa các kỹ sư

- Local - không đưa vào Git, chứa các ghi chú riêng của bạn dành cho Claude

- User - được dùng chung trên tất cả các dự án

Khi chạy `/init`, bạn có thể thêm các chỉ dẫn đặc biệt cho những phần mà bạn muốn Claude tập trung vào. Bạn cũng có thể dùng phím tắt `#` để thêm nhanh các ghi chú, nội dung này sẽ được nối vào cuối tệp CLAUDE.md của bạn.

## Các quy trình làm việc phổ biến

Claude phát huy hiệu quả tốt nhất như một công cụ khuếch đại nỗ lực của bạn. Bạn cung cấp càng nhiều ngữ cảnh (context) và cấu trúc rõ ràng, kết quả nhận lại càng chính xác. Dưới đây là hai phương pháp tiếp cận hiệu quả:

### Quy trình ưu tiên lập kế hoạch (Planning-First Workflow)

Cách tiếp cận gồm ba bước này rất phù hợp cho các tính năng phức tạp:

- Cung cấp ngữ cảnh cho Claude - Tìm các tệp liên quan đến tính năng của bạn và yêu cầu Claude đọc chúng

- Yêu cầu Claude lập kế hoạch giải pháp - Mô tả những gì bạn muốn xây dựng, nhưng đặc biệt dặn Claude chưa viết mã vội

- Yêu cầu Claude triển khai giải pháp - Khi đã có một kế hoạch vững chắc, Claude có thể viết mã dựa trên ngữ cảnh và phần lập kế hoạch đã hoàn tất trước đó

Ví dụ, khi xây dựng một công cụ chuyển đổi tài liệu, trước tiên bạn có thể yêu cầu Claude xem xét các ví dụ công cụ và hàm trợ giúp (helper function) hiện có. Sau đó yêu cầu nó lập kế hoạch chi tiết các bước triển khai. Cuối cùng, mới yêu cầu viết mã triển khai thực tế.

### Quy trình Phát triển hướng kiểm thử (Test-Driven Development Workflow)

Phương pháp này đòi hỏi nhiều công sức chuẩn bị ban đầu hơn nhưng giúp tăng đáng kể hiệu quả làm việc của Claude:

- Cung cấp ngữ cảnh cho Claude - Chia sẻ các tệp liên quan đến tính năng của bạn

- Yêu cầu Claude nghĩ ra các ca kiểm thử (test case) - Dặn rõ Claude chưa viết bất kỳ đoạn mã nào vội

- Yêu cầu Claude viết các bài kiểm thử đó - Chỉ chọn những bài kiểm thử phù hợp với tính năng của bạn

- Yêu cầu Claude viết mã để vượt qua các bài kiểm thử - Claude sẽ lặp đi lặp lại quá trình điều chỉnh giải pháp cho đến khi toàn bộ bài kiểm thử đều đạt

Quy trình này giúp đảm bảo mã nguồn của bạn vững chắc và xử lý được những trường hợp biên (edge case) mà ban đầu có thể bạn chưa nghĩ tới.

## Mẹo thực hành

Claude có thể xử lý các tác vụ phát triển thường ngày chứ không chỉ viết mã. Bạn có thể yêu cầu Claude:

- Thiết lập môi trường dự án và cài đặt các dependency

- Stage và commit các thay đổi kèm theo thông điệp commit mô tả rõ ràng

- Chạy bộ kiểm thử (test suite) và giải thích kết quả

- Xóa lịch sử hội thoại bằng `/clear` để đặt lại ngữ cảnh

Hãy nhớ rằng Claude Code tự động đọc tệp CLAUDE.md của bạn, vì vậy bất kỳ tiêu chuẩn viết mã, ghi chú riêng cho dự án hoặc quyết định kiến trúc nào bạn ghi lại ở đó đều sẽ ảnh hưởng đến mọi tương tác về sau. Điều này giúp Claude ngày càng làm việc hiệu quả hơn khi nắm rõ hơn các mẫu thiết kế và yêu cầu của dự án.

#### Tải xuống

- [app_starter.zip](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276811) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Để giúp bạn có trải nghiệm thực hành với Claude Code, tôi đã tạo sẵn một dự án nhỏ để chúng ta cùng làm việc. Bạn có thể tìm thấy mã nguồn của dự án này trong tệp zip đính kèm theo bài giảng. Tôi khuyến khích bạn tải tệp zip này về, giải nén nội dung, rồi mở trình soạn thảo mã nguồn của bạn ngay bên trong thư mục dự án mới này. Tôi đã mở sẵn dự án trong trình soạn thảo của mình rồi. Sau khi mở dự án, có thể bạn sẽ muốn xem qua các tệp bên trong và thực hiện một vài bước thiết lập được mô tả trong tệp readme. Nhưng trước khi làm vậy, có một điều quan trọng tôi muốn bạn hiểu về Claude Code. Claude Code không phải là một công cụ chỉ dùng để viết mã hộ bạn. Tất nhiên là nó hoàn toàn làm được điều đó, nhưng đó không phải là giá trị duy nhất mà Claude Code mang lại.

**[00:39]** Thay vào đó, bạn hãy coi Claude Code như một kỹ sư khác đang cùng làm việc với mình trên dự án này. Mọi tác vụ bạn thường phải làm trong một dự án thông thường đều có thể giao phó hoàn toàn cho Claude. Điều này bao gồm mọi thứ từ khâu thiết lập dự án ban đầu, thiết kế tính năng mới, cho đến triển khai và hỗ trợ vận hành. Trong suốt quá trình thực hiện dự án này, chúng ta sẽ tận dụng tối đa Claude để hỗ trợ ở nhiều bước khác nhau. Chúng ta sẽ nhờ Claude thiết lập dự án, lên kế hoạch cho một tính năng mới, viết bài kiểm thử và viết mã, rồi sau đó trên một dự án hơi khác một chút, tôi sẽ chỉ cho bạn cách dùng Claude Code để tự động phát hiện và sửa lỗi trong môi trường production.

**[01:16]** Nào, hãy bắt tay vào làm thôi. Quay lại trình soạn thảo của tôi, tôi sẽ mở terminal lên và khởi chạy Claude Code bên trong đó bằng cách thực thi lệnh Claude. Sau khi mở lên, tôi sẽ đưa ra chỉ thị đầu tiên cho Claude. Tôi sẽ yêu cầu nó đọc nội dung tệp README và làm theo mọi hướng dẫn thiết lập được liệt kê trong đó. Tôi sẽ bảo Claude đọc nội dung tệp README và thực hiện các bước thiết lập có trong tệp. Khi đó, Claude sẽ sử dụng nhiều công cụ khác nhau để đọc tệp đó rồi chạy một loạt câu lệnh. Nó sẽ tạo một môi trường ảo (virtual environment) mới, kích hoạt môi trường đó và cài đặt các dependency cần thiết. Sau khi hoàn tất bước này, chúng ta sẽ chạy một lệnh giúp Claude hiểu rõ hơn về dự án của mình.

**[01:57]** Chúng ta sẽ làm điều đó bằng cách chạy lệnh init. Đây là một lệnh được thực thi ngay bên trong Claude Code. Khi bạn chạy lệnh này, Claude sẽ tự động quét codebase của bạn để nắm bắt kiến trúc tổng thể, phong cách viết mã (coding style) và nhiều thông tin khác của dự án. Sau khi hoàn tất, Claude sẽ ghi toàn bộ kết quả tìm được vào một tệp đặc biệt có tên là Claude.md. Mỗi khi chúng ta chạy lại Claude trong tương lai, tệp này sẽ tự động được đưa vào làm ngữ cảnh. Để bạn nắm rõ, có ba loại tệp Claude khác nhau: Project, local và user. Lát nữa chúng ta sẽ thấy chúng xuất hiện, và khi đó sẽ cùng bàn chi tiết xem từng loại dùng để làm gì. Bất cứ khi nào chạy lệnh init này, bạn cũng có thể tùy chọn thêm các chỉ dẫn đặc biệt về những phần bạn muốn Claude tập trung vào.

**[02:38]** Vậy hãy thử chạy ngay bây giờ để xem nó tạo ra gì cho dự án của chúng ta nhé. Tôi sẽ chạy lệnh init, và khi chạy tôi sẽ truyền vào một vài hướng dẫn đặc biệt. Tôi sẽ yêu cầu Claude ghi lại các chú thích chi tiết về cách định nghĩa các công cụ MCP (MCP tools). Sau khi hoàn tất, tôi sẽ mở tệp Claude.md vừa được tạo để kiểm tra. Đây chính là bản tóm tắt những gì Claude hiểu về codebase của chúng ta. Ở phần đầu, nó liệt kê một số lệnh quan trọng có thể cần chạy về sau. Tiếp theo là danh sách các quy chuẩn về phong cách viết mã đang dùng trong dự án này, và như tôi đã yêu cầu riêng, nó cũng bổ sung thông tin về việc định nghĩa các công cụ MCP. Như tôi đã đề cập lúc nãy, tệp này sẽ được đưa vào làm ngữ cảnh cho Claude trong mọi yêu cầu tiếp theo mà chúng ta gửi trong tương lai.

**[03:19]** Theo thời gian, dự án chắc chắn sẽ thay đổi. Chúng ta có thể đổi phong cách viết mã hoặc bổ sung thêm các câu lệnh mới. Nếu điều đó xảy ra, bạn có thể dễ dàng chỉnh sửa thủ công tệp này, hoặc chọn chạy lại lệnh init. Nếu chạy lại lệnh này, Claude sẽ cập nhật nội dung của tệp Claude.md. Cuối cùng, có một phím tắt rất tiện lợi: chúng ta có thể gõ dấu thăng (`#`) rồi nhập ghi chú cụ thể mà bạn muốn nối thêm vào nội dung tệp đó. Nhờ vậy, ta có thể dùng nó như một cách để đưa ra những chỉ dẫn nhỏ, cụ thể cho Claude, và chúng sẽ được đính kèm vào tất cả các yêu cầu về sau. Chẳng hạn, ở đây tôi có thể thêm một chỉ dẫn đại loại như: luôn sử dụng kiểu dữ liệu phù hợp cho các tham số hàm (function args).

**[04:01]** Khi chạy thao tác đó, hệ thống sẽ hỏi tôi muốn lưu ghi chú nhỏ này vào đâu. Đây chính là lúc các lựa chọn bộ nhớ project (project memory), bộ nhớ local (local memory) và bộ nhớ user (user memory) xuất hiện. Trong trường hợp của tôi, đây là ghi chú muốn chia sẻ với tất cả mọi người cùng làm việc trên dự án này, nên tôi sẽ thêm nó vào bộ nhớ project. Sau khi thêm xong, tôi có thể kiểm tra lại nội dung tệp Claude.md, và ở đâu đó dưới mục quy chuẩn mã nguồn hoặc có thể ở ngay cuối tệp, tôi sẽ thấy ghi chú mình vừa thêm vào. Đến bước này, chúng ta đã thêm một tệp mới vào dự án, và dự án này đang được quản lý bằng Git. Vì vậy thông thường, chúng ta sẽ mở terminal lên, stage tệp mới tạo này vào Git rồi commit các thay đổi đó.

**[04:37]** Chúng ta hoàn toàn có thể làm tất cả những việc đó thủ công, nhưng sẽ nhanh hơn nhiều nếu nhờ Claude thực hiện giúp. Vì vậy, tôi sẽ yêu cầu Claude stage và commit toàn bộ các thay đổi. Sau đó, Claude sẽ xem xét tất cả những thay đổi chúng ta đã thực hiện trong codebase, viết một commit message mô tả rõ ràng rồi commit các file đó. Tiếp theo, tôi muốn giới thiệu cho bạn một số kỹ thuật giúp tăng hiệu quả của Claude khi viết code. Chúng ta sẽ thêm một tính năng mới vào dự án này. Nhắc lại một chút, dự án này là một MCP server rất nhỏ và đơn giản. Chúng ta sẽ yêu cầu Claude bổ sung một tool mới vào server để đọc tài liệu Word hoặc file PDF và chuyển đổi nội dung sang Markdown. Tất nhiên, chúng ta hoàn toàn có thể chỉ gõ thẳng yêu cầu cho Claude, đại loại như: tạo một tool chuyển đổi tài liệu Word và file PDF sang Markdown.

**[05:21]** Nhưng trước khi làm vậy, tôi muốn bạn biết rằng chúng ta có thể nâng cao đáng kể hiệu quả của Claude chỉ bằng cách đầu tư thêm một chút công sức. Hãy để tôi chỉ cho bạn cách làm. Hãy coi Claude Code như một công cụ khuếch đại nỗ lực: nếu bạn bỏ ra một chút công sức vào cách định hướng cho Claude, bạn sẽ nhận lại kết quả tốt hơn rõ rệt. Tôi sẽ giới thiệu cho bạn hai quy trình làm việc khác nhau, tức là hai cách khác nhau để hướng dẫn Claude tiếp cận một tác vụ. Cả hai quy trình này đều đòi hỏi bạn bỏ ra thêm một chút công sức, nhưng đổi lại chúng giúp Claude giải quyết được những bài toán phức tạp hơn nhiều. Trong quy trình đầu tiên này, chúng ta sẽ đi qua ba bước riêng biệt. Đầu tiên, chúng ta sẽ xác định một số khu vực trong codebase mà mình biết là có liên quan đến tính năng đang muốn phát triển.

**[06:02]** Sau đó, chúng ta sẽ yêu cầu Claude đọc và phân tích cụ thể các file đó. Thứ hai, chúng ta sẽ mô tả cho Claude tính năng muốn xây dựng và yêu cầu Claude lập kế hoạch giải pháp — tức là các bước cụ thể sẽ thực hiện để triển khai tính năng hoặc giải quyết vấn đề mà bạn đang đặt ra. Và cuối cùng, sau khi Claude đã hoàn thành bước lập kế hoạch đó, chúng ta mới yêu cầu Claude bắt tay vào triển khai giải pháp. Hãy để tôi minh họa cách áp dụng quy trình này cho tính năng thêm mới một tool chuyển đổi tài liệu. Trước tiên, tôi sẽ rà soát codebase của mình và xác định một số file liên quan. Bạn sẽ thấy có một thư mục tools và bên trong có file math.py. Đây là ví dụ về một tool đã được xây dựng hoàn chỉnh từ trước.

**[06:41]** Vì vậy, đây có thể là một file hữu ích cho tính năng chúng ta sắp xây dựng, đơn giản vì nó giúp Claude hình dung rõ hơn cách viết một tool. Thứ hai, chúng ta có thể yêu cầu Claude xem qua file document.py, trong đó có một hàm rất hữu ích là binary document to markdown. Hàm này sẽ nhận vào một lượng dữ liệu nhị phân và chuyển đổi sang Markdown. Như vậy, khi bảo Claude xem các file này, Claude sẽ nắm được cả cách viết một tool ngay từ đầu lẫn cách thực hiện việc chuyển đổi. Vì thế, tôi sẽ nhập thêm hướng dẫn và chỉ yêu cầu Claude đọc nội dung của những file đó. Tiếp theo, tôi sẽ yêu cầu Claude lập kế hoạch triển khai một tool mới tên là document path to markdown, với nhiệm vụ nhận đường dẫn tới một file PDF hoặc tài liệu Word, đọc file, chuyển đổi nội dung sang Markdown rồi trả về kết quả.

**[07:28]** Tôi cũng sẽ dặn rõ Claude rằng chỉ lập kế hoạch cho tính năng này thôi và chưa viết bất kỳ dòng code nào vội. Đáp lại, Claude sẽ đưa ra cho chúng ta một bản kế hoạch khá chi tiết, đi qua một vài bước cần thiết để triển khai trọn vẹn toàn bộ tính năng. Cuối cùng, tôi
