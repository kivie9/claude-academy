# 6.8 — Xếp hạng lại kết quả

- **Khóa học:** Claude với Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation (RAG)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775
- **Bản tiếng Anh gốc:** [`08-reranking-results.en.md`](./08-reranking-results.en.md)

---

Phương pháp truy xuất kết hợp (hybrid retrieval) mà chúng ta vừa xây dựng hoạt động khá tốt, nhưng vẫn còn một vài điểm chưa hoàn hảo. Khi bạn tìm kiếm các thuật ngữ cụ thể hoặc dùng từ viết tắt, kết quả trả về có thể chưa được sắp xếp tối ưu. Ví dụ, khi hỏi "What did the eng team do with INC-2023-Q4-011?", hệ thống có thể trả về phần an ninh mạng (cybersecurity) trước, dù phần kỹ thuật phần mềm (software engineering) mới thực sự liên quan hơn đến câu truy vấn đó.

## Re-ranking dựa trên LLM

Re-ranking (xếp hạng lại) bổ sung thêm một bước hậu xử lý sau khi hợp nhất kết quả từ vector index và BM25 index. Ý tưởng rất đơn giản: lấy các kết quả tìm kiếm của bạn và yêu cầu Claude sắp xếp lại chúng dựa trên mức độ liên quan đến câu hỏi của người dùng.

Quy trình hoạt động như sau:

- Chạy tìm kiếm kết hợp (vector + BM25) như bình thường

- Hợp nhất các kết quả như trước

- Truyền các kết quả đã hợp nhất vào một hàm re-ranker

- Re-ranker gửi toàn bộ dữ liệu đó cho Claude kèm theo một prompt cụ thể

- Claude trả về danh sách các tài liệu liên quan nhất đã được sắp xếp lại

## System Prompt

Prompt dùng cho re-ranking được thiết kế rõ ràng và cụ thể. Bạn cung cấp cho Claude câu hỏi của người dùng cùng tất cả các tài liệu có vẻ liên quan, rồi giao một nhiệm vụ đơn giản: trả về những tài liệu liên quan nhất theo thứ tự mức độ liên quan giảm dần.

Một cấu trúc prompt điển hình sẽ trông như sau:

```
You are tasked with finding the documents most relevant to a user's question.

<user_question>
What happened with INC-2023-Q4-011?
</user_question>

Here are documents that may be relevant:
<documents>
<document>Section 10...</document>
<document>Section 2...</document>
<document>Section 7...</document>
<document>Section 6...</document>
</documents>

Return the 3 most relevant docs, in order of decreasing relevance.
```

## Cân nhắc về hiệu năng

Việc yêu cầu Claude trả về toàn bộ nội dung các đoạn văn bản (text chunk) sẽ rất kém hiệu quả — bạn sẽ phải chờ Claude sao chép lại lượng lớn văn bản. Thay vào đó, hãy gán sẵn cho mỗi đoạn văn bản một ID duy nhất từ trước. Sau đó chỉ cần yêu cầu Claude trả về đúng các ID đó theo thứ tự chính xác.

Cách tiếp cận này nhanh hơn nhiều vì Claude chỉ cần trả về một danh sách đơn giản như `["1p5g", "51n3", "ab83"]` thay vì phải sao chép lại toàn bộ các phần tài liệu.

## Triển khai

Hàm re-ranker sẽ được retriever gọi tự động sau bước tìm kiếm kết hợp ban đầu. Dưới đây là cấu trúc cơ bản:

```
def reranker_fn(docs, query_text, k):
    # Format documents with IDs
    joined_docs = "\n".join([
        f"<document><document_id>{doc['id']}</document_id>"
        f"<document_content>{doc['content']}</document_content></document>"
        for doc in docs
    ])

    # Create prompt with user question and documents
    prompt = f"""You are about to be given a set of documents...
    {query_text}
    {joined_docs}
    """

    # Get Claude's response and parse the document IDs
    result = chat(messages, stop_sequences=["```"])
    return json.loads(result["text"])["document_ids"]
