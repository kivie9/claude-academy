# 6.6 — Tìm kiếm từ vựng BM25

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776
- **Bản tiếng Anh gốc:** [`06-bm25-lexical-search.en.md`](./06-bm25-lexical-search.en.md)

---

Khi xây dựng một RAG pipeline, bạn sẽ nhanh chóng nhận ra rằng chỉ riêng semantic search (tìm kiếm ngữ nghĩa) không phải lúc nào cũng trả về kết quả tốt nhất. Đôi khi bạn cần khớp chính xác từ khóa mà semantic search có thể bỏ sót. Giải pháp là kết hợp semantic search với lexical search (tìm kiếm theo từ khóa) bằng một kỹ thuật gọi là BM25.

## Vấn đề khi chỉ dùng Semantic Search

Giả sử bạn đang tìm một mã sự cố cụ thể như "INC-2023-Q4-011" trong một tài liệu. Dù cụm từ chính xác này xuất hiện nhiều lần trong các phần liên quan, semantic search có thể trả về những phần không liên quan nhưng trông có vẻ tương đồng về mặt ngữ nghĩa mà thực chất lại không chứa thông tin cụ thể bạn cần.

Điều này xảy ra vì semantic search tập trung vào ý nghĩa thay vì khớp văn bản chính xác. Khi bạn cần khớp từ khóa chính xác, bạn cần một cách tiếp cận khác.

## Chiến lược Hybrid Search (Tìm kiếm kết hợp)

Giải pháp là chạy song song cả semantic search và lexical search, sau đó hợp nhất kết quả. Cách này mang lại cho bạn ưu điểm của cả hai phương pháp:

- Semantic search - Tìm nội dung liên quan về mặt khái niệm bằng embeddings

- Lexical search - Tìm các kết quả khớp từ khóa chính xác bằng tìm kiếm văn bản truyền thống

- Kết quả hợp nhất - Kết hợp cả hai cách tiếp cận để cải thiện mức độ liên quan tổng thể

## Cách BM25 hoạt động

BM25 (Best Match 25) là một thuật toán phổ biến cho lexical search trong các RAG pipeline. Dưới đây là cách nó xử lý một truy vấn tìm kiếm:

Thuật toán thực hiện theo các bước chính sau:

- Tokenize truy vấn - Tách câu hỏi của người dùng thành các từ riêng lẻ

- Đếm tần suất từ - Xem mức độ xuất hiện của từng từ trên toàn bộ các tài liệu

- Đánh trọng số theo độ hiếm - Các từ ít xuất hiện hơn sẽ nhận điểm quan trọng cao hơn

- Chấm điểm tài liệu - Tìm các đoạn văn bản chứa nhiều từ có trọng số cao hơn

Điểm mấu chốt là những từ hiếm như "INC-2023-Q4-011" quan trọng hơn nhiều đối với mức độ liên quan của kết quả tìm kiếm so với những từ phổ biến như "a" hay "the".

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

Phần triển khai BM25 duy trì API tương tự như vector store của bạn, với các phương thức `add_document()` và `search()`. Sự nhất quán này giúp bạn dễ dàng sử dụng kết hợp cả hai hệ thống với nhau.

## Kết quả tìm kiếm tốt hơn

Khi bạn chạy cùng một truy vấn qua BM25 — truy vấn từng thất bại nếu chỉ dùng semantic search — bạn sẽ nhận được kết quả tốt hơn nhiều. Thuật toán ưu tiên chính xác các phần chứa đúng mã sự cố, xếp hạng chúng cao hơn những phần có thể liên quan về ngữ nghĩa nhưng không chứa từ khóa cụ thể mà bạn đang tìm.

Kết quả tìm kiếm giờ đây hiển thị đúng phần Software Engineering và phần Cybersecurity thực sự bàn về sự cố này, thay vì trả về nội dung không liên quan như Financial Analysis.

## Các bước tiếp theo

