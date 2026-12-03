# 7.5 — Implementing the RAG flow
**Tiêu đề (VI):** Triển khai luồng RAG
- **Khóa học:** Claude on Google Cloud · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289186
- **Bản tiếng Anh nguyên gốc:** [`05-implementing-the-rag-flow.en.md`](./05-implementing-the-rag-flow.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we understand the RAG flow conceptually, let's implement it step by step using a practical example. We'll work through all five stages of the RAG process, from chunking text to finding relevant documents for user queries.

**VI:** Giờ đây khi đã nắm được luồng hoạt động của RAG về mặt khái niệm, hãy cùng triển khai từng bước qua một ví dụ thực tế. Bạn sẽ đi qua toàn bộ năm giai đoạn của quy trình RAG, từ bước **chunking** (chia nhỏ văn bản) cho đến tìm kiếm các tài liệu liên quan cho truy vấn của người dùng.

## Setting Up the Vector Database
## Thiết lập Vector Database

> **EN:**
> For this implementation, we'll use a custom VectorIndex class that provides the basic functionality we need for storing and searching embeddings. The class handles vector storage, distance calculations (using cosine similarity), and document retrieval.

**VI:** Trong phần triển khai này, chúng ta sẽ sử dụng class tùy chỉnh VectorIndex, cung cấp các chức năng cơ bản cần thiết để lưu trữ và tìm kiếm embedding. Class này xử lý việc lưu trữ vector, tính toán khoảng cách (sử dụng cosine similarity) và truy xuất tài liệu.

## The Five-Step RAG Implementation
## Quy trình triển khai RAG năm bước

> **EN:**
> Let's walk through each step of the RAG process:

**VI:** Hãy cùng đi qua từng bước của quy trình RAG:

### Step 1: Chunk the Text by Section
### Bước 1: Chia nhỏ văn bản theo từng mục

> **EN:**
> First, we need to break our source document into manageable chunks. We'll use the same section-based chunking approach from earlier:

**VI:** Đầu tiên, chúng ta cần chia tài liệu nguồn thành các chunk dễ quản lý. Bạn sẽ sử dụng lại phương pháp chia chunk theo từng mục (section) như ở phần trước:

```
chunks = chunk_by_section(text)
```

> **EN:**
> This splits our report.md file into logical sections that we can process individually.

**VI:** Thao tác này tách file report.md thành các mục logic để bạn có thể xử lý riêng lẻ từng phần.

### Step 2: Generate Embeddings for Each Chunk
### Bước 2: Tạo Embedding cho từng Chunk

> **EN:**
> Next, we convert each text chunk into a numerical embedding that captures its semantic meaning:

**VI:** Tiếp theo, chúng ta chuyển đổi mỗi chunk văn bản thành một embedding dạng số để nắm bắt ý nghĩa ngữ nghĩa của nó:

```
embeddings = generate_embedding(chunks)
```

> **EN:**
> These embeddings allow us to perform mathematical comparisons between different pieces of text.

**VI:** Các embedding này cho phép chúng ta thực hiện các phép so sánh toán học giữa những đoạn văn bản khác nhau.

### Step 3: Store Embeddings in the Vector Database
### Bước 3: Lưu trữ Embedding vào Vector Database

> **EN:**
> Now we create our vector store and populate it with our embeddings and their associated text:

**VI:** Bây giờ, chúng ta tạo vector store và đưa các embedding cùng với văn bản tương ứng của chúng vào đó:

```
store = VectorIndex()

for embedding, chunk in zip(embeddings, chunks):
    store.add_vector(embedding, {"content": chunk})
```

> **EN:**
> Notice that we store both the embedding and the original text content. This is crucial because when we retrieve similar embeddings later, we need access to the actual text, not just the numerical vectors. The embedding alone isn't useful to us as developers - we need the human-readable content it represents.

**VI:** Lưu ý rằng chúng ta lưu cả embedding lẫn nội dung văn bản gốc. Điều này rất quan trọng vì khi truy xuất các embedding tương đồng sau này, bạn cần truy cập vào văn bản thực tế chứ không chỉ là các vector số. Với lập trình viên, bản thân embedding đơn lẻ không hữu ích — thứ chúng ta cần là nội dung có thể đọc hiểu mà nó đại diện.

### Step 4: Generate an Embedding for the User Query
### Bước 4: Tạo Embedding cho truy vấn của người dùng

> **EN:**
> When a user asks a question, we need to convert their query into the same embedding space as our stored documents:

**VI:** Khi người dùng đặt câu hỏi, chúng ta cần chuyển đổi truy vấn của họ vào cùng không gian embedding với các tài liệu đã lưu trữ:

```
user_embedding = generate_embedding("What did the software engineering dept do last year?")
```

### Step 5: Search for Relevant Documents
### Bước 5: Tìm kiếm tài liệu liên quan

> **EN:**
> Finally, we search our vector store to find the most relevant chunks:

**VI:** Cuối cùng, chúng ta tìm kiếm trong vector store để lấy ra các chunk liên quan nhất:

```
results = store.search(user_embedding, 2)

for doc, distance in results:
    print(distance, "\n", doc["content"][0:200], "\n")
```

> **EN:**
> This returns the two most similar chunks along with their cosine distance scores.

**VI:** Kết quả trả về hai chunk tương đồng nhất kèm theo điểm khoảng cách cosine (cosine distance) của chúng.

> **EN:**
> The diagram above illustrates how the vector database processes a user query. When we ask a question, it gets converted to an embedding vector, and the database finds the stored vectors that are "closest" to it in the high-dimensional space.

**VI:** Sơ đồ trên minh họa cách vector database xử lý truy vấn của người dùng. Khi bạn đặt một câu hỏi, nó được chuyển đổi thành một vector embedding, và cơ sở dữ liệu sẽ tìm các vector đã lưu nằm "gần" nhất với vector đó trong không gian nhiều chiều.

## Understanding the Results
## Đọc hiểu kết quả

> **EN:**
> When we run this example with the query about the software engineering department, we get back two relevant sections:

**VI:** Khi chạy ví dụ này với truy vấn về bộ phận kỹ thuật phần mềm (software engineering), chúng ta nhận được hai mục liên quan:

> **EN:**
> - Section 2: Software Engineering - Project Phoenix Stability Enhancements (distance: 0.71)

**VI:** - Mục 2: Software Engineering - Project Phoenix Stability Enhancements (khoảng cách: 0.71)

> **EN:**
> - Methodology section (distance: 0.72)

**VI:** - Mục Methodology (khoảng cách: 0.72)

> **EN:**
> The lower the distance score, the more similar the content is to our query. Both results are relevant to our question about what the software engineering department accomplished.

**VI:** Điểm khoảng cách càng thấp thì nội dung càng tương đồng với truy vấn của bạn. Cả hai kết quả đều liên quan đến câu hỏi về những gì bộ phận kỹ thuật phần mềm đã đạt được.

## Why Store Content with Embeddings
## Vì sao cần lưu trữ nội dung cùng với Embedding

> **EN:**
> You might wonder why we store the original text alongside each embedding. The reason is practical: embeddings are just arrays of numbers that have no direct meaning to humans. When our search returns the most similar embeddings, we need the actual text content to understand what was found and to use it in generating responses.

**VI:** Bạn có thể thắc mắc vì sao chúng ta lại lưu văn bản gốc bên cạnh mỗi embedding. Lý do rất thực tế: embedding chỉ là các mảng số không mang ý nghĩa trực tiếp đối với con người. Khi quá trình tìm kiếm trả về các embedding tương đồng nhất, chúng ta cần nội dung văn bản thực tế để hiểu được nội dung tìm thấy và dùng nó để tạo câu trả lời.

> **EN:**
> Some implementations store just an ID that points back to the original text, but for simplicity, we're storing the content directly with each vector.

**VI:** Một số cách triển khai chỉ lưu một ID trỏ ngược về văn bản gốc, nhưng để đơn giản, ở đây chúng ta lưu trực tiếp nội dung cùng với mỗi vector.

## What's Next
## Bước tiếp theo

> **EN:**
> This implementation covers the core RAG workflow, but there are still improvements we can make. In real-world applications, you might encounter scenarios where this basic approach doesn't work as expected, and we'll explore those refinements in upcoming sections.

**VI:** Phần triển khai này đã bao quát luồng công việc RAG cốt lõi, nhưng vẫn còn những điểm chúng ta có thể cải thiện. Trong các ứng dụng thực tế, bạn có thể gặp những tình huống mà cách tiếp cận cơ bản này không hoạt động như mong đợi, và chúng ta sẽ tìm hiểu các cải tiến đó trong các phần tiếp theo.

#### Downloads
#### Tải xuống

> **EN:**
> - [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289186) *(tải từ trang bài học)*

**VI:** - [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289186) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289186) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289186) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand the entire rag flow, we're going to walk through an example inside of another notebook called 003 VectorDB. So in this notebook, I've provided a sample implementation of a vector database. And I've called it Claude vector index right here. If you want to, feel free to take a glance at it, but I'll walk through everything you need to understand about it. Now in this notebook, we're going to walk through the entire rag flow by implementing five different steps, the same five steps we just spoke about in the last video. So let's get to it. Step number one, I have already opened up the file and read the text from it, specifically our report.md file, which should be in the same directory as the notebook.

