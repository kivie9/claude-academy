# 7.6 — Tìm kiếm từ vựng BM25

- **Khóa học:** Claude trên Google Cloud · **Chương 7:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289195
- **Bản tiếng Anh gốc:** [`06-bm25-lexical-search.en.md`](./06-bm25-lexical-search.en.md)

---

Khi xây dựng một RAG pipeline, bạn sẽ nhanh chóng nhận ra rằng chỉ riêng semantic search (tìm kiếm ngữ nghĩa) không phải lúc nào cũng trả về kết quả tốt nhất. Đôi khi bạn cần khớp chính xác từng thuật ngữ mà semantic search có thể bỏ sót. Giải pháp là kết hợp semantic search với lexical search (tìm kiếm từ vựng) bằng một kỹ thuật gọi là BM25.

## Vấn đề khi chỉ dùng Semantic Search

Giả sử bạn đang tìm kiếm một mã sự cố cụ thể như "INC-2023-Q4-011" trong một tài liệu. Dù cụm từ chính xác này xuất hiện nhiều lần trong các phần liên quan, semantic search có thể trả về những phần không liên quan chỉ vì chúng tương đồng về mặt ngữ nghĩa, nhưng thực tế lại không chứa đúng cụm từ bạn đang tìm.

Điều này xảy ra do semantic search tập trung vào ý nghĩa thay vì khớp chính xác từ khóa. Khi cần khớp chính xác thuật ngữ, bạn cần một cách tiếp cận khác.

## Chiến lược Hybrid Search (Tìm kiếm kết hợp)

Giải pháp là chạy song song hai cơ chế tìm kiếm rồi gộp kết quả lại:

- Semantic Search - Sử dụng embeddings và vector database để đối chiếu dựa trên ngữ nghĩa

- Lexical Search - Sử dụng tìm kiếm văn bản truyền thống để khớp chính xác thuật ngữ

- Gộp kết quả (Merge Results) - Kết hợp cả hai tập kết quả để tăng độ bao phủ

## Cách BM25 hoạt động

BM25 (Best Match 25) là một thuật toán phổ biến cho lexical search trong các RAG pipeline. Dưới đây là cách nó xử lý một truy vấn tìm kiếm:

Thuật toán thực hiện theo các bước chính sau:

- Tokenize truy vấn - Tách câu hỏi của người dùng thành các từ riêng lẻ

- Đếm tần suất từ - Xem mức độ xuất hiện của từng từ trên toàn bộ các tài liệu

- Đánh trọng số theo độ hiếm - Các từ ít xuất hiện hơn sẽ nhận điểm quan trọng cao hơn

- Tìm kết quả khớp tốt nhất - Trả về các chunk chứa nhiều lần xuất hiện hơn của những thuật ngữ có trọng số cao hơn

Điểm mấu chốt là những thuật ngữ hiếm gặp như "INC-2023-Q4-011" quan trọng hơn nhiều đối với việc tìm kiếm so với các từ phổ biến như "a" hay "the".

## Triển khai tìm kiếm BM25

Dưới đây là cách thiết lập một hệ thống tìm kiếm BM25:

```
# Create a BM25 store
store = BM25Index()

# Add documents to the store
for chunk in chunks:
    store.add_document({"content": chunk})

# Search the store
results = store.search("What happened with INC-2023-Q4-011?", 3)
```

Phần triển khai BM25 cung cấp cùng một API với hệ thống semantic search của bạn — cả hai đều có phương thức `add_document()` và `search()`, giúp bạn dễ dàng sử dụng chúng cùng nhau.

## Kết quả tìm kiếm tốt hơn

Khi bạn chạy chính truy vấn từng thất bại với semantic search đơn thuần qua BM25, bạn sẽ nhận được kết quả tốt hơn hẳn. Thay vì trả về các phần không liên quan, BM25 ưu tiên những phần thực sự chứa các thuật ngữ tìm kiếm cụ thể của bạn.

Thuật toán xác định chính xác rằng "INC-2023-Q4-011" là một thuật ngữ hiếm và quan trọng, đồng thời xếp hạng các tài liệu chứa nó cao hơn hẳn so với những tài liệu chỉ có các từ phổ biến từ truy vấn.

## Các bước tiếp theo

Bây giờ khi bạn đã có cả hệ thống semantic search và lexical search hoạt động độc lập, bước tiếp theo là gộp kết quả của chúng lại. Cách tiếp cận kết hợp (hybrid) này mang lại ưu điểm của cả hai phương pháp — khả năng hiểu ngữ cảnh của semantic search kết hợp với độ chính xác khi khớp từng thuật ngữ của lexical search.

Cả hai hệ thống tìm kiếm đều sử dụng API tương đồng, giúp bạn dễ dàng truy vấn song song cả hai và kết hợp kết quả thành một tập kết quả duy nhất, toàn diện hơn.

