# 6.13 — Công cụ Web Search

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289183
- **Bản tiếng Anh gốc:** [`13-the-web-search-tool.en.md`](./13-the-web-search-tool.en.md)

---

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

Trường `max_uses` giới hạn số lần tìm kiếm mà Claude có thể thực hiện. Claude có thể thực hiện các tìm kiếm tiếp theo dựa trên kết quả ban đầu, vì vậy trường này giúp tránh việc gọi API quá mức.

## Cách hoạt động

Khi bạn đưa web search schema vào danh sách tools, Claude sẽ tự động quyết định thời điểm tìm kiếm dựa trên câu hỏi của bạn. Ví dụ, việc hỏi "Bài tập nào tốt nhất để tăng cơ chân?" có thể kích hoạt một lượt tìm kiếm các nghiên cứu thể hình mới nhất.

Phản hồi chứa một số loại block:

- TextBlock - Phần giải thích của Claude về việc nó đang làm

- ServerToolUseBlock - Hiển thị chính xác truy vấn tìm kiếm (search query) mà Claude đã sử dụng

- WebSearchToolResultBlock - Chứa các kết quả tìm kiếm

- WebSearchResultBlock - Từng kết quả tìm kiếm riêng lẻ kèm theo tiêu đề và URL

- CitationsWebSearchResultLocation - Các trích dẫn văn bản cụ thể làm cơ sở cho những phát biểu của Claude

## Giới hạn tên miền tìm kiếm

Bạn có thể giới hạn phạm vi tìm kiếm ở các tên miền cụ thể bằng trường `allowed_domains`. Điều này đặc biệt hữu ích khi bạn muốn sử dụng các nguồn uy tín:

```
web_search_schema = {
    "type": "web_search_20250305",
    "name": "web_search",
    "max_uses": 5,
    "allowed_domains": ["nih.gov"]
}
```

Điều này đảm bảo Claude chỉ tìm kiếm trên các tên miền đáng tin cậy như trang y tế của chính phủ, thay vì các blog thể hình ngẫu nhiên có thể chứa thông tin thiếu độ tin cậy.

## Hiển thị kết quả tìm kiếm trên giao diện

Cấu trúc phản hồi được thiết kế để hỗ trợ hiển thị giao diện (UI) phong phú. Thông thường, bạn sẽ:

- Hiển thị các text block như nội dung thông thường

- Hiển thị kết quả tìm kiếm web dưới dạng danh sách tham khảo ở phía trên

- Hiển thị các trích dẫn ngay trong dòng kèm liên kết trỏ về tài liệu nguồn

- Làm nổi bật đoạn văn bản được trích dẫn để cho thấy cách Claude chứng minh cho phát biểu của mình

Cách làm này tạo ra trải nghiệm minh bạch, giúp người dùng kiểm chứng nguồn thông tin của Claude và hiểu cách mô hình đi đến kết luận. Hệ thống trích dẫn giúp xây dựng niềm tin bằng cách trình bày bằng chứng đằng sau các phản hồi của Claude.

#### Tải xuống

- [006_web_search_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289183) *(tải từ trang bài học)*

- [006_web_search.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289183) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Có một tool khác được tích hợp trực tiếp vào Claude gọi là web search tool (công cụ tìm kiếm web). Đúng như tên gọi, tool này cho phép Claude tìm kiếm trên web các thông tin mới nhất hoặc chuyên sâu để trả lời câu hỏi của người dùng. Ví dụ, nếu chúng ta hỏi về các sự kiện hiện tại trong lĩnh vực điện toán lượng tử, Claude có thể quyết định dùng tool này để tìm một số bài viết mới liên quan đến điện toán lượng tử rồi dùng nội dung đó để xây dựng câu trả lời. Khác với text editor tool, chúng ta không cần cung cấp phần triển khai để thực sự chạy tìm kiếm. Việc tìm kiếm được thực hiện hoàn toàn bởi Claude, nhờ đó tool này rất dễ chạy và sử dụng. Hãy cùng viết một ít mã nguồn để hiểu cách tool này hoạt động. Tôi đang quay lại trong một notebook. Tôi đã tạo một notebook mới tên là 006 web search. Ở bên dưới cùng tôi có một cell với đoạn mã quen thuộc để gửi yêu cầu tới Claude. Ở cell ngay phía trên, tôi sẽ tạo một biến mới tên là web search schema. Đây sẽ là schema do chúng ta tự định nghĩa để đưa vào yêu cầu gửi tới Claude, và chúng ta sẽ liệt kê nó như một tool. Schema này sẽ bật tính năng tìm kiếm web. Vậy nên, giống như text editor

