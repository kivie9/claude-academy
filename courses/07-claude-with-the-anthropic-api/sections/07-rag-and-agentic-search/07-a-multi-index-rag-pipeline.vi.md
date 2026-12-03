# 7.7 — RAG pipeline đa chỉ mục

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 7:** RAG và Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287766
- **Bản tiếng Anh gốc:** [`07-a-multi-index-rag-pipeline.en.md`](./07-a-multi-index-rag-pipeline.en.md)

---

Chúng ta đã xây dựng riêng hai phần triển khai cho tìm kiếm ngữ nghĩa (semantic search, sử dụng vector embedding) và tìm kiếm từ vựng (lexical search, sử dụng BM25). Bây giờ là lúc kết hợp chúng thành một search pipeline thống nhất để tận dụng điểm mạnh của cả hai phương pháp.

## Kiến trúc đa chỉ mục

Cả hai lớp VectorIndex và BM25Index của chúng ta đều có API gần như giống hệt nhau - cả hai đều có phương thức `add_document()` và `search()`. Sự nhất quán này giúp việc gói gọn chúng lại trong một lớp mới gọi là Retriever trở nên rất đơn giản.

Retriever đóng vai trò như một bộ điều phối, chuyển tiếp câu truy vấn của người dùng đến cả hai chỉ mục (index), thu thập kết quả trả về và hợp nhất chúng bằng một kỹ thuật gọi là reciprocal rank fusion (hợp nhất thứ hạng nghịch đảo).

## Hiểu về Reciprocal Rank Fusion

Việc hợp nhất kết quả từ các phương pháp tìm kiếm khác nhau không đơn giản chỉ là nối các danh sách lại với nhau. Mỗi phương pháp sử dụng một hệ thống chấm điểm riêng, vì vậy chúng ta cần một cách để chuẩn hóa và kết hợp thứ hạng của chúng một cách công bằng.

Hãy xem cách reciprocal rank fusion hoạt động qua một ví dụ. Giả sử bạn tìm kiếm thông tin về "INC-2023-Q4-011" và nhận được các kết quả sau:

- VectorIndex trả về: Section 2 (hạng 1), Section 7 (hạng 2), Section 6 (hạng 3)

- BM25Index trả về: Section 6 (hạng 1), Section 2 (hạng 2), Section 7 (hạng 3)

Chúng ta gộp các kết quả này vào một bảng duy nhất hiển thị thứ hạng của từng đoạn văn bản (text chunk) từ cả hai chỉ mục, sau đó áp dụng công thức RRF:

```
RRF_score(d) = Σ(1 / (k + rank_i(d)))
```

Trong đó k là một hằng số (thường là 60, nhưng ở đây ta dùng 1 để kết quả dễ quan sát hơn) và rank_i(d) là thứ hạng của tài liệu d trong bảng xếp hạng thứ i.

Với ví dụ của chúng ta:

- Section 2: 1.0/(1+1) + 1.0/(1+2) = 0.833

- Section 7: 1.0/(1+2) + 1.0/(1+3) = 0.583

- Section 6: 1.0/(1+3) + 1.0/(1+1) = 0.75

Thứ hạng cuối cùng trở thành: Section 2 (0.833), Section 6 (0.75), Section 7 (0.583). Kết quả này hoàn toàn hợp lý về mặt trực giác — Section 2 đạt thứ hạng cao ở cả hai chỉ mục, nên nó vươn lên vị trí đầu tiên.

## Chi tiết triển khai

Lớp Retriever gói nhiều chỉ mục tìm kiếm lại và cung cấp một giao diện thống nhất:

```
class Retriever:
def __init__(self, *indexes: SearchIndex):
if len(indexes) == 0:
raise ValueError("At least one index must be provided")
self._indexes = list(indexes)

def add_document(self, document: Dict[str, Any]):
for index in self._indexes:
index.add_document(document)

def search(self, query_text: str, k: int = 1, k_rrf: int = 60):
# Get results from all indexes
all_results = []
for idx, results in enumerate(all_results):
for rank, (doc, _) in enumerate(results):
# Track document ranks across indexes
# Apply RRF scoring formula
# Return merged and sorted results
```