#### Tải xuống

- [004_bm25.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289195) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289195) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã ghép nối xong phiên bản đầu tiên của pipeline RAG. Hiện tại mọi thứ trông khá ổn, nhưng bạn sẽ rất nhanh nhận ra rằng có lẽ chúng ta chưa có được kết quả tìm kiếm tốt nhất. Để tôi cho bạn xem một ví dụ. Nếu bạn mở file report.md và cuộn xuống một chút tới phần kỹ thuật phần mềm (software engineering), nó nằm ngay đây. Bạn sẽ thấy có đoạn đề cập đến INC — viết tắt của Incident (sự cố) — 2023 Q4-011. Và có vẻ cụm từ tìm kiếm đó xuất hiện ba lần trong đoạn văn này: một lần ở đây, hai lần ở kia, và ba lần ngay chỗ này. Và nếu tôi tiếp tục tìm trong toàn bộ tài liệu, tôi sẽ thấy nó cũng được nhắc tới ở phía dưới trong Mục 10, Phân tích An ninh mạng (Cybersecurity Analysis).

**[00:42]** Nó được nhắc đến trong tiêu đề, rồi một lần nữa ngay trong đoạn văn thực tế ở đó. Bây giờ, tôi muốn thử tìm kiếm thuật ngữ này, sự cố 2023 Q4011 này. Và chúng ta hãy xem chuyện gì sẽ xảy ra. Nói cách khác, semantic search thực sự trả về cho chúng ta những kết quả tìm kiếm nào? Quay lại notebook của mình, tôi sẽ cập nhật truy vấn của người dùng ngay tại đây thành: chuyện gì đã xảy ra với sự cố 2023. Sau đó tôi sẽ chạy lại toàn bộ các cell và xem kết quả thu được. Được rồi, hãy nhìn vào đây. Kết quả hơi bất ngờ một chút. Chúng ta nhận được mục 10, điều này rất tốt. Đó chắc chắn là kết quả chúng ta muốn thấy đầu tiên trong danh sách, vì mục 10 nói hoàn toàn về sự cố này. Nhưng điều rất bất ngờ là kết quả tiếp theo lại là mục 3, phân tích tài chính. Nếu bạn mở mục 3 ngay tại đây, bạn sẽ thấy không hề có bất kỳ chỗ nào trong mục 3 nhắc đến sự cố đó cả. Vậy là chúng ta đang nhận được kết quả từ semantic search hơi bất ngờ một chút. Thứ chúng ta thực sự muốn nhận lại là mục 10 rồi đến mục 2,

**[01:45]** nhưng thứ chúng ta nhận được lại là mục 10 và đáng tiếc là sau đó đến mục 3. Và mục 3 có vẻ hoàn toàn không liên quan khi điều tra sự cố này. Vì vậy, dù kỹ thuật semantic search chúng ta xây dựng thực sự tuyệt vời và sẽ hoạt động tốt trong phần lớn trường hợp, vẫn có những trường hợp biên (corner case) mà nó không hoạt động đúng như kỳ vọng. Vậy hãy xem một kỹ thuật chúng ta có thể dùng để cải thiện kết quả tìm kiếm và hy vọng thu được kết quả mong muốn là Mục 10 rồi đến Mục 2. Được rồi, đây là chiến lược tổng thể mà chúng ta sẽ áp dụng. Bất cứ khi nào người dùng đặt câu hỏi, chúng ta sẽ đưa câu hỏi đó vào nhánh semantic search — tức là tạo các embeddings và dùng vector database. Nhưng song song, cùng lúc đó, chúng ta cũng sẽ triển khai một hệ thống lexical search riêng biệt. Lexical search giống tìm kiếm văn bản truyền thống hơn, nơi chúng ta tách câu hỏi của người dùng thành từng từ riêng lẻ rồi cố gắng tìm các đoạn văn bản (chunk) có chứa những từ đó. Sau khi chạy quá trình tìm kiếm ở cả hai hệ thống khác nhau, chúng ta sẽ có hai

