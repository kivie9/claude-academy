# 6.7 — Pipeline RAG đa tìm kiếm

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779
- **Bản tiếng Anh gốc:** [`07-a-multi-search-rag-pipeline.en.md`](./07-a-multi-search-rag-pipeline.en.md)

---

Khi bạn đã có cả tìm kiếm ngữ nghĩa (vector embeddings) và tìm kiếm từ vựng (BM25) hoạt động độc lập, bước tiếp theo là kết hợp chúng thành một pipeline tìm kiếm thống nhất. Cách tiếp cận lai (hybrid) này tận dụng thế mạnh của cả hai phương pháp để trả về kết quả chính xác hơn.

## Xây dựng giao diện thống nhất

Cả hai triển khai tìm kiếm đều chia sẻ API gần như giống hệt nhau — chúng đều có các phương thức `add_document()` và `search()`. Sự nhất quán này giúp việc bọc chúng trong một lớp `Retriever` duy nhất để điều phối giữa hai phương pháp trở nên đơn giản.

Retriever đóng vai trò như một bộ điều phối:

- Tiếp nhận câu hỏi từ người dùng

- Chuyển tiếp câu hỏi đó đến cả VectorIndex và BM25Index

- Thu thập kết quả từ cả hai hệ thống

- Gộp các kết quả bằng một thuật toán xếp hạng

## Reciprocal Rank Fusion

Thách thức nằm ở việc gộp kết quả từ các phương pháp tìm kiếm khác nhau. Mỗi hệ thống trả về kết quả với cơ chế tính điểm riêng, nên bạn không thể đơn giản cộng trực tiếp các điểm số đó lại. Thay vào đó, chúng ta sử dụng một kỹ thuật gọi là Reciprocal Rank Fusion (RRF — hợp nhất thứ hạng nghịch đảo).

Dưới đây là cách RRF hoạt động qua một ví dụ thực tế. Giả sử VectorIndex trả về các kết quả theo thứ tự xếp hạng: Section 2, Section 7, Section 6. Trong khi đó, BM25Index lại trả về: Section 6, Section 2, Section 7.

Để gộp các kết quả này, bạn tạo một bảng tổng hợp thể hiện thứ hạng của từng đoạn văn bản (text chunk) từ cả hai hệ thống:

Công thức RRF tính điểm cho từng tài liệu như sau:

```
RRF_score(d) = Σ(1 / (k + rank_i(d)))
```

Trong đó `k` là một hằng số (thường là 60, dù giá trị 1 cũng hoạt động tốt để cho ra kết quả rõ ràng hơn) và `rank_i(d)` là thứ hạng của tài liệu `d` trong hệ thống xếp hạng thứ i.

Với mỗi đoạn văn bản, bạn tính:

- Section 2: 1.0/(1+1) + 1.0/(1+2) = 0.833

- Section 7: 1.0/(1+2) + 1.0/(1+3) = 0.583

- Section 6: 1.0/(1+3) + 1.0/(1+1) = 0.75

Sau khi sắp xếp theo điểm số, thứ hạng cuối cùng trở thành: Section 2 (hạng nhất), Section 6 (hạng nhì), Section 7 (hạng ba).

## Triển khai

Việc triển khai lớp Retriever khá đơn giản:

```
class Retriever:
    def __init__(self, *indexes):
        self._indexes = list(indexes)

    def add_document(self, document):
        for index in self._indexes:
            index.add_document(document)

    def search(self, query_text, k=1, k_rrf=60):
        # Get results from all indexes
        all_results = []
        for idx, results in enumerate(all_results):
            for rank, (doc, _) in enumerate(results):
                # Track document ranks across systems
                # Apply RRF formula
                # Return merged, sorted results
```

Điểm mấu chốt là thuật toán RRF tạo ra một bảng xếp hạng thống nhất bằng cách xem xét mức độ hiệu quả của từng tài liệu trên tất cả các hệ thống tìm kiếm, thay vì phụ thuộc vào bất kỳ phương pháp tính điểm đơn lẻ nào.

## Kiểm thử phương pháp Hybrid

Khi thử nghiệm với một truy vấn như "what happened with INC-2023-Q4-011?", cách tiếp cận kết hợp mang lại kết quả tốt hơn hẳn so với từng phương pháp riêng lẻ. Thay vì nhận về các kết quả không như mong đợi từ tìm kiếm vector thuần túy, giờ đây bạn sẽ nhận được báo cáo sự cố an ninh mạng phù hợp nhất ở vị trí đầu tiên, tiếp theo là các nội dung kỹ thuật phần mềm liên quan.

## Khả năng mở rộng

Điểm hay của thiết kế này nằm ở tính mô-đun. Vì mỗi chỉ mục tìm kiếm đều triển khai cùng một interface (`add_document()` và `search()`), bạn có thể dễ dàng bổ sung các phương pháp tìm kiếm mới vào hệ thống. Dù đó là một mô hình embedding khác, một công cụ tìm kiếm chuyên biệt theo lĩnh vực hay bất kỳ kỹ thuật truy xuất nào khác, miễn là tuân thủ API đã quy định, nó đều có thể tích hợp mượt mà vào pipeline kết hợp này.

