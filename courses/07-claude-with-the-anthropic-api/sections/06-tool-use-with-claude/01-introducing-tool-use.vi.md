# 6.1 — Giới thiệu về tool use

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287747
- **Bản tiếng Anh gốc:** [`01-introducing-tool-use.en.md`](./01-introducing-tool-use.en.md)

---

Các tool cho phép Claude truy cập thông tin từ thế giới bên ngoài, mở rộng khả năng vượt ra ngoài những gì mô hình đã học trong quá trình huấn luyện. Mặc định, Claude chỉ biết các thông tin từ dữ liệu huấn luyện và không thể truy cập các sự kiện hiện tại, dữ liệu thời gian thực hay các hệ thống bên ngoài. Tool use giải quyết hạn chế này bằng cách tạo ra một cơ chế có cấu trúc để Claude yêu cầu và tiếp nhận thông tin mới nhất.

## Vấn đề khi không có tool

Khi người dùng hỏi Claude về thông tin ở thời điểm hiện tại, mô hình sẽ gặp bế tắc. Ví dụ, nếu ai đó hỏi "Thời tiết ở San Francisco, California hiện tại thế nào?", Claude buộc phải trả lời đại loại như "Xin lỗi, tôi không có quyền truy cập vào thông tin thời tiết cập nhật."

Điều này gây ra trải nghiệm khó chịu cho người dùng khi họ cần dữ liệu thời gian thực — thứ mà về lý thuyết Claude hoàn toàn có thể hỗ trợ nếu chỉ cần có quyền truy cập vào thông tin hiện tại.

## Cách thức hoạt động của Tool Use

Tool use tuân theo một quy trình trao đổi qua lại cụ thể giữa ứng dụng của bạn và Claude. Dưới đây là luồng hoạt động đầy đủ:

- Yêu cầu ban đầu: Bạn gửi cho Claude một câu hỏi kèm theo hướng dẫn về cách lấy thêm dữ liệu từ các nguồn bên ngoài

- Yêu cầu sử dụng tool: Claude phân tích câu hỏi, xác định rằng mình cần thêm thông tin, rồi yêu cầu cụ thể các chi tiết về dữ liệu cần lấy

- Truy xuất dữ liệu: Server của bạn chạy mã để lấy thông tin được yêu cầu từ các API hoặc cơ sở dữ liệu bên ngoài

- Phản hồi cuối cùng: Bạn gửi dữ liệu vừa truy xuất lại cho Claude; sau đó Claude tạo ra câu trả lời hoàn chỉnh dựa trên cả câu hỏi ban đầu lẫn dữ liệu mới nhất

## Ví dụ thực tế về thời tiết

Hãy xem quy trình này vận hành ra sao với câu hỏi về thời tiết. Các bước sẽ trở nên cụ thể hơn nhiều:

Khi người dùng hỏi về thời tiết hiện tại, bạn đính kèm trong prompt hướng dẫn về cách truy xuất dữ liệu thời tiết. Claude nhận thấy mình cần thông tin hiện tại và yêu cầu dữ liệu thời tiết cho địa điểm cụ thể đó. Tiếp theo, server của bạn gọi một weather API để lấy tình hình thời tiết theo thời gian thực rồi gửi dữ liệu đó lại cho Claude. Cuối cùng, Claude kết hợp dữ liệu thời tiết mới nhất với câu hỏi của người dùng để đưa ra câu trả lời chính xác và cập nhật.

## Những lợi ích chính

- Thông tin thời gian thực: Truy cập dữ liệu hiện tại vốn không có sẵn trong quá trình huấn luyện Claude

- Tích hợp hệ thống bên ngoài: Kết nối Claude với cơ sở dữ liệu, API và các dịch vụ khác

- Phản hồi linh hoạt: Cung cấp câu trả lời dựa trên thông tin mới nhất hiện có

- Tương tác có cấu trúc: Claude biết chính xác mình cần thông tin gì và cách yêu cầu thông tin đó

