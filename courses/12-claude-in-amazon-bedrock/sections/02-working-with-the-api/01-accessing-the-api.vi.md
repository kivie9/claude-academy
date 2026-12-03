# 2.1 — Truy cập API

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276716
- **Bản tiếng Anh gốc:** [`01-accessing-the-api.en.md`](./01-accessing-the-api.en.md)

---

00:01

02:31

Khi xây dựng ứng dụng với các mô hình AI, bạn cần hiểu rõ luồng dữ liệu từ đầu vào của người dùng đến phản hồi do AI tạo ra. Hãy cùng tìm hiểu cách cơ chế này hoạt động với AWS Bedrock và xem điều gì thực sự diễn ra phía sau một ứng dụng trò chuyện thông thường.

## Cách thức hoạt động của ứng dụng trò chuyện

Hãy hình dung bạn đang xây dựng một ứng dụng web với giao diện trò chuyện đơn giản. Người dùng nhập "Định nghĩa điện toán lượng tử" và nhấn gửi. Dưới đây là những gì thực sự diễn ra:

Người dùng chỉ nhìn thấy một giao diện gọn gàng, nhưng phía sau đó là cả một hệ thống đang vận hành để tạo ra phản hồi.

## Luồng xử lý request

Khi người dùng gửi văn bản, đây là hành trình của tin nhắn đó:

- Người dùng gửi tin nhắn qua giao diện web của bạn

- Server của bạn nhận được request chứa văn bản đó

- Server của bạn dùng Bedrock client để gửi một request tới AWS Bedrock

- Request này bao gồm user message (tin nhắn người dùng) và một model ID (như Claude Haiku hoặc Claude Sonnet)

- Mô hình được chọn sẽ xử lý request và sinh ra văn bản phản hồi

- AWS Bedrock gửi trả lại một assistant message (tin nhắn trợ lý) chứa phản hồi vừa tạo

- Server của bạn chuyển tiếp phản hồi này về trình duyệt của người dùng

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong học phần này, chúng ta sẽ tìm hiểu cách truy cập các mô hình Claude thông qua AWS Bedrock và sử dụng chúng để sinh văn bản. Để bắt đầu, tôi sẽ dẫn bạn đi qua một ứng dụng ví dụ nhỏ — một ứng dụng chatbot tiêu chuẩn, đơn giản. Hãy tưởng tượng bạn đang xây dựng một ứng dụng web và muốn hiển thị giao diện trò chuyện cho người dùng, nơi họ có thể nhập tin nhắn rồi nhấn gửi. Mỗi khi họ làm vậy, họ kỳ vọng câu trả lời sẽ tự động xuất hiện như có phép màu. Nhưng hãy cùng xem điều gì thực sự diễn ra phía sau để làm được điều đó. Mỗi khi người dùng gửi một đoạn văn bản, một request chứa đoạn văn bản đó sẽ được gửi đến server của bạn. Tiếp theo, server của bạn sẽ dùng Bedrock client để gửi request tới dịch vụ AWS Bedrock, nơi các mô hình của Anthropic thực sự được lưu trữ và vận hành. Trong request gửi tới dịch vụ Bedrock này, chúng ta sẽ đính kèm thứ gọi là user message (tin nhắn người dùng), chứa văn bản mà người dùng đã gửi, cùng với một model ID để chỉ định mô hình chúng ta muốn chạy. Mô hình được chọn sẽ chạy, sinh ra một đoạn văn bản, rồi gửi trả lại server của bạn bên trong thứ gọi là assistant message (tin nhắn trợ lý).

**[01:05]** Sau đó, server của bạn có thể lấy phần văn bản được tạo đó và gửi xuống trình duyệt để hiển thị lên màn hình cho người dùng xem. Trong phần này của khóa học, chúng ta sẽ tập trung hoàn toàn vào lớp giao tiếp giữa Bedrock client và dịch vụ Bedrock. Chúng ta sẽ tìm hiểu cách thực hiện các API request, cách truy cập phần văn bản được tạo ra, đồng thời khám phá một số design pattern (mẫu thiết kế) phổ biến trong quá trình đó. Trước khi đi tiếp, tôi muốn làm rõ một điểm dễ gây nhầm lẫn, cụ thể là sự khác biệt giữa Bedrock API và Anthropic API. Trước hết, hãy ôn lại thật nhanh. Ở phần trước của khóa học, chúng ta đã nói về các mô hình Claude Sonnet và Claude Haiku. Những mô hình này chịu trách nhiệm thực hiện phần tính toán thực tế để sinh ra văn bản. Dòng mô hình Claude hiện được cung cấp thông qua hai dịch vụ khác nhau là AWS Bedrock và Anthropic API chính thức.

**[02:00]** Trong khóa học này, bạn sẽ sử dụng các mô hình thuộc dòng Claude thông qua dịch vụ AWS Bedrock. Và đây là điểm bạn thực sự cần lưu ý: đây hoàn toàn là hai dịch vụ khác nhau. Chúng được truy cập thông qua các SDK khác nhau và có các nguồn tài liệu riêng biệt. Vì vậy, mỗi khi bạn tra cứu tài liệu hay tìm hiểu cách sử dụng một mô hình, hãy chắc chắn rằng bạn đang xem đúng tài liệu dành riêng cho AWS Bedrock. Vậy là chúng ta đã giải tỏa xong điểm dễ nhầm lẫn này; trong video tiếp theo, hãy cùng thực hiện request đầu tiên tới Bedrock.