Cách tiếp cận tìm kiếm kết hợp này đánh dấu một bước cải thiện đáng kể về độ chính xác khi truy xuất nhờ kết hợp khả năng hiểu ngữ nghĩa của tìm kiếm vector với khả năng khớp từ khóa chính xác của tìm kiếm từ vựng, tất cả được hợp nhất thông qua thuật toán xếp hạng RRF có cơ sở toán học vững chắc.

#### Tải xuống

- [005_hybrid_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

- [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hiện tại chúng ta đã có phần triển khai cho tìm kiếm ngữ nghĩa và phần triển khai cho tìm kiếm từ vựng. Bây giờ chúng ta cần kết nối hai thành phần này lại với nhau. Hãy để tôi chỉ cho bạn cách thực hiện điều đó. Điều đầu tiên cần chú ý là phần triển khai của cả hai chức năng tìm kiếm này có public API gần như giống hệt nhau. Ở bên trái, chúng ta có lớp vector index với các phương thức như add document và search. Và chúng ta cũng có các phương thức gần như tương tự bên trong BM25 index. Vì vậy, để kết nối hai thành phần này thành một search pipeline duy nhất, chúng ta sẽ bọc chúng bên trong một lớp mới có tên là Retriever. Lớp Retriever này sẽ tiếp nhận câu hỏi của người dùng rồi chuyển tiếp đến các phương thức search của vector index và BM25 index.

**[00:42]** Sau đó, Retriever sẽ nhận kết quả từ cả hai hệ thống và tìm cách gộp các kết quả đó lại với nhau. Thực tế thì thao tác gộp này hơi phức tạp một chút. Vì vậy, tôi muốn đi sâu hơn đôi chút về cách bạn có thể gộp các kết quả trả về từ những phương pháp tìm kiếm khác nhau này. Để kết hợp chúng lại, chúng ta sẽ sử dụng một kỹ thuật gọi là reciprocal rank fusion. Cách dễ nhất để hiểu kỹ thuật này là đi qua một ví dụ cụ thể. Hãy cùng làm ngay bây giờ. Hãy tưởng tượng chúng ta chạy tìm kiếm trên vector index và nhận được kết quả là section 2, 7, rồi 6. Sau đó, chúng ta thực hiện chính xác truy vấn đó trên BM25 và nhận được 6, 2, và 7. Giờ đây chúng ta cần lấy hai danh sách kết quả này và kết hợp chúng lại theo một cách nào đó.

**[01:24]** Để làm vậy, tôi sẽ đưa toàn bộ kết quả tìm kiếm vào chung một bảng như thế này. Giờ tôi đã có các đoạn văn bản 2, 7 và 6, đồng thời ghi lại thứ hạng từ kết quả của vector index và thứ hạng từ kết quả của BM25 index. Và để rõ ràng hơn, khi nói về thứ hạng (rank), ý tôi chỉ là vị trí xuất hiện trong kết quả tìm kiếm. Tức là hạng 1, 2, 3 và hạng 1, 2, 3, tôi chỉ đưa chính xác các con số đó vào bảng bên dưới này. Khi đã có đầy đủ các thứ hạng đó, tôi sẽ áp dụng một công thức. Đây chính là công thức cụ thể, tôi biết trông nó khá đáng sợ, nhưng đừng lo, nó không phức tạp như vẻ ngoài đâu. Cách hoạt động của nó như sau.

**[02:00]** Với mỗi cột thứ hạng mà chúng ta có, chẳng hạn như cột này và cột kia, chúng ta sẽ viết ra một số hạng riêng biệt. Đây là số hạng cho cột thứ nhất, còn đây là số hạng cho cột thứ hai. Ở số hạng đầu tiên, chúng ta sẽ viết là 1 trên cho 1 cộng với bất kỳ con số nào đang nằm ở đó. Vậy ta được 1 trên (1 cộng 1). Và số hạng thứ hai sẽ là 1 trên cho 1 cộng với con số nằm ở vị trí đó, tức là 1 trên (1 cộng 2). Sau khi đã tính được điểm cho từng đoạn văn bản, chúng ta sẽ sắp xếp bảng dựa trên điểm số từ lớn nhất đến nhỏ nhất. Kết quả ta thu được sẽ trông như thế này. Cuối cùng, đoạn văn bản của section 2 sẽ là kết quả tìm kiếm phù hợp nhất.

**[02:40]** Section 6 sẽ đứng thứ hai và section 7 sẽ ít liên quan nhất. Điều này hoàn toàn hợp lý. Chúng ta có thể tự kiểm chứng bằng mắt thường rằng các kết quả này có lý nếu nhìn vào thứ hạng riêng lẻ từ từng phương pháp tìm kiếm. Chẳng hạn, section 2 đạt hạng 1 và hạng 2. Điều đó có nghĩa là nhìn chung nó có xu hướng nằm ở nhóm đầu. Section 6 là 1 và 3, nằm ở khoảng giữa vì có một điểm tốt và một điểm kém. Còn section 7 là 2 và 3, nên có xu hướng tụt xuống nhóm cuối. Vì vậy, chỉ cần quan sát trực quan thôi, tôi nghĩ kết quả này đã rất hợp lý. Được rồi, giờ chúng ta đã hiểu cách kết hợp các kết quả lại với nhau, hãy quay trở lại Jupyter notebook của mình.

**[03:19]** Và chúng ta sẽ xem qua một bản triển khai mẫu cho lớp retriever cùng một bản triển khai mẫu cho việc gộp kết quả. Được rồi, quay lại đây, tôi chuyển sang notebook tiếp theo là 005 hybrid. Một lần nữa, có khá nhiều phần thiết lập ở phía trên. Tôi đã có phần triển khai vector database và phần triển khai BM25. Và bây giờ tôi cũng đã thêm vào phần triển khai cho lớp retriever. Retriever có phương thức add document. Khi bạn gọi add document, nó chỉ đơn giản lấy bất kỳ tài liệu nào bạn truyền vào và chuyển tiếp đến từng chỉ mục khác nhau nằm bên trong retriever. Trong trường hợp của chúng ta, các chỉ mục đó là vector index và BM25 index.

**[04:00]** Ngoài ra, retriever cũng có một hàm search. Nếu bạn truyền vào một đoạn văn bản truy vấn, đoạn truy vấn đó sẽ được chuyển đến từng chỉ mục khác nhau bên trong retriever. Sau đó, chúng ta lấy toàn bộ kết quả trả về và kết hợp chúng lại với nhau. Đây chính là logic gộp dùng để triển khai reciprocal rank fusion. Được rồi, đến lúc chạy thử một chút rồi. Tôi muốn nhắc lại điều đã dẫn chúng ta đi suốt hành trình này, bắt đầu từ phần triển khai vector database trước đó. Ở notebook bên này, chúng ta từng thấy rằng nếu tìm kiếm một câu như what happened with incident 2023, ta nhận về những kết quả không như mong đợi, trong đó section 10 ở vị trí đầu tiên thì khá ổn.

**[04:41]** Và sau đó phần ba lại là kết quả thứ hai. Điều đó thực sự nằm ngoài dự đoán. Chúng ta muốn kết quả thứ hai phải là phần kỹ thuật phần mềm (software engineering). Vì vậy, khi chạy phương pháp kết hợp (hybrid) gom nhiều index khác nhau lại với nhau này, tôi hy vọng trước tiên chúng ta sẽ nhận được phần 10, rồi sau đó là phần về kỹ thuật phần mềm. Tôi nghĩ đó là phần hai. Hãy thử nghiệm điều này ngay trong notebook mới của chúng ta. Tôi sẽ kéo xuống dưới cùng, gán biến results bằng cách gọi hàm search trên retriever với truy vấn "what happened with incident 2023, Q4011", và lấy ba kết quả tìm kiếm đầu tiên. Sau đó một lần nữa, tôi sẽ in tất cả chúng ra như thế này.

**[05:24]** Tôi sẽ in ra điểm số (score), xuống dòng, nội dung của tài liệu với chỉ 200 dòng đầu tiên, rồi thêm một dấu phân cách nhỏ giữa mỗi chunk. Bây giờ tôi sẽ chạy đoạn này. Và giờ đây chúng ta nhận được kết quả tìm kiếm tốt hơn nhiều so với trước đó. Tôi có phần 10, rồi đến phần hai, chính xác là thứ chúng ta mong muốn. Tiếp theo là phần năm, nhưng phần này không quá liên quan ở đây. Như vậy, chúng ta đã có được đầu ra tốt hơn hẳn nhờ kết hợp hai kỹ thuật tìm kiếm khác nhau này lại với nhau. Và điểm hay của cách làm này là chúng ta có thể xây dựng từng index một cách gần như độc lập.

**[06:01]** Chúng là các class tách biệt của riêng mình. Và vì chúng ta đã thiết kế mỗi phần triển khai có cùng một API chính xác với hàm search và hàm add document, nên chúng ta có thể dễ dàng bọc chúng lại vào trong class retriever lớn hơn này. Vì thế, nếu bạn muốn, chúng ta hoàn toàn có thể thêm vào đây một vài search index bổ sung khác, có thể triển khai một cơ chế tìm kiếm hoàn toàn khác biệt. Và miễn là nó có hàm search cùng hàm add document đó, chúng ta có thể rất dễ dàng thêm nó vào, cho nó tạo ra kết quả, rồi gộp các kết quả đó chung với kết quả đến từ các phương pháp tìm kiếm khác nữa. Được rồi, có thể xem đây là một thành công tốt đẹp, nhưng chúng ta vẫn chưa dừng lại ở đây đâu.

**[06:39]** Vẫn còn một số kỹ thuật khác mà chúng ta sẽ cùng tìm hiểu để cải thiện độ chính xác cho RAG pipeline của mình.
