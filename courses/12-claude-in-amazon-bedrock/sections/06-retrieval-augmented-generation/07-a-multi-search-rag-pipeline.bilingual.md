# 6.7 — A multi-search RAG pipeline
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779
- **Bản tiếng Anh nguyên gốc:** [`07-a-multi-search-rag-pipeline.en.md`](./07-a-multi-search-rag-pipeline.en.md)
- **Video bài giảng:** Video Player - 09 - 007 - A Multi-Search RAG Pipeline.mp4
- **File phụ đề (.srt):** [`06-07-a-multi-search-rag-pipeline.en.srt`](../../transcripts/06-07-a-multi-search-rag-pipeline.en.srt)
- **Tệp đính kèm trên trang bài học:** [005_hybrid_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779), [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779), [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you have both semantic search (vector embeddings) and lexical search (BM25) working independently, the next step is combining them into a unified search pipeline. This hybrid approach leverages the strengths of both methods to deliver more accurate results.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Building a Unified Interface
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Both search implementations share nearly identical APIs - they both have `add_document()` and `search()` methods. This consistency makes it straightforward to wrap them in a single `Retriever` class that coordinates between the two approaches.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Retriever acts as a coordinator that:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Receives a user's question

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Forwards it to both the VectorIndex and BM25Index

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Collects results from both systems

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Merges the results using a ranking algorithm

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Reciprocal Rank Fusion
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The challenge lies in merging results from different search methods. Each system returns results with different scoring mechanisms, so you can't simply combine scores directly. Instead, we use a technique called Reciprocal Rank Fusion (RRF).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how RRF works with a practical example. Suppose your VectorIndex returns results ranked as: Section 2, Section 7, Section 6. Meanwhile, your BM25Index returns: Section 6, Section 2, Section 7.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> To merge these results, you create a combined table showing each text chunk's rank from both systems:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The RRF formula calculates a score for each document:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
RRF_score(d) = Σ(1 / (k + rank_i(d)))
```

> **EN:**
> Where `k` is a constant (typically 60, though 1 works well for clearer results) and `rank_i(d)` is the rank of document `d` in the i-th ranking system.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For each text chunk, you calculate:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Section 2: 1.0/(1+1) + 1.0/(1+2) = 0.833

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Section 7: 1.0/(1+2) + 1.0/(1+3) = 0.583

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Section 6: 1.0/(1+3) + 1.0/(1+1) = 0.75

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After sorting by score, the final ranking becomes: Section 2 (first), Section 6 (second), Section 7 (third).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The Retriever class implementation is straightforward:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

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

> **EN:**
> The key insight is that the RRF algorithm creates a unified ranking by considering how well each document performs across all search systems, rather than relying on any single scoring method.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Testing the Hybrid Approach
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When testing with a query like "what happened with INC-2023-Q4-011?", the hybrid approach delivers significantly better results than either method alone. Instead of getting unexpected results from pure vector search, you now get the most relevant cybersecurity incident report first, followed by related software engineering content.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Extensibility
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The beauty of this design is its modularity. Since each search index implements the same interface (`add_document()` and `search()`), you can easily add new search methodologies to the system. Whether it's a different embedding model, a specialized domain search, or any other retrieval technique, as long as it follows the established API, it integrates seamlessly into the hybrid pipeline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This hybrid search approach represents a significant improvement in retrieval accuracy by combining the semantic understanding of vector search with the precise keyword matching of lexical search, all unified through the mathematically sound RRF ranking algorithm.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [005_hybrid_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We now have an implementation for semantic search and an implementation for lexical search. So now we need to wire these things up together. Let me show you how we're going to do that. The first thing to notice is that the implementation for both these searching functionalities have the almost exact same public API. So we have a vector index class on the left hand side that has methods like add document and search. And we have almost identical methods inside of our BM25 index as well. So to connect these two things together into a single search pipeline, we're going to wrap them up inside of a new class that we will call Retriever. This Retriever is going to receive a user's question and then forward it on to the search methods of vector index and BM25 index.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:42]:** The Retriever will then receive the results from both them and figure out some way of actually merging the results together. Now it turns out that the merge operation is actually a little bit tricky. So I want to go into a little bit of detail on how you can merge the results that are coming out of these different search methodologies to combine the results together. We're going to use a technique known as reciprocal rank fusion. The easiest way to understand this technique is to go through an example. So let's do that right now. Let's imagine that we run a search on the vector index and we get outputs of section two, seven, and then six. And then we do the same exact search on BM25 and we get six, two, and seven. So now we need to take these two lists of results and combine them together in some way.

**VI [00:42]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:24]:** To do so, I'm going to take all the search results and put them together on a single table, like so. So now I've got text chunk two, seven, and six and I've recorded the rank from the vector index output and the rank from the BM25 index output. And to be clear, when I'm talking about rank, I just mean kind of search output position. So rank one, two, three, rank one, two, three, I'm just kind of putting those same exact numbers on this chart down here. Once I have all those ranks in place, I'm then going to apply a formula. Here's the exact formula right here and I know it looks really terrible, but don't worry, it's not as complicated as it looks. Here's how it works.

**VI [01:24]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:00]:** For every rank column we have, so like that column right there and that column right there, we're going to write out a separate term. So here's the term for the first column, here's the term for the second column. In the first term, we're going to write out one over one plus whatever number is right there. So we end up with one over one plus one. And then the second term will be one over one plus whatever number is right there. So one over one plus two. Once we have calculated the score for each text chunk, we're then going to sort the table based upon score from greatest to least. So we'd end up with something like this. So we'd end up with text chunk for section two as being the most relevant search result.

**VI [02:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:40]:** Section six would be the second most and section seven would be the least relevant. And this kind of makes sense. We can kind of visually confirm that these outputs make sense if you just look at the individual rank outputs from each search methodology. So section two was rank one and two. That means, hey, in general, it's trending up towards the top. Section six is one and three. That's kind of like in the middle. It has a good score and a bad score. And then section seven is two and three. And so it trends down towards the bottom. So with a visual inspection, the results I think do make a decent amount of sense. All right, so now that we understand how we're going to combine the results together, let's go back over to our Jupiter notebook.

**VI [02:40]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:19]:** And we're going to take a look at a sample implementation of a retriever class and a sample implementation of merging the results. Okay, so back over here, I move on to the next notebook, which is 005 hybrid. Once again, there's a lot of setup up here. So I've got the vector database implementation, the BM25 implementation. And now I've added in a implementation for the retriever class as well. The retriever has method of add document. And if you call add document, it's just going to take whatever document you pass in and pass it off to each of the different indexes that are contained inside the retriever. So in our case, our indexes are the vector index and the BM25 index.

**VI [03:19]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:00]:** Then the retriever also has a search function. If you pass in some query text to it, that query text will be passed off to each of the different indexes that are contained inside the retriever. We then take all the results that come back and combine them together. So here's the merge logic that implements that reciprocal rank fusion. All right, so time to do a little test here. Now I want to recall what led us down this entire path was back on our vector database implementation. So this notebook over here, we found that if we search for something like, what happened with incident 2023, we got back some unexpected results where we had section 10, which was good as the first result.

**VI [04:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:41]:** And then section three was the second result. And that was really unexpected. We want that second result to be software engineering. So when we now run this hybrid approach that combines together multiple different indexes, my hope is that we're going to get first section 10 and then whatever section the software engineering one is. I think it's section two. So let's test this out inside of our new notebook. I'm going to go down to the bottom and I'll do a results is retriever, search what happened with incident 2023, Q4011. And I'm going to get the first three search results. And then once again, I'm going to print them all out, like so.

**VI [04:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:24]:** And I'll do the score, a new line, the content of the document with just the first 200 lines. And then just a little separator between each chunk. So I'm going to run this. And now we get a some much better search results than what we have before. So I've got section 10, and then section two, exactly what we wanted. And then section five, but that one's not super relevant here. So we now have a much better output by combining together these two different search techniques. And the nice thing about this is we were able to author each of these indexes kind of in isolation.

**VI [05:24]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:01]:** They're their own separate classes. And because we made each implementation have the same exact API with that search function and the add document function, we were able to easily wrap them up into this larger retriever class. So if you wanted to, we could absolutely add in some additional search index here that maybe implements some other completely different searching functionality. And as long as it has that search function and the add document function, we can very easily add it, have it generate some results and then merge the results along with the results coming from the other search methodologies as well. Okay, so let's say this is a good success, but we're not quite done yet.

**VI [06:01]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:39]:** There's still some other techniques we're gonna go over to improve the accuracy of our rag pipeline.

**VI [06:39]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