**[01:04]** tool, chúng ta phải cung cấp một schema rất nhỏ mà ở phía hậu trường sẽ được mở rộng thành một schema lớn hơn nhiều. Chúng ta sẽ thêm vào đây vài trường, cụ thể là type với giá trị web_search_20250305, rồi name là web_search, max_uses là 5, và tạm thời chỉ vậy thôi. Giờ thì max_uses chính là số lần Claude có thể thực hiện tìm kiếm. Một lần tìm kiếm có thể trả về nhiều kết quả khác nhau, nhưng tùy vào nội dung trong các kết quả đó, Claude có thể quyết định tìm hiểu tiếp. Quá trình này có thể lặp lại vài lần, nên chúng ta giới hạn tổng số lần Claude được tìm kiếm ở mức 5.

**[01:47]** Sau khi chạy cell đó, mình sẽ xuống phía dưới và hỏi Claude bài tập nào tốt nhất để tăng cơ chân. Mình cũng sẽ truyền vào schema vừa tạo, tức là web search schema như thế này. Bây giờ mình sẽ chạy đoạn code này, và sẽ mất một chút thời gian để nhận lại phản hồi. Phản hồi trả về sẽ khá lớn; khi cuộn qua đây, bạn có thể thấy có rất nhiều thông tin bên trong. Vì vậy, để giúp bạn dễ hiểu phản hồi vừa nhận được, mình sẽ cho bạn xem một phiên bản rút gọn của phản hồi này, trong đó mình đã lấy danh sách content của message và lược bỏ bớt rất nhiều nội dung để chúng ta nắm bắt rõ hơn những gì đang diễn ra. Đây là phiên bản đã được lược bớt một phần. Xin nhắc lại, đây chính là danh sách content nằm bên trong message phản hồi.

**[02:38]** Danh sách content này chứa nhiều block khác nhau, trong đó có một số block chúng ta chưa từng thấy trước đây. Đầu tiên, chúng ta nhận được một text block dùng để dẫn nhập cho toàn bộ phản hồi của Claude. Claude nói rằng nó sẽ thực hiện tìm kiếm trên web để hiểu rõ hơn cách trả lời câu hỏi. Tiếp theo, chúng ta thấy một server tool use block, và bên trong đó là input truyền vào cho công cụ tìm kiếm. Bạn có thể thấy đó chính xác là truy vấn (query) mà Claude sẽ dùng để tìm kiếm trên web. Sau đó, chúng ta sẽ thấy một web search tool result block, và bên trong nó chứa nhiều web search result block khác nhau. Đây là các kết quả tìm kiếm mà Claude nhận được từ truy vấn ban đầu. Trên thực tế, phản hồi của một truy vấn thường có rất nhiều kết quả tìm kiếm. Trong ví dụ này, mình đã xóa bớt và chỉ giữ lại một kết quả để dễ hình dung chuyện gì đang xảy ra. Đây chính là một kết quả tìm kiếm web thực tế: chúng ta thấy được tiêu đề của trang mà Claude đã truy xuất và URL thực tế của nó. Ở đây chưa có nội dung chi tiết bên trong trang, mà chỉ cho chúng ta biết chính xác những gì Claude đã tìm thấy khi thực hiện lượt tìm kiếm này.

**[03:37]** sau đó Claude sẽ bắt đầu bằng việc trả lời câu hỏi của người dùng. Và nó sẽ trả lời câu hỏi đó bằng nhiều text block khác nhau, trong đó có thể bao gồm danh sách trích dẫn (citations list). Danh sách trích dẫn là các đoạn văn bản nhằm hỗ trợ theo một cách nào đó cho những phát biểu mà Claude đưa ra. Trong trường hợp này, Claude đã trích dẫn một trang web cụ thể ngay tại đây. Và nó đang dùng đoạn văn bản cụ thể này để củng cố cho luận điểm hoặc lập luận mà nó muốn trình bày. Khi định nghĩa web search schema, có nhiều trường khác nhau mà chúng ta có thể thêm vào. Có một trường đặc biệt mà tôi thực sự khuyên bạn nên cân nhắc sử dụng nếu bạn nắm rõ người dùng của mình sẽ hỏi về nội dung gì. Trong trường hợp của chúng ta, câu hỏi là về các bài tập chân tốt nhất để tăng cơ chân.

