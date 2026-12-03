# 6.4 — The full RAG flow
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276774
- **Bản tiếng Anh nguyên gốc:** [`04-the-full-rag-flow.en.md`](./04-the-full-rag-flow.en.md)
- **Video bài giảng:** Video Player - 09 - 004 - The Full RAG Flow.mp4
- **File phụ đề (.srt):** [`06-04-the-full-rag-flow.en.srt`](../../transcripts/06-04-the-full-rag-flow.en.srt)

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
> Next, we convert each text chunk into numerical embeddings. To make this concept clear, let's imagine we have a perfect embedding model that always returns exactly two numbers, and we know what each number represents:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In our imaginary model:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - First number: How much the text talks about the medical field

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Second number: How much the text talks about software engineering

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> So our medical research section gets an embedding of `[0.97, 0.34]` - very medical, somewhat software-related due to the word "bug". The software engineering section gets `[0.30, 0.97]` - very software-focused, but "infection vectors" has medical connotations.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Normalization
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before storing these embeddings, they go through a normalization process that scales each vector to have a magnitude of 1.0. This is typically handled automatically by your embedding API, but it's important to understand that it happens.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> After normalization, our embeddings become `[0.944, 0.331]` and `[0.295, 0.955]`. We can visualize these on a unit circle where each point lies exactly on the circle's edge.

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

## How Similarity Works: Cosine Similarity
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The vector database uses cosine similarity to determine which embeddings are most similar. This measures the cosine of the angle between two vectors.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Key points about cosine similarity:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Results range from -1 to 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Values close to 1 mean very similar

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Values close to 0 mean perpendicular (unrelated)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Values close to -1 mean completely opposite

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The calculation uses the dot product formula: `cos(a) = (A · B) / (||A|| · ||B||)`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In our example, the user query has a cosine similarity of 0.983 with the software engineering chunk and only 0.398 with the medical research chunk. The software engineering chunk is clearly the better match.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cosine Distance
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You'll often see "cosine distance" in vector database documentation. This is simply `1 - cosine similarity`, which gives us an easier-to-interpret number where:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Values close to 0 mean high similarity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Larger values mean less similarity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 6: Build the Final Prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Finally, we take the user's question and the most relevant text chunk we found, then combine them into a prompt for Claude:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The prompt includes both the user's question and the relevant context from our document, allowing Claude to provide an informed answer based on the specific information in our knowledge base.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Complete Flow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> That's the entire RAG pipeline from start to finish:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Chunk source documents

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Generate embeddings for each chunk

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Store embeddings in a vector database

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - When a user asks a question, embed their query

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Find the most similar stored embeddings using cosine similarity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add the relevant chunks to a prompt with the user's question

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Send the enhanced prompt to Claude for a response

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Understanding this process and the math behind it will help you work effectively with vector databases and debug issues when your RAG system isn't returning the results you expect.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** At this point in the module, I've given you a high level overview of how that rag pipeline works. We've spoken a little bit about text chunking and we've got just a taste of text embeddings. So now we're going to take these three different topics, our high level overview of the rag process, text embeddings and text chunking, and we're going to merge them all together and really understand the entire rag pipeline. So we're going to go through a complete rag example and go through a lot of detail and really understand everything step by step. So let's get to it. Step number one, just as before, we're going to take some source document and chunk it into separate pieces of text. So for this example, I'm going to assume I just have two pieces of text here, just section one, medical research and section two, software engineering. Step two , we're going to generate embeddings for each of these different chunks of text. Now in this example, we're going to pretend that we have this imaginary super perfect embedding model. And this embedding model has two very important characteristics. First, we're going to assume that it always returns embeddings of length two, so just two separate numbers. And we're going to also assume that we know exactly what each

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:04]:** number is really scoring about the source text. Remember, in reality, that is not the case. But in this scenario, we're going to imagine we know exactly what each number is really talking about. So we're going to say that the first number is how much the text is talking about the medical field. And the second is how much the text is talking about software engineering. So for the first chunk of text, when we embed it, this thing is definitely talking about medical research. So I would give it maybe a score of 0.97 to say, yes, absolutely, this is very much talking about the medical field. And then it also uses the term bug, which has a slight software engineering connotation. In addition, medical itself is pretty heavy on software engineering. So I'm going to give it a score of three, four, four software engineering. Then for the second piece of text here, well, it's definitely talking about software engineering. So I'm going to give it a score of 0.97 for that.

