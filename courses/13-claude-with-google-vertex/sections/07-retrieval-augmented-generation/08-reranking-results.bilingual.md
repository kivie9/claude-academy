# 7.8 — Reranking results
**Tiêu đề (VI):** Xếp hạng lại kết quả
- **Khóa học:** Claude on Google Cloud · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289192
- **Bản tiếng Anh nguyên gốc:** [`08-reranking-results.en.md`](./08-reranking-results.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The hybrid retrieval approach we've built works well, but it still has some rough edges. When we search for "what did the eng team do with INC-2023-Q4-011?", we'd expect the Software Engineering section to rank higher since it specifically mentions the engineering team and the incident. However, the Cybersecurity section still comes first.

**VI:** Phương pháp hybrid retrieval (truy xuất kết hợp) mà chúng ta đã xây dựng hoạt động khá tốt, nhưng vẫn còn một số điểm chưa mượt mà. Khi tìm kiếm `"what did the eng team do with INC-2023-Q4-011?"`, ta kỳ vọng mục Software Engineering sẽ được xếp hạng cao hơn vì nó đề cập trực tiếp đến nhóm engineering và sự cố đó. Tuy nhiên, mục Cybersecurity vẫn đứng đầu.

> **EN:**
> This is where re-ranking comes in - a post-processing technique that can significantly improve retrieval accuracy.

**VI:** Đây chính là lúc cần đến re-ranking (xếp hạng lại) — một kỹ thuật hậu xử lý có thể cải thiện đáng kể độ chính xác của quá trình truy xuất.

## How Re-ranking Works
## Cách hoạt động của Re-ranking

> **EN:**
> Re-ranking adds an extra step after your hybrid search process. Instead of just returning the merged results from your vector and BM25 indexes, you pass those results through an LLM for intelligent reordering.

**VI:** Re-ranking bổ sung thêm một bước sau quá trình hybrid search của bạn. Thay vì chỉ trả về kết quả đã gộp từ vector index và BM25 index, bạn sẽ đưa các kết quả đó qua một LLM để sắp xếp lại thứ tự một cách thông minh.

> **EN:**
> The process is straightforward:

**VI:** Quy trình thực hiện rất đơn giản:

> **EN:**
> - Run your existing hybrid search (vector + BM25)

**VI:** - Chạy hybrid search hiện có (vector + BM25)

> **EN:**
> - Merge the results as before

**VI:** - Gộp các kết quả như trước đây

> **EN:**
> - Send the merged results to Claude with a re-ranking prompt

**VI:** - Gửi các kết quả đã gộp cho Claude kèm theo một prompt re-ranking

> **EN:**
> - Get back a reordered list of the most relevant documents

**VI:** - Nhận lại danh sách các tài liệu liên quan nhất đã được sắp xếp lại thứ tự

## The Re-ranking Prompt
## Prompt Re-ranking

> **EN:**
> The prompt structure is simple but effective. You provide Claude with the user's question and all the candidate documents, then ask it to return the most relevant ones in order ask it to return the most relevant ones in order of decreasing relevance.

**VI:** Cấu trúc prompt rất đơn giản nhưng hiệu quả. Bạn cung cấp cho Claude câu hỏi của người dùng cùng tất cả các tài liệu ứng viên, sau đó yêu cầu Claude trả về những tài liệu liên quan nhất theo thứ tự mức độ liên quan giảm dần.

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

> **EN:**
> {
>   "document_ids": str[] # List document ids, {k} elements long, sorted in order of decreasing relevance
> }

**VI:** {\n  "document_ids": str[] # Danh sách document ID, gồm {k} phần tử, sắp xếp theo mức độ liên quan giảm dần\n}

```
```

## Efficiency Considerations
## Cân nhắc về hiệu năng

> **EN:**
> A key optimization is using document IDs instead of asking Claude to return full text chunks. If you asked Claude to return the complete text of each relevant document, you'd waste time waiting for it to copy large amounts of text.

**VI:** Một tối ưu quan trọng là sử dụng document ID thay vì yêu cầu Claude trả về toàn bộ nội dung text chunk. Nếu yêu cầu Claude trả về đầy đủ văn bản của từng tài liệu liên quan, bạn sẽ tốn thời gian chờ mô hình sao chép lại lượng lớn văn bản.

> **EN:**
> Instead, assign each text chunk a unique ID ahead of time, then ask Claude to return just those IDs in the preferred order. This makes the re-ranking process much faster while still giving you the reordered results you need.

**VI:** Thay vào đó, hãy gán trước cho mỗi text chunk một ID duy nhất, rồi chỉ yêu cầu Claude trả về các ID đó theo thứ tự ưu tiên. Cách này giúp quá trình re-ranking nhanh hơn nhiều mà vẫn cho ra danh sách kết quả đã sắp xếp lại đúng như bạn cần.

## Implementation
## Triển khai

> **EN:**
> The re-ranker function gets called automatically after your initial hybrid search completes. Here's the basic structure:

**VI:** Hàm re-ranker sẽ được gọi tự động sau khi bước hybrid search ban đầu hoàn tất. Dưới đây là cấu trúc cơ bản:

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

> **EN:**
> You can integrate this into your retriever by passing the re-ranker function as a parameter:

**VI:** Bạn có thể tích hợp hàm này vào retriever bằng cách truyền hàm re-ranker như một tham số:

```
retriever = Retriever(bm25_index, vector_index, reranker_fn=reranker_fn)
```

## Results
## Kết quả

> **EN:**
> The re-ranking approach shows clear improvements. When testing the query "what did the eng team do with INC-2023-Q4-011?", the Software Engineering section now correctly appears first, ahead of the Cybersecurity section. Claude successfully identified that the user was specifically asking about the engineering team's involvement with the incident.

**VI:** Phương pháp re-ranking mang lại sự cải thiện rõ rệt. Khi kiểm thử với truy vấn `"what did the eng team do with INC-2023-Q4-011?"`, mục Software Engineering giờ đây đã xuất hiện đầu tiên một cách chính xác, xếp trên mục Cybersecurity. Claude đã nhận diện thành công rằng người dùng đang hỏi cụ thể về sự tham gia của nhóm engineering đối với sự cố này.

## Trade-offs
## Các đánh đổi cần cân nhắc

> **EN:**
> Re-ranking comes with trade-offs to consider:

**VI:** Re-ranking đi kèm với một số đánh đổi mà bạn cần cân nhắc:

> **EN:**
> - Increased latency: You now need to wait for an additional LLM call to complete

**VI:** - Độ trễ tăng lên: Bạn phải chờ thêm một lệnh gọi LLM hoàn tất

> **EN:**
> - Improved accuracy: The LLM can understand context and intent better than pure similarity scores

**VI:** - Độ chính xác được cải thiện: LLM hiểu ngữ cảnh và ý định tốt hơn so với điểm tương đồng thuần túy

> **EN:**
> - Cost considerations: Each search now requires an LLM API call

**VI:** - Chi phí: Mỗi lần tìm kiếm giờ đây đòi hỏi thêm một lệnh gọi LLM API

> **EN:**
> For many applications, the accuracy improvement justifies the additional latency and cost, especially when precise retrieval is critical for your use case.

**VI:** Với nhiều ứng dụng, mức độ cải thiện về độ chính xác hoàn toàn xứng đáng với độ trễ và chi phí tăng thêm, đặc biệt khi khả năng truy xuất chính xác đóng vai trò then chốt cho use case của bạn.

#### Downloads
#### Tải xuống

> **EN:**
> - [006_reranking.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289192) *(tải từ trang bài học)*

**VI:** - [006_reranking.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289192) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289192) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289192) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The hybrid-based retrieval approach that we have implemented is working pretty well. So as we saw at the end of the last video, if we search for what happened with this incident, we're going to get first the cybersecurity and then software engineering. However, there are still some weak points inside our retrieval process. Let me show you an example. I'm going to update the query here to be, what do the engineering team? And notice I put in not engineering, but just in abbreviation of ENG. What do the engineering team do with incident 2023? So now that I am asking specifically about the engineering team and the incident, I would kind of expect to see section two pop up a little bit. Because remember, section two is about software engineering and the software engineering team and inside of the body of the section, there is mention of this incident.

