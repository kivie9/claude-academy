# 7.5 — Implementing the RAG flow
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289186
- **Bản tiếng Anh nguyên gốc:** [`05-implementing-the-rag-flow.en.md`](./05-implementing-the-rag-flow.en.md)
- **Video bài giảng:** Video Player - 07 - 005 - Implementing the Rag Flow.mp4
- **File phụ đề (.srt):** [`07-05-implementing-the-rag-flow.en.srt`](../../transcripts/07-05-implementing-the-rag-flow.en.srt)
- **Tệp đính kèm trên trang bài học:** [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289186), [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289186)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we understand the RAG flow conceptually, let's implement it step by step using a practical example. We'll work through all five stages of the RAG process, from chunking text to finding relevant documents for user queries.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Setting Up the Vector Database
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> For this implementation, we'll use a custom VectorIndex class that provides the basic functionality we need for storing and searching embeddings. The class handles vector storage, distance calculations (using cosine similarity), and document retrieval.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Five-Step RAG Implementation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Let's walk through each step of the RAG process:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 1: Chunk the Text by Section
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> First, we need to break our source document into manageable chunks. We'll use the same section-based chunking approach from earlier:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
chunks = chunk_by_section(text)
```

> **EN:**
> This splits our report.md file into logical sections that we can process individually.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 2: Generate Embeddings for Each Chunk
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Next, we convert each text chunk into a numerical embedding that captures its semantic meaning:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
embeddings = generate_embedding(chunks)
```

> **EN:**
> These embeddings allow us to perform mathematical comparisons between different pieces of text.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 3: Store Embeddings in the Vector Database
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Now we create our vector store and populate it with our embeddings and their associated text:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
store = VectorIndex()

for embedding, chunk in zip(embeddings, chunks):
    store.add_vector(embedding, {"content": chunk})
```

> **EN:**
> Notice that we store both the embedding and the original text content. This is crucial because when we retrieve similar embeddings later, we need access to the actual text, not just the numerical vectors. The embedding alone isn't useful to us as developers - we need the human-readable content it represents.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Step 4: Generate an Embedding for the User Query
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When a user asks a question, we need to convert their query into the same embedding space as our stored documents:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
user_embedding = generate_embedding("What did the software engineering dept do last year?")
```

### Step 5: Search for Relevant Documents
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Finally, we search our vector store to find the most relevant chunks:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
results = store.search(user_embedding, 2)

for doc, distance in results:
    print(distance, "\n", doc["content"][0:200], "\n")
```

> **EN:**
> This returns the two most similar chunks along with their cosine distance scores.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The diagram above illustrates how the vector database processes a user query. When we ask a question, it gets converted to an embedding vector, and the database finds the stored vectors that are "closest" to it in the high-dimensional space.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding the Results
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When we run this example with the query about the software engineering department, we get back two relevant sections:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Section 2: Software Engineering - Project Phoenix Stability Enhancements (distance: 0.71)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Methodology section (distance: 0.72)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The lower the distance score, the more similar the content is to our query. Both results are relevant to our question about what the software engineering department accomplished.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Store Content with Embeddings
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You might wonder why we store the original text alongside each embedding. The reason is practical: embeddings are just arrays of numbers that have no direct meaning to humans. When our search returns the most similar embeddings, we need the actual text content to understand what was found and to use it in generating responses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Some implementations store just an ID that points back to the original text, but for simplicity, we're storing the content directly with each vector.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What's Next
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This implementation covers the core RAG workflow, but there are still improvements we can make. In real-world applications, you might encounter scenarios where this basic approach doesn't work as expected, and we'll explore those refinements in upcoming sections.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289186) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289186) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand the entire rag flow, we're going to walk through an example inside of another notebook called 003 VectorDB. So in this notebook, I've provided a sample implementation of a vector database. And I've called it Claude vector index right here. If you want to, feel free to take a glance at it, but I'll walk through everything you need to understand about it. Now in this notebook, we're going to walk through the entire rag flow by implementing five different steps, the same five steps we just spoke about in the last video. So let's get to it. Step number one, I have already opened up the file and read the text from it, specifically our report.md file, which should be in the same directory as the notebook.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:40]:** So in step one, we're going to chunk the text by section. I've already added in a function to help with that. So the same chunk by section function we had previously. So to do our chunking, chunking process, I'll say chunks is chunk by section and pass in all that text. And now just to test things out and make sure I've got everything working correctly, I'll try printing out chunks at about two. And I should see a printout of the table of contents. And then if I go to three, I should see the next section down and then the next section and so on. Then, on to step two. In step two, we're going to create an embedding for each chunk. We will call generate embedding, and pass in all the chunks, and then assign the result to embeddings.

**VI [00:40]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:30]:** Next up, in step three, we are going to create an instance of the vector store. Once the store has been created, we will then loop over all the different pairs of chunks and embeddings. We're going to zip them together, and then as we take each pair, we're going to insert them into the store. We'll do that with a four embedding and chunk in zip embeddings and chunks. And again, for each of those different pairs of embeddings and chunks, we'll do a store, add, vector, put the embedding in. And then as the second argument, we'll put in a dictionary with content of chunk. Now, I went over this step rather quickly. So let's do a quick aside and explain why we are looping over all these things, why we are chunking it, and why we are adding in this extra dictionary with the content of chunk. As we just discussed, eventually at some point in time, we're going to reach out to our vector database and give back a list of all the different related embeddings to the input. Now, when we get back this list right here, just getting the number by itself, just getting the embedding is not really useful to us because the embedding doesn't really have a lot of meaning to you and

**VI [01:30]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:33]:** I as developers. What we really care about is the text associated with that embedding. So usually whenever you store these different embeddings inside of your vector database, you're also going to include either the text from the chunk that the embedding was generated from, or at least the ID of the chunk, something to at least point you back to the original chunk text. So in this case, I'm going to include the original chunk text along with each embedding. Again, just so when we do the look up later on, and I get back the most similar chunks, I've got the actual text that I'm looking for now onto step four. So in step four, at some point in time in the future, a user is going to ask us a question. We need to take that question and generate an embedding for it. So I'll make a user embedding by calling Claude 3.7 Sonnet. And then my question here is going to be, what did the software engineering department do last year. Finally, on just at five, where we are going to try to find some relevant documents.

**VI [02:33]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:32]:** So I want to search the store with the embedding and I want to find the two most relevant chunks. Not just the most relevant, I want to get the two chunks that seem to be most relevant to this question right here. So for that, I'll do a results store.search. I'm going to pass in the user embedding And I'm going to pass in another argument here of two because I want to find the two most relevant chunks. And then I will print out for doc and distance in results. I'm going to print out the distance, a new line, and then the documents content. And because each chunk here is really, really large, I'm going to print out just the first 200 characters. And then another new line like so. And I'll run this. And there's our result.

**VI [03:32]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:24]:** So we get back section two as our best result. We also see the cosine distance here. So it's 0.71. And the next closest chunk is at .72, and that was the methodology section. So these were the two chunks that were found most relevant for the user query that we just submitted. All right, so that is our entire rag workflow. Now all this works, but there is one or two scenarios where everything doesn't quite work as expected. So there are still a couple of improvements we could add into our workflow. And let's start to discuss those in just a moment.

**VI [04:24]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
