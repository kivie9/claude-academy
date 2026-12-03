# 10.1 — Các ứng dụng của Anthropic

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 10:** Ứng dụng của Anthropic - Claude Code và computer use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287787
- **Bản tiếng Anh gốc:** [`01-anthropic-apps.en.md`](./01-anthropic-apps.en.md)

---

Trong học phần này, chúng ta sẽ khám phá hai ứng dụng mạnh mẽ do Anthropic xây dựng: Claude Code và Computer Use. Đây không chỉ là những công cụ hữu ích tự thân, mà còn là những ví dụ điển hình về cách AI agent hoạt động trong thực tế. Việc hiểu rõ cơ chế vận hành của chúng sẽ giúp bạn có nền tảng vững chắc để tự xây dựng các agent của riêng mình sau này.

## Kế hoạch của chúng ta

Chúng ta sẽ đi theo lộ trình từng bước để giúp bạn nắm vững kiến thức:

- Claude Code - Bắt đầu với trợ lý lập trình agentic chạy ngay trong terminal của bạn

- Computer Use - Khám phá bộ công cụ cho phép Claude tương tác với các ứng dụng trên máy tính (desktop)

- Agents - Hiểu rõ yếu tố nào giúp các ứng dụng này vận hành hiệu quả như những agent

## Claude Code

Claude Code là một trợ lý lập trình hoạt động trên terminal, có thể hỗ trợ bạn giải quyết nhiều tác vụ lập trình khác nhau. Hãy hình dung bạn có ngay Claude trên dòng lệnh (command line), luôn sẵn sàng để:

- Chỉnh sửa file và sửa lỗi (bug)

- Giải đáp các câu hỏi về lập trình

- Hỗ trợ các quy trình phát triển phần mềm

Chúng ta sẽ cùng đi qua toàn bộ quy trình cài đặt, sau đó sử dụng Claude Code trên một dự án mẫu nhỏ để bạn thấy chính xác cách công cụ này vận hành trong thực tế.

## Computer Use

Computer Use đưa năng lực của Claude tiến xa hơn nhiều. Đây là một tập hợp các công cụ cho phép Claude tương tác với toàn bộ môi trường máy tính desktop. Điều này có nghĩa là Claude có thể:

- Truy cập các trang web và duyệt internet

- Tương tác với các ứng dụng desktop

- Thực hiện các tác vụ đòi hỏi điều hướng giao diện trực quan

Điều này mở rộng đáng kể những gì mô hình có thể làm được so với các tương tác chỉ dùng văn bản thuần túy.

## Vì sao những ứng dụng này quan trọng đối với Agents

Cả Claude Code và Computer Use đều là những ví dụ thực tiễn xuất sắc để tìm hiểu về agent. Chúng minh họa các nguyên lý cốt lõi tạo nên một agent hiệu quả:

- Tích hợp và sử dụng công cụ (tool)

- Thực thi tác vụ nhiều bước

- Tương tác với môi trường

- Tự chủ giải quyết vấn đề

Thông qua việc phân tích các triển khai thực tế này, bạn sẽ hiểu sâu sắc điều gì làm nên thành công của Claude Code và Computer Use — từ đó áp dụng trực tiếp vào quá trình phát triển agent của riêng bạn.

Hãy bắt đầu với quy trình cài đặt Claude Code trong phần tiếp theo.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong học phần này, chúng ta sẽ tìm hiểu hai ứng dụng đã được Anthropic xây dựng và triển khai, đó là Claude Code và Computer Use. Claude Code là một trợ lý lập trình hoạt động trên terminal. Tôi sẽ hướng dẫn bạn đi qua quy trình cài đặt, sau đó chúng ta sẽ sử dụng Claude Code trên một dự án mẫu rất nhỏ để hiểu chính xác cách nó hoạt động. Tiếp theo, chúng ta sẽ tìm hiểu về Computer Use. Computer Use là một tập hợp các công cụ giúp mở rộng vượt bậc khả năng của Claude. Cả Claude Code và Computer Use đều cực kỳ hữu ích tự thân, nhưng còn một lý do nữa khiến chúng ta phân tích chúng: Claude Code và Computer Use là những ví dụ hoàn hảo về agent. Và một khi hiểu được cách chúng vận hành, chúng ta sẽ có sự chuẩn bị tốt hơn nhiều để nắm bắt bản chất của agent cũng như cách xây dựng một agent hiệu quả. Vậy hãy cùng bắt đầu quy trình cài đặt Claude Code trong video tiếp theo nhé.