**[04:19]** Không biết bạn đã bao giờ tìm lời khuyên tập luyện trên mạng chưa, nhưng ngoài kia có vô số blog chứa đầy nội dung có lẽ chỉ do AI tạo ra. Và những lời khuyên bạn lấy từ các blog đó có thể thực sự không chính xác lắm, hoặc thậm chí không phải là cách tốt nhất để tăng cơ chân. Mặt khác, có những trang web tổng hợp nhiều ấn phẩm khoa học như PubMed. Đây là trang web do chính phủ Hoa Kỳ duy trì, chứa rất nhiều bài báo học thuật về y học. Vì vậy chúng ta có thể tìm kiếm trên đó và thu được rất nhiều lời khuyên tập luyện dựa trên bằng chứng khoa học. Sẽ thật tuyệt nếu chúng ta có thể bảo Claude chỉ tìm kiếm trên trang web này và nội dung bên trong nó. Điều đó giúp chúng ta đảm bảo đang mang lại lời khuyên tốt nhất có thể cho người dùng chứ không phải những thông tin tạo ngẫu nhiên tìm thấy trên mạng. Để yêu cầu Claude chỉ tìm kiếm trên trang này, chúng ta sẽ tìm tên miền của nó, đó là nyh.gov. Tôi sẽ quay lại notebook của mình, tìm đến web search schema, và thêm một trường bổ sung vào đây là allowed_domains. Tôi sẽ đưa vào

**[05:22]** một danh sách chứa NIH.gov. Thiết lập này sẽ giới hạn quá trình tìm kiếm của Claude chỉ trong đúng domain đó, và mô hình sẽ không cố tìm kiếm bất kỳ trang nào khác. Bây giờ nếu tôi chạy lại cell này rồi gửi yêu cầu tới Claude một lần nữa, tôi sẽ phải đợi phản hồi trả về. Khi nhận được phản hồi, chúng ta có thể cuộn xuống một chút và sẽ thấy có một URL ngay tại đây. Và chúng ta chỉ thấy các URL thuộc domain NIH.gov, chứ không có bất kỳ trang nào khác. Một lần nữa, điều này giúp đảm bảo rằng chúng ta đang cung cấp cho người dùng ít nhất một số lời khuyên có cơ sở khoa học. Cuối cùng, tôi sẽ chỉ cho bạn chính xác cách chúng ta nên sử dụng danh sách khổng lồ gồm nhiều loại block khác nhau trả về khi dùng tool này. Ý tưởng ở đây là bạn sẽ hiển thị toàn bộ các text block dưới dạng văn bản thuần túy, và bất cứ khi nào nhận được một web search result block hoặc một citation web search result location, bạn có thể hiển thị chúng trên UI sao cho người dùng thấy rõ rằng bạn đang có nguồn dẫn chứng cho thông tin của mình. Dưới đây là một ví dụ về cách bạn có thể thực hiện điều đó.

**[06:25]** Tôi đã viết một trang nhỏ để lấy toàn bộ các loại block khác nhau mà chúng ta thấy trong tin nhắn phản hồi và hiển thị chúng ra. Ngay ở phần trên cùng này, tôi có danh sách tất cả các web search tool result block — đây chính là các trang khác nhau mà Claude đã tìm thấy khi thực hiện tìm kiếm web. Sau đó, tôi sẽ duyệt qua toàn bộ danh sách block và hiển thị nội dung văn bản từ từng text block một. Bất cứ khi nào gặp một text block có citation web search result location — tôi biết tên gọi này khá dài, nó chính là một trong các mục ở ngay đây — tôi có thể hiển thị kèm một phần trích dẫn nhỏ như thế này, trong đó thể hiện domain, tiêu đề trang tìm được, địa chỉ chính xác của trang và cả đoạn văn bản được trích dẫn nguyên văn.

**[07:07]** Một lần nữa, điều này giúp người dùng hiểu rõ hơn về cách Claude thực sự thu thập thông tin.
