# 7.6 — Tìm kiếm từ vựng BM25

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 7:** RAG và Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287767
- **Bản tiếng Anh gốc:** [`06-bm25-lexical-search.en.md`](./06-bm25-lexical-search.en.md)

---

Khi xây dựng các pipeline RAG, bạn sẽ nhanh chóng nhận ra rằng chỉ riêng semantic search (tìm kiếm ngữ nghĩa) không phải lúc nào cũng trả về kết quả tốt nhất. Đôi khi bạn cần khớp chính xác từng thuật ngữ — điều mà semantic search có thể bỏ sót. Giải pháp là kết hợp semantic search với lexical search (tìm kiếm từ vựng) bằng một kỹ thuật gọi là BM25.

## Vấn đề khi chỉ dùng Semantic Search

Giả sử bạn đang tìm kiếm một mã sự cố cụ thể như "INC-2023-Q4-011" trong một tài liệu. Dù semantic search rất giỏi trong việc hiểu ngữ cảnh và ý nghĩa, nó có thể trả về những phần có liên quan về mặt ngữ nghĩa nhưng thực tế lại không chứa chính xác thuật ngữ bạn đang tìm.

Trong ví dụ trên, semantic search đã trả về phần an ninh mạng (phần này có chứa mã sự cố) nhưng đồng thời cũng trả về một phần phân tích tài chính vốn hoàn toàn không đề cập đến sự cố đó. Điều này xảy ra vì semantic search tập trung vào sự tương đồng về mặt khái niệm thay vì khớp chính xác thuật ngữ.

## Chiến lược Hybrid Search (Tìm kiếm kết hợp)

Giải pháp là chạy song song cả semantic search và lexical search, sau đó hợp nhất kết quả. Cách này mang lại cho bạn ưu điểm của cả hai phương pháp:

- Semantic search tìm nội dung liên quan về mặt khái niệm bằng cách sử dụng embeddings

- Lexical search tìm các kết quả khớp chính xác thuật ngữ bằng tìm kiếm văn bản truyền thống

- Kết quả hợp nhất kết hợp cả hai hướng tiếp cận để đạt độ chính xác cao hơn

## Cách BM25 hoạt động

BM25 (Best Match 25) là một thuật toán phổ biến cho lexical search trong các hệ thống RAG. Dưới đây là cách thuật toán này xử lý một truy vấn tìm kiếm:

Bước 1: Tokenize truy vấn
Tách câu hỏi của người dùng thành từng thuật ngữ riêng lẻ. Ví dụ, "a INC-2023-Q4-011" trở thành ["a", "INC-2023-Q4-011"].

Bước 2: Đếm tần suất thuật ngữ (term frequency)
Kiểm tra xem mỗi thuật ngữ xuất hiện bao nhiêu lần trên toàn bộ tài liệu của bạn. Những từ phổ biến như "a" có thể xuất hiện 5 lần, trong khi các thuật ngữ đặc thù như "INC-2023-Q4-011" có thể chỉ xuất hiện một lần.

Bước 3: Đánh trọng số thuật ngữ theo mức độ quan trọng
Các thuật ngữ xuất hiện ít thường xuyên hơn sẽ nhận được điểm quan trọng cao hơn. Từ "a" có mức độ quan trọng thấp vì nó phổ biến, còn "INC-2023-Q4-011" có mức độ quan trọng cao vì nó hiếm gặp.

Bước 4: Tìm các kết quả khớp tốt nhất
Trả về những tài liệu chứa nhiều lần xuất hiện của các thuật ngữ có trọng số cao hơn.

## Triển khai tìm kiếm BM25

Dưới đây là cách thiết lập một hệ thống tìm kiếm BM25 cơ bản:

```
# 1. Chunk your text by sections
chunks = chunk_by_section(text)

# 2. Create a BM25 store and add documents
store = BM25Index()
for chunk in chunks:
store.add_document({"content": chunk})

# 3. Search the store
results = store.search("What happened with INC-2023-Q4-011?", 3)

# Print results
for doc, distance in results:
print(distance, "\n", doc["content"][:200], "\n----\n")
```

