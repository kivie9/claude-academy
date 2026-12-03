# 8.4 — Trích dẫn nguồn (Citations)

- **Khóa học:** Claude trên Google Cloud · **Chương 8:** Các tính năng của Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289202
- **Bản tiếng Anh gốc:** [`04-citations.en.md`](./04-citations.en.md)

---

Khi Claude trả lời câu hỏi dựa trên tài liệu bạn cung cấp, người dùng có thể cho rằng nó chỉ đang lấy thông tin từ dữ liệu huấn luyện của mình. Nhưng sẽ thế nào nếu Claude thực sự đang trích dẫn các nguồn cụ thể? Tính năng citations (trích dẫn) cho phép bạn cho người dùng thấy chính xác nơi Claude tìm thấy thông tin, giúp xây dựng niềm tin và tính minh bạch cho các ứng dụng AI của bạn.

## Vì sao Citations lại quan trọng

Nếu không có citations, người dùng sẽ xem câu trả lời của Claude như đến từ trí nhớ của mô hình. Họ không có cách nào để xác minh thông tin hoặc hiểu rằng câu trả lời đó dựa trên những tài liệu cụ thể mà bạn đã cung cấp. Citations giải quyết vấn đề này bằng cách chỉ cho người dùng thấy chính xác nguồn tài liệu mà Claude đã dùng để tạo ra từng phần trong câu trả lời.

## Kích hoạt Citations

Để bật tính năng citations, hãy thêm hai trường vào message chứa tài liệu của bạn:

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

Trường `title` đặt tên cho tài liệu để hiển thị trong các trích dẫn. Trường `citations` với `enabled: True` báo cho Claude theo dõi nơi nó tìm thấy thông tin.

## Cấu trúc Citation

Khi citations được bật, phản hồi của Claude sẽ trở nên phức tạp hơn. Thay vì chỉ có văn bản đơn thuần, bạn sẽ nhận được nội dung có cấu trúc đi kèm thông tin trích dẫn:

Mỗi citation bao gồm:

- cited_text - Đoạn văn bản chính xác mà Claude đang tham chiếu từ tài liệu của bạn

- document_index - Tài liệu nào (nếu bạn cung cấp nhiều tài liệu)

- document_title - Tiêu đề mà bạn đã gán cho tài liệu

- start_page_number - Vị trí trang bắt đầu của đoạn văn bản được trích dẫn

- end_page_number - Vị trí trang kết thúc của đoạn văn bản được trích dẫn

## Xây dựng giao diện Citation

Sức mạnh thực sự của citations đến từ việc xây dựng giao diện người dùng để hiển thị chúng. Bạn có thể tạo các tham chiếu được đánh số ngay trong văn bản, liên kết tới thông tin trích dẫn chi tiết:

Khi người dùng di chuột qua hoặc nhấp vào các số trích dẫn, họ sẽ thấy chính xác tài liệu và trang nào mà Claude đã tham chiếu. Sự minh bạch này giúp người dùng xác minh thông tin và gia tăng độ tin cậy đối với câu trả lời của Claude.

## Citations với văn bản thuần (Plain Text)

Citations không chỉ giới hạn ở file PDF. Bạn cũng có thể sử dụng chúng với các tài liệu văn bản thuần (plain text):

```
{
  "type": "document",
  "source": {
    "type": "text",
    "media_type": "text/plain",
    "data": article_text,
  },
  "title": "earth article",
  "citations": { "enabled": True }
}
```

Với văn bản thuần, bạn sẽ nhận được các đối tượng `CitationCharLocation` thay vì vị trí theo trang. Các đối tượng này cung cấp vị trí ký tự bên trong văn bản, cho phép bạn làm nổi bật chính xác các câu hoặc đoạn văn mà Claude đã tham chiếu.

## Khi nào nên sử dụng Citations

Citations rất cần thiết khi:

- Người dùng cần xác minh độ chính xác của thông tin

- Bạn đang làm việc với các tài liệu nhạy cảm hoặc quan trọng

