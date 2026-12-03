# 7.7 — RAG pipeline đa chỉ mục

- **Khóa học:** Claude trên Google Cloud · **Chương 7:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289193
- **Bản tiếng Anh gốc:** [`07-a-multi-index-rag-pipeline.en.md`](./07-a-multi-index-rag-pipeline.en.md)

---

Khi bạn đã có cả tìm kiếm ngữ nghĩa (vector embeddings) và tìm kiếm từ vựng (BM25) hoạt động độc lập, bước tiếp theo là kết hợp chúng thành một pipeline tìm kiếm thống nhất. Cách tiếp cận lai (hybrid) này tận dụng thế mạnh của cả hai phương pháp để trả về kết quả chính xác hơn.

## Tạo một giao diện thống nhất

Cả hai cách triển khai tìm kiếm đều dùng chung các API gần như giống hệt nhau - cả hai đều có phương thức `add_document()` và `search()` hoạt động theo cùng một cách. Sự nhất quán này giúp bạn dễ dàng gói chúng vào một class `Retriever` duy nhất.

Retriever đóng vai trò là bộ điều phối chuyển tiếp các truy vấn của người dùng tới cả hai chỉ mục, thu thập kết quả và hợp nhất chúng thành một danh sách được xếp hạng duy nhất.

## Reciprocal Rank Fusion

Thách thức nằm ở việc hợp nhất kết quả từ các phương pháp tìm kiếm khác nhau vốn sử dụng các hệ thống tính điểm khác nhau. Tìm kiếm vector trả về điểm tương đồng cosine (cosine similarity), trong khi BM25 trả về điểm mức độ liên quan - bạn không thể đơn giản cộng gộp trực tiếp các con số này.

Thay vào đó, chúng ta sử dụng một kỹ thuật gọi là Reciprocal Rank Fusion (RRF). Phương pháp này tập trung vào vị trí xếp hạng của các kết quả thay vì điểm số thô của chúng.

Dưới đây là ví dụ minh họa cách hoạt động của kỹ thuật này. Giả sử tìm kiếm vector của bạn trả về các mục 2, 7 và 6 theo đúng thứ tự đó, trong khi BM25 trả về các mục 6, 2 và 7. Để hợp nhất các kết quả này:

Đầu tiên, hãy tạo một bảng thể hiện từng đoạn văn bản (chunk) và thứ hạng của nó từ cả hai phương pháp tìm kiếm:

- Mục 2: Hạng 1 từ vector, hạng 2 từ BM25

- Mục 7: Hạng 2 từ vector, hạng 3 từ BM25

- Mục 6: Hạng 3 từ vector, hạng 1 từ BM25

Sau đó áp dụng công thức RRF để tính điểm kết hợp cho từng chunk:

```
RRF_score(d) = Σ(1 / (k + rank_i(d)))
```

Trong đó `k` là một hằng số (thường là 60, nhưng chúng ta sẽ dùng 1 để kết quả rõ ràng hơn) và `rank_i(d)` là thứ hạng của tài liệu `d` trong kết quả tìm kiếm thứ i.

Với ví dụ của chúng ta:

- Section 2: 1.0/(1+1) + 1.0/(1+2) = 0.833

- Section 7: 1.0/(1+2) + 1.0/(1+3) = 0.583

- Section 6: 1.0/(1+3) + 1.0/(1+1) = 0.75

Thứ hạng cuối cùng trở thành: Mục 2 (0.833), Mục 6 (0.75), Mục 7 (0.583). Điều này rất hợp lý về mặt trực quan - Mục 2 đạt kết quả tốt ở cả hai phương pháp tìm kiếm, Mục 6 có kết quả trái chiều và Mục 7 xếp hạng thấp hơn nhìn chung.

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
        all_results = [index.search(query_text, k) for index in self._indexes]

        # Apply reciprocal rank fusion
        # ... merge logic here ...
