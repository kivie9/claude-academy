# 8.4 — Trích dẫn nguồn (Citations)

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771
- **Bản tiếng Anh gốc:** [`04-citations.en.md`](./04-citations.en.md)

---

Khi Claude trả lời câu hỏi dựa trên các tài liệu bạn cung cấp, người dùng có thể cho rằng nó chỉ đang lấy thông tin từ dữ liệu huấn luyện của mình. Nhưng điều gì sẽ xảy ra nếu Claude có thể chỉ ra chính xác nơi nó tìm thấy từng thông tin cụ thể? Đó là lúc citations (trích dẫn nguồn) phát huy tác dụng — một tính năng mạnh mẽ cho phép Claude tham chiếu đến từng phần cụ thể trong tài liệu nguồn của bạn và cho người dùng thấy chính xác nguồn gốc của mỗi thông tin.

## Vì sao Citations lại quan trọng

Hãy hình dung bạn hỏi Claude về cách bầu khí quyển Trái Đất hình thành và nhận được một câu trả lời chi tiết. Nếu không có citations, người dùng không có cách nào để xác minh thông tin hay nhận ra rằng Claude thực chất đang tham chiếu đến một tài liệu cụ thể do bạn cung cấp. Citations giải quyết vấn đề minh bạch này bằng cách tạo ra một dấu vết rõ ràng liên kết từ phản hồi của Claude ngược về tài liệu nguồn của bạn.

## Kích hoạt Citations

Để kích hoạt citations, bạn cần điều chỉnh cấu trúc message chứa tài liệu của mình. Hãy thêm hai trường mới vào khối document:

```
{
"type": "document",
"source": {
"type": "base64",
"media_type": "application/pdf",
"data": file_bytes,
},
"title": "earth.pdf",
"citations": { "enabled": True }
}
```

Trường `title` đặt một tên dễ đọc cho tài liệu của bạn, còn `citations: {"enabled": True}` báo cho Claude theo dõi vị trí nó tìm thấy thông tin.

## Hiểu về cấu trúc Citation

Khi citations được kích hoạt, phản hồi của Claude sẽ trở nên phức tạp hơn. Thay vì văn bản thuần đơn giản, bạn sẽ nhận được dữ liệu có cấu trúc bao gồm thông tin trích dẫn cho từng nhận định.

Mỗi citation chứa một số thông tin quan trọng sau:

- cited_text - Đoạn văn bản chính xác từ tài liệu của bạn dùng để củng cố cho phát biểu của Claude

- document_index - Cho biết Claude đang tham chiếu đến tài liệu nào (hữu ích khi bạn cung cấp nhiều tài liệu)

- document_title - Tiêu đề mà bạn đã gán cho tài liệu

- start_page_number - Vị trí trang bắt đầu của đoạn văn bản được trích dẫn

- end_page_number - Vị trí trang kết thúc của đoạn văn bản được trích dẫn

## Xây dựng giao diện người dùng với Citations

Sức mạnh thực sự của citations đến từ việc xây dựng các giao diện người dùng giúp thông tin này dễ tiếp cận hơn. Bạn có thể tạo ra các thành phần tương tác, nơi người dùng có thể di chuột qua các dấu đánh dấu trích dẫn để xem chính xác thông tin đó bắt nguồn từ đâu.

Điều này mang lại một trải nghiệm minh bạch, nơi người dùng có thể:

- Thấy rằng câu trả lời của Claude đều có căn cứ từ tài liệu nguồn thực tế

- Xác minh thông tin bằng cách kiểm tra lại tài liệu gốc

- Hiểu được ngữ cảnh xung quanh mỗi thông tin được trích dẫn

## Citations với văn bản thuần (Plain Text)

Citations không chỉ giới hạn ở tài liệu PDF. Bạn cũng có thể sử dụng tính năng này với các nguồn văn bản thuần. Khi làm việc với văn bản, hãy điều chỉnh cấu trúc tài liệu của bạn như sau:

```
{
"type": "document",
"source": {
"type": "text",
"media_type": "text/plain",
"data": article_text,
},
"title": "earth_article",
"citations": { "enabled": True }
}
```

Với nguồn văn bản thuần, thay vì số trang, bạn sẽ nhận được vị trí ký tự giúp xác định chính xác nơi Claude tìm thấy từng thông tin trong văn bản.