Điểm mấu chốt ở đây là bằng cách duy trì API nhất quán giữa các phương pháp tìm kiếm khác nhau, chúng ta có thể dễ dàng kết hợp chúng mà không tạo ra sự phụ thuộc chặt chẽ (tight coupling).

## Kiểm thử phương pháp Hybrid

Bạn còn nhớ vấn đề trước đó khi tìm kiếm "what happened with INC-2023-Q4-011?" bằng phương pháp chỉ dùng vector đã trả về kết quả không như mong đợi chứ? Sự cố an ninh mạng (Section 10) đứng đầu, nhưng phần phân tích tài chính (Section 3) lại đứng thứ hai thay vì phần kỹ thuật phần mềm vốn liên quan hơn nhiều.

Với hybrid retriever của chúng ta, giờ đây kết quả thu được tốt hơn hẳn:

- Section 10: Phân tích An ninh mạng - Báo cáo Ứng phó Sự cố (liên quan nhất)

- Section 2: Kỹ thuật Phần mềm - Cải thiện Độ ổn định Project Phoenix (liên quan thứ hai)

- Section 5: Diễn biến Pháp lý (thứ ba)

Điều này chứng minh rằng việc kết hợp tìm kiếm ngữ nghĩa và tìm kiếm từ vựng có thể khắc phục được hạn chế của từng phương pháp khi đứng riêng lẻ.

## Khả năng mở rộng

Điểm hay của kiến trúc này là khả năng mở rộng. Vì tất cả các chỉ mục đều triển khai cùng một giao thức SearchIndex với phương thức `add_document()` và `search()`, bạn có thể dễ dàng bổ sung thêm các phương pháp tìm kiếm mới:

Bạn muốn thêm một chỉ mục dựa trên từ khóa? Một cơ chế tìm kiếm dựa trên đồ thị? Hay một chỉ mục chuyên biệt cho một lĩnh vực riêng? Chỉ cần triển khai đúng giao diện đó, Retriever sẽ tự động đưa nó vào quá trình hợp nhất.

Cách tiếp cận dạng mô-đun này giúp mỗi phần triển khai tìm kiếm luôn tập trung và dễ kiểm thử, đồng thời mang lại một cách thức gọn gàng để kết hợp thế mạnh của chúng trong hệ thống hoàn chỉnh.

#### Tải xuống

- [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287766) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hiện tại chúng ta đã có phần triển khai cho tìm kiếm ngữ nghĩa và phần triển khai cho tìm kiếm từ vựng. Giờ là lúc kết nối chúng lại với nhau. Hãy để tôi chỉ cho bạn cách thực hiện điều đó. Điều đầu tiên cần chú ý là phần triển khai của cả hai chức năng tìm kiếm này có public API gần như giống hệt nhau. Ở bên trái, chúng ta có lớp vector index với các phương thức như add document và search, và trong BM25 index cũng có các phương thức gần như tương tự. Vì vậy, để nối hai thành phần này thành một search pipeline duy nhất, chúng ta sẽ bọc chúng bên trong một lớp mới gọi là retriever. Lớp retriever này sẽ nhận câu hỏi của người dùng rồi chuyển tiếp đến phương thức search của vector index và BM25 index. Sau đó, retriever sẽ nhận kết quả từ cả hai và tìm cách hợp nhất các kết quả đó lại. Thực tế thì thao tác hợp nhất này hơi phức tạp một chút. Vì thế, tôi muốn đi sâu vào chi tiết cách bạn có thể hợp nhất kết quả từ các phương pháp tìm kiếm khác nhau này. Để kết hợp các kết quả lại với nhau, chúng ta sẽ dùng một kỹ thuật gọi là reciprocal rank fusion. Cách dễ nhất để hiểu kỹ thuật này