Khi chạy tìm kiếm này, bạn sẽ nhận được kết quả tốt hơn nhiều so với việc chỉ dùng semantic search. Thuật toán BM25 ưu tiên các phần thực sự chứa các thuật ngữ tìm kiếm cụ thể của bạn, đặc biệt là những thuật ngữ hiếm như mã sự cố.

Hãy để ý cách kết quả giờ đây ưu tiên đúng phần Kỹ thuật Phần mềm (Software Engineering) và phần An ninh mạng (Cybersecurity) — cả hai phần này đều thực sự chứa mã sự cố bạn đang tìm.

## Vì sao cách này hiệu quả hơn

BM25 vượt trội trong việc tìm các kết quả khớp chính xác vì nó:

- Gán trọng số cao hơn cho các thuật ngữ hiếm, mang tính đặc thù

- Bỏ qua các từ phổ biến không đóng góp giá trị tìm kiếm

- Tập trung vào tần suất thuật ngữ thay vì ý nghĩa ngữ nghĩa

- Hoạt động đặc biệt hiệu quả với thuật ngữ kỹ thuật, mã định danh (ID) và các cụm từ cụ thể

Điểm mấu chốt là cả hai phương pháp tìm kiếm đều có thế mạnh bổ trợ cho nhau. Semantic search hiểu được ngữ cảnh và ý nghĩa, trong khi lexical search đảm bảo bạn không bỏ lỡ các kết quả khớp chính xác thuật ngữ. Bằng cách kết hợp chúng, bạn tạo ra một hệ thống tìm kiếm mạnh mẽ hơn, xử lý hiệu quả cả truy vấn theo khái niệm lẫn tra cứu cụ thể.

Ở bước tiếp theo, bạn sẽ học cách hợp nhất kết quả từ cả hai hệ thống tìm kiếm để tạo ra trải nghiệm hybrid search thống nhất.

#### Tải xuống

- [004_bm25.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287767) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã ghép nối xong phiên bản đầu tiên của pipeline RAG. Hiện tại mọi thứ trông khá ổn, nhưng bạn sẽ rất nhanh nhận ra rằng có lẽ chúng ta chưa có được kết quả tìm kiếm tốt nhất. Để tôi cho bạn xem một ví dụ. Nếu bạn mở file report.md và cuộn xuống một chút tới phần kỹ thuật phần mềm (software engineering), nó nằm ngay đây. Bạn sẽ thấy có đoạn đề cập đến INC — viết tắt của Incident (sự cố) — 2023 Q4-011. Và có vẻ cụm từ tìm kiếm đó xuất hiện ba lần trong đoạn văn này: một lần ở đây, hai lần ở kia, và ba lần ngay chỗ này. Và nếu tôi tiếp tục tìm trong toàn bộ tài liệu, tôi sẽ thấy nó cũng được nhắc tới ở phía dưới trong Mục 10, Phân tích An ninh mạng (Cybersecurity Analysis).

**[00:42]** Nó được nhắc đến trong tiêu đề, rồi một lần nữa ngay trong đoạn văn thực tế ở đó. Bây giờ, tôi muốn thử tìm kiếm thuật ngữ này, sự cố 2023 Q4011 này. Và chúng ta hãy xem chuyện gì sẽ xảy ra. Nói cách khác, semantic search thực sự trả về cho chúng ta những kết quả tìm kiếm nào? Quay lại notebook của mình, tôi sẽ cập nhật truy vấn của người dùng ngay tại đây thành: chuyện gì đã xảy ra với sự cố 2023. Sau đó tôi sẽ chạy lại toàn bộ các cell và xem kết quả thu được. Được rồi, hãy nhìn vào đây. Kết quả hơi bất ngờ một chút. Chúng ta nhận được mục 10, điều này rất tốt. Đó chắc chắn là kết quả chúng ta muốn thấy đầu tiên trong danh sách, vì mục 10 nói hoàn toàn về sự cố này. Nhưng điều rất bất ngờ là kết quả tiếp theo lại là mục 3, phân tích tài chính. Nếu bạn mở mục 3 ngay tại đây, bạn sẽ thấy không hề có bất kỳ chỗ nào trong mục 3 nhắc đến sự cố đó cả. Vậy là chúng ta đang nhận được kết quả từ semantic search hơi bất ngờ một chút. Thứ chúng ta thực sự muốn nhận lại là mục 10 rồi đến mục 2,

