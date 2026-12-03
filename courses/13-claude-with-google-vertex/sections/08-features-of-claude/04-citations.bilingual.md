# 8.4 — Citations
**Tiêu đề (VI):** Trích dẫn nguồn (Citations)
- **Khóa học:** Claude on Google Cloud · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289202
- **Bản tiếng Anh nguyên gốc:** [`04-citations.en.md`](./04-citations.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When Claude answers questions based on documents you provide, users might assume it's just pulling information from its training data. But what if Claude is actually citing specific sources? The citations feature lets you show users exactly where Claude found its information, building trust and transparency into your AI applications.

**VI:** Khi Claude trả lời câu hỏi dựa trên tài liệu bạn cung cấp, người dùng có thể cho rằng nó chỉ đang lấy thông tin từ dữ liệu huấn luyện của mình. Nhưng sẽ thế nào nếu Claude thực sự đang trích dẫn các nguồn cụ thể? Tính năng citations (trích dẫn) cho phép bạn cho người dùng thấy chính xác nơi Claude tìm thấy thông tin, giúp xây dựng niềm tin và tính minh bạch cho các ứng dụng AI của bạn.

## Why Citations Matter
## Vì sao Citations lại quan trọng

> **EN:**
> Without citations, users see Claude's responses as coming from memory. They have no way to verify the information or understand that it's based on specific documents you provided. Citations solve this by showing users the exact source material Claude used to generate each part of its response.

**VI:** Nếu không có citations, người dùng sẽ xem câu trả lời của Claude như đến từ trí nhớ của mô hình. Họ không có cách nào để xác minh thông tin hoặc hiểu rằng câu trả lời đó dựa trên những tài liệu cụ thể mà bạn đã cung cấp. Citations giải quyết vấn đề này bằng cách chỉ cho người dùng thấy chính xác nguồn tài liệu mà Claude đã dùng để tạo ra từng phần trong câu trả lời.

## Enabling Citations
## Kích hoạt Citations

> **EN:**
> To enable citations, add two fields to your document message:

**VI:** Để bật tính năng citations, hãy thêm hai trường vào message chứa tài liệu của bạn:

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

> **EN:**
> The `title` field gives your document a name that appears in citations. The `citations` field with `enabled: True` tells Claude to track where it finds information.

**VI:** Trường `title` đặt tên cho tài liệu để hiển thị trong các trích dẫn. Trường `citations` với `enabled: True` báo cho Claude theo dõi nơi nó tìm thấy thông tin.

## Citation Structure
## Cấu trúc Citation

> **EN:**
> When citations are enabled, Claude's response becomes more complex. Instead of simple text, you get structured content with citation information:

**VI:** Khi citations được bật, phản hồi của Claude sẽ trở nên phức tạp hơn. Thay vì chỉ có văn bản đơn thuần, bạn sẽ nhận được nội dung có cấu trúc đi kèm thông tin trích dẫn:

> **EN:**
> Each citation contains:

**VI:** Mỗi citation bao gồm:

> **EN:**
> - cited_text - The exact text Claude is referencing from your document

**VI:** - cited_text - Đoạn văn bản chính xác mà Claude đang tham chiếu từ tài liệu của bạn

> **EN:**
> - document_index - Which document (if you provided multiple)

**VI:** - document_index - Tài liệu nào (nếu bạn cung cấp nhiều tài liệu)

> **EN:**
> - document_title - The title you assigned to the document

**VI:** - document_title - Tiêu đề mà bạn đã gán cho tài liệu

> **EN:**
> - start_page_number - Where the cited text begins

**VI:** - start_page_number - Vị trí trang bắt đầu của đoạn văn bản được trích dẫn

> **EN:**
> - end_page_number - Where the cited text ends

**VI:** - end_page_number - Vị trí trang kết thúc của đoạn văn bản được trích dẫn

## Building Citation Interfaces
## Xây dựng giao diện Citation

> **EN:**
> The real power of citations comes from building user interfaces that display them. You can create numbered references in the text that link to detailed citation information:

**VI:** Sức mạnh thực sự của citations đến từ việc xây dựng giao diện người dùng để hiển thị chúng. Bạn có thể tạo các tham chiếu được đánh số ngay trong văn bản, liên kết tới thông tin trích dẫn chi tiết:

> **EN:**
> When users hover over or click citation numbers, they see exactly which document and pages Claude referenced. This transparency helps users verify information and builds confidence in Claude's responses.

**VI:** Khi người dùng di chuột qua hoặc nhấp vào các số trích dẫn, họ sẽ thấy chính xác tài liệu và trang nào mà Claude đã tham chiếu. Sự minh bạch này giúp người dùng xác minh thông tin và gia tăng độ tin cậy đối với câu trả lời của Claude.

## Citations with Plain Text
## Citations với văn bản thuần (Plain Text)

> **EN:**
> Citations aren't limited to PDFs. You can also use them with plain text documents:

**VI:** Citations không chỉ giới hạn ở file PDF. Bạn cũng có thể sử dụng chúng với các tài liệu văn bản thuần (plain text):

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

> **EN:**
> With plain text, you get `CitationCharLocation` objects instead of page locations. These provide character positions within the text, allowing you to highlight the exact sentences or paragraphs Claude referenced.

**VI:** Với văn bản thuần, bạn sẽ nhận được các đối tượng `CitationCharLocation` thay vì vị trí theo trang. Các đối tượng này cung cấp vị trí ký tự bên trong văn bản, cho phép bạn làm nổi bật chính xác các câu hoặc đoạn văn mà Claude đã tham chiếu.

## When to Use Citations
## Khi nào nên sử dụng Citations

> **EN:**
> Citations are essential when:

**VI:** Citations rất cần thiết khi:

> **EN:**
> - Users need to verify information accuracy

**VI:** - Người dùng cần xác minh độ chính xác của thông tin

> **EN:**
> - You're working with sensitive or important documents

**VI:** - Bạn đang làm việc với các tài liệu nhạy cảm hoặc quan trọng

> **EN:**
> - Transparency about sources builds trust in your application

**VI:** - Tính minh bạch về nguồn trích dẫn giúp xây dựng niềm tin cho ứng dụng của bạn

> **EN:**
> - Users might want to read the original source material

**VI:** - Người dùng có thể muốn đọc lại tài liệu nguồn gốc

> **EN:**
> By implementing citations, you transform Claude from a "black box" that gives answers into a transparent system that shows its work, making your AI applications more trustworthy and verifiable.

**VI:** Bằng cách triển khai citations, bạn biến Claude từ một "hộp đen" chỉ đưa ra câu trả lời thành một hệ thống minh bạch biết trình bày cơ sở lập luận của mình, giúp các ứng dụng AI của bạn trở nên đáng tin cậy và dễ kiểm chứng hơn.

#### Downloads
#### Tải xuống

> **EN:**
> - [earth.pdf](https://anthropic.skilljar.com/claude-with-google-vertex/289202) *(tải từ trang bài học)*

**VI:** - [earth.pdf](https://anthropic.skilljar.com/claude-with-google-vertex/289202) *(tải từ trang bài học)*

> **EN:**
> - [002_citations_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289202) *(tải từ trang bài học)*

**VI:** - [002_citations_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289202) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In the PDF file that we were just working with, I'm going to scroll down to the very bottom page. And done here at the bottom, you'll notice that it mentions that Earth's atmosphere in oceans were formed by volcanic activity and outgassing. Now, as a little exercise, I want to try to ask Claude a very simple question. I want to ask it how Earth's atmospheres and oceans were formed. And I would probably expect to see some kind of answer that says something like volcanic activity and outgassing. So I'm going to copy this right here and put it into my prompt, and ask Claude. Power, Earth's atmosphere and oceans formed. Now, I'm going to run this really quick. And for me at least, I'll notice that in the very first sentence here, I'm given a very appropriate answer. I'm told that these were formed by volcanic activity and outgassing. So that's really exactly what I would expect. But I want you to imagine getting this answer from the perspective of a user. When a user sees this generated text, they might think that it's just Claude speaking directly from memory here. And the user might not really understand that we are actually citing some kind of source here. In this case, the source is not perfect. It is Wikipedia, but at least it is something.

**VI [00:00]:** Trong file PDF mà chúng ta vừa làm việc cùng, tôi sẽ cuộn xuống trang cuối cùng. Ở dưới cùng này, bạn sẽ thấy tài liệu đề cập rằng bầu khí quyển và các đại dương của Trái Đất được hình thành từ hoạt động núi lửa và sự thoát khí (outgassing). Bây giờ, như một bài tập nhỏ, tôi muốn thử hỏi Claude một câu rất đơn giản: bầu khí quyển và các đại dương của Trái Đất đã hình thành như thế nào. Và tôi kỳ vọng sẽ nhận được câu trả lời có nội dung đại loại như hoạt động núi lửa và sự thoát khí. Vì vậy, tôi sẽ sao chép phần này vào prompt và hỏi Claude: bầu khí quyển và đại dương của Trái Đất hình thành như thế nào. Giờ tôi sẽ chạy nhanh đoạn này. Ít nhất với kết quả của tôi, bạn có thể thấy ngay ở câu đầu tiên, Claude đã đưa ra câu trả lời rất chính xác: chúng được hình thành bởi hoạt động núi lửa và sự thoát khí. Điều này hoàn toàn khớp với những gì tôi mong đợi. Nhưng tôi muốn bạn thử hình dung việc nhận được câu trả lời này dưới góc nhìn của người dùng. Khi thấy đoạn văn bản được sinh ra này, người dùng có thể nghĩ rằng Claude chỉ đang trả lời trực tiếp từ trí nhớ của nó, và họ có thể không thực sự hiểu rằng chúng ta đang trích dẫn từ một nguồn tài liệu cụ thể. Trong trường hợp này, nguồn tuy chưa phải hoàn hảo — nó lấy từ Wikipedia — nhưng ít nhất vẫn có một nguồn rõ ràng.

> **EN [01:02]:** So what would be really fantastic is if there was some kind of way to somehow inform the user or tell them how we are getting this information. Luckily, Claude has access to a feature called Citations. Citations allow Claude to refer to some outside source of information directly and say that it got its answer by looking at some other document or some other source of text. Now, let me show you how citations work because once you see it in action, I think you'll have a really good idea of what's going on. I'm going to scroll up to our prompt right here, and I'm going to make a little modification to the first block that we're putting into this message. Right after the source field, I'm going to add in a title of earth.pdf because that is the name of the PDF file that we are opening and a citations field that will be a dictionary with enabled true, like so.

**VI [01:02]:** Sẽ thật tuyệt vời nếu có cách nào đó để thông báo hoặc cho người dùng biết chúng ta lấy thông tin này từ đâu. May mắn là Claude có hỗ trợ một tính năng gọi là Citations. Citations cho phép Claude tham chiếu trực tiếp đến một nguồn thông tin bên ngoài và chỉ ra rằng nó có được câu trả lời nhờ xem xét một tài liệu hoặc một nguồn văn bản cụ thể khác. Bây giờ, hãy để tôi minh họa cách citations hoạt động, vì một khi thấy nó chạy thực tế, tôi nghĩ bạn sẽ hình dung rất rõ cơ chế bên trong. Tôi sẽ cuộn lên phần prompt ở đây và chỉnh sửa một chút ở khối đầu tiên mà chúng ta đưa vào message này. Ngay sau trường source, tôi sẽ thêm một title là earth.pdf — vì đó là tên file PDF mà chúng ta đang mở — và một trường citations là dictionary với enabled bằng true, như thế này.

> **EN [01:50]:** Now I'm going to send off this request again. And let's see what we get back now. Now we're going to see that our response is much more complicated than it was previously. Our content field right here is a list that has some text blocks and some of these text block things have a citations list with something called a citation page location. So let's focus on exactly what a citation page location is for just a moment. Let's show you a diagram. A citation page location is Claude's way of telling us exactly where it got some fact or some piece of information from. So in our case, we got back a structure that has a cited text, document index, document title, start page, and end page. The cited text is the text out of the source document, in our case, earth.pdf, that is somehow supporting Claude's statement. The document index and the document title tell us exactly where this statement was made, and the start and end page tell us exactly where inside of that document that statement was made. Now, the real intent behind giving you these citations is to allow you to build up a user interface that looks something like this out of Claude's answer.

**VI [01:50]:** Bây giờ tôi sẽ gửi lại request này và xem chúng ta nhận lại được gì. Bạn sẽ thấy phản hồi lần này phức tạp hơn nhiều so với trước đây. Trường content ở đây là một danh sách chứa các khối text, và một số khối text này có danh sách citations chứa đối tượng gọi là citation page location. Hãy dành một chút thời gian tìm hiểu chính xác citation page location là gì nhé. Hãy cùng xem sơ đồ sau. Citation page location là cách Claude cho chúng ta biết chính xác nó đã lấy một dữ kiện hay thông tin nào đó từ đâu. Trong trường hợp của chúng ta, kết quả trả về có cấu trúc gồm cited text, document index, document title, start page và end page. Cited text là đoạn văn bản trích từ tài liệu nguồn — ở đây là earth.pdf — đóng vai trò làm căn cứ cho phát biểu của Claude. Document index và document title cho chúng ta biết phát biểu đó nằm ở tài liệu nào, còn start page và end page chỉ rõ đoạn thông tin đó nằm ở trang nào bên trong tài liệu ấy. Mục đích thực sự đằng sau việc cung cấp các thông tin trích dẫn này là để bạn có thể xây dựng một giao diện người dùng trông giống như thế này từ câu trả lời của Claude.

> **EN [02:52]:** So I took the response that we just got out of Claude. I fed it back into Claude and asked it to render that entire response in a nicely formatted document and give me some popups to represent all the different citations. But now if I mouse over the one or the two or the three, I'll see a nicely formatted popup appear. This popup contains all the information out of that citation page location object. It is meant to inform the user that Claude's response here, specifically this sentence, really, is being informed by some outside document. So in this case, this sentence is coming from earth.pdf, specifically some text on pages four to five, and the actual text that we're citing is earth's atmosphere was, et cetera, et cetera. So this entire citations feature allows you to build up interfaces like this where a user can be assured that the information being presented by Claude is coming from some actual outside source. The user can then go and refer to that source and make sure that Claude is correctly interpreting the information inside that outside document. This citations feature is not restricted to only being used with PDF documents.

**VI [02:52]:** Tôi đã lấy phản hồi vừa nhận được từ Claude, đưa ngược lại vào Claude và yêu cầu nó dựng toàn bộ phản hồi đó thành một tài liệu được định dạng đẹp mắt kèm theo các popup để hiển thị tất cả các trích dẫn khác nhau. Bây giờ, nếu tôi rê chuột vào số một, số hai hay số ba, một popup được trình bày gọn gàng sẽ hiện ra. Popup này chứa toàn bộ thông tin từ đối tượng citation page location kia. Mục đích của nó là thông báo cho người dùng biết rằng phản hồi của Claude ở đây — cụ thể là câu này — thực sự dựa trên một tài liệu bên ngoài. Như trong trường hợp này, câu văn đến từ earth.pdf, cụ thể là một đoạn văn bản ở trang bốn đến trang năm, và đoạn text thực tế được trích dẫn là "earth's atmosphere was..." vân vân. Như vậy, toàn bộ tính năng citations này cho phép bạn xây dựng những giao diện như thế, giúp người dùng yên tâm rằng thông tin do Claude trình bày đến từ một nguồn bên ngoài có thật. Khi đó, người dùng có thể tự đối chiếu với nguồn gốc đó để kiểm tra xem Claude có diễn giải đúng thông tin trong tài liệu hay không. Và tính năng citations này không chỉ bị giới hạn ở việc sử dụng với các tài liệu PDF.

> **EN [03:52]:** You can also use it with plain text as well. So as a very quick example, in the cell right above, I manually copy pasted in some text out of the PDF document, and I signed it to a variable of article text. Now I can go back down to where I'm making my request down here, and I'm going to make a big update to this block. I'm going to leave the type of document. I'm going to leave this source, but I'm going to change the type to be text. I'm going to change the media type to be text/plain, and then the data. to be article. So that is the text. That was, oh, sorry, it's article text. There we go. So that's the text that I signed to that variable up there. I'm then going to change the title to how about something like earth article, since it's not really directly a PDF file anymore. And then I can leave the enabled true with citations in there. So now if I run this again, and take a look at the response, we will see that instead of a citation page location, now we get a citation chart location. So this is going to give us a position inside of that big block of text that Claude is citing from. We can

**VI [03:52]:** Bạn cũng có thể sử dụng tính năng này với văn bản thuần (plain text). Như một ví dụ nhanh, ở cell ngay phía trên, tôi đã sao chép thủ công một đoạn văn bản từ tài liệu PDF và gán nó vào biến article text. Bây giờ tôi có thể quay xuống phần tạo request bên dưới và thực hiện một thay đổi lớn cho khối này. Tôi sẽ giữ nguyên type là document và giữ nguyên phần source, nhưng tôi sẽ đổi type thành text. Tôi sẽ đổi media type thành text/plain, và phần data thành article... à xin lỗi, là article text. Được rồi, đó chính là đoạn văn bản tôi đã gán cho biến ở trên. Sau đó tôi sẽ đổi title thành một cái tên như earth article, vì giờ nó không còn là một file PDF trực tiếp nữa. Và tôi giữ nguyên citations với enabled true ở đó. Bây giờ nếu tôi chạy lại đoạn code này và xem phản hồi trả về, chúng ta sẽ thấy rằng thay vì citation page location, giờ đây ta nhận được citation char location. Nó sẽ cho chúng ta biết vị trí bên trong khối văn bản lớn mà Claude đang trích dẫn. Chúng ta có thể

> **EN [04:56]:** now use this to build up a very similar interface to the one I just showed you inside the browser. So again, you can cite from plain text or PDF documents. Either way, I really recommend you make use of the citations feature anytime that it's critical to make sure that users can somehow investigate how Claude is building up its response and ensure that Claude is drawing information from some source documents, either a PDF or plain text.

**VI [04:56]:** dùng thông tin này để xây dựng một giao diện rất giống với giao diện mình vừa cho bạn xem trong trình duyệt. Tóm lại, bạn có thể trích dẫn từ văn bản thuần túy (plain text) hoặc tài liệu PDF. Dù dùng cách nào, mình thực sự khuyên bạn nên tận dụng tính năng citations bất cứ khi nào cần đảm bảo người dùng có thể kiểm tra cách Claude hình thành câu trả lời, cũng như chắc chắn rằng Claude đang lấy thông tin từ các tài liệu nguồn, dù là PDF hay plain text.