**VI [00:00]:** Phương pháp hybrid-based retrieval (truy xuất kết hợp) mà chúng ta đã triển khai hoạt động khá tốt. Như bạn đã thấy ở cuối video trước, nếu tìm kiếm xem chuyện gì đã xảy ra với sự cố này, kết quả đầu tiên chúng ta nhận được là mục an ninh mạng (cybersecurity), rồi mới đến kỹ thuật phần mềm (software engineering). Tuy nhiên, quy trình truy xuất của chúng ta vẫn còn một số điểm yếu. Để tôi cho bạn xem một ví dụ. Tôi sẽ cập nhật truy vấn ở đây thành: "what do the engineering team" — và lưu ý là tôi không viết đầy đủ "engineering" mà chỉ viết tắt là "ENG" — "What do the engineering team do with incident 2023?". Khi tôi hỏi cụ thể về nhóm engineering và sự cố này, lẽ ra tôi kỳ vọng mục số hai sẽ được đẩy lên cao hơn một chút. Bởi vì hãy nhớ rằng, mục số hai nói về software engineering và nhóm software engineering, và bên trong nội dung của mục đó có đề cập đến sự cố này.

> **EN [00:47]:** So now this query in my mind personally, I think this really is the most relevant section. But if I rerun this, we're going to see that we still end up getting section 10 and then section 2. So it's clear that even though we have added in a lot of complexity, well, again, still a couple of rough edges. So in this video, we're going to take a look at yet another technique that we can add in to improve our retrieval accuracy. This technique is referred to as re-ranking. And the idea behind this is super simple. After going through everything that we just covered in the last video, so we're going to still run our vector index and the BM25 index and merge the results, we're then going to add in another post-processing step. Something called a re-ranker.