Giờ đây khi bạn đã có cả hệ thống semantic search và lexical search hoạt động độc lập, bước tiếp theo là hợp nhất kết quả của chúng. Cách tiếp cận kết hợp (hybrid) này sẽ mang lại cho bạn khả năng hiểu ngữ nghĩa của embeddings kết hợp với độ chính xác của việc khớp từ khóa, tạo nên trải nghiệm tìm kiếm mạnh mẽ hơn cho RAG pipeline của bạn.

#### Tải xuống

- [004_bm25.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

- [004_bm25_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã hoàn thành phiên bản đầu tiên của RAG pipeline. Mọi thứ hiện tại trông có vẻ ổn, nhưng ta sẽ rất nhanh nhận ra rằng có lẽ mình vẫn chưa thu được kết quả tìm kiếm tốt nhất. Để tôi chỉ cho bạn một ví dụ. Nếu bạn mở file report.md và cuộn xuống một chút tới phần Software Engineering — ngay tại đây — bạn sẽ thấy có nhắc đến INC, viết tắt của incident 2023 Q4 011, và cụm từ tìm kiếm này xuất hiện ba lần trong đoạn văn này. Một lần ở đây, hai lần ở kia, ba lần ở đây. Và nếu tiếp tục tìm xuyên suốt tài liệu, tôi sẽ thấy nó cũng được nhắc tới bên dưới trong mục 10, Cyber Security and Analysis. Nó xuất hiện trong tiêu đề và thêm một lần nữa ngay trong chính đoạn văn đó. Bây giờ tôi muốn thử tìm kiếm cụm từ này, incident 2023 Q4 011, để xem điều gì sẽ xảy ra. Nói cách khác, semantic search sẽ thực sự trả về những kết quả tìm kiếm nào? Quay lại notebook của tôi, tôi sẽ cập nhật truy vấn người dùng ngay đây thành "what happened with incident 2023". Sau đó tôi sẽ

**[01:06]** chạy lại tất cả các cell và xem chúng ta nhận được kết quả gì. Được rồi, hãy nhìn vào đây. Đây là một kết quả hơi bất ngờ một chút. Chúng ta nhận được mục 10, điều này rất tốt. Đó chắc chắn là kết quả ta muốn thấy đầu tiên trong danh sách, vì mục 10 hoàn toàn nói về sự cố này. Nhưng điều rất đáng ngạc nhiên là kết quả tiếp theo lại là mục 3, Financial Analysis. Nếu bạn mở mục 3 ngay tại đây, bạn sẽ nhận thấy không hề có bất kỳ chỗ nào trong mục 3 nhắc đến sự cố đó cả. Vậy là đầu ra từ semantic search của chúng ta ở đây hơi bất ngờ. Thứ chúng ta thực sự muốn nhận lại là mục 10, rồi đến mục 2.

**[01:45]** Nhưng thứ ta nhận được lại là mục 10, và đáng tiếc là tiếp theo lại là mục 3. Mà mục 3 có vẻ hoàn toàn không liên quan khi nói đến việc điều tra sự cố này. Vì vậy, dù kỹ thuật semantic search mà chúng ta xây dựng rất tuyệt vời và sẽ hoạt động tốt trong phần lớn thời gian, vẫn có những trường hợp ngoại lệ mà nó không thực sự hoạt động như mong đợi. Vậy hãy cùng xem một kỹ thuật chúng ta có thể dùng để cải thiện kết quả tìm kiếm và hy vọng thu được kết quả như ý, tức là mục 10 rồi đến mục 2. Được rồi, đây là chiến lược chung mà chúng ta sẽ sử dụng. Mỗi khi người dùng đặt một câu hỏi, ta sẽ đưa câu hỏi đó vào nhánh semantic search, tức là tạo các embedding và sử dụng vector database. Nhưng song song đó, cùng lúc, ta cũng sẽ triển khai một hệ thống lexical search riêng biệt. Lexical search giống với tìm kiếm văn bản truyền thống hơn, nơi chúng ta tách câu hỏi của người dùng thành các từ riêng lẻ, rồi cố gắng tìm những đoạn văn bản có chứa các từ đó.

**[02:44]** Sau khi thực hiện quá trình tìm kiếm ở cả hai hệ thống khác nhau, chúng ta sẽ thu được hai tập kết quả, rồi hợp nhất chúng lại với nhau. Hy vọng ở đây là ta sẽ có được sự cân bằng tốt hơn trong kết quả tìm kiếm, khi cả khía cạnh ngữ nghĩa lẫn khía cạnh tìm kiếm văn bản thuần túy đều được gộp vào trong một tập kết quả. Nhờ vậy, cuối cùng ta hy vọng sẽ có được kết quả trông như thế này ở đây. Để triển khai lexical search, có rất nhiều phương pháp tìm kiếm văn bản khác nhau. Nhưng một phương pháp rất phổ biến mà bạn sẽ thấy được dùng trong các RAG pipeline, giống như pipeline chúng ta đang xây dựng lúc này, là một kỹ thuật gọi là BM25. Đây là viết tắt của Best Match 25. Trong phần còn lại của video này, tôi sẽ giới thiệu tổng quan ở mức cao về cách thuật toán này hoạt động. Và chúng ta cũng sẽ xem qua một notebook thực sự triển khai BM25, để bạn có thể trực tiếp thử nghiệm và xem chúng ta nhận được kiểu kết quả tìm kiếm nào. Đây là ý tưởng chung đằng sau thuật toán BM25. Một lần nữa, tôi sẽ trình bày tổng quan ở mức cao và lược bớt một vài bước nhỏ để đơn giản hóa mọi thứ, giúp

**[03:47]** dễ hiểu hơn. Mọi thứ bắt đầu khi chúng ta nhận được truy vấn của người dùng. Hãy tưởng tượng trong trường hợp này, họ nhập vào một chuỗi tìm kiếm như ngay đây: từ "a", rồi đến "incident 2023 Q4 011". Ở bước một, ta sẽ tokenize truy vấn của người dùng, nghĩa là tách nó thành các phần riêng lẻ. Có nhiều cách khác nhau để tokenize truy vấn của người dùng. Nhưng hiện tại ta sẽ dùng một cách rất đơn giản: chỉ cần loại bỏ dấu câu và tách tất cả các từ dựa trên khoảng trắng. Trong trường hợp này, tôi sẽ thu được các từ khóa tìm kiếm riêng lẻ là "a" và "incident 2023". Tiếp theo, chúng ta sẽ xem từng từ khóa tìm kiếm khác nhau này xuất hiện bao nhiêu lần trên toàn bộ các tài liệu, hay trong trường hợp của chúng ta là các đoạn văn bản. Hãy tưởng tượng chúng ta chỉ có hai đoạn văn bản trong tình huống này. Ta sẽ xem từ "a" và từ "incident..." xuất hiện bao nhiêu lần trong mỗi đoạn. Có vẻ đoạn đầu tiên ngay đây có một từ "a" ở đây, một từ "a" ở đây. Và đoạn thứ hai có hai từ "a". Vậy tổng cộng, tôi sẽ đếm tất cả chúng lại,

**[04:51]** và mình sẽ có năm từ "a". Sau đó, mình sẽ kiểm tra tần suất xuất hiện của "incident 2023". Có vẻ ở đây chỉ có đúng một lần, nên tần suất thu được là một. Tiếp theo, chúng ta sẽ gán mức độ quan trọng tương đối cho từng thuật ngữ dựa trên tần suất sử dụng của nó. Với từ "a", từ này được dùng năm lần. Và vì được dùng khá thường xuyên, chúng ta sẽ coi thuật ngữ này không quá quan trọng bởi vì nó xuất hiện ở khắp mọi nơi trong tất cả các tài liệu — hay trong trường hợp của chúng ta là các text chunk (đoạn văn bản). Ngược lại, "incident 2023" xuất hiện rất ít, điều đó có nghĩa là nhiều khả năng nó sẽ có tầm quan trọng cao hơn trong tìm kiếm. Cuối cùng, ở bước cuối, chúng ta sẽ tìm text chunk sử dụng các thuật ngữ có trọng số cao hơn với tần suất nhiều hơn. Trong trường hợp này, text chunk đầu tiên ở đây chỉ có hai từ "a", trong khi đoạn thứ hai có ba từ "a". Nhưng các từ "a" không quá quan trọng vì chúng xuất hiện khá thường xuyên trên tất cả các chunk khác nhau. Tuy nhiên, text chunk thứ nhất có dùng "incident 2023" một lần, và đó là một thuật ngữ có trọng số cao — một thuật ngữ thực sự quan trọng. Vì vậy,

**[05:55]** trong trường hợp này, chúng ta có thể kết luận rằng đây nhiều khả năng là text chunk tốt nhất, và chúng ta sẽ muốn trả về đoạn này như một kết quả tìm kiếm hàng đầu. Một lần nữa, để thấy toàn bộ quá trình này hoạt động ra sao, hãy cùng xem nhanh qua một Jupyter notebook. Quay lại trình soạn thảo, mình sẽ mở một notebook mới có tên là `004_BM25`. Tương tự như trước, ở phía trên mình đã có sẵn một số đoạn mã liên quan đến việc chia chunk theo mục (section). Tiếp đó, mình có một phần triển khai cơ bản của BM25 dưới dạng class tên là `BM25 index`. Mình sẽ thu gọn cell đó lại và đảm bảo đã chạy nó. Tiếp theo, mình sẽ đọc nội dung của file báo cáo, rồi chúng ta sẽ đi qua ba bước riêng biệt tại đây. Đầu tiên, chúng ta sẽ chia văn bản thành các chunk theo mục. Sau đó, tạo một `BM25 index store` và thêm từng text chunk vào đó. Cuối cùng, chúng ta sẽ thử tìm kiếm trên store này. Một lần nữa, kỳ vọng ở đây là chúng ta sẽ nhận được những kết quả tìm kiếm gần giống với thế này hơn — có thể không giống hệt hoàn toàn, nhưng chắc chắn mình muốn thấy các mục có sử dụng "incident 2023" trước khi thấy bất kỳ kết quả nào không hề chứa từ khóa tìm kiếm đó một

**[07:00]** chút nào. Hãy cùng xem kết quả thế nào nhé. Được rồi, hãy xử lý bước đầu tiên ở đây. Chúng ta cần chia văn bản thành các chunk theo mục. Vì đã làm việc này vài lần trước đó rồi, nên mình sẽ gán `chunks` bằng `chunk by section` với `text`. Tiếp theo, mình sẽ tạo một `store`, rồi lặp qua tất cả các chunk của mình và thêm chúng vào store dưới dạng các tài liệu. Cụ thể là `for chunk in chunks`, gọi `store` với `add document`, truyền vào dictionary chứa `content` là `chunk`. Mình sẽ chạy đoạn này. Và cuối cùng, mình sẽ tìm kiếm trên store đó bằng `store search`, sử dụng chính cụm từ đã dùng ở notebook trước — nơi mà kết quả trả về chưa được tốt lắm. Mình sẽ truy vấn `"what happened with incident 2023 Q 4011"` và yêu cầu lấy ba kết quả tìm kiếm đầu tiên.

**[07:56]** Sau đó, mình sẽ in các kết quả ra thật gọn gàng để dễ quan sát và đánh giá. Mình sẽ viết `for doc distance in results`, rồi in ra `distance`, một dòng mới, và `doc` với `content`. Một lần nữa, mình sẽ chỉ in ra 200 dòng đầu tiên, kèm theo một dòng mới, vài ký tự phân cách rồi thêm một dòng mới nữa. Mình sẽ chạy đoạn mã này và xem kết quả thu được. Rồi, kết quả tìm kiếm này tốt hơn rất nhiều so với trước đây. Bây giờ mình thấy phần `software engineering` (kỹ thuật phần mềm) lên đầu tiên, tiếp theo là `cybersecurity` (an ninh mạng), rồi đến `methodology` (phương pháp luận) ở bên dưới. Như vậy, giờ đây mình thực sự đang ưu tiên các mục sử dụng thuật ngữ tìm kiếm quan trọng nhất trong truy vấn, đó là "incident 2023". Và bạn sẽ nhận thấy rằng mình không còn đặt quá nhiều trọng số vào các từ khác như "what happened with" — những từ đó không quá