**VI [00:00]:** Giờ khi đã hiểu toàn bộ luồng RAG, chúng ta sẽ cùng đi qua một ví dụ bên trong một notebook khác có tên là 003 VectorDB. Trong notebook này, tôi đã cung cấp sẵn một bản triển khai mẫu của vector database và đặt tên cho nó là Claude vector index ngay tại đây. Nếu muốn, bạn cứ xem qua một lượt, nhưng tôi sẽ giải thích mọi thứ bạn cần hiểu về nó. Trong notebook này, chúng ta sẽ đi qua toàn bộ luồng RAG bằng cách triển khai năm bước khác nhau — chính là năm bước mà chúng ta vừa nói đến ở video trước. Hãy bắt đầu nhé. Ở bước một, tôi đã mở sẵn file và đọc nội dung văn bản từ đó, cụ thể là file report.md, nằm trong cùng thư mục với notebook.

> **EN [00:40]:** So in step one, we're going to chunk the text by section. I've already added in a function to help with that. So the same chunk by section function we had previously. So to do our chunking, chunking process, I'll say chunks is chunk by section and pass in all that text. And now just to test things out and make sure I've got everything working correctly, I'll try printing out chunks at about two. And I should see a printout of the table of contents. And then if I go to three, I should see the next section down and then the next section and so on. Then, on to step two. In step two, we're going to create an embedding for each chunk. We will call generate embedding, and pass in all the chunks, and then assign the result to embeddings.