Tool use biến Claude từ một kho tri thức tĩnh thành một trợ lý linh hoạt có thể làm việc với dữ liệu trực tiếp. Điều này mở ra nhiều khả năng để xây dựng các ứng dụng cần thông tin cập nhật, dù đó là dữ liệu thời tiết, giá cổ phiếu, truy vấn cơ sở dữ liệu hay bất kỳ thông tin thời gian thực nào khác mà người dùng của bạn có thể cần.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong học phần này, chúng ta sẽ cùng tìm hiểu về tool use. Các tool cho phép Claude truy cập thông tin từ thế giới bên ngoài. Việc hiểu rõ về tool use có thể hơi thử thách một chút, nên trong video này, mình sẽ giới thiệu cho bạn một cách thật nhẹ nhàng. Chúng ta sẽ đi qua toàn bộ luồng hoạt động của tool use để nắm được bản chất của nó. Trước hết, mình muốn bắt đầu bằng một ví dụ về tình huống mà đáng tiếc là đôi khi Claude chạm tới giới hạn của mình. Hãy nhớ rằng theo mặc định, Claude chỉ tiếp cận được những thông tin mà mô hình thực sự đã được huấn luyện trên đó. Vì vậy nhìn chung, nó gần như không có thông tin gì về các sự kiện mới diễn ra gần đây. Ví dụ, nếu có người dùng đang sử dụng chatbot của chúng ta đặt một câu hỏi đại loại như: thời tiết ở San Francisco, California ngay lúc này thế nào? Và nếu ta gửi thẳng câu hỏi đó cho Claude, rất có thể ta sẽ nhận lại câu trả lời kiểu như: xin lỗi, tôi không có quyền truy cập vào thông tin thời tiết cập nhật như vậy. Để khắc phục điều này và mang lại câu trả lời tốt hơn cho người dùng, chúng ta có thể tận dụng các tool.

**[00:53]** Để mình cho bạn xem một sơ đồ phân tích các tool bằng những thuật ngữ thật đơn giản. Và mình cũng sẽ trình bày thêm một sơ đồ khác minh họa cách chúng ta giải quyết bài toán thời tiết cụ thể này. Được rồi, đây là toàn bộ luồng xử lý mà rồi chúng ta sẽ triển khai khi bắt đầu sử dụng tool. Đầu tiên, chúng ta gửi một yêu cầu ban đầu tới Claude. Chúng ta sẽ đặt một câu hỏi hoặc có thể giao cho Claude một tác vụ. Kèm theo đó, chúng ta cũng đính kèm hướng dẫn về cách Claude có thể lấy thêm dữ liệu từ thế giới bên ngoài. Sau đó, Claude sẽ xem xét câu hỏi được đặt ra hoặc tác vụ được giao, và có thể quyết định rằng mình cần yêu cầu thêm dữ liệu. Vì vậy, nó sẽ gửi lại cho chúng ta một phản hồi yêu cầu cung cấp thêm dữ liệu, đồng thời nêu chi tiết chính xác thông tin mà nó đang cần. Tiếp theo trên server của mình, chúng ta sẽ chạy một đoạn mã nhỏ để đi lấy thông tin mà Claude đã yêu cầu, rồi phản hồi lại thông tin đó cho Claude trong một yêu cầu tiếp nối.

**[01:46]** Lúc này, về mặt lý thuyết, Claude đã có đầy đủ thông tin cần thiết để trả lời chúng ta. Do đó, nó sẽ tạo ra phản hồi cuối cùng — kỳ vọng là được bổ sung và cải thiện nhờ phần dữ liệu thêm vào đó. Bây giờ mình sẽ cho bạn xem lại chính xác luồng xử lý đó, nhưng sẽ tùy chỉnh từng bước nhỏ cho kịch bản người dùng hỏi về thời tiết hiện tại ở một địa điểm cụ thể. Vậy điều gì sẽ diễn ra? Chúng ta sẽ gửi một truy vấn ban đầu tới Claude, trong đó bao gồm prompt nơi người dùng hỏi về thời tiết. Và bên trong yêu cầu ban đầu đó, chúng ta sẽ đưa vào thông tin chi tiết về cách cụ thể để truy xuất dữ liệu thời tiết hiện tại. Claude sẽ xem xét prompt và nhận ra rằng: à, để trả lời câu hỏi này, mình cần lấy dữ liệu thời tiết hiện tại. Nó gửi phản hồi lại cho chúng ta, và khi đó ta chạy một đoạn mã kết nối tới một weather API — có thể là của bên thứ ba — để thực sự lấy thông tin trực tiếp về thời tiết hiện tại của địa điểm đó. Một khi đã có các thông tin chi tiết từ API bên ngoài đó, chúng ta sẽ gửi một yêu cầu tiếp nối tới Claude kèm theo dữ liệu thời tiết hiện tại. Và giờ đây, Claude đã có trọn vẹn mọi thông tin mình cần. Nó có prompt ban đầu cùng với thông tin cập nhật về

**[02:50]** dữ liệu thời tiết để có thể tạo ra phản hồi cuối cùng và gửi lại cho chúng ta.