**VI [01:04]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:54]:** And then it also mentions infection vectors, which has that con notation of medicine. So I'll give it a slightly higher medicine score as well of 0.3. Now that we have generated these embeddings, we're going to go through an extra little step of mathematics here, something referred to as normalization. Now you do not really have to understand normalization that much. This is already going to be done for you in the vast majority of cases by the embedding API that you are using. This normalization step is going to scale the magnitude of each of these pairs of vectors to 1.0. And if you don't understand that terminology, totally fine. Don't sweat it too much. Just understand that we're going to do a slight little adjustment to the actual magnitude of each number. Once we have generated these embeddings and normalized them, we can kind of visualize them on a plot like this. So on this plot, I've drawn a unit circle and each of our points representing both those embeddings will lie exactly on the circle because we have normalized their lengths to exactly 1. So we've got the software engineering section up here, and here's medical research over

**VI [01:54]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:55]:** here. So now that we have these embeddings, we're going to move on to the next step. In this step, we are going to take these embeddings and store them inside of something called a vector database. This is a database that has been optimized for storing, comparing, and looking up long lists of numbers exactly like what our embeddings are. Now at this point in time, we kind of pause, we take a break because this has all been pre-processing work that we did ahead of time. So at this point, we kind of just sit around and wait for a user to actually submit a query to our application. So we will imagine that at some point in time, finally, a user will come to our app and maybe type into a chatbot or something like that, either a question or their query. Maybe in this case, their question is going to be something like, I'm curious about the company, in particular, what did the software engineering department do this year? Now at this point in time, we're going to take that user's question and we're going to run it through the exact same imaginary embedding model. In this scenario, because the user's question is asking specifically about software engineering, I'll give it a score of 0.89. And then because it's also talking about

**VI [02:55]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:58]:** company and again, software engineering is kind of tied up in the medical field, I'll give it a very slight medical score as well of 0.1. Now that we have this embed ding, we're going to go and go through that normalization step again. And then finally, we're going to make use of our vector database. We're going to take the user's query, we're going to feed it into the vector database and say, please search through all the vectors we have stored inside of you and give us the vector that is closest in nature to this one. So in our case, I would kind of expect to get back section to software engineering, because that's kind of what the user asked about over here.

**VI [03:58]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:36]:** But let me tell you exactly what is happening inside of the vector database that is able to give us this very closely related result. Okay, so a little bit of math here, don't worry, won't be too much. So when we take the user's query and add it onto this chart, we can see right away that visually the user's query is just really close to software engineering. So you and I as humans, we could look at this chart and say, oh yeah, clearly these two things are very close. The user's query is very similar to software engineering. So obviously, if we want to find some chunks inside the vector database related to the user query, this would be the one that we want. But of course, we are using computers here. And our computer doesn't actually just make a chart like this and then look at it, there's some actual calculation going on behind the scenes.

**VI [04:36]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:21]:** So let's examine exactly what that calculation is. And it's kind of important for you to know it because eventually when you start using vector databases, they're going to use a lot of terminology that's related to this kind of math going on behind the scenes. And to actually interface well with the vector database, you kind of need to have at least a very basic understanding of the math. So that's why I want you to understand it. All right, here's a high level look at the map that is being done inside of your vector database. To find which embeddings are most similar to the user's query, we want to calculate something called the cosine similarity. This is the cosine of the angle between the user's query and each of the other embedding stored in the database. So we'd want to find the angle A right here and take the cosine of it and angle B right here and take the cosine of it. The math for this is shown on the right hand side. The result of this calculation will be a number between negative one and one. If we get a result close to one, as we did right here, then that means that we have found an embedding very similar to the user's query.

**VI [05:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:22]:** Results closer to negative one mean we have found an embedding that are not at all similar to the user's query. In our case, the cosine similarity between our user query and the software engineering chunk is 0.983, meaning that these two embeddings are very similar. So this is a sign to us that we would want to take the software engineering chunk of text and include it in our prompt with the user's question. Now, before we move on, one other quick thing that's going to be a little confusing right now, but it's going to be very, very helpful to know later on when you start working with vector databases. In a lot of vector database documentation, you're going to see something referred to as a cosine distance. This is different than the cosine similarity. It is calculated as one minus the cosine similarity as adjustment is often done just to give us an easier to interpret number.

**VI [06:22]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:10]:** With a cosine distance, values close to zero mean you have a large similarity and larger values than that mean we have less similarity. Again, this is going something you're going to see very often in vector database documentation. So just be aware of it whenever you see the term cosine distance and cosine similarity. So now that we understand some of this math at a very high level, let's get back on track. Once we have found a text chunk with a high similarity to the user's question, we're going to take the user's question, add it into our prompt and the text chunk that we found that's most relevant and put that into our prompt as well. We then take that prompt and send it off to Claude. And that's the entire process in great, great detail. So now that we understand everything from start to finish with all the kind of tech behind the scenes going on and even some of the math, let's start to implement this inside of a notebook in just a moment.

**VI [07:10]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