**VI [00:40]:** Vậy ở bước một, chúng ta sẽ chia chunk văn bản theo từng mục. Tôi đã thêm sẵn một hàm hỗ trợ việc đó, chính là hàm chunk by section như trước đây. Để thực hiện quá trình chunking, tôi sẽ gán chunks bằng chunk by section rồi truyền toàn bộ văn bản vào. Bây giờ để kiểm tra thử và đảm bảo mọi thứ hoạt động đúng, tôi sẽ thử in ra chunks ở vị trí số 2 và kết quả sẽ hiển thị phần mục lục. Nếu chuyển sang vị trí số 3, bạn sẽ thấy mục kế tiếp bên dưới, rồi mục tiếp theo nữa, cứ thế tiếp tục. Tiếp theo, chuyển sang bước hai. Ở bước hai, chúng ta sẽ tạo một embedding cho mỗi chunk. Chúng ta sẽ gọi hàm generate embedding, truyền vào tất cả các chunk, rồi gán kết quả cho biến embeddings.

> **EN [01:30]:** Next up, in step three, we are going to create an instance of the vector store. Once the store has been created, we will then loop over all the different pairs of chunks and embeddings. We're going to zip them together, and then as we take each pair, we're going to insert them into the store. We'll do that with a four embedding and chunk in zip embeddings and chunks. And again, for each of those different pairs of embeddings and chunks, we'll do a store, add, vector, put the embedding in. And then as the second argument, we'll put in a dictionary with content of chunk. Now, I went over this step rather quickly. So let's do a quick aside and explain why we are looping over all these things, why we are chunking it, and why we are adding in this extra dictionary with the content of chunk. As we just discussed, eventually at some point in time, we're going to reach out to our vector database and give back a list of all the different related embeddings to the input. Now, when we get back this list right here, just getting the number by itself, just getting the embedding is not really useful to us because the embedding doesn't really have a lot of meaning to you and

**VI [01:30]:** Tiếp theo, ở bước ba, chúng ta sẽ tạo một instance của vector store. Sau khi store được tạo, chúng ta sẽ lặp qua tất cả các cặp chunk và embedding. Chúng ta sẽ ghép đôi chúng bằng zip, rồi lần lượt đưa từng cặp vào store bằng vòng lặp for embedding và chunk trong zip của embeddings và chunks. Và với mỗi cặp embedding và chunk đó, chúng ta gọi phương thức add vector của store, truyền embedding vào, và ở đối số thứ hai chúng ta truyền vào một dictionary chứa content là chunk. Vừa rồi tôi đi qua bước này hơi nhanh, nên hãy dừng lại một chút để giải thích vì sao chúng ta phải lặp qua tất cả những thứ này, vì sao phải chunking, và vì sao lại thêm dictionary phụ chứa content của chunk. Như chúng ta vừa thảo luận, đến một lúc nào đó, chúng ta sẽ truy vấn vector database và nhận về một danh sách tất cả các embedding liên quan đến đầu vào. Lúc nhận về danh sách này, việc chỉ có các con số đơn thuần, tức là chỉ nhận về embedding thôi, sẽ không thực sự hữu ích cho chúng ta vì bản thân embedding không mang nhiều ý nghĩa đối với bạn và