**[01:45]** nhưng thứ chúng ta nhận được lại là mục 10 và đáng tiếc là sau đó đến mục 3. Và mục 3 có vẻ hoàn toàn không liên quan khi điều tra sự cố này. Vì vậy, dù kỹ thuật semantic search chúng ta xây dựng thực sự tuyệt vời và sẽ hoạt động tốt trong phần lớn trường hợp, vẫn có những trường hợp biên (corner case) mà nó không hoạt động đúng như kỳ vọng. Vậy hãy xem một kỹ thuật chúng ta có thể dùng để cải thiện kết quả tìm kiếm và hy vọng thu được kết quả mong muốn là Mục 10 rồi đến Mục 2. Được rồi, đây là chiến lược tổng thể mà chúng ta sẽ áp dụng. Bất cứ khi nào người dùng đặt câu hỏi, chúng ta sẽ đưa câu hỏi đó vào nhánh semantic search — tức là tạo các embeddings và dùng vector database. Nhưng song song, cùng lúc đó, chúng ta cũng sẽ triển khai một hệ thống lexical search riêng biệt. Lexical search giống tìm kiếm văn bản truyền thống hơn, nơi chúng ta tách câu hỏi của người dùng thành từng từ riêng lẻ rồi cố gắng tìm các đoạn văn bản (chunk) có chứa những từ đó. Sau khi chạy quá trình tìm kiếm ở cả hai hệ thống khác nhau, chúng ta sẽ có hai

**[02:49]** tập kết quả và sau đó chúng ta sẽ hợp nhất chúng lại với nhau. Hy vọng ở đây là chúng ta sẽ đạt được sự cân bằng tốt hơn trong kết quả tìm kiếm, khi cả khía cạnh ngữ nghĩa lẫn khía cạnh tìm kiếm văn bản thuần túy đều được đưa vào cùng một tập kết quả. Nhờ vậy, cuối cùng chúng ta sẽ nhận được kết quả trông giống như thế này ở đây. Bây giờ để triển khai lexical search này, có vô số phương pháp thực hiện tìm kiếm văn bản, nhưng một phương pháp rất phổ biến mà bạn sẽ thường thấy được dùng trong các pipeline RAG giống như pipeline chúng ta đang xây dựng hiện tại là một kỹ thuật gọi là BM25. Đây là viết tắt của Best Match 25. Trong phần còn lại của video này, tôi sẽ cung cấp cho bạn cái nhìn tổng quan ở mức cao về cách thuật toán này hoạt động, và tôi sẽ xem qua một notebook thực sự triển khai BM25, nhờ đó chúng ta có thể thử nghiệm trực tiếp và xem mình nhận được loại kết quả tìm kiếm nào. Vậy đây là ý tưởng chung đằng sau thuật toán BM25. Một lần nữa, tôi sẽ trình bày tổng quan ở mức cao và lược bỏ vài bước nhỏ để đơn giản hóa và giúp dễ hiểu hơn. Mọi thứ sẽ bắt đầu bằng việc chúng ta nhận được truy vấn của người dùng. Hãy tưởng tượng trong trường hợp này,