- Tính minh bạch về nguồn trích dẫn giúp xây dựng niềm tin cho ứng dụng của bạn

- Người dùng có thể muốn đọc lại tài liệu nguồn gốc

Bằng cách triển khai citations, bạn biến Claude từ một "hộp đen" chỉ đưa ra câu trả lời thành một hệ thống minh bạch biết trình bày cơ sở lập luận của mình, giúp các ứng dụng AI của bạn trở nên đáng tin cậy và dễ kiểm chứng hơn.

#### Tải xuống

- [earth.pdf](https://anthropic.skilljar.com/claude-with-google-vertex/289202) *(tải từ trang bài học)*

- [002_citations_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289202) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong file PDF mà chúng ta vừa làm việc cùng, tôi sẽ cuộn xuống trang cuối cùng. Ở dưới cùng này, bạn sẽ thấy tài liệu đề cập rằng bầu khí quyển và các đại dương của Trái Đất được hình thành từ hoạt động núi lửa và sự thoát khí (outgassing). Bây giờ, như một bài tập nhỏ, tôi muốn thử hỏi Claude một câu rất đơn giản: bầu khí quyển và các đại dương của Trái Đất đã hình thành như thế nào. Và tôi kỳ vọng sẽ nhận được câu trả lời có nội dung đại loại như hoạt động núi lửa và sự thoát khí. Vì vậy, tôi sẽ sao chép phần này vào prompt và hỏi Claude: bầu khí quyển và đại dương của Trái Đất hình thành như thế nào. Giờ tôi sẽ chạy nhanh đoạn này. Ít nhất với kết quả của tôi, bạn có thể thấy ngay ở câu đầu tiên, Claude đã đưa ra câu trả lời rất chính xác: chúng được hình thành bởi hoạt động núi lửa và sự thoát khí. Điều này hoàn toàn khớp với những gì tôi mong đợi. Nhưng tôi muốn bạn thử hình dung việc nhận được câu trả lời này dưới góc nhìn của người dùng. Khi thấy đoạn văn bản được sinh ra này, người dùng có thể nghĩ rằng Claude chỉ đang trả lời trực tiếp từ trí nhớ của nó, và họ có thể không thực sự hiểu rằng chúng ta đang trích dẫn từ một nguồn tài liệu cụ thể. Trong trường hợp này, nguồn tuy chưa phải hoàn hảo — nó lấy từ Wikipedia — nhưng ít nhất vẫn có một nguồn rõ ràng.

**[01:02]** Sẽ thật tuyệt vời nếu có cách nào đó để thông báo hoặc cho người dùng biết chúng ta lấy thông tin này từ đâu. May mắn là Claude có hỗ trợ một tính năng gọi là Citations. Citations cho phép Claude tham chiếu trực tiếp đến một nguồn thông tin bên ngoài và chỉ ra rằng nó có được câu trả lời nhờ xem xét một tài liệu hoặc một nguồn văn bản cụ thể khác. Bây giờ, hãy để tôi minh họa cách citations hoạt động, vì một khi thấy nó chạy thực tế, tôi nghĩ bạn sẽ hình dung rất rõ cơ chế bên trong. Tôi sẽ cuộn lên phần prompt ở đây và chỉnh sửa một chút ở khối đầu tiên mà chúng ta đưa vào message này. Ngay sau trường source, tôi sẽ thêm một title là earth.pdf — vì đó là tên file PDF mà chúng ta đang mở — và một trường citations là dictionary với enabled bằng true, như thế này.

**[01:50]** Bây giờ tôi sẽ gửi lại request này và xem chúng ta nhận lại được gì. Bạn sẽ thấy phản hồi lần này phức tạp hơn nhiều so với trước đây. Trường content ở đây là một danh sách chứa các khối text, và một số khối text này có danh sách citations chứa đối tượng gọi là citation page location. Hãy dành một chút thời gian tìm hiểu chính xác citation page location là gì nhé. Hãy cùng xem sơ đồ sau. Citation page location là cách Claude cho chúng ta biết chính xác nó đã lấy một dữ kiện hay thông tin nào đó từ đâu. Trong trường hợp của chúng ta, kết quả trả về có cấu trúc gồm cited text, document index, document title, start page và end page. Cited text là đoạn văn bản trích từ tài liệu nguồn — ở đây là earth.pdf — đóng vai trò làm căn cứ cho phát biểu của Claude. Document index và document title cho chúng ta biết phát biểu đó nằm ở tài liệu nào, còn start page và end page chỉ rõ đoạn thông tin đó nằm ở trang nào bên trong tài liệu ấy. Mục đích thực sự đằng sau việc cung cấp các thông tin trích dẫn này là để bạn có thể xây dựng một giao diện người dùng trông giống như thế này từ câu trả lời của Claude.

**[02:52]** Tôi đã lấy phản hồi vừa nhận được từ Claude, đưa ngược lại vào Claude và yêu cầu nó dựng toàn bộ phản hồi đó thành một tài liệu được định dạng đẹp mắt kèm theo các popup để hiển thị tất cả các trích dẫn khác nhau. Bây giờ, nếu tôi rê chuột vào số một, số hai hay số ba, một popup được trình bày gọn gàng sẽ hiện ra. Popup này chứa toàn bộ thông tin từ đối tượng citation page location kia. Mục đích của nó là thông báo cho người dùng biết rằng phản hồi của Claude ở đây — cụ thể là câu này — thực sự dựa trên một tài liệu bên ngoài. Như trong trường hợp này, câu văn đến từ earth.pdf, cụ thể là một đoạn văn bản ở trang bốn đến trang năm, và đoạn text thực tế được trích dẫn là "earth's atmosphere was..." vân vân. Như vậy, toàn bộ tính năng citations này cho phép bạn xây dựng những giao diện như thế, giúp người dùng yên tâm rằng thông tin do Claude trình bày đến từ một nguồn bên ngoài có thật. Khi đó, người dùng có thể tự đối chiếu với nguồn gốc đó để kiểm tra xem Claude có diễn giải đúng thông tin trong tài liệu hay không. Và tính năng citations này không chỉ bị giới hạn ở việc sử dụng với các tài liệu PDF.

**[03:52]** Bạn cũng có thể sử dụng tính năng này với văn bản thuần (plain text). Như một ví dụ nhanh, ở cell ngay phía trên, tôi đã sao chép thủ công một đoạn văn bản từ tài liệu PDF và gán nó vào biến article text. Bây giờ tôi có thể quay xuống phần tạo request bên dưới và thực hiện một thay đổi lớn cho khối này. Tôi sẽ giữ nguyên type là document và giữ nguyên phần source, nhưng tôi sẽ đổi type thành text. Tôi sẽ đổi media type thành text/plain, và phần data thành article... à xin lỗi, là article text. Được rồi, đó chính là đoạn văn bản tôi đã gán cho biến ở trên. Sau đó tôi sẽ đổi title thành một cái tên như earth article, vì giờ nó không còn là một file PDF trực tiếp nữa. Và tôi giữ nguyên citations với enabled true ở đó. Bây giờ nếu tôi chạy lại đoạn code này và xem phản hồi trả về, chúng ta sẽ thấy rằng thay vì citation page location, giờ đây ta nhận được citation char location. Nó sẽ cho chúng ta biết vị trí bên trong khối văn bản lớn mà Claude đang trích dẫn. Chúng ta có thể

**[04:56]** dùng thông tin này để xây dựng một giao diện rất giống với giao diện mình vừa cho bạn xem trong trình duyệt. Tóm lại, bạn có thể trích dẫn từ văn bản thuần túy (plain text) hoặc tài liệu PDF. Dù dùng cách nào, mình thực sự khuyên bạn nên tận dụng tính năng citations bất cứ khi nào cần đảm bảo người dùng có thể kiểm tra cách Claude hình thành câu trả lời, cũng như chắc chắn rằng Claude đang lấy thông tin từ các tài liệu nguồn, dù là PDF hay plain text.