**[02:49]** tập kết quả và sau đó chúng ta sẽ hợp nhất chúng lại với nhau. Hy vọng ở đây là chúng ta sẽ đạt được sự cân bằng tốt hơn trong kết quả tìm kiếm, khi cả khía cạnh ngữ nghĩa lẫn khía cạnh tìm kiếm văn bản thuần túy đều được đưa vào cùng một tập kết quả. Nhờ vậy, cuối cùng chúng ta sẽ nhận được kết quả trông giống như thế này ở đây. Bây giờ để triển khai lexical search này, có vô số phương pháp thực hiện tìm kiếm văn bản, nhưng một phương pháp rất phổ biến mà bạn sẽ thường thấy được dùng trong các pipeline RAG giống như pipeline chúng ta đang xây dựng hiện tại là một kỹ thuật gọi là BM25. Đây là viết tắt của Best Match 25. Trong phần còn lại của video này, tôi sẽ cung cấp cho bạn cái nhìn tổng quan ở mức cao về cách thuật toán này hoạt động, và tôi sẽ xem qua một notebook thực sự triển khai BM25, nhờ đó chúng ta có thể thử nghiệm trực tiếp và xem mình nhận được loại kết quả tìm kiếm nào. Vậy đây là ý tưởng chung đằng sau thuật toán BM25. Một lần nữa, tôi sẽ trình bày tổng quan ở mức cao và lược bỏ vài bước nhỏ để đơn giản hóa và giúp dễ hiểu hơn. Mọi thứ sẽ bắt đầu bằng việc chúng ta nhận được truy vấn của người dùng. Hãy tưởng tượng trong trường hợp này,

**[03:53]** họ nhập vào một chuỗi tìm kiếm như thế này ngay đây: chỉ là "A", tức từ A, rồi đến incident 2023Q4011. Ở bước một, chúng ta sẽ tokenize truy vấn của người dùng. Điều đó nghĩa là chúng ta sẽ tách nó thành các phần riêng lẻ. Có nhiều cách khác nhau để tokenize truy vấn của người dùng, nhưng hiện tại chúng ta sẽ dùng một phương pháp rất đơn giản: chỉ loại bỏ dấu câu và tách các thuật ngữ dựa trên khoảng trắng. Vậy trong trường hợp này, tôi sẽ thu được các thuật ngữ truy vấn riêng biệt là A và incident 2023. Tiếp theo, chúng ta sẽ xem mỗi thuật ngữ tìm kiếm khác nhau này xuất hiện thường xuyên ra sao trên toàn bộ các tài liệu, hay trong trường hợp của chúng ta thực chất là các text chunk. Hãy tưởng tượng chúng ta chỉ có hai text chunk trong kịch bản này. Chúng ta sẽ kiểm tra xem từ A và từ incident, vân vân, xuất hiện bao nhiêu lần trong từng chunk này. Và có vẻ như chunk đầu tiên ngay đây có một chữ A ở chỗ này, một chữ A ở chỗ kia, còn chunk thứ hai thì có A, A, A.

**[04:49]** Vậy tổng cộng, tôi đếm lại tất cả thì có năm từ A. Sau đó, tôi sẽ xem tần suất xuất hiện của cụm incident 2023 là bao nhiêu. Có vẻ chỉ có một lần ngay tại đây, nên tần suất thu được là một. Tiếp theo, chúng ta sẽ gán mức độ quan trọng tương đối cho từng từ dựa trên tần suất sử dụng của nó. Với từ A, nó xuất hiện tới năm lần. Và vì được dùng khá thường xuyên, chúng ta sẽ xem từ này không quá quan trọng bởi nó xuất hiện tràn lan khắp các tài liệu khác nhau — hay trong trường hợp của chúng ta là các đoạn văn bản (text chunk). Ngược lại, incident 2023 lại xuất hiện rất ít, đồng nghĩa với việc nhiều khả năng nó có giá trị tìm kiếm cao hơn.

**[05:30]** Cuối cùng, ở bước sau cùng, chúng ta sẽ tìm text chunk sử dụng các thuật ngữ có trọng số cao thường xuyên hơn. Trong trường hợp này, text chunk đầu tiên ở đây chỉ có hai từ "A", trong khi chunk thứ hai có tới ba từ "A", nhưng từ "A" không quá quan trọng vì nó xuất hiện khá dày đặc ở hầu hết các chunk khác nhau. Tuy nhiên, TextChunk 1 lại sử dụng "Incident 2023" một lần, và đó là một thuật ngữ có trọng số cao. Đó là một thuật ngữ thực sự quan trọng. Vì vậy trong trường hợp này, chúng ta có thể nói đây nhiều khả năng là text chunk tốt nhất và chúng ta muốn trả về nó như một kết quả tìm kiếm hàng đầu. Một lần nữa, để thấy toàn bộ cơ chế này hoạt động thực tế ra sao, hãy cùng xem nhanh một Jupyter Notebook. Quay lại trình soạn thảo, mình sẽ mở một notebook mới. File này có tên là 004_BM25. Tương tự, ở phía trên cùng, mình đã có sẵn một số đoạn mã liên quan đến việc chia chunk theo từng phần (section).

