# 6.8 — Reranking results
**Tiêu đề (VI):** Xếp hạng lại kết quả
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775
- **Bản tiếng Anh nguyên gốc:** [`08-reranking-results.en.md`](./08-reranking-results.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The hybrid retrieval approach we've built works well, but there are still some rough edges. When you search for specific terms or use abbreviations, the results might not be perfectly ordered. For example, asking "What did the eng team do with INC-2023-Q4-011?" might return the cybersecurity section first, even though the software engineering section is more relevant to that specific query.

**VI:** Phương pháp truy xuất kết hợp (hybrid retrieval) mà chúng ta vừa xây dựng hoạt động khá tốt, nhưng vẫn còn một vài điểm chưa hoàn hảo. Khi bạn tìm kiếm các thuật ngữ cụ thể hoặc dùng từ viết tắt, kết quả trả về có thể chưa được sắp xếp tối ưu. Ví dụ, khi hỏi "What did the eng team do with INC-2023-Q4-011?", hệ thống có thể trả về phần an ninh mạng (cybersecurity) trước, dù phần kỹ thuật phần mềm (software engineering) mới thực sự liên quan hơn đến câu truy vấn đó.

## LLM-Based Re-ranking
## Re-ranking dựa trên LLM

> **EN:**
> Re-ranking adds another post-processing step after merging results from your vector index and BM25 index. The concept is straightforward: take your search results and ask Claude to reorder them based on relevance to the user's question.

**VI:** Re-ranking (xếp hạng lại) bổ sung thêm một bước hậu xử lý sau khi hợp nhất kết quả từ vector index và BM25 index. Ý tưởng rất đơn giản: lấy các kết quả tìm kiếm của bạn và yêu cầu Claude sắp xếp lại chúng dựa trên mức độ liên quan đến câu hỏi của người dùng.

> **EN:**
> Here's how the process works:

**VI:** Quy trình hoạt động như sau:

> **EN:**
> - Run your hybrid search (vector + BM25) as usual

**VI:** - Chạy tìm kiếm kết hợp (vector + BM25) như bình thường

> **EN:**
> - Merge the results like before

**VI:** - Hợp nhất các kết quả như trước

> **EN:**
> - Pass the merged results to a re-ranker function

**VI:** - Truyền các kết quả đã hợp nhất vào một hàm re-ranker

> **EN:**
> - The re-ranker sends everything to Claude with a specific prompt

**VI:** - Re-ranker gửi toàn bộ dữ liệu đó cho Claude kèm theo một prompt cụ thể

> **EN:**
> - Claude returns a reordered list of the most relevant documents

**VI:** - Claude trả về danh sách các tài liệu liên quan nhất đã được sắp xếp lại

## System Prompts
## System Prompt

> **EN:**
> The re-ranking prompt is designed to be clear and specific. You provide Claude with the user's question and all the documents that seem relevant, then ask for a simple task: return the most relevant documents in order of decreasing relevance.

**VI:** Prompt dùng cho re-ranking được thiết kế rõ ràng và cụ thể. Bạn cung cấp cho Claude câu hỏi của người dùng cùng tất cả các tài liệu có vẻ liên quan, rồi giao một nhiệm vụ đơn giản: trả về những tài liệu liên quan nhất theo thứ tự mức độ liên quan giảm dần.

> **EN:**
> A typical prompt structure looks like this:

**VI:** Một cấu trúc prompt điển hình sẽ trông như sau:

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

## Efficiency Considerations
## Cân nhắc về hiệu năng

> **EN:**
> Asking Claude to return full text chunks would be inefficient - you'd be waiting for Claude to copy large amounts of text. Instead, assign each text chunk a unique ID ahead of time. Then ask Claude to return just those IDs in the correct order.

**VI:** Việc yêu cầu Claude trả về toàn bộ nội dung các đoạn văn bản (text chunk) sẽ rất kém hiệu quả — bạn sẽ phải chờ Claude sao chép lại lượng lớn văn bản. Thay vào đó, hãy gán sẵn cho mỗi đoạn văn bản một ID duy nhất từ trước. Sau đó chỉ cần yêu cầu Claude trả về đúng các ID đó theo thứ tự chính xác.

> **EN:**
> This approach is much faster because Claude only needs to return a simple list like `["1p5g", "51n3", "ab83"]` instead of copying entire document sections.

**VI:** Cách tiếp cận này nhanh hơn nhiều vì Claude chỉ cần trả về một danh sách đơn giản như `["1p5g", "51n3", "ab83"]` thay vì phải sao chép lại toàn bộ các phần tài liệu.

## Implementation
## Triển khai

> **EN:**
> The re-ranker function gets called automatically by your retriever after the initial hybrid search. Here's the basic structure:

**VI:** Hàm re-ranker sẽ được retriever gọi tự động sau bước tìm kiếm kết hợp ban đầu. Dưới đây là cấu trúc cơ bản:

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

## Results
## Kết quả

> **EN:**
> When you test the re-ranker with queries like "What did the eng team do with INC-2023-Q4-011?", you should see more relevant results at the top. Claude understands the context and can identify that a query about the engineering team should prioritize the software engineering section over other sections that merely mention the incident.

**VI:** Khi bạn kiểm thử re-ranker với các câu truy vấn như "What did the eng team do with INC-2023-Q4-011?", bạn sẽ thấy những kết quả liên quan hơn được đưa lên đầu. Claude hiểu được ngữ cảnh và nhận biết rằng một câu hỏi về nhóm kỹ thuật (engineering team) nên ưu tiên phần kỹ thuật phần mềm hơn so với các phần khác vốn chỉ nhắc thoáng qua sự cố đó.

> **EN:**
> The trade-off is clear: re-ranking increases latency because you need to wait for Claude's response, but it significantly improves search accuracy by leveraging Claude's understanding of context and relevance.

**VI:** Sự đánh đổi ở đây rất rõ ràng: re-ranking làm tăng độ trễ vì bạn phải chờ phản hồi từ Claude, nhưng lại cải thiện đáng kể độ chính xác khi tìm kiếm nhờ tận dụng khả năng hiểu ngữ cảnh và mức độ liên quan của Claude.

#### Downloads
#### Tải xuống

> **EN:**
> - [006_reranking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775) *(tải từ trang bài học)*

**VI:** - [006_reranking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276775) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The hybrid based retrieval approach that we have implemented is working pretty well. So as we saw at the end of the last video, if we search for what happened with this incident, we're going to get first the cybersecurity and then software engineering. However, there are still some weak points inside our retrieval process. Let me show you an example. I'm going to update the query here to be, "What did the engineering team?" And notice I put in not engineering, but just in abbreviation of ENG. What do the engineering team do with incident 2023? So now that I am asking specifically about the engineering team and the incident, I would kind of expect to see section two pop up a little bit.

**VI [00:00]:** Phương pháp truy xuất kết hợp mà chúng ta vừa triển khai hoạt động khá ổn. Như bạn đã thấy ở cuối video trước, nếu tìm kiếm xem chuyện gì đã xảy ra với sự cố này, chúng ta sẽ nhận được phần an ninh mạng trước rồi mới đến phần kỹ thuật phần mềm. Tuy nhiên, quy trình truy xuất vẫn còn một số điểm yếu. Để tôi cho bạn xem một ví dụ. Tôi sẽ cập nhật câu truy vấn thành: "Nhóm kỹ thuật đã làm gì?" — và để ý là tôi không gõ đầy đủ "engineering", mà chỉ dùng từ viết tắt "ENG". Nhóm ENG đã làm gì với sự cố 2023? Lúc này, khi tôi hỏi cụ thể về nhóm kỹ thuật và sự cố đó, tôi kỳ vọng phần hai sẽ được đẩy lên cao hơn một chút.

> **EN [00:38]:** Because remember, section two is about software engineering and the software engineering team. And inside of the body of this section, there is mention of this incident. So now this query in my mind personally, I think this really is the most relevant section. But if I rerun this, we're going to see that we still end up getting section 10 and then section two. So it's clear that even though we have added in a lot of complexity, well, again, still a couple of rough edges. So in this video, we're going to take a look at yet another technique that we can add in to improve our retrieval accuracy. This technique is referred to as re-ranking. And the idea behind this is super simple.

**VI [00:38]:** Bởi vì hãy nhớ rằng, phần hai nói về kỹ thuật phần mềm và nhóm kỹ thuật phần mềm. Và trong nội dung phần này có nhắc đến sự cố đó. Theo đánh giá của tôi, với câu truy vấn này thì đây thực sự là phần liên quan nhất. Nhưng nếu chạy lại, chúng ta vẫn nhận được phần 10 trước rồi mới đến phần hai. Rõ ràng là dù đã thêm vào khá nhiều bước xử lý phức tạp, hệ thống vẫn còn vài điểm chưa mượt. Vì vậy trong video này, chúng ta sẽ tìm hiểu thêm một kỹ thuật nữa có thể bổ sung để cải thiện độ chính xác khi truy xuất. Kỹ thuật này được gọi là re-ranking (xếp hạng lại). Và ý tưởng đằng sau nó cực kỳ đơn giản.

> **EN [01:16]:** After going through everything that we just covered in the last video , so we're going to still run our vector index and the BM25 index and merge the results, we're then going to add in another post processing step, something called a re-ranker. The re-ranker is going to take some number of our search results and pass them off to Claude inside of a prompt. So here's a sample prompt that we might use for a re-ranker. We are going to ask Claude to take a look at the user's question, specifically what happened with incident so and so, and then we're going to provide all the different documents that we have currently found that seem to be somehow related to the user's question. And then we're going to give Claude a very simple task.

**VI [01:16]:** Sau khi thực hiện toàn bộ các bước đã học ở video trước — tức là vẫn chạy vector index và BM25 index rồi hợp nhất kết quả — chúng ta sẽ thêm một bước hậu xử lý nữa gọi là re-ranker. Re-ranker sẽ lấy một số lượng kết quả tìm kiếm và đưa chúng vào prompt để gửi cho Claude. Đây là một prompt mẫu mà chúng ta có thể dùng cho re-ranker. Chúng ta yêu cầu Claude xem xét câu hỏi của người dùng, cụ thể là chuyện gì đã xảy ra với sự cố này, đồng thời cung cấp toàn bộ các tài liệu hiện tìm được có vẻ liên quan đến câu hỏi đó. Sau đó, chúng ta giao cho Claude một nhiệm vụ rất đơn giản.

> **EN [01:54]:** We're going to ask Claude to return the three most relevant. And it doesn't have to be three, just some number of the most relevant documents in order of decreasing relevance. So in other words, go through all the supposedly relevant documents and just reorder them or re-rank them so that the most relevant document is at the top. So Claude is going to take in the instructions and of course, it's going to execute the task perfectly and send us back a reorder list of relevant documents. To understand how this really works, let's take a look at a notebook where I have implemented this re- ranking strategy. So back over here, I've opened up a new notebook called 006 underscore re-ranking.

**VI [01:54]:** Chúng ta yêu cầu Claude trả về ba tài liệu liên quan nhất — không nhất thiết phải là ba, chỉ cần một số lượng nhất định các tài liệu liên quan nhất theo thứ tự giảm dần. Nói cách khác, hãy rà soát toàn bộ các tài liệu được cho là có liên quan và sắp xếp lại, hay re-rank chúng, sao cho tài liệu liên quan nhất nằm ở trên cùng. Claude sẽ tiếp nhận chỉ dẫn này, tất nhiên là thực hiện hoàn hảo nhiệm vụ và gửi lại cho chúng ta danh sách tài liệu liên quan đã được sắp xếp lại. Để hiểu rõ cách hoạt động thực tế, hãy cùng xem một notebook nơi tôi đã triển khai chiến lược re-ranking này. Quay lại đây, tôi đã mở sẵn một notebook mới tên là 006_reranking.

> **EN [02:33]:** There is a ton of setup code inside of here, and then eventually we get to the implementation of a function called re-ranker fn. This function is going to be called automatically by the retriever after we have ran the initial search process with the vector index and the bm25 index. So we've already gotten back the initial results. We've already merged them and now we're going to take these merge results and pass them into this re-ranker function. So we are going to iterate over all those documents we found. We're going to print them up in a nicely formatted XML structure. We're then going to insert that list into a larger prompt, the one you see right here. This prompt is asking Claude to take a look at the user's question and take a look at the documents that we have found already.

**VI [02:33]:** Bên trong có khá nhiều code thiết lập ban đầu, và sau đó chúng ta sẽ đến phần triển khai một hàm tên là re-ranker fn. Hàm này sẽ được retriever tự động gọi sau khi chúng ta chạy quá trình tìm kiếm ban đầu với vector index và BM25 index. Nghĩa là chúng ta đã lấy về các kết quả ban đầu, đã hợp nhất chúng, và giờ sẽ truyền các kết quả đã hợp nhất đó vào hàm re-ranker này. Chúng ta sẽ duyệt qua tất cả tài liệu tìm được, định dạng chúng gọn gàng theo cấu trúc XML, rồi chèn danh sách đó vào một prompt lớn hơn — chính là prompt bạn đang thấy trên màn hình. Prompt này yêu cầu Claude xem xét câu hỏi của người dùng cùng các tài liệu chúng ta đã tìm được.

> **EN [03:15]:** We are then going to ask Claude to return a list of documents in order of decreasing relevance. So the first documents that we get back should be the most relevant results. Then as usual, we're going to go ahead and use a assistant message pre-fill and a stop sequence just to ensure that we get back some well formatted JSON. Remember, we could use tools here to ensure that we get back well- structured JSON, but in this case, it would be a lot of extra work just to get some structured data back. And I think using this pre-fill with the stop sequence is definitely appropriate. Now, before I say anything else, there is something I want to clarify that might be a little confusing.

**VI [03:15]:** Tiếp theo, chúng ta yêu cầu Claude trả về danh sách các tài liệu theo thứ tự mức độ liên quan giảm dần. Như vậy, những tài liệu đầu tiên nhận lại sẽ là kết quả liên quan nhất. Sau đó như thường lệ, chúng ta tiếp tục sử dụng kỹ thuật assistant message pre-fill và stop sequence để đảm bảo kết quả trả về là JSON đúng định dạng. Lưu ý là chúng ta hoàn toàn có thể dùng tool ở đây để ép dữ liệu trả về có cấu trúc JSON chuẩn, nhưng trong trường hợp này làm vậy sẽ tốn thêm khá nhiều công sức chỉ để lấy về một ít dữ liệu có cấu trúc. Vì thế tôi thấy dùng pre-fill kết hợp stop sequence ở đây là hoàn toàn hợp lý. Trước khi đi tiếp, có một điểm tôi muốn làm rõ vì có thể hơi gây nhầm lẫn.

> **EN [03:52]:** You'll notice that in this prompt, I'm referring to some document IDs all over the place. But in the diagram, I showed you just a moment ago, there is no mention of any IDs whatsoever. So what are these document IDs exactly? Well, it really comes down to efficiency. If we use the prompt, I showed you that diagram just a moment ago, and asked Claude to just give us back the most relevant documents or text chunks, we're essentially asking Claude to send us back the full text of every single text chunk. This would be extremely inefficient because we would just be sitting around and waiting for Claude to copy the text out of each individual chunk. So a better solution would be to generate some random IDs ahead of time and assign them to each document or essentially text chunk.

**VI [03:52]:** Bạn sẽ thấy trong prompt này tôi nhắc đến các document ID ở khắp nơi. Nhưng trong sơ đồ tôi vừa trình bày lúc nãy lại không hề đề cập đến ID nào cả. Vậy các document ID này thực chất là gì? Câu trả lời nằm ở vấn đề hiệu năng. Nếu chúng ta dùng đúng prompt trong sơ đồ vừa rồi và bảo Claude trả về các tài liệu hoặc đoạn văn bản liên quan nhất, về cơ bản là chúng ta đang bắt Claude gửi lại toàn bộ nội dung văn bản của từng đoạn. Điều đó sẽ cực kỳ kém hiệu quả vì ta phải ngồi chờ Claude sao chép lại từng đoạn văn bản một. Giải pháp tốt hơn là tạo sẵn các ID ngẫu nhiên từ trước rồi gán cho từng tài liệu, hay nói chính xác là từng đoạn văn bản.

> **EN [04:34]:** And then ask Claude to just return those IDs. This will be significantly more efficient because Claude can return just a very simple little bit of text that's going to tell us the exact order of chunks that we should be making use of. Well, now that we understand how everything is working, let's actually run the notebook and see if we get some reasonable results. Now, I've already ran all the different cells inside of here. Make sure you run all the cells as well. I'll go down a little bit and get down to the very bottom here. We're going to ask that same question as before. What happened with incident 2023? So I'll run that and I'll get back same results we had previously back when we had the just hybrid approach.

**VI [04:34]:** Sau đó chỉ cần yêu cầu Claude trả về các ID đó thôi. Cách này hiệu quả hơn nhiều vì Claude chỉ cần xuất ra một đoạn văn bản rất ngắn gọn cho chúng ta biết chính xác thứ tự các đoạn cần sử dụng. Giờ thì khi đã hiểu mọi thứ vận hành ra sao, hãy chạy thử notebook để xem kết quả thu được có hợp lý không. Tôi đã chạy sẵn toàn bộ các cell trong đây rồi — bạn cũng nhớ chạy hết các cell nhé. Tôi sẽ kéo xuống gần cuối cùng này. Chúng ta vẫn sẽ hỏi lại câu hỏi như trước: chuyện gì đã xảy ra với sự cố 2023? Tôi chạy câu lệnh đó và sẽ nhận lại đúng những kết quả như trước đây khi mới chỉ dùng phương pháp kết hợp (hybrid).

> **EN [05:13]:** So I got section 10 and then section two, so nothing bad. But now I'm going to update the query to the one that gave us just a little bit of trouble a moment ago with the hybrid approach. So what did the engineering team do with incident 2023? And again, my expectation here, my real hope is to see section two pop up to the top. There's no guarantee that's going to happen. You might get different results than I, but that's personally what I 'm going to hope for. So I'm going to run this and then sure enough, we do in fact get software engineering popped up to the top. So that's definitely a good result. Claude has noticed that the user query here really cared about specifically the software engineering team and their relationship to this incident.

**VI [05:13]:** Vậy là tôi nhận được phần 10 rồi đến phần 2, kết quả cũng không tệ. Nhưng bây giờ tôi sẽ cập nhật truy vấn thành câu từng gây cho chúng ta một chút rắc rối lúc nãy khi dùng phương pháp kết hợp (hybrid). Cụ thể là: đội ngũ kỹ thuật đã làm gì với sự cố 2023? Và một lần nữa, kỳ vọng của tôi ở đây, điều tôi thực sự mong đợi là thấy phần 2 được đẩy lên đầu. Không có gì đảm bảo điều đó sẽ xảy ra. Bạn có thể nhận được kết quả khác với tôi, nhưng cá nhân tôi vẫn kỳ vọng như vậy. Giờ tôi sẽ chạy truy vấn này, và quả nhiên phần kỹ thuật phần mềm đã thực sự được đẩy lên vị trí đầu tiên. Đây chắc chắn là một kết quả tốt. Claude đã nhận ra rằng truy vấn của người dùng ở đây thực sự quan tâm cụ thể đến đội ngũ kỹ thuật phần mềm và mối liên hệ của họ với sự cố này.

> **EN [05:55]:** While adding in this re-ranker was definitely a success. On the downside, it increases the latency of our search pipeline because now we have to wait for a call to Claude to resolve. But on the plus side, it also without a doubt increases the accuracy of our search pipeline.

**VI [05:55]:** Việc bổ sung bộ xếp hạng lại (re-ranker) này chắc chắn là một thành công. Về mặt hạn chế, nó làm tăng độ trễ của pipeline tìm kiếm vì giờ đây chúng ta phải chờ một lời gọi tới Claude xử lý xong. Nhưng về mặt tích cực, nó chắc chắn giúp nâng cao độ chính xác cho pipeline tìm kiếm của chúng ta.