**[03:53]** họ nhập vào một chuỗi tìm kiếm như thế này ngay đây: chỉ là "A", tức từ A, rồi đến incident 2023Q4011. Ở bước một, chúng ta sẽ tokenize truy vấn của người dùng. Điều đó nghĩa là chúng ta sẽ tách nó thành các phần riêng lẻ. Có nhiều cách khác nhau để tokenize truy vấn của người dùng, nhưng hiện tại chúng ta sẽ dùng một phương pháp rất đơn giản: chỉ loại bỏ dấu câu và tách các thuật ngữ dựa trên khoảng trắng. Vậy trong trường hợp này, tôi sẽ thu được các thuật ngữ truy vấn riêng biệt là A và incident 2023. Tiếp theo, chúng ta sẽ xem mỗi thuật ngữ tìm kiếm khác nhau này xuất hiện thường xuyên ra sao trên toàn bộ các tài liệu, hay trong trường hợp của chúng ta thực chất là các text chunk. Hãy tưởng tượng chúng ta chỉ có hai text chunk trong kịch bản này. Chúng ta sẽ kiểm tra xem từ A và từ incident, vân vân, xuất hiện bao nhiêu lần trong từng chunk này. Và có vẻ như chunk đầu tiên ngay đây có một chữ A ở chỗ này, một chữ A ở chỗ kia, còn chunk thứ hai thì có A, A, A.

**[04:49]** Vậy tổng cộng, tôi đếm lại tất cả thì có năm từ A. Sau đó, tôi sẽ xem tần suất xuất hiện của cụm incident 2023 là bao nhiêu. Có vẻ chỉ có một lần ngay tại đây, nên tần suất thu được là một. Tiếp theo, chúng ta sẽ gán mức độ quan trọng tương đối cho từng từ dựa trên tần suất sử dụng của nó. Với từ A, nó xuất hiện tới năm lần. Và vì được dùng khá thường xuyên, chúng ta sẽ xem từ này không quá quan trọng bởi nó xuất hiện tràn lan khắp các tài liệu khác nhau — hay trong trường hợp của chúng ta là các đoạn văn bản (text chunk). Ngược lại, incident 2023 lại xuất hiện rất ít, đồng nghĩa với việc nhiều khả năng nó có giá trị tìm kiếm cao hơn.

**[05:30]** Cuối cùng, ở bước sau cùng, chúng ta sẽ tìm đoạn văn bản sử dụng các từ có trọng số cao nhiều hơn. Trong trường hợp này, đoạn văn bản đầu tiên ngay đây chỉ có hai từ A, trong khi đoạn thứ hai có ba từ A, nhưng từ A không quá quan trọng vì nó xuất hiện khá dày đặc ở khắp các đoạn khác nhau. Tuy nhiên, Đoạn văn bản 1 có sử dụng Incident 2023 một lần, và đó là từ có trọng số cao — một cụm từ thực sự quan trọng. Vì vậy, trong trường hợp này, chúng ta có thể đánh giá đây nhiều khả năng là đoạn văn bản phù hợp nhất và muốn trả về nó làm kết quả tìm kiếm hàng đầu. Bây giờ, để xem toàn bộ cơ chế này hoạt động thực tế ra sao, hãy cùng xem qua một Jupyter Notebook nhanh nhé. Quay lại trình soạn thảo, tôi sẽ mở một notebook mới có tên là `004_BM25`. Một lần nữa, ở phần đầu file, tôi đã chuẩn bị sẵn một số đoạn mã liên quan đến việc chia nhỏ văn bản theo từng phần.

**[06:19]** Tiếp theo, tôi có một phần triển khai cơ bản của BM25 dưới dạng class tên là `BM25index`. Tôi sẽ thu gọn cell đó lại và nhớ chạy nó. Tôi sẽ đọc nội dung từ file báo cáo của chúng ta, rồi đi qua ba bước riêng biệt sau đây: đầu tiên là chia nhỏ văn bản theo từng phần; sau đó tạo một BM25 index store và thêm từng đoạn văn bản vào đó; cuối cùng là thử tìm kiếm trên store này. Một lần nữa, kỳ vọng của chúng ta ở đây là nhận được các kết quả tìm kiếm gần giống với thế này hơn. Có thể không chính xác tuyệt đối như các kết quả mẫu này, nhưng chắc chắn tôi muốn thấy những phần có nhắc đến Incident 2023 xuất hiện trước bất kỳ kết quả nào không hề chứa từ khóa tìm kiếm đó.