**[01:05]** là đi qua một ví dụ cụ thể. Hãy cùng làm ngay bây giờ. Giả sử chúng ta chạy một lượt tìm kiếm trên vector index và nhận được kết quả là section 2, 7 rồi đến 6. Sau đó, chúng ta thực hiện đúng lượt tìm kiếm đó trên BM25 và nhận được 6, 2 và 7. Giờ chúng ta cần lấy hai danh sách kết quả này và kết hợp chúng lại theo một cách nào đó. Để làm vậy, tôi sẽ đưa toàn bộ các kết quả tìm kiếm vào chung một bảng như thế này. Lúc này tôi có các đoạn văn bản 2, 7 và 6, và tôi đã ghi lại thứ hạng từ kết quả của vector index cũng như thứ hạng từ kết quả của BM25 index. Nói rõ hơn, khi tôi nhắc đến thứ hạng (rank), ý tôi chỉ là vị trí xuất hiện trong kết quả tìm kiếm. Vậy hạng 1, 2, 3 và hạng 1, 2, 3 — tôi chỉ đơn giản đưa chính xác những con số đó vào bảng bên dưới đây. Khi đã có đầy đủ các thứ hạng đó, tôi sẽ áp dụng một công thức.

**[01:53]** Đây chính là công thức cụ thể, và tôi biết thoạt nhìn nó trông hơi đáng sợ, nhưng đừng lo, nó không phức tạp như vẻ ngoài đâu. Cách hoạt động của nó như sau. Với mỗi cột thứ hạng mà chúng ta có — chẳng hạn như cột này ở đây và cột kia ở đó — chúng ta sẽ viết ra một số hạng riêng. Đây là số hạng cho cột thứ nhất, còn đây là số hạng cho cột thứ hai. Ở số hạng đầu tiên, chúng ta sẽ viết là 1 chia cho 1 cộng với con số ngay tại vị trí đó. Vậy ta được 1 chia cho 1 cộng 1. Rồi số hạng thứ hai sẽ là 1 chia cho 1 cộng với con số ngay tại vị trí đó, tức là 1 chia cho 1 cộng 2. Sau khi tính xong điểm cho từng đoạn văn bản, chúng ta sẽ sắp xếp bảng theo thứ tự điểm từ lớn nhất đến nhỏ nhất. Kết quả cuối cùng sẽ trông như thế này.

**[02:35]** Như vậy chúng ta sẽ có đoạn văn bản của section 2 là kết quả tìm kiếm liên quan nhất. Section 6 đứng thứ hai và section 7 ít liên quan nhất. Điều này khá hợp lý. Chúng ta có thể kiểm chứng bằng mắt thường xem các kết quả này có hợp lý không chỉ bằng cách nhìn vào thứ hạng riêng lẻ từ từng phương pháp tìm kiếm. Chẳng hạn, section 2 đạt hạng 1 và 2. Điều đó có nghĩa là nhìn chung nó có xu hướng nằm ở nhóm đầu. Section 6 là 1 và 3, tức là nằm đâu đó ở khoảng giữa — có một điểm tốt và một điểm chưa tốt. Còn section 7 là 2 và 3, nên nó có xu hướng tụt xuống phía cuối. Vì vậy, khi quan sát trực tiếp, tôi thấy các kết quả này hoàn toàn có lý. Được rồi. Bây giờ khi đã hiểu cách kết hợp các kết quả lại với nhau, hãy quay trở lại Jupyter notebook của chúng ta. Chúng ta sẽ xem qua một bản triển khai mẫu cho lớp retriever và một bản triển khai mẫu cho việc hợp nhất kết quả. Được rồi, quay lại đây, tôi sẽ chuyển sang notebook tiếp theo là 005 hybrid. Một lần nữa, ở phía trên có khá nhiều phần thiết lập sẵn. Tôi đã có phần triển khai vector database, phần triển khai BM25,

