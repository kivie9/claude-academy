# 7.8 — Xếp hạng lại kết quả

- **Khóa học:** Claude trên Google Cloud · **Chương 7:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289192
- **Bản tiếng Anh gốc:** [`08-reranking-results.en.md`](./08-reranking-results.en.md)

---

Phương pháp hybrid retrieval (truy xuất kết hợp) mà chúng ta đã xây dựng hoạt động khá tốt, nhưng vẫn còn một số điểm chưa mượt mà. Khi tìm kiếm `"what did the eng team do with INC-2023-Q4-011?"`, ta kỳ vọng mục Software Engineering sẽ được xếp hạng cao hơn vì nó đề cập trực tiếp đến nhóm engineering và sự cố đó. Tuy nhiên, mục Cybersecurity vẫn đứng đầu.

Đây chính là lúc cần đến re-ranking (xếp hạng lại) — một kỹ thuật hậu xử lý có thể cải thiện đáng kể độ chính xác của quá trình truy xuất.

## Cách hoạt động của Re-ranking

Re-ranking bổ sung thêm một bước sau quá trình hybrid search của bạn. Thay vì chỉ trả về kết quả đã gộp từ vector index và BM25 index, bạn sẽ đưa các kết quả đó qua một LLM để sắp xếp lại thứ tự một cách thông minh.

Quy trình thực hiện rất đơn giản:

- Chạy hybrid search hiện có (vector + BM25)

- Gộp các kết quả như trước đây

- Gửi các kết quả đã gộp cho Claude kèm theo một prompt re-ranking

- Nhận lại danh sách các tài liệu liên quan nhất đã được sắp xếp lại thứ tự

## Prompt Re-ranking

Cấu trúc prompt rất đơn giản nhưng hiệu quả. Bạn cung cấp cho Claude câu hỏi của người dùng cùng tất cả các tài liệu ứng viên, sau đó yêu cầu Claude trả về những tài liệu liên quan nhất theo thứ tự mức độ liên quan giảm dần.

```
You are about to be given a set of documents, along with an id of each.
Your task is to select the {k} most relevant documents to answer the user's question.

Here is the user's question:
<question>
{query_text}
</question>

Here are the documents to select from:
<documents>
{joined_docs}
</documents>

Respond in the following format:
```json

{\n  "document_ids": str[] # Danh sách document ID, gồm {k} phần tử, sắp xếp theo mức độ liên quan giảm dần\n}

```
```

## Cân nhắc về hiệu năng

Một tối ưu quan trọng là sử dụng document ID thay vì yêu cầu Claude trả về toàn bộ nội dung text chunk. Nếu yêu cầu Claude trả về đầy đủ văn bản của từng tài liệu liên quan, bạn sẽ tốn thời gian chờ mô hình sao chép lại lượng lớn văn bản.

Thay vào đó, hãy gán trước cho mỗi text chunk một ID duy nhất, rồi chỉ yêu cầu Claude trả về các ID đó theo thứ tự ưu tiên. Cách này giúp quá trình re-ranking nhanh hơn nhiều mà vẫn cho ra danh sách kết quả đã sắp xếp lại đúng như bạn cần.

## Triển khai

Hàm re-ranker sẽ được gọi tự động sau khi bước hybrid search ban đầu hoàn tất. Dưới đây là cấu trúc cơ bản:

```
def reranker_fn(docs, query_text, k):
    joined_docs = "\n".join([
        f"""
        <document>
        <document_id>{doc["id"]}</document_id>
        <document_content>{doc["content"]}</document_content>
        </document>
        """
        for doc in docs
    ])

    # Build prompt with user question and documents
    # Send to Claude with JSON response format
    # Parse and return reordered document IDs
```

Bạn có thể tích hợp hàm này vào retriever bằng cách truyền hàm re-ranker như một tham số:

```
retriever = Retriever(bm25_index, vector_index, reranker_fn=reranker_fn)
```

## Kết quả

Phương pháp re-ranking mang lại sự cải thiện rõ rệt. Khi kiểm thử với truy vấn `"what did the eng team do with INC-2023-Q4-011?"`, mục Software Engineering giờ đây đã xuất hiện đầu tiên một cách chính xác, xếp trên mục Cybersecurity. Claude đã nhận diện thành công rằng người dùng đang hỏi cụ thể về sự tham gia của nhóm engineering đối với sự cố này.

## Các đánh đổi cần cân nhắc

Re-ranking đi kèm với một số đánh đổi mà bạn cần cân nhắc:

- Độ trễ tăng lên: Bạn phải chờ thêm một lệnh gọi LLM hoàn tất

- Độ chính xác được cải thiện: LLM hiểu ngữ cảnh và ý định tốt hơn so với điểm tương đồng thuần túy

- Chi phí: Mỗi lần tìm kiếm giờ đây đòi hỏi thêm một lệnh gọi LLM API

Với nhiều ứng dụng, mức độ cải thiện về độ chính xác hoàn toàn xứng đáng với độ trễ và chi phí tăng thêm, đặc biệt khi khả năng truy xuất chính xác đóng vai trò then chốt cho use case của bạn.

#### Tải xuống

- [006_reranking.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289192) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289192) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Phương pháp hybrid-based retrieval (truy xuất kết hợp) mà chúng ta đã triển khai hoạt động khá tốt. Như bạn đã thấy ở cuối video trước, nếu tìm kiếm xem chuyện gì đã xảy ra với sự cố này, kết quả đầu tiên chúng ta nhận được là mục an ninh mạng (cybersecurity), rồi mới đến kỹ thuật phần mềm (software engineering). Tuy nhiên, quy trình truy xuất của chúng ta vẫn còn một số điểm yếu. Để tôi cho bạn xem một ví dụ. Tôi sẽ cập nhật truy vấn ở đây thành: "what do the engineering team" — và lưu ý là tôi không viết đầy đủ "engineering" mà chỉ viết tắt là "ENG" — "What do the engineering team do with incident 2023?". Khi tôi hỏi cụ thể về nhóm engineering và sự cố này, lẽ ra tôi kỳ vọng mục số hai sẽ được đẩy lên cao hơn một chút. Bởi vì hãy nhớ rằng, mục số hai nói về software engineering và nhóm software engineering, và bên trong nội dung của mục đó có đề cập đến sự cố này.

