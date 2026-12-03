# 3.2 — Quản lý ngữ cảnh

- **Khóa học:** Claude Code 101 · **Chương 3:** Quy trình làm việc hằng ngày
- **Link bài học gốc:** https://academy.claude.com/courses/claude-code-101/context-management
- **Bản tiếng Anh gốc:** [`02-context-management.en.md`](./02-context-management.en.md)

---

### Quản lý ngữ cảnh

Ngữ cảnh (context) là bộ nhớ làm việc của Claude. Mọi file Claude đọc, mọi lệnh được chạy, mọi tin nhắn bạn gửi — tất cả đều chiếm dung lượng trong context window (cửa sổ ngữ cảnh).

## Context Window là gì?

Hãy hình dung context window là phần dung lượng mà Claude có thể lưu giữ trong bộ nhớ của mình. Mỗi khi bạn nhập một prompt, Claude đọc file, thực hiện tool call hay nhận kết quả của tool call, tất cả đều được cộng thêm vào context window. Vì dung lượng này có giới hạn, việc tối ưu hóa cách bạn sử dụng nó trở nên rất quan trọng.

![Diagram showing the context window as a grid of tokens — some taken, most available](https://academy.claude.com/assets/media/0b452da83b5903a000236abfd55cc34f13f28dbfeb7e3acc9f6da07cdd78241e.jpg)

## Điều gì xảy ra khi ngữ cảnh bị đầy

Khi bạn tiến gần đến giới hạn, context window sẽ tự động được **nén lại** (compacted). Quá trình nén (compaction) sẽ tóm tắt các chi tiết quan trọng và loại bỏ những kết quả tool call không cần thiết để giải phóng dung lượng. Lưu ý rằng quá trình này có thể làm mất một số chi tiết.

![Claude Code showing ](https://academy.claude.com/assets/media/9511065cfe218d3894f551b9096b6eead92b74f5714126e6ccdd26e2d4a5f4a0.jpg)

![Claude Code displaying a compact summary of the previous conversation including key technical concepts and files](https://academy.claude.com/assets/media/c3ffa828680432059b60f9d16757bd282558ded41e12d4bca1d3ef32bf1d8b57.jpg)

## Các lệnh

Bạn có thể thực hiện nén ngữ cảnh thủ công bằng lệnh `/compact`. Lệnh này sẽ nén toàn bộ nội dung tính đến thời điểm hiện tại. Điều này rất hữu ích khi bạn muốn giải phóng dung lượng ngữ cảnh nhưng vẫn giữ lại ký ức về những gì bạn đã làm trước đó.

![The /compact command in Claude Code](https://academy.claude.com/assets/media/d348719608e1d100f9adaca481d43be6759a9d3e896b67de6054e8cf6591dfe5.jpg)

Nếu bạn muốn bắt đầu lại hoàn toàn từ đầu mà không lưu giữ gì từ phiên làm việc trước, hãy chạy `/clear`. Lệnh này sẽ xóa sạch mọi thứ.

![Running /clear in Claude Code to start a fresh session](https://academy.claude.com/assets/media/d4580543d210eb2c29558798da0662f934a44553fccb2609e8038ee4ad1104c2.jpg)

Để kiểm tra trạng thái ngữ cảnh, hãy chạy lệnh `/context`. Bạn sẽ nhận được cái nhìn tổng quan về kích thước ngữ cảnh hiện tại, các thành phần đang chiếm nhiều dung lượng nhất và biểu đồ trực quan thể hiện tỷ lệ phân bổ.

![Output of the /context command showing context usage breakdown with a visual bar chart](https://academy.claude.com/assets/media/d0b6a1d0ad4a21aa61a48751f2d382a77edc3fde154f8f5aebd2509ebc325420.jpg)

## Khi nào dùng lệnh nào

Một nguyên tắc chung dễ nhớ là:

- **Dùng `/compact`** khi bạn đang làm một tính năng cụ thể, sắp chạm giới hạn ngữ cảnh nhưng vẫn cần tiếp tục. Việc giữ lại ngữ cảnh liên quan đến tính năng hiện tại rất quan trọng.

- **Dùng `/clear`** khi bạn muốn bắt đầu một tính năng mới. Bạn sẽ không muốn cuộc hội thoại trước đó gây thiên lệch cho những thứ mới mẻ sắp làm. Với những thông tin muốn Claude ghi nhớ xuyên suốt các phiên làm việc, hãy đưa chúng vào file CLAUDE.md để Claude không phải tự tìm hiểu lại từ đầu.

![A CLAUDE.md file with commands, important notes, and architecture sections](https://academy.claude.com/assets/media/c31ad4239bea62c006ae5d41ab0c60d0c0d2e89676ddeee440e139e1690c1f67.jpg)

## Mẹo tiết kiệm dung lượng ngữ cảnh

**Hãy viết thật cụ thể.** Một prompt mơ hồ trông có vẻ ngắn hơn, nhưng về lâu dài lại tốn nhiều ngữ cảnh hơn. Khi thiếu chỉ dẫn rõ ràng, Claude buộc phải tự dò tìm thêm trong codebase và tự suy luận — điều này tiêu tốn nhiều dung lượng context window hơn hẳn so với một prompt chi tiết.

**Quản lý các MCP server của bạn.** Mặc định, một MCP server đang kết nối chỉ nạp tên các tool và hướng dẫn của nó vào ngữ cảnh, còn chi tiết đầy đủ của một tool sẽ được Claude nạp khi cần dùng đến. Tuy nhiên, mỗi server vẫn chiếm một phần dung lượng nhất định, vì vậy nếu bạn đang cấu hình những server không liên quan đến dự án hiện tại, hãy cân nhắc tắt chúng đi.

**Sử dụng subagent.** Các subagent chạy song song với agent chính nhưng sở hữu một context window hoàn toàn tách biệt. Với những tác vụ mà bạn chỉ cần kết quả cuối cùng — chẳng hạn như "các authentication endpoint nằm ở đâu?" — subagent sẽ xử lý công việc và chỉ trả về bản tóm tắt cho agent chính, giúp ngữ cảnh chính của bạn luôn gọn gàng.

## Tổng kết

Quản lý ngữ cảnh trong Claude Code là yếu tố then chốt. Hãy dùng `/compact` để tóm tắt các phiên làm việc dài và `/clear` để bắt đầu lại từ đầu. Để sử dụng context window hiệu quả: hãy viết prompt thật cụ thể, kiểm tra xem điều gì đang chiếm dụng ngữ cảnh hiện tại, và tận dụng subagent để ủy quyền những tác vụ mà bạn chỉ cần nhận kết quả.

---

## Phụ đề / Lời giảng Video

Ngữ cảnh (context) là bộ nhớ làm việc của Claude. Mọi file Claude đọc, mọi lệnh được chạy, mọi tin nhắn bạn gửi — tất cả đều chiếm dung lượng trong context window.

Hãy hình dung context window là phần dung lượng mà Claude có thể lưu giữ trong bộ nhớ của mình. Mỗi khi bạn nhập prompt, Claude đọc file, thực hiện tool call hay nhận kết quả từ tool call, tất cả đều được cộng dồn vào context window. Và vì lượng dữ liệu có thể đưa vào context window là hữu hạn, việc tối ưu hóa dung lượng này nhiều nhất có thể trở nên cực kỳ quan trọng.

Khi bạn tiến gần đến giới hạn này, context window sẽ tự động được nén lại. Quá trình nén sẽ tóm tắt các chi tiết quan trọng, loại bỏ những kết quả tool call không cần thiết và giải phóng rất nhiều dung lượng trong context window. Tuy nhiên, hãy lưu ý rằng điều này có khả năng làm mất đi một số chi tiết trong cuộc hội thoại trước đó. Bạn cũng có thể tự chạy quá trình nén thủ công bằng lệnh /compact. Lệnh này sẽ nén toàn bộ những gì bạn đã làm tính đến thời điểm đó — rất tiện lợi nếu bạn muốn giải phóng dung lượng ngữ cảnh nhưng vẫn giữ được ký ức về phần việc đã làm trước đó. Còn nếu muốn bắt đầu lại hoàn toàn từ đầu mà không lưu giữ bất kỳ ký ức nào từ trước, bạn có thể chạy /clear để xóa sạch mọi thứ và làm mới hoàn toàn.

Để kiểm tra trạng thái ngữ cảnh, hãy chạy lệnh /context. Tại đây, bạn sẽ có được bức tranh tổng thể về kích thước ngữ cảnh hiện tại, các thành phần khác nhau đang chiếm nhiều dung lượng nhất, kèm theo biểu đồ hiển thị toàn bộ thông tin đó.

Một nguyên tắc chung dễ áp dụng là: khi bạn đang phát triển một tính năng cụ thể và sắp vượt quá giới hạn context window nhưng vẫn cần làm tiếp, hãy dùng compact. Việc giữ lại ngữ cảnh liên quan đến tính năng đó rất quan trọng để tiếp tục phát triển. Ngược lại, nếu bạn đã hoàn thành kế hoạch và muốn chuyển sang một tính năng mới, hãy dùng clear. Bạn sẽ không muốn cuộc hội thoại trước tạo ra thiên lệch cho những thứ mới mà mình muốn xây dựng. Còn với những điều bạn muốn Claude ghi nhớ ở các phiên làm việc khác, hãy đưa chúng vào file CLAUDE.md. Nhờ vậy, Claude không phải tự tìm hiểu lại mọi thứ từ đầu nữa.

Hãy viết thật cụ thể. Điều nghịch lý khi viết một prompt ngắn gọn quá mức là về lâu dài nó lại tốn nhiều ngữ cảnh hơn. Khi không được hướng dẫn rõ ràng, Claude buộc phải tự tìm kiếm khắp codebase nhiều hơn và tự suy luận, qua đó chiếm dụng nhiều dung lượng context window hơn hẳn so với việc bạn diễn đạt rõ ràng thêm một hai câu.

Theo mặc định, các MCP server sẽ nạp toàn bộ các tool hiện có vào ngữ cảnh. Vì vậy, nếu bạn có nhiều MCP server phục vụ cho những việc không liên quan đến dự án, bạn nên cân nhắc tắt bớt chúng đi. Bạn cũng có thể thử dùng các skill — chúng hoạt động tương tự như MCP server nhưng không nạp toàn bộ nội dung vào ngữ cảnh, giúp bạn tiết kiệm dung lượng đáng kể.

Các subagent chạy song song với agent chính nhưng có một context window hoàn toàn tách biệt. Do đó, đối với những tác vụ bạn chỉ cần câu trả lời mà không cần theo dõi toàn bộ quá trình tìm kiếm — như hỏi xem authentication endpoint nằm ở đâu — bạn có thể giao cho subagent thực hiện rồi chỉ trả về bản tóm tắt cho agent chính.

Quản lý ngữ cảnh trong Claude Code là việc vô cùng quan trọng. Hãy dùng /compact để tóm tắt các phiên làm việc dài và /clear để bắt đầu mới hoàn toàn. Để sử dụng context window hiệu quả, hãy mô tả thật cụ thể điều bạn muốn, kiểm tra xem thành phần nào đang tiêu tốn context window hiện tại và sử dụng subagent để ủy quyền những tác vụ mà bạn chỉ cần kết quả cuối cùng.
