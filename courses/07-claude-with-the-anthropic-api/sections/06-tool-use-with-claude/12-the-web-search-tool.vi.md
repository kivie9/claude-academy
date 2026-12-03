# 6.12 — Công cụ Web Search

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755
- **Bản tiếng Anh gốc:** [`12-the-web-search-tool.en.md`](./12-the-web-search-tool.en.md)

---

Lưu ý quan trọng: Tổ chức của bạn phải bật công cụ Web Search trong trang cài đặt console trước khi sử dụng. Bạn có thể tìm thấy cài đặt này tại đây: [https://console.anthropic.com/settings/privacy](https://console.anthropic.com/settings/privacy)

Claude tích hợp sẵn một công cụ tìm kiếm web (web search tool) cho phép tìm kiếm thông tin mới nhất hoặc chuyên sâu trên internet để trả lời câu hỏi của người dùng. Khác với các công cụ khác mà bạn phải tự viết phần triển khai (implementation), Claude sẽ tự động xử lý toàn bộ quá trình tìm kiếm — bạn chỉ cần cung cấp một schema đơn giản để kích hoạt nó.

## Thiết lập công cụ Web Search

Để sử dụng công cụ Web Search, bạn tạo một đối tượng schema với các trường bắt buộc sau:

```
web_search_schema = {
"type": "web_search_20250305",
"name": "web_search",
"max_uses": 5
}
```

Trường `max_uses` giới hạn số lần tìm kiếm mà Claude có thể thực hiện. Claude có thể thực hiện các lượt tìm kiếm tiếp theo dựa trên kết quả ban đầu, vì vậy trường này giúp ngăn chặn việc gọi API quá mức. Một lần tìm kiếm duy nhất trả về nhiều kết quả, nhưng Claude có thể quyết định rằng cần tìm kiếm thêm.

## Cách thức hoạt động của phản hồi

Khi Claude sử dụng công cụ Web Search, phản hồi sẽ chứa nhiều loại block khác nhau:

- Text blocks - Phần giải thích của Claude về việc nó đang làm

- ServerToolUseBlock - Hiển thị chính xác truy vấn tìm kiếm (search query) mà Claude đã sử dụng

- WebSearchToolResultBlock - Chứa các kết quả tìm kiếm

- WebSearchResultBlock - Từng kết quả tìm kiếm riêng lẻ kèm theo tiêu đề và URL

- Citation blocks - Đoạn văn bản trích dẫn làm cơ sở cho các phát biểu của Claude

Cấu trúc phản hồi này cho phép bạn xem chính xác Claude đã tìm kiếm nội dung gì và tìm thấy những nguồn nào. Các trích dẫn (citations) bao gồm đoạn văn bản cụ thể mà Claude đã dùng để củng cố cho câu trả lời của mình, kèm theo URL nguồn.

## Giới hạn tên miền tìm kiếm

Bạn có thể giới hạn phạm vi tìm kiếm trong các tên miền (domain) cụ thể bằng trường `allowed_domains`. Điều này đặc biệt hữu ích khi bạn muốn sử dụng các nguồn uy tín và đáng tin cậy:

```
web_search_schema = {
"type": "web_search_20250305",
"name": "web_search",
"max_uses": 5,
"allowed_domains": ["nih.gov"]
}
```

Ví dụ: khi hỏi lời khuyên về y tế hoặc tập luyện, việc giới hạn ở các tên miền như PubMed (nih.gov) sẽ đảm bảo bạn nhận được thông tin có cơ sở khoa học thay vì nội dung từ các blog ngẫu nhiên.

## Hiển thị kết quả tìm kiếm trên giao diện

Các loại block khác nhau trong phản hồi được thiết kế để hiển thị trên UI theo những cách riêng biệt:

- Hiển thị các text block như nội dung văn bản thông thường

- Hiển thị các kết quả tìm kiếm web dưới dạng danh sách nguồn ở phía trên

- Hiển thị các trích dẫn lồng trực tiếp trong văn bản (inline), bao gồm tên miền nguồn, tiêu đề trang, URL và đoạn văn bản được trích dẫn

Cấu trúc này giúp người dùng hiểu được cách Claude đưa ra câu trả lời và đảm bảo tính minh bạch về các nguồn thông tin được sử dụng. Định dạng trích dẫn giúp làm rõ thông tin cụ thể nào đến từ nguồn nào, từ đó tạo dựng niềm tin vào các câu trả lời của AI.

## Ứng dụng thực tế

Công cụ Web Search hoạt động hiệu quả nhất cho:

- Các sự kiện thời sự và những diễn biến mới nhất

- Thông tin chuyên ngành không có trong dữ liệu huấn luyện (training data) của Claude

- Kiểm chứng thông tin (fact-checking) và tìm kiếm các nguồn uy tín

- Các tác vụ nghiên cứu đòi hỏi thông tin cập nhật

Bạn chỉ cần thêm schema vào mảng tools khi thực hiện các lời gọi API, và Claude sẽ tự động quyết định khi nào việc tìm kiếm web giúp ích cho việc trả lời câu hỏi của người dùng.

#### Tải xuống

- [006_web_search.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755) *(tải từ trang bài học)*

- [006_web_search_complete.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Có một công cụ khác được tích hợp trực tiếp vào Claude gọi là web search tool (công cụ tìm kiếm web). Đúng như tên gọi, công cụ này cho phép Claude tìm kiếm các thông tin mới nhất hoặc chuyên sâu trên web để trả lời câu hỏi của người dùng. Ví dụ, nếu bạn hỏi về các sự kiện mới nhất trong lĩnh vực điện toán lượng tử, Claude có thể quyết định dùng công cụ này để tìm các bài viết cập nhật liên quan rồi dùng nội dung đó để xây dựng câu trả lời. Khác với công cụ text editor, bạn không cần phải viết phần triển khai (implementation) để thực thi việc tìm kiếm. Toàn bộ quá trình tìm kiếm đều do Claude tự thực hiện, giúp công cụ này cực kỳ dễ chạy và sử dụng. Hãy cùng viết một ít mã nguồn để hiểu cách hoạt động của nó nhé. Mình đang quay lại trong notebook, và đã tạo một file mới tên là 006 web search. Ở cell phía dưới cùng, mình đã chuẩn bị sẵn đoạn code thông thường để gửi request tới Claude. Ở cell ngay phía trên, mình sẽ tạo một biến mới tên là web search schema. Đây là schema do chúng ta tự định nghĩa để đính kèm vào request gửi tới Claude và liệt kê nó như một công cụ. Schema này sẽ kích hoạt tính năng tìm kiếm web. Vậy nên cũng giống như text editor

**[01:04]** tool, chúng ta cần cung cấp một schema rất nhỏ, và ở phía hậu trường (behind the scenes), nó sẽ được mở rộng thành một schema lớn hơn nhiều. Chúng ta sẽ thêm vào đây một vài trường, cụ thể là trường type với giá trị web search_2025-03-05, tiếp theo là name là web_search, và max uses là năm — hiện tại chỉ cần vậy thôi. Giá trị max uses chính là số lần tối đa mà Claude có thể chạy tìm kiếm. Một lần tìm kiếm có thể trả về nhiều kết quả khác nhau, nhưng tùy thuộc vào nội dung trong các kết quả đó, Claude có thể quyết định tìm kiếm thêm để làm rõ. Quá trình này có thể lặp lại nhiều lần, vì vậy chúng ta giới hạn tổng số lần Claude được phép tìm kiếm tối đa là năm lần.

**[01:47]** Sau khi chạy cell đó, mình sẽ xuống phía dưới và hỏi Claude bài tập nào tốt nhất để tăng cơ chân. Mình cũng sẽ truyền vào schema vừa tạo, tức là web search schema như thế này. Bây giờ mình sẽ chạy đoạn code này, và sẽ mất một chút thời gian để nhận lại phản hồi. Phản hồi trả về sẽ khá lớn; khi cuộn qua đây, bạn có thể thấy có rất nhiều thông tin bên trong. Vì vậy, để giúp bạn dễ hiểu phản hồi vừa nhận được, mình sẽ cho bạn xem một phiên bản rút gọn của phản hồi này, trong đó mình đã lấy danh sách content của message và lược bỏ bớt rất nhiều nội dung để chúng ta nắm bắt rõ hơn những gì đang diễn ra. Đây là phiên bản đã được lược bớt một phần. Xin nhắc lại, đây chính là danh sách content nằm bên trong message phản hồi.

**[02:38]** Danh sách content này chứa nhiều block khác nhau, trong đó có một số block chúng ta chưa từng thấy trước đây. Đầu tiên, chúng ta nhận được một text block dùng để dẫn nhập cho toàn bộ phản hồi của Claude. Claude nói rằng nó sẽ thực hiện tìm kiếm trên web để hiểu rõ hơn cách trả lời câu hỏi. Tiếp theo, chúng ta thấy một server tool use block, và bên trong đó là input truyền vào cho công cụ tìm kiếm. Bạn có thể thấy đó chính xác là truy vấn (query) mà Claude sẽ dùng để tìm kiếm trên web. Sau đó, chúng ta sẽ thấy một web search tool result block, và bên trong nó chứa nhiều web search result block khác nhau. Đây là các kết quả tìm kiếm mà Claude nhận được từ truy vấn ban đầu. Trên thực tế, phản hồi của một truy vấn thường có rất nhiều kết quả tìm kiếm. Trong ví dụ này, mình đã xóa bớt và chỉ giữ lại một kết quả để dễ hình dung chuyện gì đang xảy ra. Đây chính là một kết quả tìm kiếm web thực tế: chúng ta thấy được tiêu đề của trang mà Claude đã truy xuất và URL thực tế của nó. Ở đây chưa có nội dung chi tiết bên trong trang, mà chỉ cho chúng ta biết chính xác những gì Claude đã tìm thấy khi thực hiện lượt tìm kiếm này.

**[03:37]** Sau đó, Claude sẽ bắt đầu trả lời câu hỏi của người dùng bằng nhiều text block khác nhau, và trong đó có thể đi kèm danh sách citations (trích dẫn). Danh sách citations này chứa các đoạn văn bản dùng để củng cố cho những nhận định mà Claude đưa ra. Trong trường hợp này, Claude đã trích dẫn một trang web cụ thể ngay tại đây và sử dụng đoạn nội dung đó làm căn cứ cho luận điểm của mình. Khi định nghĩa web search schema, có nhiều trường khác nhau mà bạn có thể thêm vào. Có một trường đặc biệt mà mình rất khuyên bạn nên cân nhắc sử dụng nếu bạn nắm rõ người dùng của mình thường sẽ hỏi về chủ đề gì. Như trong ví dụ của chúng ta, câu hỏi là về các bài tập chân tốt nhất để tăng cơ chân.

**[04:19]** Không biết bạn đã từng tìm kiếm lời khuyên tập luyện trực tuyến bao giờ chưa, nhưng ngoài kia có vô số blog chứa đầy nội dung có lẽ chỉ được tạo bởi AI. Và những lời khuyên bạn nhận được từ các blog đó thực sự có thể không chính xác nhất, thậm chí chẳng phải cách hay nhất để tăng cơ chân. Mặt khác, có một số trang web tổng hợp nhiều ấn phẩm khoa học như PubMed. Đây là trang web do chính phủ Hoa Kỳ duy trì, chứa rất nhiều bài báo học thuật về y học. Vì vậy, chúng ta có thể tìm kiếm trên trang này để thu thập lượng lớn lời khuyên tập luyện có cơ sở khoa học. Sẽ thật tuyệt vời nếu bằng cách nào đó chúng ta có thể yêu cầu Claude chỉ tìm kiếm trên trang web này và các nội dung bên trong nó. Điều đó giúp đảm bảo rằng chúng ta đang cung cấp cho người dùng lời khuyên tốt nhất có thể, chứ không phải những nội dung tạo ngẫu nhiên tìm thấy trên mạng. Để Claude chỉ tìm kiếm trên trang này, chúng ta sẽ xác định tên miền (domain) của nó là nih.gov. Tôi sẽ quay lại notebook của mình, tìm đến web search schema và thêm một trường bổ sung là allowed domains. Tôi sẽ đưa vào

**[05:22]** một danh sách chứa NIH.gov. Thiết lập này sẽ giới hạn quá trình tìm kiếm của Claude chỉ trong đúng domain đó, và mô hình sẽ không cố tìm kiếm bất kỳ trang nào khác. Bây giờ nếu tôi chạy lại cell này rồi gửi yêu cầu tới Claude một lần nữa, tôi sẽ phải đợi phản hồi trả về. Khi nhận được phản hồi, chúng ta có thể cuộn xuống một chút và sẽ thấy có một URL ngay tại đây. Và chúng ta chỉ thấy các URL thuộc domain NIH.gov, chứ không có bất kỳ trang nào khác. Một lần nữa, điều này giúp đảm bảo rằng chúng ta đang cung cấp cho người dùng ít nhất một số lời khuyên có cơ sở khoa học. Cuối cùng, tôi sẽ chỉ cho bạn chính xác cách chúng ta nên sử dụng danh sách khổng lồ gồm nhiều loại block khác nhau trả về khi dùng tool này. Ý tưởng ở đây là bạn sẽ hiển thị toàn bộ các text block dưới dạng văn bản thuần túy, và bất cứ khi nào nhận được một web search result block hoặc một citation web search result location, bạn có thể hiển thị chúng trên UI sao cho người dùng thấy rõ rằng bạn đang có nguồn dẫn chứng cho thông tin của mình. Dưới đây là một ví dụ về cách bạn có thể thực hiện điều đó.

**[06:25]** Tôi đã viết một trang nhỏ để lấy toàn bộ các loại block khác nhau mà chúng ta thấy trong tin nhắn phản hồi và hiển thị chúng ra. Ngay ở phần trên cùng này, tôi có danh sách tất cả các web search tool result block — đây chính là các trang khác nhau mà Claude đã tìm thấy khi thực hiện tìm kiếm web. Sau đó, tôi sẽ duyệt qua toàn bộ danh sách block và hiển thị nội dung văn bản từ từng text block một. Bất cứ khi nào gặp một text block có citation web search result location — tôi biết tên gọi này khá dài, nó chính là một trong các mục ở ngay đây — tôi có thể hiển thị kèm một phần trích dẫn nhỏ như thế này, trong đó thể hiện domain, tiêu đề trang tìm được, địa chỉ chính xác của trang và cả đoạn văn bản được trích dẫn nguyên văn.

**[07:07]** Một lần nữa, điều này giúp người dùng hiểu rõ hơn về cách Claude thực sự thu thập thông tin.