**[00:47]** Vì vậy, với truy vấn này, cá nhân tôi cho rằng đây thực sự là mục liên quan nhất. Nhưng nếu chạy lại, chúng ta vẫn thấy kết quả trả về mục 10 trước rồi mới đến mục 2. Rõ ràng là dù đã thêm vào khá nhiều logic phức tạp, kết quả vẫn còn một vài điểm chưa ổn. Vì thế trong video này, chúng ta sẽ tìm hiểu thêm một kỹ thuật nữa có thể bổ sung để cải thiện độ chính xác của quá trình truy xuất. Kỹ thuật này được gọi là re-ranking (xếp hạng lại). Ý tưởng đằng sau nó cực kỳ đơn giản. Sau khi thực hiện toàn bộ quy trình mà chúng ta vừa học ở video trước — tức là vẫn chạy vector index cùng BM25 index và gộp các kết quả lại — chúng ta sẽ thêm một bước hậu xử lý nữa, gọi là re-ranker.

**[01:29]** Re-ranker sẽ lấy một số lượng kết quả tìm kiếm nhất định và đưa chúng vào trong một prompt gửi cho Claude. Đây là một prompt mẫu mà chúng ta có thể dùng cho re-ranker. Chúng ta sẽ yêu cầu Claude xem xét câu hỏi của người dùng — cụ thể là chuyện gì đã xảy ra với sự cố X — rồi cung cấp tất cả các tài liệu khác nhau hiện đã tìm thấy có vẻ liên quan đến câu hỏi đó. Sau đó, chúng ta giao cho Claude một nhiệm vụ rất đơn giản: yêu cầu Claude trả về ba tài liệu liên quan nhất — không nhất thiết phải là ba, chỉ cần một số lượng tài liệu liên quan nhất định theo thứ tự mức độ liên quan giảm dần. Nói cách khác, hãy duyệt qua tất cả các tài liệu được cho là liên quan và sắp xếp hoặc xếp hạng lại chúng sao cho tài liệu liên quan nhất nằm ở trên cùng.

**[02:14]** Claude sẽ tiếp nhận hướng dẫn, thực hiện nhiệm vụ này một cách chính xác và trả về cho chúng ta danh sách các tài liệu liên quan đã được sắp xếp lại. Để hiểu rõ cơ chế hoạt động thực tế, hãy cùng xem một notebook nơi tôi đã triển khai chiến lược re-ranking này. Quay lại đây, tôi đã mở một notebook mới tên là `006_reranking`. Bên trong có rất nhiều mã thiết lập, và sau đó chúng ta sẽ đến phần triển khai của một hàm tên là `re-rankerfn`. Hàm này sẽ được retriever gọi tự động sau khi chúng ta chạy quá trình tìm kiếm ban đầu với vector index và BM25 index. Như vậy, chúng ta đã có các kết quả ban đầu, đã gộp chúng lại, và giờ đây chúng ta sẽ lấy các kết quả đã gộp đó truyền vào hàm re-ranker này. Sau đó, chúng ta sẽ duyệt qua tất cả các tài liệu đã tìm thấy.