**VI [00:47]:** Vì vậy, với truy vấn này, cá nhân tôi cho rằng đây thực sự là mục liên quan nhất. Nhưng nếu chạy lại, chúng ta vẫn thấy kết quả trả về mục 10 trước rồi mới đến mục 2. Rõ ràng là dù đã thêm vào khá nhiều logic phức tạp, kết quả vẫn còn một vài điểm chưa ổn. Vì thế trong video này, chúng ta sẽ tìm hiểu thêm một kỹ thuật nữa có thể bổ sung để cải thiện độ chính xác của quá trình truy xuất. Kỹ thuật này được gọi là re-ranking (xếp hạng lại). Ý tưởng đằng sau nó cực kỳ đơn giản. Sau khi thực hiện toàn bộ quy trình mà chúng ta vừa học ở video trước — tức là vẫn chạy vector index cùng BM25 index và gộp các kết quả lại — chúng ta sẽ thêm một bước hậu xử lý nữa, gọi là re-ranker.

> **EN [01:29]:** The re-ranker is going to take some number of our search results and pass them off to Claude inside of a prompt. So here's a sample prompt that we might use for a re-ranker. We are going to ask Claude to take a look at the user's question, specifically what happened with incident so and so, and then we're going to provide all the different documents that we have currently found that seem to be somehow related to the user's question. And then we're going to give Claude a very simple task. We're going to ask Claude to return the three most relevant. And it doesn't have to be three, just me some number of the most relevant documents in order of decreasing relevance. So in other words, go through all the supposedly relevant documents and just reorder them or re-rank them so that the most relevant document is at the top.

**VI [01:29]:** Re-ranker sẽ lấy một số lượng kết quả tìm kiếm nhất định và đưa chúng vào trong một prompt gửi cho Claude. Đây là một prompt mẫu mà chúng ta có thể dùng cho re-ranker. Chúng ta sẽ yêu cầu Claude xem xét câu hỏi của người dùng — cụ thể là chuyện gì đã xảy ra với sự cố X — rồi cung cấp tất cả các tài liệu khác nhau hiện đã tìm thấy có vẻ liên quan đến câu hỏi đó. Sau đó, chúng ta giao cho Claude một nhiệm vụ rất đơn giản: yêu cầu Claude trả về ba tài liệu liên quan nhất — không nhất thiết phải là ba, chỉ cần một số lượng tài liệu liên quan nhất định theo thứ tự mức độ liên quan giảm dần. Nói cách khác, hãy duyệt qua tất cả các tài liệu được cho là liên quan và sắp xếp hoặc xếp hạng lại chúng sao cho tài liệu liên quan nhất nằm ở trên cùng.

> **EN [02:14]:** So Claude is going to take in the instructions and of course it's going to execute the task perfectly and send us back a reorder list of relevant documents. To understand how this really works, let's take a look at a notebook where I have implemented this reranking strategy. So back over here, I've opened up a new notebook called 006 underscore reranking. There is a ton of setup code inside of here, and then eventually we get to the implementation of a function called re-rankerfn. This function is going to be called automatically by the retriever, after we have ran the initial search process with the vector index and the BM25 index. So we've already gotten back the initial results, we've already merged them, and now we're going to take these merge results and pass them into this re-ranker function. So we are going to iterate over all those documents that we found.