> **EN [02:33]:** I as developers. What we really care about is the text associated with that embedding. So usually whenever you store these different embeddings inside of your vector database, you're also going to include either the text from the chunk that the embedding was generated from, or at least the ID of the chunk, something to at least point you back to the original chunk text. So in this case, I'm going to include the original chunk text along with each embedding. Again, just so when we do the look up later on, and I get back the most similar chunks, I've got the actual text that I'm looking for now onto step four. So in step four, at some point in time in the future, a user is going to ask us a question. We need to take that question and generate an embedding for it. So I'll make a user embedding by calling Claude 3.7 Sonnet. And then my question here is going to be, what did the software engineering department do last year. Finally, on just at five, where we are going to try to find some relevant documents.

**VI [02:33]:** tôi với tư cách là lập trình viên. Thứ chúng ta thực sự quan tâm là đoạn văn bản gắn liền với embedding đó. Vì vậy thông thường, bất cứ khi nào lưu các embedding khác nhau vào trong vector database, bạn cũng sẽ lưu kèm phần văn bản của chunk đã dùng để tạo ra embedding đó, hoặc ít nhất là ID của chunk — thứ gì đó tối thiểu có thể trỏ ngược về văn bản chunk gốc. Trong trường hợp này, tôi sẽ lưu kèm văn bản chunk gốc cùng với mỗi embedding. Một lần nữa, điều này giúp khi tra cứu sau này và nhận về những chunk tương đồng nhất, bạn sẽ có sẵn nội dung văn bản thực sự mà mình đang tìm. Giờ chuyển sang bước bốn. Ở bước bốn, tại một thời điểm nào đó sau này, người dùng sẽ đặt cho chúng ta một câu hỏi. Chúng ta cần lấy câu hỏi đó và tạo embedding cho nó. Vì vậy tôi sẽ tạo user embedding bằng cách gọi Claude 3.7 Sonnet, và câu hỏi ở đây sẽ là: bộ phận kỹ thuật phần mềm đã làm gì trong năm ngoái. Cuối cùng, chuyển sang bước năm, nơi chúng ta sẽ tìm kiếm một số tài liệu liên quan.

> **EN [03:32]:** So I want to search the store with the embedding and I want to find the two most relevant chunks. Not just the most relevant, I want to get the two chunks that seem to be most relevant to this question right here. So for that, I'll do a results store.search. I'm going to pass in the user embedding And I'm going to pass in another argument here of two because I want to find the two most relevant chunks. And then I will print out for doc and distance in results. I'm going to print out the distance, a new line, and then the documents content. And because each chunk here is really, really large, I'm going to print out just the first 200 characters. And then another new line like so. And I'll run this. And there's our result.

**VI [03:32]:** Tôi muốn tìm kiếm trong store bằng embedding đó để lấy ra hai chunk liên quan nhất. Không chỉ một chunk liên quan nhất, tôi muốn lấy hai chunk có vẻ liên quan nhất đến câu hỏi này. Để làm vậy, tôi sẽ gán results bằng store.search, truyền vào user embedding, và truyền thêm đối số thứ hai là 2 vì tôi muốn tìm hai chunk liên quan nhất. Sau đó tôi sẽ lặp for doc và distance trong results để in ra giá trị distance, xuống dòng, rồi đến nội dung của tài liệu. Và vì mỗi chunk ở đây rất lớn, tôi sẽ chỉ in ra 200 ký tự đầu tiên, rồi thêm một dòng trống nữa như thế này. Bây giờ tôi sẽ chạy đoạn code này, và đây là kết quả của chúng ta.

> **EN [04:24]:** So we get back section two as our best result. We also see the cosine distance here. So it's 0.71. And the next closest chunk is at .72, and that was the methodology section. So these were the two chunks that were found most relevant for the user query that we just submitted. All right, so that is our entire rag workflow. Now all this works, but there is one or two scenarios where everything doesn't quite work as expected. So there are still a couple of improvements we could add into our workflow. And let's start to discuss those in just a moment.

**VI [04:24]:** Chúng ta nhận được mục hai làm kết quả tốt nhất. Bạn cũng thấy khoảng cách cosine ở đây là 0.71. Và chunk gần nhất tiếp theo có khoảng cách là 0.72, đó là mục phương pháp luận (methodology). Vậy đây là hai chunk được tìm thấy là liên quan nhất đối với truy vấn người dùng mà chúng ta vừa gửi. Được rồi, đó là toàn bộ quy trình RAG của chúng ta. Tất cả phần này đều chạy được, nhưng vẫn có một hoặc hai tình huống mà mọi thứ không hoạt động hoàn toàn như mong đợi. Vì vậy vẫn còn một vài cải tiến chúng ta có thể bổ sung vào quy trình này, và chúng ta sẽ bắt đầu thảo luận về chúng ngay sau đây.
