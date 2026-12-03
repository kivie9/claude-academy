# 6.12 — The web search tool
**Tiêu đề (VI):** Công cụ Web Search
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755
- **Bản tiếng Anh nguyên gốc:** [`12-the-web-search-tool.en.md`](./12-the-web-search-tool.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Important note: Your organization must enable the Web Search tool in the settings console before using it. You can find this setting here: [https://console.anthropic.com/settings/privacy](https://console.anthropic.com/settings/privacy)

**VI:** Lưu ý quan trọng: Tổ chức của bạn phải bật công cụ Web Search trong trang cài đặt console trước khi sử dụng. Bạn có thể tìm thấy cài đặt này tại đây: [https://console.anthropic.com/settings/privacy](https://console.anthropic.com/settings/privacy)

> **EN:**
> Claude includes a built-in web search tool that lets it search the internet for current or specialized information to answer user questions. Unlike other tools where you need to provide the implementation, Claude handles the entire search process automatically - you just need to provide a simple schema to enable it.

**VI:** Claude tích hợp sẵn một công cụ tìm kiếm web (web search tool) cho phép tìm kiếm thông tin mới nhất hoặc chuyên sâu trên internet để trả lời câu hỏi của người dùng. Khác với các công cụ khác mà bạn phải tự viết phần triển khai (implementation), Claude sẽ tự động xử lý toàn bộ quá trình tìm kiếm — bạn chỉ cần cung cấp một schema đơn giản để kích hoạt nó.

## Setting Up the Web Search Tool
## Thiết lập công cụ Web Search

> **EN:**
> To use the web search tool, you create a schema object with these required fields:

**VI:** Để sử dụng công cụ Web Search, bạn tạo một đối tượng schema với các trường bắt buộc sau:

```
web_search_schema = {
"type": "web_search_20250305",
"name": "web_search",
"max_uses": 5
}
```

> **EN:**
> The `max_uses` field limits how many searches Claude can perform. Claude might do follow-up searches based on initial results, so this prevents excessive API calls. A single search returns multiple results, but Claude may decide additional searches are needed.

**VI:** Trường `max_uses` giới hạn số lần tìm kiếm mà Claude có thể thực hiện. Claude có thể thực hiện các lượt tìm kiếm tiếp theo dựa trên kết quả ban đầu, vì vậy trường này giúp ngăn chặn việc gọi API quá mức. Một lần tìm kiếm duy nhất trả về nhiều kết quả, nhưng Claude có thể quyết định rằng cần tìm kiếm thêm.

## How the Response Works
## Cách thức hoạt động của phản hồi

> **EN:**
> When Claude uses the web search tool, the response contains several types of blocks:

**VI:** Khi Claude sử dụng công cụ Web Search, phản hồi sẽ chứa nhiều loại block khác nhau:

> **EN:**
> - Text blocks - Claude's explanation of what it's doing

**VI:** - Text blocks - Phần giải thích của Claude về việc nó đang làm

> **EN:**
> - ServerToolUseBlock - Shows the exact search query Claude used

**VI:** - ServerToolUseBlock - Hiển thị chính xác truy vấn tìm kiếm (search query) mà Claude đã sử dụng

> **EN:**
> - WebSearchToolResultBlock - Contains the search results

**VI:** - WebSearchToolResultBlock - Chứa các kết quả tìm kiếm

> **EN:**
> - WebSearchResultBlock - Individual search results with titles and URLs

**VI:** - WebSearchResultBlock - Từng kết quả tìm kiếm riêng lẻ kèm theo tiêu đề và URL

> **EN:**
> - Citation blocks - Text that supports Claude's statements

**VI:** - Citation blocks - Đoạn văn bản trích dẫn làm cơ sở cho các phát biểu của Claude

> **EN:**
> The response structure lets you see exactly what Claude searched for and which sources it found. Citations include the specific text Claude used to support its answers, along with the source URLs.

**VI:** Cấu trúc phản hồi này cho phép bạn xem chính xác Claude đã tìm kiếm nội dung gì và tìm thấy những nguồn nào. Các trích dẫn (citations) bao gồm đoạn văn bản cụ thể mà Claude đã dùng để củng cố cho câu trả lời của mình, kèm theo URL nguồn.

## Restricting Search Domains
## Giới hạn tên miền tìm kiếm

> **EN:**
> You can limit searches to specific domains using the `allowed_domains` field. This is particularly useful when you want reliable, authoritative sources:

**VI:** Bạn có thể giới hạn phạm vi tìm kiếm trong các tên miền (domain) cụ thể bằng trường `allowed_domains`. Điều này đặc biệt hữu ích khi bạn muốn sử dụng các nguồn uy tín và đáng tin cậy:

```
web_search_schema = {
"type": "web_search_20250305",
"name": "web_search",
"max_uses": 5,
"allowed_domains": ["nih.gov"]
}
```

> **EN:**
> For example, when asking about medical or exercise advice, restricting to domains like PubMed (nih.gov) ensures you get evidence-based information rather than random blog content.

**VI:** Ví dụ: khi hỏi lời khuyên về y tế hoặc tập luyện, việc giới hạn ở các tên miền như PubMed (nih.gov) sẽ đảm bảo bạn nhận được thông tin có cơ sở khoa học thay vì nội dung từ các blog ngẫu nhiên.

## Rendering Search Results
## Hiển thị kết quả tìm kiếm trên giao diện

> **EN:**
> The different block types in the response are designed for specific UI rendering:

**VI:** Các loại block khác nhau trong phản hồi được thiết kế để hiển thị trên UI theo những cách riêng biệt:

> **EN:**
> - Render text blocks as regular content

**VI:** - Hiển thị các text block như nội dung văn bản thông thường

> **EN:**
> - Display web search results as a list of sources at the top

**VI:** - Hiển thị các kết quả tìm kiếm web dưới dạng danh sách nguồn ở phía trên

> **EN:**
> - Show citations inline with the text, including the source domain, page title, URL, and quoted text

**VI:** - Hiển thị các trích dẫn lồng trực tiếp trong văn bản (inline), bao gồm tên miền nguồn, tiêu đề trang, URL và đoạn văn bản được trích dẫn

> **EN:**
> This structure helps users understand how Claude arrived at its answers and provides transparency about the sources being used. The citation format makes it clear which specific information came from which sources, building trust in the AI's responses.

**VI:** Cấu trúc này giúp người dùng hiểu được cách Claude đưa ra câu trả lời và đảm bảo tính minh bạch về các nguồn thông tin được sử dụng. Định dạng trích dẫn giúp làm rõ thông tin cụ thể nào đến từ nguồn nào, từ đó tạo dựng niềm tin vào các câu trả lời của AI.

## Practical Usage
## Ứng dụng thực tế

> **EN:**
> The web search tool works best for:

**VI:** Công cụ Web Search hoạt động hiệu quả nhất cho:

> **EN:**
> - Current events and recent developments

**VI:** - Các sự kiện thời sự và những diễn biến mới nhất

> **EN:**
> - Specialized information not in Claude's training data

**VI:** - Thông tin chuyên ngành không có trong dữ liệu huấn luyện (training data) của Claude

> **EN:**
> - Fact-checking and finding authoritative sources

**VI:** - Kiểm chứng thông tin (fact-checking) và tìm kiếm các nguồn uy tín

> **EN:**
> - Research tasks requiring up-to-date information

**VI:** - Các tác vụ nghiên cứu đòi hỏi thông tin cập nhật

> **EN:**
> Simply include the schema in your tools array when making API calls, and Claude will automatically decide when a web search would help answer the user's question.

**VI:** Bạn chỉ cần thêm schema vào mảng tools khi thực hiện các lời gọi API, và Claude sẽ tự động quyết định khi nào việc tìm kiếm web giúp ích cho việc trả lời câu hỏi của người dùng.

#### Downloads
#### Tải xuống

> **EN:**
> - [006_web_search.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755) *(tải từ trang bài học)*

**VI:** - [006_web_search.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755) *(tải từ trang bài học)*

> **EN:**
> - [006_web_search_complete.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755) *(tải từ trang bài học)*

**VI:** - [006_web_search_complete.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287755) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** There's another tool built directly into Claude named the web search tool. As the name implies, this tool allows Claude to search the web for up-to-date or specialized information to answer a user's question. For example, if we ask about current events in quantum computing, Claude might decide to use this tool to find some up-to-date articles related to quantum computing and then use that content to formulate an answer. Unlike the text editor tool, we do not have to provide an implementation to actually run the search. The search is done entirely by Claude, and this makes this tool really easy to run and use. Let's write out some code to understand how this tool works. I'm back inside of a notebook. I've created a new one called 006 web search. And I've got a cell down here at the bottom with some typical code for running a request off to Claude. In the cell right above, I'm going to create a new variable called web search schema. This is going to be a schema that we author that we are going to include in our request off to Claude, and we're going to list it as a tool. This schema is going to enable the web search functionality. So just like the text editor

**VI [00:00]:** Có một công cụ khác được tích hợp trực tiếp vào Claude gọi là web search tool (công cụ tìm kiếm web). Đúng như tên gọi, công cụ này cho phép Claude tìm kiếm các thông tin mới nhất hoặc chuyên sâu trên web để trả lời câu hỏi của người dùng. Ví dụ, nếu bạn hỏi về các sự kiện mới nhất trong lĩnh vực điện toán lượng tử, Claude có thể quyết định dùng công cụ này để tìm các bài viết cập nhật liên quan rồi dùng nội dung đó để xây dựng câu trả lời. Khác với công cụ text editor, bạn không cần phải viết phần triển khai (implementation) để thực thi việc tìm kiếm. Toàn bộ quá trình tìm kiếm đều do Claude tự thực hiện, giúp công cụ này cực kỳ dễ chạy và sử dụng. Hãy cùng viết một ít mã nguồn để hiểu cách hoạt động của nó nhé. Mình đang quay lại trong notebook, và đã tạo một file mới tên là 006 web search. Ở cell phía dưới cùng, mình đã chuẩn bị sẵn đoạn code thông thường để gửi request tới Claude. Ở cell ngay phía trên, mình sẽ tạo một biến mới tên là web search schema. Đây là schema do chúng ta tự định nghĩa để đính kèm vào request gửi tới Claude và liệt kê nó như một công cụ. Schema này sẽ kích hoạt tính năng tìm kiếm web. Vậy nên cũng giống như text editor

> **EN [01:04]:** tool, we have to provide this very small schema that behind the scenes is going to get expanded into a much larger schema. We're going to add in a couple of fields here, in particular a type with web search_2025-03-05 then a name of web_search, a max uses of five, and that's it for right now. Now the max uses is the number of times that Claude can run a search. A single search can return multiple different search results, but depending upon the content in those search results, Claude might decide to do a follow-up research. This process can repeat several times, so we are capping the number of times that Claude can search in total to just five.

**VI [01:04]:** tool, chúng ta cần cung cấp một schema rất nhỏ, và ở phía hậu trường (behind the scenes), nó sẽ được mở rộng thành một schema lớn hơn nhiều. Chúng ta sẽ thêm vào đây một vài trường, cụ thể là trường type với giá trị web search_2025-03-05, tiếp theo là name là web_search, và max uses là năm — hiện tại chỉ cần vậy thôi. Giá trị max uses chính là số lần tối đa mà Claude có thể chạy tìm kiếm. Một lần tìm kiếm có thể trả về nhiều kết quả khác nhau, nhưng tùy thuộc vào nội dung trong các kết quả đó, Claude có thể quyết định tìm kiếm thêm để làm rõ. Quá trình này có thể lặp lại nhiều lần, vì vậy chúng ta giới hạn tổng số lần Claude được phép tìm kiếm tối đa là năm lần.

> **EN [01:47]:** I'm going to go down here after running that cell. And I'm going to ask Claude what's the best exercise for gaining leg muscle. And I'm going to add in that schema that we just put together. So web search schema like so. Now I'm going to run this, and it's going to take a little bit of time to get a response back. The response we get back is going to be quite large, so I can scroll through it here, and we're going to see that there is just a tremendous amount of information here. So to help you understand the response we got back, I want to show you a little part-down version of this response, where I took this messages, content list, and I removed a ton of content out of it just so we can better understand what is going on. So here is a slightly redacted form. Again, this is the content list inside the response message.

**VI [01:47]:** Sau khi chạy cell đó, mình sẽ xuống phía dưới và hỏi Claude bài tập nào tốt nhất để tăng cơ chân. Mình cũng sẽ truyền vào schema vừa tạo, tức là web search schema như thế này. Bây giờ mình sẽ chạy đoạn code này, và sẽ mất một chút thời gian để nhận lại phản hồi. Phản hồi trả về sẽ khá lớn; khi cuộn qua đây, bạn có thể thấy có rất nhiều thông tin bên trong. Vì vậy, để giúp bạn dễ hiểu phản hồi vừa nhận được, mình sẽ cho bạn xem một phiên bản rút gọn của phản hồi này, trong đó mình đã lấy danh sách content của message và lược bỏ bớt rất nhiều nội dung để chúng ta nắm bắt rõ hơn những gì đang diễn ra. Đây là phiên bản đã được lược bớt một phần. Xin nhắc lại, đây chính là danh sách content nằm bên trong message phản hồi.

> **EN [02:38]:** The content list is going to contain several different blocks, several blocks we have not seen before. Initially, we get back a text block, which is kind of framing the entire response that Claude is giving us. Claude is saying that it's going to do a web search to better understand how to answer the question. Then we're going to see a server tool use block. And inside there is the input to the search tool. We can see that's the exact query that Claude is going to use to search the web. After that, we're going to see a listing of web search tool result block, and inside there are going to be many different web search result block. These are the different search results that Claude has received from that initial query. Now, an actual query response will probably have many different search results. In this case, I removed all of them, but one, just to better understand what's going on here. So this is an actual web search result. We can see the title of the page that Claude fetch, and the actual URL. There's no content inside of here just yet. This is just telling us exactly what Claude found when it did this search.

**VI [02:38]:** Danh sách content này chứa nhiều block khác nhau, trong đó có một số block chúng ta chưa từng thấy trước đây. Đầu tiên, chúng ta nhận được một text block dùng để dẫn nhập cho toàn bộ phản hồi của Claude. Claude nói rằng nó sẽ thực hiện tìm kiếm trên web để hiểu rõ hơn cách trả lời câu hỏi. Tiếp theo, chúng ta thấy một server tool use block, và bên trong đó là input truyền vào cho công cụ tìm kiếm. Bạn có thể thấy đó chính xác là truy vấn (query) mà Claude sẽ dùng để tìm kiếm trên web. Sau đó, chúng ta sẽ thấy một web search tool result block, và bên trong nó chứa nhiều web search result block khác nhau. Đây là các kết quả tìm kiếm mà Claude nhận được từ truy vấn ban đầu. Trên thực tế, phản hồi của một truy vấn thường có rất nhiều kết quả tìm kiếm. Trong ví dụ này, mình đã xóa bớt và chỉ giữ lại một kết quả để dễ hình dung chuyện gì đang xảy ra. Đây chính là một kết quả tìm kiếm web thực tế: chúng ta thấy được tiêu đề của trang mà Claude đã truy xuất và URL thực tế của nó. Ở đây chưa có nội dung chi tiết bên trong trang, mà chỉ cho chúng ta biết chính xác những gì Claude đã tìm thấy khi thực hiện lượt tìm kiếm này.

> **EN [03:37]:** Then Claude is going to begin by answering the user's question. And it's going to answer the user's question with a variety of different text blocks that might include a citations list. The citations list is text that is supposed to support the statements that Claude is making in some way. So in this case, Claude has cited some particular web page right here. And it is using this specific text to support the point or the argument that it's trying to make. When we define the web search schema, there are a variety of different fields that we can add in. There's one field in particular that I really recommend you consider using if you ever have a good understanding of exactly what your users are going to be asking about. So in our case, we asked about the best leg exercises for gaining leg muscle.

**VI [03:37]:** Sau đó, Claude sẽ bắt đầu trả lời câu hỏi của người dùng bằng nhiều text block khác nhau, và trong đó có thể đi kèm danh sách citations (trích dẫn). Danh sách citations này chứa các đoạn văn bản dùng để củng cố cho những nhận định mà Claude đưa ra. Trong trường hợp này, Claude đã trích dẫn một trang web cụ thể ngay tại đây và sử dụng đoạn nội dung đó làm căn cứ cho luận điểm của mình. Khi định nghĩa web search schema, có nhiều trường khác nhau mà bạn có thể thêm vào. Có một trường đặc biệt mà mình rất khuyên bạn nên cân nhắc sử dụng nếu bạn nắm rõ người dùng của mình thường sẽ hỏi về chủ đề gì. Như trong ví dụ của chúng ta, câu hỏi là về các bài tập chân tốt nhất để tăng cơ chân.

> **EN [04:19]:** I don't know if you've ever searched online for exercise advice, but there are a tremendous number of blogs out there with probably just AI-generated content. And the advice that you get out of those blogs might not actually be the most accurate, or even the best idea of how to actually gain leg muscle. On the other hand, there are some websites that collect different publications such as PubMed. So this is a website maintained by the US government. It contains a ton of different scholarly articles around medicine. So we could search through here and find a tremendous amount of evidence-supported exercise advice. So it would be really fantastic if we could somehow tell Claude to only search this web page and content inside of it. That would allow us to make sure that we are giving the best possible advice to our users and not just some randomly generated stuff that we found online. In order to get Claude to only search this page, we're going to find the domain, which is nih.gov. I'm going to go back over to my notebook. I'm going to find my web search schema, and I'm going to add in an additional field here of allowed domains. I'm going to put in

**VI [04:19]:** Không biết bạn đã từng tìm kiếm lời khuyên tập luyện trực tuyến bao giờ chưa, nhưng ngoài kia có vô số blog chứa đầy nội dung có lẽ chỉ được tạo bởi AI. Và những lời khuyên bạn nhận được từ các blog đó thực sự có thể không chính xác nhất, thậm chí chẳng phải cách hay nhất để tăng cơ chân. Mặt khác, có một số trang web tổng hợp nhiều ấn phẩm khoa học như PubMed. Đây là trang web do chính phủ Hoa Kỳ duy trì, chứa rất nhiều bài báo học thuật về y học. Vì vậy, chúng ta có thể tìm kiếm trên trang này để thu thập lượng lớn lời khuyên tập luyện có cơ sở khoa học. Sẽ thật tuyệt vời nếu bằng cách nào đó chúng ta có thể yêu cầu Claude chỉ tìm kiếm trên trang web này và các nội dung bên trong nó. Điều đó giúp đảm bảo rằng chúng ta đang cung cấp cho người dùng lời khuyên tốt nhất có thể, chứ không phải những nội dung tạo ngẫu nhiên tìm thấy trên mạng. Để Claude chỉ tìm kiếm trên trang này, chúng ta sẽ xác định tên miền (domain) của nó là nih.gov. Tôi sẽ quay lại notebook của mình, tìm đến web search schema và thêm một trường bổ sung là allowed domains. Tôi sẽ đưa vào

> **EN [05:22]:** a list with NIH.gov. This is going to constrain Claude Search to only that domain right there, and it won't try to find anything else. So now if I run this cell again, and then make my request off to Claude again, I'm going to have to wait for the response to come back. But when we do get a response, we should be able to scroll through it a little bit and eventually see that we have a URL right here. And we should only have URLs belonging to the NIH.gov domain. We shouldn't see anything else. So again, this will allow us to make sure that we are giving at least some scientifically supported advice to our users. Now, last thing I'm going to do is show you exactly how we are really intended to use this giant list of different types of blocks that we get back when we make use of this tool. The thought process here is that you're going to render all the text blocks as plain text, and then whenever you get a web search result block or a citation web search result location, you might render those out inside the UI in such a way that makes it obvious to a user that you are trying to support your information in some way. Here's an example of how you might do that.

**VI [05:22]:** một danh sách chứa NIH.gov. Thiết lập này sẽ giới hạn quá trình tìm kiếm của Claude chỉ trong đúng domain đó, và mô hình sẽ không cố tìm kiếm bất kỳ trang nào khác. Bây giờ nếu tôi chạy lại cell này rồi gửi yêu cầu tới Claude một lần nữa, tôi sẽ phải đợi phản hồi trả về. Khi nhận được phản hồi, chúng ta có thể cuộn xuống một chút và sẽ thấy có một URL ngay tại đây. Và chúng ta chỉ thấy các URL thuộc domain NIH.gov, chứ không có bất kỳ trang nào khác. Một lần nữa, điều này giúp đảm bảo rằng chúng ta đang cung cấp cho người dùng ít nhất một số lời khuyên có cơ sở khoa học. Cuối cùng, tôi sẽ chỉ cho bạn chính xác cách chúng ta nên sử dụng danh sách khổng lồ gồm nhiều loại block khác nhau trả về khi dùng tool này. Ý tưởng ở đây là bạn sẽ hiển thị toàn bộ các text block dưới dạng văn bản thuần túy, và bất cứ khi nào nhận được một web search result block hoặc một citation web search result location, bạn có thể hiển thị chúng trên UI sao cho người dùng thấy rõ rằng bạn đang có nguồn dẫn chứng cho thông tin của mình. Dưới đây là một ví dụ về cách bạn có thể thực hiện điều đó.

> **EN [06:25]:** I wrote out a small page that is going to take all those different blocks we saw inside the response message and render them out. At the very top right here, I've got a list of all my web search tool result blocks. So these are the different pages that Claude found when it did the web search. I'm then going to iterate through the entire list of blocks and show the text out of every single text block. Whenever I found a text block that has a citation web search result location, I know that's a long term, so it's one of these right here. Whenever I find one of those, I might render it with a little citation like so, where I'll show the domain, show the title of the page that I found, show the exact address of it, and then the exact cited text as well.

**VI [06:25]:** Tôi đã viết một trang nhỏ để lấy toàn bộ các loại block khác nhau mà chúng ta thấy trong tin nhắn phản hồi và hiển thị chúng ra. Ngay ở phần trên cùng này, tôi có danh sách tất cả các web search tool result block — đây chính là các trang khác nhau mà Claude đã tìm thấy khi thực hiện tìm kiếm web. Sau đó, tôi sẽ duyệt qua toàn bộ danh sách block và hiển thị nội dung văn bản từ từng text block một. Bất cứ khi nào gặp một text block có citation web search result location — tôi biết tên gọi này khá dài, nó chính là một trong các mục ở ngay đây — tôi có thể hiển thị kèm một phần trích dẫn nhỏ như thế này, trong đó thể hiện domain, tiêu đề trang tìm được, địa chỉ chính xác của trang và cả đoạn văn bản được trích dẫn nguyên văn.

> **EN [07:07]:** Again, this just allows our users to better understand how Claude is actually getting its information.

**VI [07:07]:** Một lần nữa, điều này giúp người dùng hiểu rõ hơn về cách Claude thực sự thu thập thông tin.