**VI [02:14]:** Claude sẽ tiếp nhận hướng dẫn, thực hiện nhiệm vụ này một cách chính xác và trả về cho chúng ta danh sách các tài liệu liên quan đã được sắp xếp lại. Để hiểu rõ cơ chế hoạt động thực tế, hãy cùng xem một notebook nơi tôi đã triển khai chiến lược re-ranking này. Quay lại đây, tôi đã mở một notebook mới tên là `006_reranking`. Bên trong có rất nhiều mã thiết lập, và sau đó chúng ta sẽ đến phần triển khai của một hàm tên là `re-rankerfn`. Hàm này sẽ được retriever gọi tự động sau khi chúng ta chạy quá trình tìm kiếm ban đầu với vector index và BM25 index. Như vậy, chúng ta đã có các kết quả ban đầu, đã gộp chúng lại, và giờ đây chúng ta sẽ lấy các kết quả đã gộp đó truyền vào hàm re-ranker này. Sau đó, chúng ta sẽ duyệt qua tất cả các tài liệu đã tìm thấy.

> **EN [03:01]:** We're going to print them up in a nicely formatted XML structure. We're then going to insert that list into a larger prompt, the one you see right here. This prompt is asking Claude to take a look at the user's question and take a look at the documents that we have found already. We are then going to ask Claude to return a list of documents in order of decreasing relevance. So the first documents we get back should be the most relevant results. Then as usual, we're going to go ahead and use a Assistant Message Prefill and a Stop Sequence just to ensure that we get back some well-formatted JSON. Remember, we could use tools here to ensure that we get back well-structured JSON, but in this case, it would be a lot of extra work just to get some structured data back.

**VI [03:01]:** Chúng ta sẽ định dạng chúng thành một cấu trúc XML gọn gàng, rồi chèn danh sách đó vào một prompt lớn hơn — chính là prompt bạn đang thấy ở đây. Prompt này yêu cầu Claude xem xét câu hỏi của người dùng và các tài liệu chúng ta đã tìm thấy. Tiếp theo, chúng ta yêu cầu Claude trả về một danh sách tài liệu theo thứ tự mức độ liên quan giảm dần, sao cho những tài liệu đầu tiên nhận lại phải là các kết quả phù hợp nhất. Sau đó như thường lệ, chúng ta sẽ dùng Assistant Message Prefill và Stop Sequence để đảm bảo nhận về dữ liệu JSON đúng định dạng. Lưu ý rằng ở đây ta cũng có thể dùng tools để đảm bảo nhận được JSON có cấu trúc chuẩn, nhưng trong trường hợp này làm vậy sẽ hơi cồng kềnh chỉ để lấy về một ít dữ liệu có cấu trúc.

> **EN [03:44]:** And I think using this Prefill with the Stop Sequence is definitely appropriate. Now, before I say anything else, there's something I want to clarify that might be a little confusing. You'll notice that in this prompt, I'm referring to some document IDs all over the place. But in the diagram I showed you just a moment ago, there is no mention of any IDs whatsoever. So what are these document IDs exactly? Well, it really comes down to efficiency. If we use the prompt I showed you in that diagram just a moment ago and asked Claude to just give us back the most relevant documents or text chunks, we're essentially asking Claude to send us back the full text of every single text chunk. This would be extremely inefficient because we would just be sitting around and waiting for Claude to copy the text out of each individual chunk. So a better solution would be to generate some random IDs ahead of time and assign them to each document or essentially text chunk. And then ask Claude to just return those IDs. This will be significantly more efficient because Claude can return just a very simple little bit of text that's going to tell us the exact order of chunks that we should be making use of. Well,