**[03:01]** Chúng ta sẽ định dạng chúng thành một cấu trúc XML gọn gàng, rồi chèn danh sách đó vào một prompt lớn hơn — chính là prompt bạn đang thấy ở đây. Prompt này yêu cầu Claude xem xét câu hỏi của người dùng và các tài liệu chúng ta đã tìm thấy. Tiếp theo, chúng ta yêu cầu Claude trả về một danh sách tài liệu theo thứ tự mức độ liên quan giảm dần, sao cho những tài liệu đầu tiên nhận lại phải là các kết quả phù hợp nhất. Sau đó như thường lệ, chúng ta sẽ dùng Assistant Message Prefill và Stop Sequence để đảm bảo nhận về dữ liệu JSON đúng định dạng. Lưu ý rằng ở đây ta cũng có thể dùng tools để đảm bảo nhận được JSON có cấu trúc chuẩn, nhưng trong trường hợp này làm vậy sẽ hơi cồng kềnh chỉ để lấy về một ít dữ liệu có cấu trúc.

**[03:44]** Và tôi thấy việc dùng Prefill kết hợp với Stop Sequence ở đây là hoàn toàn hợp lý. Bây giờ, trước khi nói tiếp, có một điều tôi muốn làm rõ vì có thể hơi gây nhầm lẫn. Bạn sẽ thấy trong prompt này, tôi nhắc đến các document ID ở khắp mọi nơi. Nhưng trong sơ đồ tôi vừa chiếu cho bạn lúc nãy lại không hề đề cập đến bất kỳ ID nào cả. Vậy chính xác thì các document ID này là gì? Thực ra tất cả đều xuất phát từ bài toán hiệu năng. Nếu ta dùng đúng prompt như trong sơ đồ lúc nãy và yêu cầu Claude trả về trực tiếp các tài liệu hoặc text chunk liên quan nhất, về cơ bản ta đang bắt Claude gửi lại toàn bộ văn bản của từng text chunk. Điều này sẽ cực kỳ kém hiệu quả vì ta phải ngồi chờ Claude sao chép lại toàn bộ nội dung từ từng chunk một. Vì vậy, giải pháp tốt hơn là tạo trước một số ID ngẫu nhiên rồi gán cho từng tài liệu — hay nói đúng hơn là từng text chunk — sau đó chỉ yêu cầu Claude trả về các ID đó. Cách này hiệu quả hơn rất nhiều, vì Claude chỉ cần trả về một đoạn văn bản rất ngắn gọn để cho chúng ta biết chính xác thứ tự các chunk cần sử dụng.

**[04:47]** Bây giờ chúng ta đã hiểu cách mọi thứ vận hành, hãy chạy thử notebook và xem liệu có thu được kết quả hợp lý hay không. Ở đây tôi đã chạy sẵn toàn bộ các cell rồi. Bạn nhớ cũng chạy hết tất cả các cell nhé. Tôi sẽ cuộn xuống một chút để đến phần cuối cùng ở đây. Chúng ta sẽ đặt lại câu hỏi giống như trước: "What happened with incident 2023?" (Chuyện gì đã xảy ra với sự cố 2023?). Tôi sẽ chạy câu lệnh này và nhận lại đúng kết quả như trước đây khi chỉ dùng phương pháp hybrid: kết quả trả về là mục 10 rồi đến mục 2. Cũng không tệ. Nhưng bây giờ tôi sẽ cập nhật query sang câu hỏi vừa gây ra một chút khó khăn cho phương pháp hybrid lúc nãy: "What did the engineering team do with Incident 2023?" (Đội ngũ kỹ thuật đã làm gì với sự cố 2023?). Một lần nữa, kỳ vọng của tôi ở đây—điều tôi thực sự mong đợi—là thấy mục 2 vọt lên vị trí đầu tiên. Không có gì đảm bảo điều đó chắc chắn sẽ xảy ra; bạn có thể nhận được kết quả khác với tôi, nhưng cá nhân tôi kỳ vọng như vậy. Giờ tôi sẽ chạy thử. Và quả nhiên, phần kỹ thuật phần mềm (software engineering) thực sự đã được đẩy lên đầu. Đây chắc chắn là một kết quả tốt. Claude đã nhận thấy rằng query của người dùng ở đây đặc biệt quan tâm đến đội ngũ kỹ thuật

**[05:51]** phần mềm và mối liên hệ của họ với sự cố này. Rõ ràng là việc bổ sung re-ranker này đã thành công. Về mặt hạn chế, nó làm tăng độ trễ (latency) của pipeline tìm kiếm, vì giờ đây chúng ta phải chờ Claude xử lý xong. Nhưng bù lại, không còn nghi ngờ gì nữa, nó giúp nâng cao độ chính xác của pipeline tìm kiếm.