## Khi nào nên sử dụng Citations

Citations đặc biệt hữu ích khi:

- Người dùng cần xác minh độ chính xác của thông tin

- Bạn đang làm việc với các tài liệu đáng tin cậy mà người dùng cần có khả năng tra cứu đối chiếu

- Tính minh bạch về nguồn thông tin đóng vai trò then chốt đối với ứng dụng của bạn

- Người dùng có thể muốn khám phá thêm ngữ cảnh rộng hơn xung quanh các dữ kiện cụ thể

Bằng cách triển khai citations, bạn sẽ biến Claude từ một "hộp đen" chỉ biết đưa ra câu trả lời thành một trợ lý nghiên cứu minh bạch, biết trình bày rõ cơ sở lập luận của mình. Điều này giúp xây dựng niềm tin cho người dùng và cho phép họ đào sâu hơn vào tài liệu nguồn khi cần.

#### Tải xuống

- [002_citations_complete.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771) *(tải từ trang bài học)*

- [earth.pdf](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287771) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong file PDF mà chúng ta vừa làm việc cùng, tôi sẽ cuộn xuống trang cuối cùng. Ở dưới cùng này, bạn sẽ thấy tài liệu đề cập rằng bầu khí quyển và các đại dương của Trái Đất được hình thành từ hoạt động núi lửa và sự thoát khí (outgassing). Bây giờ, như một bài tập nhỏ, tôi muốn thử hỏi Claude một câu rất đơn giản: bầu khí quyển và các đại dương của Trái Đất đã hình thành như thế nào. Và tôi kỳ vọng sẽ nhận được câu trả lời có nội dung đại loại như hoạt động núi lửa và sự thoát khí. Vì vậy, tôi sẽ sao chép phần này vào prompt và hỏi Claude: bầu khí quyển và đại dương của Trái Đất hình thành như thế nào. Giờ tôi sẽ chạy nhanh đoạn này. Ít nhất với kết quả của tôi, bạn có thể thấy ngay ở câu đầu tiên, Claude đã đưa ra câu trả lời rất chính xác: chúng được hình thành bởi hoạt động núi lửa và sự thoát khí. Điều này hoàn toàn khớp với những gì tôi mong đợi. Nhưng tôi muốn bạn thử hình dung việc nhận được câu trả lời này dưới góc nhìn của người dùng. Khi thấy đoạn văn bản được sinh ra này, người dùng có thể nghĩ rằng Claude chỉ đang trả lời trực tiếp từ trí nhớ của nó, và họ có thể không thực sự hiểu rằng chúng ta đang trích dẫn từ một nguồn tài liệu cụ thể. Trong trường hợp này, nguồn tuy chưa phải hoàn hảo — nó lấy từ Wikipedia — nhưng ít nhất vẫn có một nguồn rõ ràng.

**[01:02]** Sẽ thật tuyệt vời nếu có cách nào đó để thông báo hoặc cho người dùng biết chúng ta lấy thông tin này từ đâu. May mắn là Claude có hỗ trợ một tính năng gọi là Citations. Citations cho phép Claude tham chiếu trực tiếp đến một nguồn thông tin bên ngoài và chỉ ra rằng nó có được câu trả lời nhờ xem xét một tài liệu hoặc một nguồn văn bản cụ thể khác. Bây giờ, hãy để tôi minh họa cách citations hoạt động, vì một khi thấy nó chạy thực tế, tôi nghĩ bạn sẽ hình dung rất rõ cơ chế bên trong. Tôi sẽ cuộn lên phần prompt ở đây và chỉnh sửa một chút ở khối đầu tiên mà chúng ta đưa vào message này. Ngay sau trường source, tôi sẽ thêm một title là earth.pdf — vì đó là tên file PDF mà chúng ta đang mở — và một trường citations là dictionary với enabled bằng true, như thế này.