**VI [03:44]:** Và tôi thấy việc dùng Prefill kết hợp với Stop Sequence ở đây là hoàn toàn hợp lý. Bây giờ, trước khi nói tiếp, có một điều tôi muốn làm rõ vì có thể hơi gây nhầm lẫn. Bạn sẽ thấy trong prompt này, tôi nhắc đến các document ID ở khắp mọi nơi. Nhưng trong sơ đồ tôi vừa chiếu cho bạn lúc nãy lại không hề đề cập đến bất kỳ ID nào cả. Vậy chính xác thì các document ID này là gì? Thực ra tất cả đều xuất phát từ bài toán hiệu năng. Nếu ta dùng đúng prompt như trong sơ đồ lúc nãy và yêu cầu Claude trả về trực tiếp các tài liệu hoặc text chunk liên quan nhất, về cơ bản ta đang bắt Claude gửi lại toàn bộ văn bản của từng text chunk. Điều này sẽ cực kỳ kém hiệu quả vì ta phải ngồi chờ Claude sao chép lại toàn bộ nội dung từ từng chunk một. Vì vậy, giải pháp tốt hơn là tạo trước một số ID ngẫu nhiên rồi gán cho từng tài liệu — hay nói đúng hơn là từng text chunk — sau đó chỉ yêu cầu Claude trả về các ID đó. Cách này hiệu quả hơn rất nhiều, vì Claude chỉ cần trả về một đoạn văn bản rất ngắn gọn để cho chúng ta biết chính xác thứ tự các chunk cần sử dụng.

> **EN [04:47]:** now that we understand how everything is working, let's actually run the notebook and see if we get some reasonable results. Now, I've already ran all the different cells inside of here. Make sure you run all the cells as well. I'll go down a little bit and get down to the very bottom here. We're going to ask that same question as before. What happened with incident 2023? So I'll run that and I'll get back same results we had previously back when we had the just hybrid approach. So I got section 10 and then section two. So nothing bad. But now I'm going to update the query. to the one that gave us just a little bit of trouble a moment ago with the hybrid approach. So what did the engineering team do with Incident 2023? And again, my expectation here, my real hope is to see section two pop up to the top. There's no guarantee that's going to happen. You might get different results than I, but that's personally what I'm going to hope for. So I'm going to run this. And then sure enough, we do, in fact, get software engineering popped up to the top. So that's definitely a good result. Claude has noticed that the user query here really cared about specifically the software

**VI [04:47]:** Bây giờ chúng ta đã hiểu cách mọi thứ vận hành, hãy chạy thử notebook và xem liệu có thu được kết quả hợp lý hay không. Ở đây tôi đã chạy sẵn toàn bộ các cell rồi. Bạn nhớ cũng chạy hết tất cả các cell nhé. Tôi sẽ cuộn xuống một chút để đến phần cuối cùng ở đây. Chúng ta sẽ đặt lại câu hỏi giống như trước: "What happened with incident 2023?" (Chuyện gì đã xảy ra với sự cố 2023?). Tôi sẽ chạy câu lệnh này và nhận lại đúng kết quả như trước đây khi chỉ dùng phương pháp hybrid: kết quả trả về là mục 10 rồi đến mục 2. Cũng không tệ. Nhưng bây giờ tôi sẽ cập nhật query sang câu hỏi vừa gây ra một chút khó khăn cho phương pháp hybrid lúc nãy: "What did the engineering team do with Incident 2023?" (Đội ngũ kỹ thuật đã làm gì với sự cố 2023?). Một lần nữa, kỳ vọng của tôi ở đây—điều tôi thực sự mong đợi—là thấy mục 2 vọt lên vị trí đầu tiên. Không có gì đảm bảo điều đó chắc chắn sẽ xảy ra; bạn có thể nhận được kết quả khác với tôi, nhưng cá nhân tôi kỳ vọng như vậy. Giờ tôi sẽ chạy thử. Và quả nhiên, phần kỹ thuật phần mềm (software engineering) thực sự đã được đẩy lên đầu. Đây chắc chắn là một kết quả tốt. Claude đã nhận thấy rằng query của người dùng ở đây đặc biệt quan tâm đến đội ngũ kỹ thuật

> **EN [05:51]:** engineering team and their relationship to this incident. Well, adding in this re-ranker was definitely a success. On the downside, it increases the latency of our search pipeline, because now we have to wait for a Claude to resolve. But on the plus side, it also without a doubt increases the accuracy of our search pipeline.

**VI [05:51]:** phần mềm và mối liên hệ của họ với sự cố này. Rõ ràng là việc bổ sung re-ranker này đã thành công. Về mặt hạn chế, nó làm tăng độ trễ (latency) của pipeline tìm kiếm, vì giờ đây chúng ta phải chờ Claude xử lý xong. Nhưng bù lại, không còn nghi ngờ gì nữa, nó giúp nâng cao độ chính xác của pipeline tìm kiếm.