```

## Kết quả

Khi bạn kiểm thử re-ranker với các câu truy vấn như "What did the eng team do with INC-2023-Q4-011?", bạn sẽ thấy những kết quả liên quan hơn được đưa lên đầu. Claude hiểu được ngữ cảnh và nhận biết rằng một câu hỏi về nhóm kỹ thuật (engineering team) nên ưu tiên phần kỹ thuật phần mềm hơn so với các phần khác vốn chỉ nhắc thoáng qua sự cố đó.

Sự đánh đổi ở đây rất rõ ràng: re-ranking làm tăng độ trễ vì bạn phải chờ phản hồi từ Claude, nhưng lại cải thiện đáng kể độ chính xác khi tìm kiếm nhờ tận dụng khả năng hiểu ngữ cảnh và mức độ liên quan của Claude.

#### Tải xuống

- [006_reranking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775) *(tải từ trang bài học)*

- [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Phương pháp truy xuất kết hợp mà chúng ta vừa triển khai hoạt động khá ổn. Như bạn đã thấy ở cuối video trước, nếu tìm kiếm xem chuyện gì đã xảy ra với sự cố này, chúng ta sẽ nhận được phần an ninh mạng trước rồi mới đến phần kỹ thuật phần mềm. Tuy nhiên, quy trình truy xuất vẫn còn một số điểm yếu. Để tôi cho bạn xem một ví dụ. Tôi sẽ cập nhật câu truy vấn thành: "Nhóm kỹ thuật đã làm gì?" — và để ý là tôi không gõ đầy đủ "engineering", mà chỉ dùng từ viết tắt "ENG". Nhóm ENG đã làm gì với sự cố 2023? Lúc này, khi tôi hỏi cụ thể về nhóm kỹ thuật và sự cố đó, tôi kỳ vọng phần hai sẽ được đẩy lên cao hơn một chút.

**[00:38]** Bởi vì hãy nhớ rằng, phần hai nói về kỹ thuật phần mềm và nhóm kỹ thuật phần mềm. Và trong nội dung phần này có nhắc đến sự cố đó. Theo đánh giá của tôi, với câu truy vấn này thì đây thực sự là phần liên quan nhất. Nhưng nếu chạy lại, chúng ta vẫn nhận được phần 10 trước rồi mới đến phần hai. Rõ ràng là dù đã thêm vào khá nhiều bước xử lý phức tạp, hệ thống vẫn còn vài điểm chưa mượt. Vì vậy trong video này, chúng ta sẽ tìm hiểu thêm một kỹ thuật nữa có thể bổ sung để cải thiện độ chính xác khi truy xuất. Kỹ thuật này được gọi là re-ranking (xếp hạng lại). Và ý tưởng đằng sau nó cực kỳ đơn giản.

**[01:16]** Sau khi thực hiện toàn bộ các bước đã học ở video trước — tức là vẫn chạy vector index và BM25 index rồi hợp nhất kết quả — chúng ta sẽ thêm một bước hậu xử lý nữa gọi là re-ranker. Re-ranker sẽ lấy một số lượng kết quả tìm kiếm và đưa chúng vào prompt để gửi cho Claude. Đây là một prompt mẫu mà chúng ta có thể dùng cho re-ranker. Chúng ta yêu cầu Claude xem xét câu hỏi của người dùng, cụ thể là chuyện gì đã xảy ra với sự cố này, đồng thời cung cấp toàn bộ các tài liệu hiện tìm được có vẻ liên quan đến câu hỏi đó. Sau đó, chúng ta giao cho Claude một nhiệm vụ rất đơn giản.

**[01:54]** Chúng ta yêu cầu Claude trả về ba tài liệu liên quan nhất — không nhất thiết phải là ba, chỉ cần một số lượng nhất định các tài liệu liên quan nhất theo thứ tự giảm dần. Nói cách khác, hãy rà soát toàn bộ các tài liệu được cho là có liên quan và sắp xếp lại, hay re-rank chúng, sao cho tài liệu liên quan nhất nằm ở trên cùng. Claude sẽ tiếp nhận chỉ dẫn này, tất nhiên là thực hiện hoàn hảo nhiệm vụ và gửi lại cho chúng ta danh sách tài liệu liên quan đã được sắp xếp lại. Để hiểu rõ cách hoạt động thực tế, hãy cùng xem một notebook nơi tôi đã triển khai chiến lược re-ranking này. Quay lại đây, tôi đã mở sẵn một notebook mới tên là 006_reranking.

**[02:33]** Bên trong có khá nhiều code thiết lập ban đầu, và sau đó chúng ta sẽ đến phần triển khai một hàm tên là re-ranker fn. Hàm này sẽ được retriever tự động gọi sau khi chúng ta chạy quá trình tìm kiếm ban đầu với vector index và BM25 index. Nghĩa là chúng ta đã lấy về các kết quả ban đầu, đã hợp nhất chúng, và giờ sẽ truyền các kết quả đã hợp nhất đó vào hàm re-ranker này. Chúng ta sẽ duyệt qua tất cả tài liệu tìm được, định dạng chúng gọn gàng theo cấu trúc XML, rồi chèn danh sách đó vào một prompt lớn hơn — chính là prompt bạn đang thấy trên màn hình. Prompt này yêu cầu Claude xem xét câu hỏi của người dùng cùng các tài liệu chúng ta đã tìm được.

**[03:15]** Tiếp theo, chúng ta yêu cầu Claude trả về danh sách các tài liệu theo thứ tự mức độ liên quan giảm dần. Như vậy, những tài liệu đầu tiên nhận lại sẽ là kết quả liên quan nhất. Sau đó như thường lệ, chúng ta tiếp tục sử dụng kỹ thuật assistant message pre-fill và stop sequence để đảm bảo kết quả trả về là JSON đúng định dạng. Lưu ý là chúng ta hoàn toàn có thể dùng tool ở đây để ép dữ liệu trả về có cấu trúc JSON chuẩn, nhưng trong trường hợp này làm vậy sẽ tốn thêm khá nhiều công sức chỉ để lấy về một ít dữ liệu có cấu trúc. Vì thế tôi thấy dùng pre-fill kết hợp stop sequence ở đây là hoàn toàn hợp lý. Trước khi đi tiếp, có một điểm tôi muốn làm rõ vì có thể hơi gây nhầm lẫn.

**[03:52]** Bạn sẽ thấy trong prompt này tôi nhắc đến các document ID ở khắp nơi. Nhưng trong sơ đồ tôi vừa trình bày lúc nãy lại không hề đề cập đến ID nào cả. Vậy các document ID này thực chất là gì? Câu trả lời nằm ở vấn đề hiệu năng. Nếu chúng ta dùng đúng prompt trong sơ đồ vừa rồi và bảo Claude trả về các tài liệu hoặc đoạn văn bản liên quan nhất, về cơ bản là chúng ta đang bắt Claude gửi lại toàn bộ nội dung văn bản của từng đoạn. Điều đó sẽ cực kỳ kém hiệu quả vì ta phải ngồi chờ Claude sao chép lại từng đoạn văn bản một. Giải pháp tốt hơn là tạo sẵn các ID ngẫu nhiên từ trước rồi gán cho từng tài liệu, hay nói chính xác là từng đoạn văn bản.

**[04:34]** Sau đó chỉ cần yêu cầu Claude trả về các ID đó thôi. Cách này hiệu quả hơn nhiều vì Claude chỉ cần xuất ra một đoạn văn bản rất ngắn gọn cho chúng ta biết chính xác thứ tự các đoạn cần sử dụng. Giờ thì khi đã hiểu mọi thứ vận hành ra sao, hãy chạy thử notebook để xem kết quả thu được có hợp lý không. Tôi đã chạy sẵn toàn bộ các cell trong đây rồi — bạn cũng nhớ chạy hết các cell nhé. Tôi sẽ kéo xuống gần cuối cùng này. Chúng ta vẫn sẽ hỏi lại câu hỏi như trước: chuyện gì đã xảy ra với sự cố 2023? Tôi chạy câu lệnh đó và sẽ nhận lại đúng những kết quả như trước đây khi mới chỉ dùng phương pháp kết hợp (hybrid).

**[05:13]** Vậy là tôi nhận được phần 10 rồi đến phần 2, kết quả cũng không tệ. Nhưng bây giờ tôi sẽ cập nhật truy vấn thành câu từng gây cho chúng ta một chút rắc rối lúc nãy khi dùng phương pháp kết hợp (hybrid). Cụ thể là: đội ngũ kỹ thuật đã làm gì với sự cố 2023? Và một lần nữa, kỳ vọng của tôi ở đây, điều tôi thực sự mong đợi là thấy phần 2 được đẩy lên đầu. Không có gì đảm bảo điều đó sẽ xảy ra. Bạn có thể nhận được kết quả khác với tôi, nhưng cá nhân tôi vẫn kỳ vọng như vậy. Giờ tôi sẽ chạy truy vấn này, và quả nhiên phần kỹ thuật phần mềm đã thực sự được đẩy lên vị trí đầu tiên. Đây chắc chắn là một kết quả tốt. Claude đã nhận ra rằng truy vấn của người dùng ở đây thực sự quan tâm cụ thể đến đội ngũ kỹ thuật phần mềm và mối liên hệ của họ với sự cố này.

**[05:55]** Việc bổ sung bộ xếp hạng lại (re-ranker) này chắc chắn là một thành công. Về mặt hạn chế, nó làm tăng độ trễ của pipeline tìm kiếm vì giờ đây chúng ta phải chờ một lời gọi tới Claude xử lý xong. Nhưng về mặt tích cực, nó chắc chắn giúp nâng cao độ chính xác cho pipeline tìm kiếm của chúng ta.