**[03:40]** và giờ tôi đã bổ sung thêm phần triển khai cho lớp retriever nữa. Lớp retriever có phương thức add document. Khi bạn gọi add document, nó sẽ lấy bất kỳ tài liệu nào bạn truyền vào rồi chuyển tiếp cho từng chỉ mục khác nhau nằm bên trong retriever. Trong trường hợp của chúng ta, các chỉ mục đó là vector index và BM25 index. Tiếp theo, retriever cũng có hàm search. Nếu bạn truyền một đoạn văn bản truy vấn vào đó, đoạn truy vấn này sẽ được chuyển đến từng chỉ mục nằm bên trong retriever. Sau đó, chúng ta thu thập tất cả kết quả trả về và kết hợp chúng lại với nhau. Đây chính là phần logic hợp nhất thực hiện reciprocal rank fusion. Được rồi, giờ đến lúc chạy thử một chút. Hãy nhớ lại điều đã dẫn chúng ta đi đến toàn bộ giải pháp này ngay từ phần triển khai vector database ban đầu.

**[04:29]** Ở notebook này, chúng ta thấy rằng nếu tìm kiếm một câu như chuyện gì đã xảy ra với sự cố 2023, kết quả trả về hơi bất ngờ: mục 10 đứng đầu — điều này rất ổn — nhưng kết quả thứ hai lại là mục 3. Điều đó thực sự không như mong đợi. Chúng ta muốn kết quả thứ hai phải là phần kỹ thuật phần mềm. Vì vậy, khi chạy phương pháp kết hợp nhiều index khác nhau này, hy vọng là kết quả đầu tiên sẽ là mục 10, rồi tiếp theo là mục nói về kỹ thuật phần mềm — tôi nhớ hình như là mục 2. Hãy cùng kiểm tra trong notebook mới này nhé. Tôi sẽ cuộn xuống cuối và gọi hàm search trên retriever với truy vấn what happened with incident 2023 Q4011 để lưu vào biến results.

**[05:15]** Tôi sẽ lấy ba kết quả tìm kiếm đầu tiên. Sau đó, một lần nữa, tôi sẽ in tất cả ra như thế này: điểm số (score), xuống dòng, nội dung của tài liệu nhưng chỉ lấy 200 dòng đầu tiên, rồi thêm một dấu phân cách nhỏ giữa các chunk. Giờ tôi sẽ chạy đoạn này. Và kết quả thu được tốt hơn hẳn so với trước đó! Chúng ta có mục 10, tiếp theo là mục 2 — đúng thứ chúng ta cần — và sau đó là mục 5, dù mục này không quá liên quan ở đây. Như vậy, kết quả đầu ra đã cải thiện rõ rệt nhờ kết hợp hai kỹ thuật tìm kiếm khác nhau này. Điểm hay ở đây là chúng ta có thể xây dựng từng index một cách độc lập. Mỗi index là một class riêng biệt. Và vì chúng ta thiết kế mọi phần triển khai đều dùng chung một API giống hệt nhau với hàm search và hàm add document, nên việc bọc chúng vào trong class retriever lớn hơn trở nên rất dễ dàng. Vì thế, nếu muốn, chúng ta hoàn toàn có thể bổ sung thêm một search index khác triển khai một cơ chế hoàn toàn

**[06:20]** khác cho chức năng tìm kiếm. Miễn là index đó có hàm search và hàm add document, chúng ta có thể dễ dàng thêm nó vào, cho nó tạo ra kết quả rồi gộp chung với kết quả từ các phương pháp tìm kiếm khác. Được rồi, có thể coi đây là một thành công bước đầu, nhưng chúng ta vẫn chưa xong hẳn đâu. Vẫn còn một số kỹ thuật khác mà chúng ta sẽ tìm hiểu tiếp để nâng cao độ chính xác cho RAG pipeline của mình.
