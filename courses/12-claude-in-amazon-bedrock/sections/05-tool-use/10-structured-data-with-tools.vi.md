# 5.10 — Dữ liệu có cấu trúc với tools

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data-with-tools
- **Bản tiếng Anh gốc:** [`10-structured-data-with-tools.en.md`](./10-structured-data-with-tools.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
> ```python
> article_details_schema = {
>     "toolSpec": {
>         "name": "article_details",
>         "description": "Extracts key information from an article",
>         "inputSchema": {
>             "json": {
>                 "type": "object",
>                 "properties": {
>                     "title": {
>                         "type": "string",
>                         "description": "The title of the article"
>                     },
>                     "author": {
>                         "type": "string", 
>                         "description": "The author's name"
>                     },
>                     "topics": {
>                         "type": "array",
>                         "items": {"type": "strin
>
> messages = []
> add_user_message(messages, f"""
> Analyze the article below and extract key data. Then call the article_details tool.
>
> <article_text>
> {article_text}
> </article_text>
> """)
>
> result = chat(messages, tools=[article_details_schema], tool_choice="article_details")
> ```

Trước đó trong khóa học này, chúng ta đã tìm hiểu cách nhận dữ liệu đầu ra có cấu trúc (structured output) từ Claude bằng kỹ thuật điền trước tin nhắn (message pre-fill) và stop sequence. Dù cách tiếp cận này hoạt động hiệu quả và dễ thiết lập, chúng ta vẫn có thể nhận được kết quả đáng tin cậy hơn nữa khi sử dụng tools. Phương pháp này triển khai phức tạp hơn, nhưng mang lại tính nhất quán cao hơn khi trích xuất dữ liệu có cấu trúc như JSON.

## Tại sao nên học cả hai cách tiếp cận?

Bạn có thể thắc mắc vì sao chúng ta không bắt đầu ngay với tools nếu chúng đáng tin cậy hơn. Câu trả lời rất đơn giản: tools đòi hỏi nhiều bước thiết lập và có độ phức tạp cao hơn đáng kể. Việc nắm trong tay cả hai kỹ thuật sẽ mang lại cho bạn sự linh hoạt — đôi khi bạn muốn cách tiếp cận nhanh gọn dựa trên prompt, những lúc khác bạn lại cần độ tin cậy mà tools mang lại.

## Cách thức hoạt động của structured output dựa trên tool

Ý tưởng cốt lõi rất đơn giản: thay vì yêu cầu Claude định dạng phản hồi dưới dạng JSON, bạn tạo một tool có các tham số đầu vào khớp chính xác với cấu trúc dữ liệu bạn muốn trích xuất. Sau đó, Claude sẽ "gọi" tool này với dữ liệu đã trích xuất làm các tham số truyền vào.

Quy trình thực hiện như sau:

- Viết một JSON schema mô tả cấu trúc dữ liệu bạn mong muốn

- Tạo một tool sử dụng schema đó làm đặc tả đầu vào (input specification)

- Gửi dữ liệu của bạn cùng tool schema tới Claude

- Ép buộc Claude sử dụng tool đó thông qua tham số `toolChoice`

- Trích xuất dữ liệu có cấu trúc từ các tham số của tool call

Luồng xử lý diễn ra như sau: server của bạn gửi một prompt yêu cầu Claude phân tích dữ liệu và gọi một tool cụ thể. Claude phản hồi bằng một thông điệp tool use chứa dữ liệu JSON đã trích xuất. Lúc này, bạn chỉ việc lấy dữ liệu đó và kết thúc cuộc hội thoại — không cần bước trao đổi tiếp theo nào nữa.

## Kiểm soát việc sử dụng tool

Khi sử dụng tools để tạo structured output, bạn muốn đảm bảo rằng Claude chắc chắn dùng tool trích xuất của bạn. Tham số `toolChoice` cung cấp cho bạn ba tùy chọn:

- `{"toolChoice": {"auto": {}}}` - Model tự quyết định xem có cần dùng tool hay không (mặc định)

- `{"toolChoice": {"any": {}}}` - Model bắt buộc phải dùng một tool, nhưng có thể tự chọn tool nào

- `{"toolChoice": {"tool": {"name": "tool-name"}}}` - Model bắt buộc phải dùng đúng tool được chỉ định

Đối với structured output, hầu như bạn sẽ luôn muốn dùng tùy chọn thứ ba để đảm bảo Claude sử dụng tool trích xuất của bạn.

## Ví dụ thực tế

Giả sử bạn muốn trích xuất tiêu đề, tác giả và các chủ đề chính từ một bài viết. Trước tiên, bạn sẽ tạo một tool schema:

```
article_details_schema = {
"toolSpec": {
"name": "article_details",
"description": "Extracts key information from an article",
"inputSchema": {
"json": {
"type": "object",
"properties": {
"title": {
"type": "string",
"description": "The title of the article"
},
"author": {
"type": "string",
"description": "The author's name"
},
"topics": {
"type": "array",
"items": {"type": "string"},
"description": "List of key topics mentioned"
}
},
"required": ["title", "author", "topics"]
}
}
}
}
```

Sau đó, bạn gọi Claude kèm theo dữ liệu của mình và ép buộc model sử dụng tool đó:

```
messages = []
add_user_message(messages, f"""
Analyze the article below and extract key data. Then call the article_details tool.

<article_text>
{article_text}
</article_text>
""")

result = chat(messages, tools=[article_details_schema], tool_choice="article_details")
```

Claude sẽ phản hồi bằng một thông điệp tool use chứa dữ liệu đã trích xuất theo đúng định dạng bạn đã chỉ định. Các tham số của tool call sẽ chứa dữ liệu JSON có cấu trúc của bạn, sẵn sàng để đưa vào sử dụng trong ứng dụng.

## Những lợi ích chính

- Đáng tin cậy hơn so với cách trích xuất dựa trên prompt

- Đảm bảo cấu trúc khớp chính xác với schema của bạn

- Không cần sử dụng message pre-fill hay stop sequence

- Có sẵn cơ chế kiểm tra tính hợp lệ (validation) thông qua tool schema

Sự đánh đổi chính nằm ở độ phức tạp — bạn cần viết các schema chi tiết và xử lý phản hồi từ tool. Nhưng khi bạn cần structured output nhất quán và đáng tin cậy, tools chính là lựa chọn tối ưu.

#### Tải xuống

- [003_structured_data.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276765) *(tải từ trang bài học)*

- [004_structured_data_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276765) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trước đó trong khóa học này, chúng ta đã nói về cách nhận structured output từ Claude bằng một số kỹ thuật khéo léo. Cụ thể, chúng ta đã thảo luận về việc kết hợp message pre-fill và stop sequence cùng với một prompt được cấu trúc cẩn thận để thu về dữ liệu JSON từ Claude. Cách này chắc chắn hoạt động tốt và rất dễ thiết lập, nhưng chúng ta có thể nhận được kết quả đáng tin cậy hơn nữa bằng cách tận dụng tools một cách thông minh. Vì vậy, chúng ta sẽ cùng xem cách triển khai structured output chỉ bằng tools mà không cần bận tâm đến việc điền trước tin nhắn hay stop sequence nữa. Tôi đoán một trong những câu hỏi đầu tiên của bạn sẽ là: tại sao chúng ta phải học kiểu structured output kia trong khi hoàn toàn có thể dùng tools ngay từ đầu?

**[00:39]** Câu trả lời rất đơn giản. Việc dùng tools cho structured output đòi hỏi nhiều bước thiết lập hơn và phức tạp hơn nhiều. Vì thế, việc nắm vững cả hai cách lấy dữ liệu có cấu trúc trong tay sẽ rất giá trị, bởi trong một số tình huống, bạn chỉ muốn dùng structured output dựa trên prompt, còn ở những tình huống khác, bạn lại muốn sử dụng tools. Được rồi, hãy cùng xem cách chúng ta có thể tận dụng tools để tạo dữ liệu có cấu trúc. Như tôi vừa đề cập, đây là một phương pháp thay thế để trích xuất dữ liệu có cấu trúc — chủ yếu là JSON — từ một nguồn dữ liệu nào đó. Cách này đáng tin cậy hơn các kỹ thuật trước đây chúng ta đã xem, nhưng một lần nữa, việc thiết lập phức tạp hơn nhiều. Ý tưởng chung ở đây là chúng ta sẽ viết một đặc tả JSON schema cho một tool mà phần đầu vào của nó chính là cấu trúc dữ liệu mà chúng ta đang tìm kiếm. Quay lại một chút với prompt lúc nãy, hãy hình dung chúng ta đang yêu cầu Claude xem xét một báo cáo tài chính và trích xuất số dư (balance) dưới dạng số nguyên cùng một danh sách các nhận định chính (key insights) dưới dạng danh sách chuỗi. Nếu muốn tiếp cận bài toán này bằng structured output dựa trên tool, chúng ta sẽ viết một đặc tả JSON schema trong đó đầu vào gồm một

**[01:43]** số dư (balance) có kiểu số nguyên và các nhận định chính (key insights) là một danh sách các chuỗi. Sau đó, chúng ta sẽ đưa đặc tả JSON schema này vào Claude cùng với dữ liệu tài chính mà chúng ta muốn trích xuất thông tin. Lúc này, hãy để tôi cho bạn xem sơ đồ luồng xử lý vì xem dưới dạng sơ đồ sẽ dễ hiểu hơn nhiều. Được rồi, cũng giống như trước đây, chúng ta sẽ viết một prompt hợp lý cho Claude. Chẳng hạn, chúng ta có thể yêu cầu phân tích báo cáo tài chính đã nộp rồi gọi một tool được cung cấp sẵn. Cùng với prompt chứa toàn bộ dữ liệu báo cáo bên trong, chúng ta cũng sẽ cung cấp schema đó. Toàn bộ thông tin này sẽ được gửi tới Claude. Claude sẽ xem xét prompt, nhận thấy tool khả dụng và phản hồi kiểu: "Tuyệt vời, tôi sẽ gọi tool phân tích tài chính này và đảm bảo cung cấp các tham số khớp với cấu trúc ngay đây." Sau đó, Claude sẽ trả về cho chúng ta một thông điệp từ assistant, nhiều khả năng chỉ có một phần tool use duy nhất. Trong đó model cho biết muốn gọi tool phân tích tài chính cùng với dữ liệu đầu vào đi kèm. Và phần đầu vào đó chính là

**[02:45]** đoạn JSON được trích xuất mà chúng ta đang tìm kiếm. Nó sẽ khớp chính xác với các tham số này: số dư (balance) là một con số và các nhận định chính (key insights) là chuỗi. Ngay khi nhận được thông điệp từ assistant đó — đoạn này hơi "phũ" một chút vì thực lòng tôi cũng thấy tội cho Claude — về cơ bản chúng ta chỉ việc lấy dữ liệu JSON ngay tại đó và kiểu như nói: "Claude à, cảm ơn vì dữ liệu nhé, tụi tôi xong rồi, đã có thứ mình cần rồi." Và chúng ta không tiếp tục chuỗi tin nhắn sau điểm đó nữa. Bởi vì tại thời điểm này, chúng ta đã có dữ liệu mình muốn, đã có các tham số và dữ liệu trích xuất đó rồi. Do đó, hoàn toàn không cần bất kỳ bước trao đổi tiếp theo nào trong cuộc hội thoại này nữa.

**[03:22]** Chúng ta có thể lấy ngay dữ liệu đó để sử dụng cho bất kỳ mục đích nào mình muốn. Đó chính là ý tưởng tổng quát đằng sau việc dùng tools để tạo dữ liệu có cấu trúc. Một lần nữa, cách tốt nhất để thực sự hiểu rõ điều này là xem qua một ví dụ. Vì vậy, tôi khuyến khích bạn tải về một notebook khác ở đây, tên là 003 structure data trong học phần hiện tại. Tôi đã chuẩn bị sẵn nhiều đoạn mã thiết lập, một vài tool schema mẫu, cùng một ví dụ nhỏ về việc tạo dữ liệu rất đơn giản. Hiện tại tôi đang yêu cầu Claude viết một bài báo dài một đoạn văn về khoa học máy tính và đính kèm tiêu đề cùng tên tác giả. Vậy là ta có một ít dữ liệu. Bây giờ hãy thử tưởng tượng dữ liệu này không phải do Claude tạo ra, mà là một bài viết chúng ta thu thập từ nguồn khác và muốn trích xuất thông tin từ đó. Chẳng hạn, chúng ta muốn trích xuất cụ thể tiêu đề ở đây, tác giả, và một số chủ đề chính được đề cập trong bài viết, rồi xuất tất cả dưới dạng JSON. Như vậy, chúng ta có thể dùng kỹ thuật cũ đã học,

**[04:26]** nơi chúng ta viết prompt, dùng message prefilling cùng một vài stop sequence và mô tả cấu trúc JSON mong muốn. Nhưng một cách khác để làm việc này là tận dụng việc trích xuất dữ liệu dựa trên tool. Để tôi hướng dẫn bạn cách thực hiện nhé. Bước một, chúng ta sẽ viết tool schema. Một lần nữa, để tiết kiệm thời gian, tôi đã tạo sẵn một tool schema cho bạn trong phần tool schema này rồi. Nó có tên là article details schema. Bạn có thể xem qua phần mô tả, nhưng điều quan trọng nhất chúng ta cần quan tâm ở đây là chúng ta đang yêu cầu đầu vào cho tool giả lập này gồm tiêu đề (title), tác giả (author) và danh sách các chủ đề (topics). Giờ khi đã có tool schema này, chúng ta sẽ gửi request tới Claude, yêu cầu nó lấy đoạn văn bản ngay đây, trích xuất các dữ liệu chính và gọi tool bạn vừa thấy kèm toàn bộ dữ liệu đã trích xuất. Hãy xem cách viết code cho bước này nhé. Đầu tiên, tôi sẽ tạo một danh sách messages mới. Tôi sẽ

**[05:28]** thêm một user message vào, dưới dạng một f-string nhiều dòng. Xong rồi. Tôi sẽ yêu cầu Claude phân tích bài viết bên dưới, trích xuất các dữ liệu chính rồi gọi tool article details. Tôi cũng dùng một vài thẻ XML và đưa nội dung bài viết vào, lấy từ biến result text ở phía trên. Tôi giả định là bạn đã chạy cell đó rồi nên result text sẽ chứa toàn bộ nội dung bài viết vừa được tạo ra. Vì vậy tôi sẽ tham chiếu tới biến result text ngay tại đây.

**[06:15]** Được rồi, đó là user message cho cuộc hội thoại hoàn toàn mới mà chúng ta sắp bắt đầu. Bây giờ chúng ta sẽ gọi hàm chat, truyền vào danh sách messages và liệt kê các tool muốn đính kèm. Trong trường hợp này, chúng ta muốn đưa vào article details schema vừa rồi. Khi Claude nhận được yêu cầu này, chúng ta cần đảm bảo chắc chắn rằng Claude sẽ sử dụng tool đó. Đây chính là lúc rất thích hợp để dùng thiết lập mà chúng ta đã nhắc tới lúc trước, cụ thể là thiết lập tool choice. Hãy nhớ rằng theo mặc định, Claude sẽ tự quyết định xem có cần dùng tool hay không. Nhưng nếu muốn, ta có thể ép Claude phải dùng một tool cụ thể bằng cách thêm cấu hình tương tự như thế này vào các tham số request: đặt tool choice vào trong dictionary kèm theo tool name, rồi điền tên của tool cần gọi. Đây sẽ là tình huống lý tưởng để dùng tùy chọn này, vì chúng ta muốn bắt buộc Claude sử dụng đúng tool đã cung cấp. Để hỗ trợ tùy chọn này, tôi đã chỉnh sửa sẵn một chút trong hàm chat cho bạn. Để tôi chỉ cho bạn thấy tôi đã làm gì. Nếu cuộn lên xem phần cài đặt của hàm chat

**[07:19]** thì nó nằm ngay đây. Tôi đã thêm một keyword argument mới là tool_choice, với giá trị mặc định được đặt là auto. Xuống dưới một chút, bạn sẽ thấy đoạn code xử lý tham số đó. Tôi khuyến khích bạn đọc kỹ đoạn code này. Về cơ bản, cách hoạt động của nó là: nếu bạn truyền vào chuỗi auto, nó sẽ thiết lập tùy chọn auto tương ứng; nếu bạn truyền vào any, nó sẽ thiết lập tùy chọn any; còn nếu bạn truyền vào tool choice tên của một tool cụ thể, nó sẽ dùng kiểu đầu vào ngay đây, tức là tự động tạo một dictionary nhỏ và đưa tên tool bạn cung cấp vào làm giá trị name. Tóm lại, để sử dụng tính năng này, hãy xem cách làm nhé. Quay xuống lời gọi hàm chat ở cuối cùng mà chúng ta vừa thêm, tôi sẽ truyền vào tham số tool choice và gán nó bằng tool article details của chúng ta.

**[08:11]** Được rồi, hãy chạy thử nhé. Tôi sẽ gán kết quả trả về cho biến JSON result rồi in nó ra. Chạy đoạn này và xem kết quả thế nào nào. Rất tốt, đây chính là đầu ra JSON của chúng ta. Lưu ý nhanh một chút: nếu bạn thấy kết quả kiểu như unknown hay tương tự, hãy kiểm tra lại xem bạn đã chạy cell phía trên để tạo văn bản chưa nhé, vì biến result text có thể bị rỗng nếu bạn mới mở notebook lên mà chưa chạy cell đó. Bây giờ chúng ta cùng xem kỹ kết quả đầu ra ngay đây. Có thể thấy phần input truyền vào tool chính là một đối tượng JSON chứa đầy đủ các thuộc tính đúng như những gì chúng ta đang tìm kiếm.

**[08:51]** Nó có tên tác giả bài viết, tiêu đề và danh sách các chủ đề được đề cập. Và đó là toàn bộ quy trình. Vậy nên một khi đã có phần input này trong tay — thực chất với chúng ta thì có thể xem đó là output,