```

Logic hợp nhất sẽ theo dõi thứ hạng tài liệu trên tất cả các kết quả tìm kiếm, tính toán điểm RRF và trả về top-k tài liệu được sắp xếp theo điểm kết hợp của chúng.

## Kiểm thử phương pháp Hybrid

Khi kiểm thử với truy vấn "what happened with INC-2023-Q4-011?", phương pháp kết hợp (hybrid) mang lại kết quả tốt hơn nhiều so với chỉ dùng tìm kiếm vector:

Kết quả giờ đây ưu tiên chính xác theo thứ tự:

- Mục 10: Phân tích An ninh mạng (báo cáo sự cố thực tế)

- Mục 2: Kỹ thuật Phần mềm (ngữ cảnh liên quan)

- Mục 5: Diễn biến Pháp lý (ít liên quan hơn nhưng vẫn có mối liên hệ)

## Lợi ích của Kiến trúc Kết hợp (Hybrid)

Thiết kế này mang lại một số lợi thế:

- Thiết kế dạng mô-đun : Mỗi chỉ mục tìm kiếm được triển khai độc lập với cùng một API

- Dễ dàng mở rộng : Bạn có thể thêm các phương pháp tìm kiếm mới bằng cách triển khai cùng interface `search()` và `add_document()`

- Độ chính xác cao hơn : Kết hợp khả năng hiểu ngữ nghĩa với việc khớp từ khóa chính xác

- Hợp nhất linh hoạt : Thuật toán RRF hoạt động bất kể bạn kết hợp bao nhiêu chỉ mục tìm kiếm

API nhất quán đồng nghĩa với việc bạn có thể dễ dàng thêm một chỉ mục tìm kiếm thứ ba - chẳng hạn như một chỉ mục chuyên về nhận diện thực thể có tên (named entity recognition) hoặc xử lý các loại tài liệu cụ thể - và Retriever sẽ tự động kết hợp kết quả của nó vào bảng xếp hạng cuối cùng.

Nền tảng tìm kiếm kết hợp này cung cấp khả năng truy xuất mạnh mẽ hơn đáng kể so với từng phương pháp riêng lẻ, giúp RAG pipeline của bạn đạt hiệu suất cao hơn trên nhiều loại truy vấn đa dạng.

#### Tải xuống

- [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289193) *(tải từ trang bài học)*

- [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289193) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hiện tại chúng ta đã có phần triển khai cho tìm kiếm ngữ nghĩa và phần triển khai cho tìm kiếm từ vựng. Giờ là lúc kết nối chúng lại với nhau. Hãy để tôi chỉ cho bạn cách thực hiện điều đó. Điều đầu tiên cần chú ý là phần triển khai của cả hai chức năng tìm kiếm này có public API gần như giống hệt nhau. Ở bên trái, chúng ta có lớp vector index với các phương thức như add document và search, và trong BM25 index cũng có các phương thức gần như tương tự. Vì vậy, để nối hai thành phần này thành một search pipeline duy nhất, chúng ta sẽ bọc chúng bên trong một lớp mới gọi là retriever. Lớp retriever này sẽ nhận câu hỏi của người dùng rồi chuyển tiếp đến phương thức search của vector index và BM25 index. Sau đó, retriever sẽ nhận kết quả từ cả hai và tìm cách hợp nhất các kết quả đó lại. Thực tế thì thao tác hợp nhất này hơi phức tạp một chút. Vì thế, tôi muốn đi sâu vào chi tiết cách bạn có thể hợp nhất kết quả từ các phương pháp tìm kiếm khác nhau này. Để kết hợp các kết quả lại với nhau, chúng ta sẽ dùng một kỹ thuật gọi là reciprocal rank fusion. Cách dễ nhất để hiểu kỹ thuật này

**[01:05]** là đi qua một ví dụ cụ thể. Hãy cùng làm ngay bây giờ. Giả sử chúng ta chạy một lượt tìm kiếm trên vector index và nhận được kết quả là section 2, 7 rồi đến 6. Sau đó, chúng ta thực hiện đúng lượt tìm kiếm đó trên BM25 và nhận được 6, 2 và 7. Giờ chúng ta cần lấy hai danh sách kết quả này và kết hợp chúng lại theo một cách nào đó. Để làm vậy, tôi sẽ đưa toàn bộ các kết quả tìm kiếm vào chung một bảng như thế này. Lúc này tôi có các đoạn văn bản 2, 7 và 6, và tôi đã ghi lại thứ hạng từ kết quả của vector index cũng như thứ hạng từ kết quả của BM25 index. Nói rõ hơn, khi tôi nhắc đến thứ hạng (rank), ý tôi chỉ là vị trí xuất hiện trong kết quả tìm kiếm. Vậy hạng 1, 2, 3 và hạng 1, 2, 3 — tôi chỉ đơn giản đưa chính xác những con số đó vào bảng bên dưới đây. Khi đã có đầy đủ các thứ hạng đó, tôi sẽ áp dụng một công thức.

**[01:53]** Đây chính là công thức cụ thể, và tôi biết thoạt nhìn nó trông hơi đáng sợ, nhưng đừng lo, nó không phức tạp như vẻ ngoài đâu. Cách hoạt động của nó như sau. Với mỗi cột thứ hạng mà chúng ta có — chẳng hạn như cột này ở đây và cột kia ở đó — chúng ta sẽ viết ra một số hạng riêng. Đây là số hạng cho cột thứ nhất, còn đây là số hạng cho cột thứ hai. Ở số hạng đầu tiên, chúng ta sẽ viết là 1 chia cho 1 cộng với con số ngay tại vị trí đó. Vậy ta được 1 chia cho 1 cộng 1. Rồi số hạng thứ hai sẽ là 1 chia cho 1 cộng với con số ngay tại vị trí đó, tức là 1 chia cho 1 cộng 2. Sau khi tính xong điểm cho từng đoạn văn bản, chúng ta sẽ sắp xếp bảng theo thứ tự điểm từ lớn nhất đến nhỏ nhất. Kết quả cuối cùng sẽ trông như thế này.

**[02:35]** Như vậy chúng ta sẽ có đoạn văn bản của section 2 là kết quả tìm kiếm liên quan nhất. Section 6 đứng thứ hai và section 7 ít liên quan nhất. Điều này khá hợp lý. Chúng ta có thể kiểm chứng bằng mắt thường xem các kết quả này có hợp lý không chỉ bằng cách nhìn vào thứ hạng riêng lẻ từ từng phương pháp tìm kiếm. Chẳng hạn, section 2 đạt hạng 1 và 2. Điều đó có nghĩa là nhìn chung nó có xu hướng nằm ở nhóm đầu. Section 6 là 1 và 3, tức là nằm đâu đó ở khoảng giữa — có một điểm tốt và một điểm chưa tốt. Còn section 7 là 2 và 3, nên nó có xu hướng tụt xuống phía cuối. Vì vậy, khi quan sát trực tiếp, tôi thấy các kết quả này hoàn toàn có lý. Được rồi. Bây giờ khi đã hiểu cách kết hợp các kết quả lại với nhau, hãy quay trở lại Jupyter notebook của chúng ta. Chúng ta sẽ xem qua một bản triển khai mẫu cho lớp retriever và một bản triển khai mẫu cho việc hợp nhất kết quả. Được rồi, quay lại đây, tôi sẽ chuyển sang notebook tiếp theo là 005 hybrid. Một lần nữa, ở phía trên có khá nhiều phần thiết lập sẵn. Tôi đã có phần triển khai vector database, phần triển khai BM25,

**[03:40]** và giờ tôi đã bổ sung thêm phần triển khai cho lớp retriever nữa. Lớp retriever có phương thức add document. Khi bạn gọi add document, nó sẽ lấy bất kỳ tài liệu nào bạn truyền vào rồi chuyển tiếp cho từng chỉ mục khác nhau nằm bên trong retriever. Trong trường hợp của chúng ta, các chỉ mục đó là vector index và BM25 index. Tiếp theo, retriever cũng có hàm search. Nếu bạn truyền một đoạn văn bản truy vấn vào đó, đoạn truy vấn này sẽ được chuyển đến từng chỉ mục nằm bên trong retriever. Sau đó, chúng ta thu thập tất cả kết quả trả về và kết hợp chúng lại với nhau. Đây chính là phần logic hợp nhất thực hiện reciprocal rank fusion. Được rồi, giờ đến lúc chạy thử một chút. Hãy nhớ lại điều đã dẫn chúng ta đi đến toàn bộ giải pháp này ngay từ phần triển khai vector database ban đầu.

**[04:29]** Ở notebook này, chúng ta thấy rằng nếu tìm kiếm một câu như chuyện gì đã xảy ra với sự cố 2023, kết quả trả về hơi bất ngờ: mục 10 đứng đầu — điều này rất ổn — nhưng kết quả thứ hai lại là mục 3. Điều đó thực sự không như mong đợi. Chúng ta muốn kết quả thứ hai phải là phần kỹ thuật phần mềm. Vì vậy, khi chạy phương pháp kết hợp nhiều index khác nhau này, hy vọng là kết quả đầu tiên sẽ là mục 10, rồi tiếp theo là mục nói về kỹ thuật phần mềm — tôi nhớ hình như là mục 2. Hãy cùng kiểm tra trong notebook mới này nhé. Tôi sẽ cuộn xuống cuối và gọi hàm search trên retriever với truy vấn what happened with incident 2023 Q4011 để lưu vào biến results.

**[05:15]** Và tôi sẽ lấy ba kết quả tìm kiếm đầu tiên. Sau đó một lần nữa, tôi sẽ in tất cả chúng ra như thế này. Tôi sẽ in điểm số, xuống dòng, nội dung của tài liệu, nhưng chỉ lấy 200 dòng đầu tiên. Và sau đó là một dấu phân cách nhỏ giữa mỗi chunk. Bây giờ tôi sẽ chạy đoạn mã này. Và giờ chúng ta có được những kết quả tìm kiếm tốt hơn nhiều so với trước đây. Tôi nhận được mục 10, rồi đến mục 2, chính xác là những gì chúng ta mong muốn. Và tiếp theo là mục 5, dù mục này không quá liên quan ở đây. Như vậy, giờ đây chúng ta đã có kết quả đầu ra tốt hơn nhiều bằng cách kết hợp hai kỹ thuật tìm kiếm khác nhau này lại với nhau. Và điểm hay của cách làm này là chúng ta có thể viết từng chỉ mục một cách độc lập. Chúng là những class riêng biệt. Và bởi vì chúng ta đã làm cho mỗi phần triển khai có cùng một API chính xác với hàm search và hàm add document, nên chúng ta có thể dễ dàng gói chúng vào class retriever lớn hơn này. Vì vậy nếu bạn muốn, chúng ta hoàn toàn có thể thêm một chỉ mục tìm kiếm bổ sung khác vào đây, có thể là triển khai một

**[06:20]** chức năng tìm kiếm hoàn toàn khác. Và miễn là nó có hàm search và hàm add document đó, chúng ta có thể thêm nó vào rất dễ dàng, cho nó tạo ra kết quả, rồi hợp nhất các kết quả đó cùng với kết quả từ các phương pháp tìm kiếm khác nữa. Được rồi, có thể xem đây là một thành công tốt, nhưng chúng ta vẫn chưa xong hẳn đâu. Vẫn còn một số kỹ thuật khác mà chúng ta sẽ tìm hiểu tiếp để cải thiện độ chính xác cho RAG pipeline của mình.
