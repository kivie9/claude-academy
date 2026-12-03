# 6.6 — BM25 lexical search
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776
- **Bản tiếng Anh nguyên gốc:** [`06-bm25-lexical-search.en.md`](./06-bm25-lexical-search.en.md)
- **Video bài giảng:** Video Player - 09 - 006 - BM25 Lexical Search.mp4
- **File phụ đề (.srt):** [`06-06-bm25-lexical-search.en.srt`](../../transcripts/06-06-bm25-lexical-search.en.srt)
- **Tệp đính kèm trên trang bài học:** [004_bm25.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776), [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776), [004_bm25_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building a RAG pipeline, you'll quickly discover that semantic search alone doesn't always return the best results. Sometimes you need exact keyword matches that semantic search might miss. The solution is to combine semantic search with lexical search using a technique called BM25.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Problem with Semantic Search Alone
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Let's say you're searching for a specific incident ID like "INC-2023-Q4-011" in a document. While this exact term appears multiple times in relevant sections, semantic search might return unrelated sections that seem semantically similar but don't actually contain the specific information you need.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This happens because semantic search focuses on meaning rather than exact text matches. When you need precise keyword matching, you need a different approach.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Hybrid Search Strategy
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The solution is to run both semantic and lexical searches in parallel, then merge the results. This gives you the best of both worlds:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Semantic search - Finds conceptually related content using embeddings

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Lexical search - Finds exact keyword matches using classic text search

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Merged results - Combines both approaches for better overall relevance

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How BM25 Works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> BM25 (Best Match 25) is a popular algorithm for lexical search in RAG pipelines. Here's how it processes a search query:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The algorithm follows these key steps:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Tokenize the query - Break the user's question into individual terms

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Count term frequency - See how often each term appears across all documents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Weight terms by rarity - Terms used less frequently get higher importance scores

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Score documents - Find text chunks that contain more instances of the higher-weighted terms

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key insight is that rare terms like "INC-2023-Q4-011" are much more important for search relevance than common words like "a" or "the".

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementing BM25 Search
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's how to set up a BM25 search system:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
# Create a BM25 store
store = BM25Index()

# Add documents to the store
for chunk in chunks:
    store.add_document({"content": chunk})

# Search the store
results = store.search("What happened with INC-2023-Q4-011?", 3)
```

> **EN:**
> The BM25 implementation maintains a similar API to your vector store, with `add_document()` and `search()` methods. This consistency makes it easy to use both systems together.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Better Search Results
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you run the same query through BM25 that failed with semantic search alone, you get much better results. The algorithm correctly prioritizes sections that contain the exact incident ID, ranking them higher than sections that might be semantically related but don't contain the specific term you're looking for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The search results now properly surface the Software Engineering section and Cybersecurity section that actually discuss the incident, rather than returning unrelated content like Financial Analysis.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Next Steps
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Now that you have both semantic and lexical search systems working independently, the next step is to merge their results. This hybrid approach will give you the semantic understanding of embeddings combined with the precision of keyword matching, creating a more robust search experience for your RAG pipeline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [004_bm25.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [004_bm25_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We've got the first iteration of our rag pipeline put together. Everything looks good right now, but we're going to very quickly realize that, well, maybe we are not getting the best search results. Let me show you an example. If you open up the report.md file and scroll down just a little bit to the software engineering section, here it is right here, you'll notice that it has the statement of INC, which is short for incident 2023 Q4 011, and it looks like that search term occurs three times inside of this paragraph. So here's one right here, two right there, three right here. And if I continue searching throughout the document, I'll see that it is also mentioned down here inside of section 10, cyber security and analysis. It's mentioned inside the header and then one time inside the actual paragraph itself right there. Now I want to try searching for this term, this incident 2023 Q4 011 and we're just going to see what happens. In other words, what search results do we actually get back using semantic search? So back inside of my notebook, I'm going to update the user query right here to be what happened with incident 2023. Then I'm going to

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:06]:** rerun all cells and we'll see what result we get. All right, so take a look at this. It's a little bit surprising result. We get section 10, which is good. That's definitely the result we would want to see first in the list, because section 10 is all about this incident. But then very surprisingly, the next result is section three, financial analysis. Well, if you open up section three, right here, you'll notice that nowhere inside of section three is that incident ever mentioned. So we are getting some output from our semantic search that is a little bit surprising here. What we really want to get back was section 10, and then section two.

**VI [01:06]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:45]:** But what we got was section 10, and then unfortunately, section three. And section three appears to be completely irrelevant when it comes to investigating this incident. So even though the semantic search technique we put together is really fantastic, and it's going to work well a lot of the time, there are these corner cases where it really just doesn't quite work as expected. So let's take a look at a technique we can use to improve our search results and hopefully get the results we want, which is section 10, and then section two. All right, so here's the general strategy we are going to use. Whenever a user asks a question, we're going to feed that question into our semantic search side of the equation, which is generating those embeddings and using the vector database. But then in parallel, at the same time, we're also going to implement a separate lexical search system. Now lexical search is more like classic text search, where we are going to break down the user's question into individual words, and then trying to find chunks of text that seem to include those words.

**VI [01:45]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:44]:** Once we go through the search process in both different systems, we 'll get two sets of results, and then we will merge the results together. And the hope here is that we'll get a little bit better balance of search results, where we get both the kind of semantic aspect and the plain text search aspect included in one result set. So hopefully we will eventually get a result that looks like this over here. Now to implement this lexical search, there are a tremendous number of methods for implementing text search. But a very common method that you're going to see used in rag pipelines, like the one we are building right now, is a technique referred to as BM 25. Now this is short for best match 25. In the rest of this video, I'm going to give you a high level overview of how this algorithm works. And we're going to take a look at a notebook that actually implements BM 25. So we'll be able to play around with it directly and see what kind of search results we get. So here's the general idea behind the BM 25 algorithm. Now again , I'm going to give you a high level overview, and I'm going to leave out a couple of smaller steps just to simplify things and make

**VI [02:44]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:47]:** it easier to understand. Everything is going to begin with us receiving a user's query. And let's imagine this case, they put in a search string like this right here, just a so the word a, and then incident 2023 key for 011. In step one, we're going to token ize the user's query. And that means we're going to break it up into separate chunks. There are different ways in which we can tokenize a user's query. But right now we're going to use a very simple method, which is to just remove punctuation and break up the term all terms based upon spaces. So in this case, I would end up with separate search query terms of a and an incident 2023. Next, we're going to see how often each of these different search terms occurs across all of our different documents, or in our case, really text chunks. So let's imagine that we only have two text chunks in this scenario. So we're going to see how often the word a and the word incident blah, blah, blah, occurs across each of these chunks. And it looks like this first chunk right here has a right there, a right there. And then the second one has a a. So in total, I would count all those up,

**VI [03:47]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:51]:** and I would have five a's. And then I would see how often I have incident 2023. It looks like there's only one right here. So I'd end up with a frequency of one. Next up, we're going to assign a relative importance to each term based upon its usage frequency. So in the case of the word a, it was used five times. And because it was used rather often, we're going to say this term is not super important because it is used all the place across all of our different documents, or an again, our case are text chunks. But incident 2023, that was used very infrequently, which means it is probably going to be of greater search importance. Then finally, in the last step, we're going to find the text chunk that uses the higher weighted terms more often. So in this case, the first text chunk right here, it only has two a's, whereas the second one has three a's. But a's are not super important because they're used rather frequently across all of our different chunks. However, text chunk one uses incident 2023 one time, and that is a highly weighted term. It's a really important term. So

**VI [04:51]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:55]:** in this case, we would say, this is probably our best text chunk. And we would want to return this as a prime search result. Now again, to see all this in action, let's take a look at a quick J upyter notebook. So back inside of my editor, I'm going to find a new notebook. This one is called 004 underscore BM25. Again, at the top, I've got some code relating to chunking by section. I then got a basic implementation of BM25 in the form of this class called BM25 index. So I'm going to collapse that cell, make sure I run it. I'm going to read the contents of our report file. And then we're going to go through three separate steps here. We're going to first chunk the text by section. We're going to create a BM25 index store, and we're going to add each text chunk to it. And then we're going to attempt to search the store . And once again, our hope here is that we're going to maybe get some search results that look a little bit closer to this, maybe not exactly these results. But I definitely want to see the sections that use incident 2023 before I ever see some results that don't include that search term at

**VI [05:55]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:00]:** all. So let's see how we do. Okay, let's take care of step one here. We need to chunk the text by section. So we've gone over this a couple times now, we'll say chunks is chunk by section with text. Next up, I'm going to create a store. And I'm going to loop over all my chunks and add them in as documents to the store. So I'll say for chunk in chunks, store, add document. And I'll pass in the dictionary with a content of chunk. I'm going to run that. And now finally, I'm going to search over the store. I'll say store search. And I'll use that same term that I used in the previous notebook that did not give us the very good results. So I'll ask what happened with incident 2023 Q 4011. And I'm going to ask for the first three search results.

**VI [07:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:56]:** And then I'm going to print up the results very nicely just so we can interpret them really well. We'll say for doc distance in results, and I'll print out the distance, a new line, doc with content. And again, I'm only going to print out the first 200 lines. And then how about a new line, a couple of separators and another new line. I'm going to run this and we'll see what we get. All right, so that's a much better search result than what we had before. Now I'm going to see software engineering first, and then cybersecurity after that, and then methodology down here. So now I am actually prioritizing the sections that use the most important search term inside my query, which was the incident 2023. And you'll notice that I don't really have quite as much importance around the other terms like what happened with those aren't quite as

**VI [07:56]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