**[01:50]** Bây giờ tôi sẽ gửi lại request này và xem chúng ta nhận lại được gì. Bạn sẽ thấy phản hồi lần này phức tạp hơn nhiều so với trước đây. Trường content ở đây là một danh sách chứa các khối text, và một số khối text này có danh sách citations chứa đối tượng gọi là citation page location. Hãy dành một chút thời gian tìm hiểu chính xác citation page location là gì nhé. Hãy cùng xem sơ đồ sau. Citation page location là cách Claude cho chúng ta biết chính xác nó đã lấy một dữ kiện hay thông tin nào đó từ đâu. Trong trường hợp của chúng ta, kết quả trả về có cấu trúc gồm cited text, document index, document title, start page và end page. Cited text là đoạn văn bản trích từ tài liệu nguồn — ở đây là earth.pdf — đóng vai trò làm căn cứ cho phát biểu của Claude. Document index và document title cho chúng ta biết phát biểu đó nằm ở tài liệu nào, còn start page và end page chỉ rõ đoạn thông tin đó nằm ở trang nào bên trong tài liệu ấy. Mục đích thực sự đằng sau việc cung cấp các thông tin trích dẫn này là để bạn có thể xây dựng một giao diện người dùng trông giống như thế này từ câu trả lời của Claude.

**[02:52]** Tôi đã lấy phản hồi vừa nhận được từ Claude, đưa ngược lại vào Claude và yêu cầu nó dựng toàn bộ phản hồi đó thành một tài liệu được định dạng đẹp mắt kèm theo các popup để hiển thị tất cả các trích dẫn khác nhau. Bây giờ, nếu tôi rê chuột vào số một, số hai hay số ba, một popup được trình bày gọn gàng sẽ hiện ra. Popup này chứa toàn bộ thông tin từ đối tượng citation page location kia. Mục đích của nó là thông báo cho người dùng biết rằng phản hồi của Claude ở đây — cụ thể là câu này — thực sự dựa trên một tài liệu bên ngoài. Như trong trường hợp này, câu văn đến từ earth.pdf, cụ thể là một đoạn văn bản ở trang bốn đến trang năm, và đoạn text thực tế được trích dẫn là "earth's atmosphere was..." vân vân. Như vậy, toàn bộ tính năng citations này cho phép bạn xây dựng những giao diện như thế, giúp người dùng yên tâm rằng thông tin do Claude trình bày đến từ một nguồn bên ngoài có thật. Khi đó, người dùng có thể tự đối chiếu với nguồn gốc đó để kiểm tra xem Claude có diễn giải đúng thông tin trong tài liệu hay không. Và tính năng citations này không chỉ bị giới hạn ở việc sử dụng với các tài liệu PDF.

**[03:52]** Bạn cũng có thể sử dụng tính năng này với văn bản thuần túy (plain text). Lấy một ví dụ rất nhanh: ở cell ngay phía trên, mình đã sao chép và dán thủ công một đoạn văn bản từ tài liệu PDF rồi gán vào biến article text. Giờ mình sẽ quay xuống chỗ tạo request bên dưới này và cập nhật một thay đổi lớn cho khối này. Mình vẫn giữ nguyên type là document và giữ nguyên phần source, nhưng đổi type bên trong thành text. Mình sẽ đổi media type thành text/plain, rồi đổi data thành article — tức là đoạn văn bản đó... à xin lỗi, phải là article text. Được rồi. Đó chính là văn bản mà mình đã gán cho biến ở trên. Tiếp theo, mình sẽ đổi title thành một cái tên như earth article chẳng hạn, vì nó không còn là một file PDF trực tiếp nữa. Còn phần citations với enabled là true thì mình vẫn giữ nguyên ở đó. Bây giờ nếu mình chạy lại đoạn này và xem response, chúng ta sẽ thấy thay vì citation page location, lần này chúng ta nhận được citation char location. Giá trị này sẽ cho chúng ta biết vị trí cụ thể bên trong khối văn bản lớn mà Claude đang trích dẫn. Chúng ta có thể

**[04:56]** dùng thông tin này để xây dựng một giao diện rất giống với giao diện mình vừa cho bạn xem trong trình duyệt. Tóm lại, bạn có thể trích dẫn từ văn bản thuần túy (plain text) hoặc tài liệu PDF. Dù dùng cách nào, mình thực sự khuyên bạn nên tận dụng tính năng citations bất cứ khi nào cần đảm bảo người dùng có thể kiểm tra cách Claude hình thành câu trả lời, cũng như chắc chắn rằng Claude đang lấy thông tin từ các tài liệu nguồn, dù là PDF hay plain text.
