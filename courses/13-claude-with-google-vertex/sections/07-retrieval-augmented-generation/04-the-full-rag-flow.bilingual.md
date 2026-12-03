# 7.4 — The full RAG flow
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289190
- **Bản tiếng Anh nguyên gốc:** [`04-the-full-rag-flow.en.md`](./04-the-full-rag-flow.en.md)
- **Video bài giảng:** Video Player - 07 - 004 - The Full RAG Flow.mp4
- **File phụ đề (.srt):** [`07-04-the-full-rag-flow.en.srt`](../../transcripts/07-04-the-full-rag-flow.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we've covered the basics of RAG, text chunking, and embeddings, let's walk through the complete RAG pipeline step by step. This detailed example will show you exactly how all the pieces fit together in a real implementation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 1: Chunk Your Source Text
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> First, we take our source document and break it into manageable chunks. For this example, we'll use two simple text sections:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Section 1: Medical Research - "This year saw significant strides in our understanding of XDR-47, a 'bug' we have not seen before."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Section 2: Software Engineering - "This division dedicated significant effort to studying various infection vectors in our distributed systems"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 2: Generate Embeddings
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Next, we convert each text chunk into numerical embeddings. To make this easier to understand, let's imagine we have a perfect embedding model that always returns exactly two numbers, and we know what each number represents:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In our imaginary model:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - First number: How much the text talks about medicine

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Second number: How much the text talks about software engineering

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> So our medical research section gets `[0.97, 0.34]` - very medical, somewhat software-related due to the word "bug". The software engineering section gets `[0.30, 0.97]` - very software-focused, but "infection vectors" has medical connotations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Normalization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before storing these embeddings, they go through a normalization process that scales each vector to have a magnitude of 1.0. This is typically handled automatically by your embedding API, but it's important to understand it happens.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After normalization, our embeddings become `[0.944, 0.331]` and `[0.295, 0.955]`. We can visualize these on a unit circle where both points lie exactly on the circle's edge.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 3: Store in Vector Database
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The normalized embeddings get stored in a vector database - a specialized database optimized for storing, comparing, and searching through long lists of numbers like our embeddings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> At this point, we pause. All the work so far has been preprocessing that happens ahead of time. Now we wait for a user to submit a query.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 4: Process User Query
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When a user asks a question like "I'm curious about the company. In particular, what did the software engineering dept do this year?", we run their query through the same embedding model.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This query gets embedded as `[0.1, 0.89]` - low medical score, high software engineering score. After normalization, it becomes `[0.112, 0.993]`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 5: Find Similar Embeddings
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Now we ask the vector database: "Find the stored embedding that's closest to this user query embedding." The database returns the software engineering section because it's the most similar.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> But how does the database determine "closest"? It uses cosine similarity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cosine Similarity
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The vector database calculates the cosine of the angle between vectors to measure similarity. This gives us a number between -1 and 1:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 1.0 = vectors point in exactly the same direction (very similar)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 0.0 = vectors are perpendicular (unrelated)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - -1.0 = vectors point in opposite directions (very different)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In our example:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - User query vs Software Engineering: cosine similarity = 0.983 (very similar!)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - User query vs Medical Research: cosine similarity = 0.398 (less similar)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cosine Distance
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You'll often see "cosine distance" in vector database documentation. This is simply `1 - cosine similarity`, which flips the scale so that smaller numbers mean more similar:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 0.0 = very similar

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 1.0 = perpendicular

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 2.0 = completely opposite

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 6: Build the Final Prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Finally, we take the user's question and the most relevant text chunk (software engineering section) and combine them into a prompt for Claude:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
Answer the user's question about the financial document.

<user_question>
How many bugs did engineers fix this year?
</user_question>

<report>
## Section 2: Software Engineering
This division dedicated significant effort to studying various infection vectors in our distributed systems
</report>
```

> **EN:**
> And that's the complete RAG pipeline! The system successfully found the most relevant context for the user's software engineering question and provided it to Claude for generating an informed response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This process happens automatically every time a user submits a query, allowing Claude to answer questions based on your specific documents rather than just its general training knowledge.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** At this point in the module, I've given you a high-level overview of how that RAG pipeline works. We've spoken a little bit about text chunking, and we've got just a taste of text embeddings. So now we're going to take these three different topics, our high-level overview of the RAG process, text embeddings and text chunking, and we're going to merge them all together and really understand the entire RAG pipeline. So we're going to go through a complete RAG example and go through a lot of detail and really understand everything step by step. So let's get to it. Step number one, just as before, we're going to take some source document and chunk it into separate pieces of text. So for this example, I'm going to assume I just have two pieces of text here, just section one, medical research, and section two, software engineering. Step two, we're going to generate embeddings for each of these different chunks of text. Now in this example, we're going to pretend that we have this imaginary super perfect embedding model. And this embedding model has two very important characteristics. First, we're going to assume that always returns embeddings of length two, so just two separate numbers. And we're going to also assume that we know

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:03]:** exactly what each number is really scoring about the source text. Remember, in reality, that's not the case. But in this scenario, we're going to imagine we know exactly what each number is really talking about. So we're going to say that the first number is how much the text is talking about the medical field, and the second is how much the text is talking about software engineering. So for the first chunk of text, when we embed it, this thing is definitely talking about medical research. So I would give it maybe a score of .97 to say, yes, absolutely, this is very much talking about the medical field. And then it also uses the term bug, which has a slight software engineering connotation. In addition, medical itself is pretty heavy on software engineering. So I'm going to give it a score of .34 for software engineering. then for the second piece of text here. Well, it's definitely talking about software engineering, so I'm going to give it a score of .97 for that. And then it also mentions infection vectors, which has that connotation of medicine. So I'll give it a slightly higher medicine score as well of .3. Now that we have generated these embeddings, We're going to go through

**VI [01:03]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:07]:** an extra little step of mathematics here, something referred to as normalization. Now, you do not really have to understand normalization that much. This is already going to be done for you in the vast majority of cases by the embedding API that you are using. This normalization step is going to scale the magnitude of each of these pairs of vectors to 1.0. And if you don't understand that terminology, totally fine. Don't sweat it too much. Just understand that we're going to do a slight little adjustment to the actual magnitude of each number. Once we have generated these embeddings and normalized them, we can kind of visualize them on a plot like this. So on this plot, I've drawn a unit circle, and each of our points representing both those embeddings will lie exactly on the circle because we have normalized their lengths to exactly one. So we've got the software engineering section up here, and here's medical research over here. So now that we have these embeddings, we're going to move on to the next step. In this step, we are going to take these embeddings and store them inside of something called a vector database. This is a database that has been optimized for storing, comparing, and looking up long lists of numbers exactly like

**VI [02:07]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:11]:** what our embeddings are. Now, at this point in time, we pause, we take a break, because this is all been pre-processing work that we did ahead of time. So at this point, we just sit around and wait for a user to actually submit a query to our application. So we will imagine that at some point in time, finally, a user will come to our app and maybe type into a chatbot or something like that in their question or their query. Maybe in this case, their question is going to be something like, I'm curious about the company, in particular, what did the software engineering department do this year? Now at this point in time, we're going to take that user's question and we're going to run it through the exact same imaginary embedding model. In this scenario, because the user's question is asking specifically about software engineering, I'll give it a score of 0.89. And then because it's also talking about company and again software engineering is kind of tied up in the medical field, I'll give it a very slight medical score as well of 0.1. Now that we have this embedding, we're going to go and go through that normalization step again. And then finally, we're going to make use of our vector

**VI [03:11]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:16]:** database. We're going to take the user's query. We're going to feed it into the vector database and say, please search through all the vectors we have stored inside of you and give us the vector that is closest in nature to this one. So in our case, I would kind of expect to get back Section 2 software engineering because that's kind of what the user asked about over here. But let me tell you exactly what is happening inside of the vector database that is able to give us this very closely related result. Okay, so a little bit of math here, don't worry, won't be too much. So when we take the user's query and add it onto this chart, we can see right away that visually the user's query is just really close to software engineering. So you and I as humans, we could look at this chart and say, oh yeah, clearly these two things are very close. The user's query is very similar to software engineering. So obviously, if we want to find some chunks inside the vector database related to the user query, this would be the one that we want.

**VI [04:16]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:13]:** But of course, we are using computers here. And our computer doesn't actually just make a chart like this and then look at it. There's some actual calculation going on behind the scenes. So let's examine exactly what that calculation is. And it's kind of important for you to know it because eventually when you start using vector databases, they're going to use a lot of terminology that's related to this kind of math going on behind the scenes. And to actually interface well with the vector database, you kind of need to have at least a very basic understanding of the math. So that's why I want you to understand it. All right, here's a high-level look at the map that is being done inside of your vector database. To find which embeddings are most similar to the user's query, we want to calculate something called the cosine similarity. This is the cosine of the angle between the user's query and each of the other embeddings stored in the database. So we'd want to find the angle A, right here, and take the cosine of it, and angle B right here, and take the cosine of it. The math for this is shown on the right-hand side. The result of this calculation will be a number between negative 1 and 1. If we get a result close to 1,

**VI [05:13]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:17]:** as we did right here, then that means that we have found an embedding very similar to the user's query. Results closer to negative 1 mean we have found an embedding that are not at all similar to the user's query. In our case, the cosine similarity between our user query and the software engineering chunk is 0.983, meaning that these two embeddings are very similar. So this is a sign to us that we would want to take the software engineering chunk of text and include it in our prompt with the user's question. Now, before we move on, one other quick thing that's going to be a little confusing right now, but it's going to be very, very helpful to know later on when you start working with vector databases. In a lot of vector database documentation, you're going to see something referred to as a cosine distance. This is different than the cosine similarity. It is calculated as one minus the cosine similarity. As adjustment is often done, just to give us an easier to interpret number. With a cosine distance, values close to zero mean you have a large similarity. And larger values than that mean we have less similarity.

**VI [06:17]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:19]:** Again, this is something you're going to see very often in vector database documentation. So just be aware of it whenever you see the term cosine distance and cosine similarity. So now that we understand some of this math at a very high level, let's get back on track. Once we have found a text chunk with a high similarity to the user's question, we're going to take the user's question, add it into our prompt, and the text chunk that we found that's most relevant and put that into our prompt as well. We then take that prompt and send it off to Claude. And that's the entire process in great, great detail. So now that we understand everything from start to finish with all the kind of tech behind the scenes going on and even some of the math, let's start to implement this inside of a notebook in just a moment.

**VI [07:19]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