**[07:01]** Hãy xem kết quả ra sao nhé. Được rồi, hãy xử lý bước một: chúng ta cần chia nhỏ văn bản theo từng phần. Phần này chúng ta đã làm qua vài lần rồi. Tôi sẽ gán `chunks` bằng kết quả hàm chia theo phần với đầu vào `text`. Tiếp theo, tôi sẽ tạo một `store`, rồi lặp qua toàn bộ các chunk và thêm chúng vào `store` dưới dạng các tài liệu. Với mỗi `chunk` trong `chunks`, tôi gọi `store add document` và truyền vào một dictionary có `content` là `chunk`. Tôi sẽ chạy đoạn mã đó. Và cuối cùng, tôi sẽ tìm kiếm trên `store` bằng `store search`, sử dụng đúng cụm truy vấn đã dùng ở notebook trước nhưng chưa cho kết quả tốt. Tôi sẽ truy vấn "what happened with incident 2023 Q4011" và yêu cầu lấy ba kết quả tìm kiếm đầu tiên.

**[07:57]** Sau đó, tôi sẽ in các kết quả ra thật gọn gàng để chúng ta dễ đọc và phân tích. Tôi sẽ lặp với `doc`, `distance` trong `results`, rồi in ra `distance`, xuống dòng, tiếp đến là `content` của `doc`. Một lần nữa, tôi chỉ in ra 200 dòng đầu tiên, kèm thêm một dòng mới, vài dấu phân cách và một dòng mới nữa. Tôi sẽ chạy đoạn mã này để xem chúng ta thu được gì. Tuyệt vời, đây là một kết quả tìm kiếm tốt hơn rất nhiều so với trước đây. Giờ tôi đã thấy phần kỹ thuật phần mềm (software engineering) lên đầu, tiếp theo là an ninh mạng (cybersecurity) và bên dưới là phương pháp luận (methodology). Như vậy, hệ thống đã thực sự ưu tiên các phần có sử dụng từ khóa tìm kiếm quan trọng nhất trong câu truy vấn của tôi, đó là incident 2023. Bạn cũng sẽ nhận thấy các từ còn lại như "what happened with" không được đặt nặng mức độ quan trọng bằng. Những từ đó không quá quan trọng và có thể xuất hiện nhiều lần trong báo cáo gốc, nên tôi sẽ không đánh trọng số cao cho chúng trong kết quả đầu ra. Ngược lại, incident 2023 là một cụm từ rất hiếm gặp trong báo cáo, nên chắc chắn nó phải có trọng số cao hơn hẳn.

**[08:59]** Và chúng ta có thể thấy điều đó được thể hiện rất rõ ràng qua các kết quả tìm kiếm. Được rồi, vậy tính đến thời điểm này, chúng ta đã có hai hệ thống tìm kiếm riêng biệt: một hệ thống semantic search (tìm kiếm ngữ nghĩa) đã dựng sẵn, và một hệ thống tìm kiếm từ vựng (lexical search) mang tính cổ điển hơn một chút. Bạn có thể nhận thấy trong phần triển khai hai store này, ngay ở cell phía trên đây, tôi đã thiết kế chúng với một API khá tương đồng nhau. Cả hai đều có hàm thêm tài liệu và đều có hàm tìm kiếm ở phía dưới. Giờ khi đã có hai hệ thống tìm kiếm tách biệt — một triển khai semantic search và một triển khai lexical search — chúng ta sẽ quay lại trong video tiếp theo để kết hợp hai hệ thống tìm kiếm này lại với nhau.

**[09:42]** Mỗi khi người dùng gửi một truy vấn, chúng ta sẽ chuyển nó tới cả hai hệ thống tìm kiếm khác nhau này. Sau đó, chúng ta thu về hai tập kết quả từ cả hai bên rồi gộp chúng lại với nhau. Hy vọng rằng nhờ vậy, chúng ta sẽ tận dụng được tất cả những ưu điểm tốt nhất của semantic search song song với các kết quả kiểu cổ điển của lexical search.