**[06:19]** Tiếp theo, mình có một phần triển khai cơ bản của BM25 dưới dạng class tên là BM25Index. Mình sẽ thu gọn cell đó lại và nhớ chạy nó nhé. Mình sẽ đọc nội dung của file báo cáo. Sau đó, chúng ta sẽ đi qua ba bước riêng biệt ở đây. Đầu tiên, chúng ta sẽ chia văn bản thành các chunk theo từng phần (section). Tiếp theo, chúng ta sẽ tạo một store BM25Index và thêm từng text chunk vào đó. Cuối cùng, chúng ta sẽ thử tìm kiếm trên store này. Một lần nữa, kỳ vọng ở đây là chúng ta sẽ nhận được những kết quả tìm kiếm gần giống với phần này hơn. Có thể không giống hệt hoàn toàn, nhưng mình chắc chắn muốn thấy các phần có sử dụng "Incident 2023" xuất hiện trước bất kỳ kết quả nào không hề chứa cụm từ tìm kiếm đó.

**[07:01]** Hãy xem kết quả ra sao nhé. Được rồi, hãy xử lý bước một: chúng ta cần chia nhỏ văn bản theo từng phần. Phần này chúng ta đã làm qua vài lần rồi. Tôi sẽ gán `chunks` bằng kết quả hàm chia theo phần với đầu vào `text`. Tiếp theo, tôi sẽ tạo một `store`, rồi lặp qua toàn bộ các chunk và thêm chúng vào `store` dưới dạng các tài liệu. Với mỗi `chunk` trong `chunks`, tôi gọi `store add document` và truyền vào một dictionary có `content` là `chunk`. Tôi sẽ chạy đoạn mã đó. Và cuối cùng, tôi sẽ tìm kiếm trên `store` bằng `store search`, sử dụng đúng cụm truy vấn đã dùng ở notebook trước nhưng chưa cho kết quả tốt. Tôi sẽ truy vấn "what happened with incident 2023 Q4011" và yêu cầu lấy ba kết quả tìm kiếm đầu tiên.

**[07:57]** Sau đó, tôi sẽ in các kết quả ra thật gọn gàng để chúng ta dễ đọc và phân tích. Tôi sẽ lặp với `doc`, `distance` trong `results`, rồi in ra `distance`, xuống dòng, tiếp đến là `content` của `doc`. Một lần nữa, tôi chỉ in ra 200 dòng đầu tiên, kèm thêm một dòng mới, vài dấu phân cách và một dòng mới nữa. Tôi sẽ chạy đoạn mã này để xem chúng ta thu được gì. Tuyệt vời, đây là một kết quả tìm kiếm tốt hơn rất nhiều so với trước đây. Giờ tôi đã thấy phần kỹ thuật phần mềm (software engineering) lên đầu, tiếp theo là an ninh mạng (cybersecurity) và bên dưới là phương pháp luận (methodology). Như vậy, hệ thống đã thực sự ưu tiên các phần có sử dụng từ khóa tìm kiếm quan trọng nhất trong câu truy vấn của tôi, đó là incident 2023. Bạn cũng sẽ nhận thấy các từ còn lại như "what happened with" không được đặt nặng mức độ quan trọng bằng. Những từ đó không quá quan trọng và có thể xuất hiện nhiều lần trong báo cáo gốc, nên tôi sẽ không đánh trọng số cao cho chúng trong kết quả đầu ra. Ngược lại, incident 2023 là một cụm từ rất hiếm gặp trong báo cáo, nên chắc chắn nó phải có trọng số cao hơn hẳn.

**[08:59]** Và chúng ta có thể thấy điều đó được thể hiện rất rõ ràng trong kết quả tìm kiếm. Được rồi, vậy là đến thời điểm này, chúng ta đã có hai hệ thống tìm kiếm riêng biệt. Chúng ta đã dựng xong semantic search, và cũng đã có hệ thống tìm kiếm mang tính lexical, kiểu tìm kiếm văn bản truyền thống hơn một chút. Và bạn có thể nhận thấy trong phần triển khai của hai store này, ngay ở cell phía trên đây, mình đã thiết kế chúng với một API khá tương đồng. Cả hai đều có hàm add document và đều có hàm search ở phía dưới này nữa. Vậy nên, giờ đây khi đã có hai hệ thống tìm kiếm riêng biệt — một hệ thống triển khai semantic search và một hệ thống triển khai lexical search — chúng ta sẽ quay lại ở video tiếp theo để gộp hai hệ thống tìm kiếm này lại với nhau.

**[09:42]** Mỗi khi người dùng gửi một truy vấn, chúng ta sẽ chuyển nó tới cả hai hệ thống tìm kiếm khác nhau này. Sau đó, chúng ta thu về hai tập kết quả từ cả hai bên rồi gộp chúng lại với nhau. Hy vọng rằng nhờ vậy, chúng ta sẽ tận dụng được tất cả những ưu điểm tốt nhất của semantic search song song với các kết quả kiểu cổ điển của lexical search.
