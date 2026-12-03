# 6.5 — Implementing the RAG flow
**Tiêu đề (VI):** Triển khai luồng RAG
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781
- **Bản tiếng Anh nguyên gốc:** [`05-implementing-the-rag-flow.en.md`](./05-implementing-the-rag-flow.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> This walkthrough demonstrates the complete RAG (Retrieval-Augmented Generation) implementation using a practical example. We'll build a vector database from scratch and execute all five steps of the RAG workflow using a sample report document.

**VI:** Phần hướng dẫn này minh họa cách triển khai hoàn chỉnh RAG (Retrieval-Augmented Generation) qua một ví dụ thực tế. Chúng ta sẽ tự xây dựng một vector database từ đầu và thực hiện toàn bộ năm bước trong quy trình RAG dựa trên một tài liệu báo cáo mẫu.

## Setting Up the Vector Database
## Thiết lập Vector Database

> **EN:**
> The implementation uses a custom `VectorIndex` class that handles storing embeddings and performing similarity searches. This class provides the core functionality we need for our vector database operations.

**VI:** Phần triển khai này sử dụng một class `VectorIndex` tùy chỉnh để xử lý việc lưu trữ các embedding và thực hiện tìm kiếm độ tương đồng (similarity search). Class này cung cấp các chức năng cốt lõi cần thiết cho những thao tác trên vector database của chúng ta.

## The Five-Step RAG Implementation
## Quy trình triển khai RAG năm bước

### Step 1: Chunk the Text by Section
### Bước 1: Chia nhỏ văn bản theo từng mục

> **EN:**
> First, we load and chunk our source document using the same section-based chunking approach from earlier:

**VI:** Đầu tiên, chúng ta nạp và chia nhỏ tài liệu nguồn bằng cách tiếp cận chia đoạn (chunking) theo từng mục giống như trước đó:

```
with open("./report.md", "r") as f:
    text = f.read()

chunks = chunk_by_section(text)
```

> **EN:**
> This breaks our report into logical sections that can be processed independently.

**VI:** Cách này chia báo cáo của chúng ta thành các phần hợp lý để có thể xử lý độc lập.

### Step 2: Generate Embeddings for Each Chunk
### Bước 2: Tạo Embedding cho từng Chunk

> **EN:**
> Next, we create embeddings for every chunk using a list comprehension:

**VI:** Tiếp theo, chúng ta tạo embedding cho từng chunk bằng list comprehension:

```
embeddings = [generate_embedding(chunk) for chunk in chunks]
```

> **EN:**
> This step involves multiple API calls, so it takes some time to complete. Each chunk gets converted into a numerical vector representation.

**VI:** Bước này thực hiện nhiều lời gọi API, nên sẽ mất một chút thời gian để hoàn thành. Mỗi chunk được chuyển đổi thành một biểu diễn vector dạng số.

### Step 3: Store Embeddings in the Vector Database
### Bước 3: Lưu trữ Embedding vào Vector Database

> **EN:**
> Now we create our vector store and populate it with both embeddings and their associated text:

**VI:** Bây giờ chúng ta tạo vector store và đưa vào đó cả các embedding lẫn đoạn văn bản tương ứng:

```
store = VectorIndex()

for embedding, chunk in zip(embeddings, chunks):
    store.add_vector(embedding, {"content": chunk})
```

> **EN:**
> The key insight here is that we store both the embedding and the original text. Just getting back a list of numbers isn't useful - we need the actual text content that corresponds to those embeddings. This metadata allows us to retrieve meaningful results later.

**VI:** Điểm mấu chốt ở đây là chúng ta lưu trữ cả embedding lẫn văn bản gốc. Việc chỉ nhận lại một danh sách các con số không có nhiều giá trị — chúng ta cần nội dung văn bản thực tế tương ứng với các embedding đó. Phần metadata này cho phép chúng ta truy xuất được kết quả có ý nghĩa về sau.

### Step 4: Generate User Query Embedding
### Bước 4: Tạo Embedding cho câu truy vấn của người dùng

> **EN:**
> When a user asks a question, we convert it to the same embedding format:

**VI:** Khi người dùng đặt một câu hỏi, chúng ta chuyển đổi câu hỏi đó sang cùng định dạng embedding:

```
user_embedding = generate_embedding("What did the software engineering dept do last year?")
```

> **EN:**
> This creates a vector representation of the user's question that can be compared against our stored embeddings.

**VI:** Thao tác này tạo ra biểu diễn vector cho câu hỏi của người dùng để có thể so sánh với các embedding đã lưu trữ.

### Step 5: Search and Retrieve Relevant Chunks
### Bước 5: Tìm kiếm và truy xuất các Chunk liên quan

> **EN:**
> Finally, we search our vector store to find the most similar content:

**VI:** Cuối cùng, chúng ta tìm kiếm trong vector store để tìm ra nội dung tương đồng nhất:

```
results = store.search(user_embedding, 2)

for doc, distance in results:
    print(distance, "\n", doc["content"][0:200], "\n")
```

> **EN:**
> This returns the two most relevant chunks along with their cosine distance scores. Lower distances indicate higher similarity.

**VI:** Thao tác này trả về hai chunk liên quan nhất kèm theo điểm khoảng cách cosine (cosine distance). Khoảng cách càng nhỏ thì độ tương đồng càng cao.

## Understanding the Results
## Đọc hiểu kết quả

> **EN:**
> The search returns results ranked by relevance. In our example, the software engineering section had the lowest distance (0.71), making it the most relevant match. The methodology section came second with a distance of 0.72.

**VI:** Kết quả tìm kiếm được sắp xếp theo mức độ liên quan. Trong ví dụ của chúng ta, mục kỹ thuật phần mềm (software engineering) có khoảng cách thấp nhất (0.71), nên đây là kết quả khớp nhất. Mục phương pháp luận (methodology) đứng thứ hai với khoảng cách 0.72.

> **EN:**
> The distance metric helps you understand how confident the system is about the relevance of each result. Closer distances mean better matches to the user's query.

**VI:** Chỉ số khoảng cách giúp bạn đánh giá mức độ tự tin của hệ thống về sự liên quan của từng kết quả. Khoảng cách càng gần đồng nghĩa với việc kết quả càng khớp với truy vấn của người dùng.

## Why Store Text with Embeddings
## Tại sao cần lưu văn bản cùng với Embedding

> **EN:**
> A crucial design decision is storing the original text alongside each embedding. Without this, you'd only get back arrays of numbers, which aren't useful for generating responses. By including the source text, you can immediately use the retrieved chunks to provide context for your language model.

**VI:** Một quyết định thiết kế quan trọng là lưu trữ văn bản gốc đi kèm với mỗi embedding. Nếu không làm vậy, bạn sẽ chỉ nhận lại các mảng số, vốn không dùng được để tạo câu trả lời. Bằng cách lưu kèm văn bản nguồn, bạn có thể sử dụng ngay các chunk truy xuất được để cung cấp ngữ cảnh cho mô hình ngôn ngữ (language model).

> **EN:**
> This completes the core RAG workflow, though there are additional optimizations and improvements that can enhance performance in real-world scenarios.

**VI:** Như vậy là hoàn tất quy trình RAG cốt lõi, dù vẫn còn những tối ưu hóa và cải tiến bổ sung để nâng cao hiệu năng trong các kịch bản thực tế.

#### Downloads
#### Tải xuống

> **EN:**
> - [003_vectordb_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

**VI:** - [003_vectordb_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

> **EN:**
> - [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

**VI:** - [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276781) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand the entire rag flow, we're going to walk through an example inside of another notebook called 003 vector DB. So in this notebook, I've provided a sample implementation of a vector database, and I've called it class vector index right here. If you want to, feel free to take a glance at it, but I'll walk through everything you need to understand about it. Now, in this notebook, we're going to walk through the entire rag flow by implementing five different steps, the same five steps we just spoke about in the last video. So let's get to it. Step number one, I have already opened up the file and read the text from it specifically our report.MD file, which should be in the same directory as this notebook.

**VI [00:00]:** Giờ khi đã hiểu toàn bộ quy trình RAG, chúng ta sẽ đi qua một ví dụ trong một notebook khác có tên là `003_vectordb`. Trong notebook này, tôi đã cung cấp sẵn một bản triển khai mẫu của vector database, gọi là class `VectorIndex` ngay tại đây. Nếu muốn, bạn cứ tự nhiên xem qua, nhưng tôi sẽ giải thích mọi thứ bạn cần nắm về nó. Trong notebook này, chúng ta sẽ đi qua toàn bộ quy trình RAG bằng cách triển khai năm bước khác nhau — đúng năm bước chúng ta vừa trao đổi ở video trước. Nào, hãy bắt đầu. Ở bước một, tôi đã mở sẵn file và đọc nội dung văn bản từ đó, cụ thể là file `report.md` vốn nằm cùng thư mục với notebook này.

> **EN [00:40]:** So in step one, we're going to chunk the text by section. I've already added in a function to help with that. So the same chunk by section function we had previously. So to do our chunking process, I'll say chunks is chunk by section and pass in all that text. And now just to test things out and make sure I've got everything working correctly, I'll try printing out chunks at about two, and I should see a printout of the table of contents. And then if I go to three, I should see the next section down and then the next section and so on.

**VI [00:40]:** Vậy ở bước một, chúng ta sẽ chia nhỏ văn bản theo từng mục. Tôi đã thêm sẵn một hàm để hỗ trợ việc đó, chính là hàm `chunk_by_section` mà chúng ta đã dùng trước đây. Để thực hiện quá trình chia chunk, tôi sẽ viết `chunks = chunk_by_section` và truyền toàn bộ văn bản vào. Bây giờ, để kiểm tra và đảm bảo mọi thứ hoạt động đúng, tôi sẽ thử in ra `chunks` ở vị trí thứ hai, và chúng ta sẽ thấy phần mục lục được in ra. Rồi nếu chuyển sang vị trí thứ ba, tôi sẽ thấy mục tiếp theo bên dưới, và cứ thế tiếp tục.

> **EN [01:19]:** Next up, let's take care of step two. So in step two, we're going to loop through all the different chunks that we just created and generate an embedding for each one. So for that, I'll say embeddings is generate embedding and I'll pass in the chunk for chunk in chunks. We already saw the generate embedding function a moment ago. All that function is going to do is take in a little bit of text and generate embedding for it. So if I run this, it's going to take a little bit to actually execute because we are making a API request for each chunk of text. And if I wanted to, I could of course also print out embeddings at zero just to verify that yes, we did in fact get the embeddings.

**VI [01:19]:** Tiếp theo, hãy xử lý bước hai. Ở bước hai, chúng ta sẽ duyệt qua tất cả các chunk vừa tạo và tạo một embedding cho mỗi chunk. Để làm vậy, tôi sẽ viết `embeddings` bằng `generate_embedding` và truyền vào `chunk` cho từng `chunk` trong `chunks`. Chúng ta đã xem qua hàm `generate_embedding` cách đây ít phút rồi. Tất cả những gì hàm này làm là nhận vào một đoạn văn bản ngắn và tạo embedding cho nó. Khi tôi chạy đoạn code này, nó sẽ mất một chút thời gian để thực thi vì chúng ta đang gửi một API request cho mỗi chunk văn bản. Và nếu muốn, tất nhiên tôi cũng có thể in ra `embeddings` ở vị trí 0 để xác nhận rằng đúng là chúng ta đã nhận được các embedding.

> **EN [02:00]:** Yep, there they are right there. Now in step three, we're going to create our vector store and store all these different embeddings inside of it. So I'm going to make an instance of the vector index, like so. And that I'm going to loop through all the embeddings that we just created and add each them one by one to this store. So we'll say for embedding and chunk, and I'm going to zip together embeddings and chunks. And then for each those, I'm going to add a vector of the embedding and then a dictionary with content of chunk.

**VI [02:00]:** Vâng, chúng ở ngay đây rồi. Bây giờ ở bước ba, chúng ta sẽ tạo vector store và lưu toàn bộ các embedding này vào bên trong nó. Tôi sẽ khởi tạo một instance của `VectorIndex` như thế này. Sau đó, tôi sẽ duyệt qua tất cả các embedding vừa tạo và thêm từng cái một vào store này. Chúng ta sẽ viết vòng lặp cho `embedding` và `chunk`, sử dụng `zip` để ghép cặp `embeddings` và `chunks`. Và với mỗi cặp đó, tôi sẽ thêm vector của `embedding` cùng với một dictionary chứa `content` là `chunk`.

> **EN [02:39]:** So let me explain why I'm doing this exactly. Why are we doing the zip operation, why are we including this extra dictionary on here? As we just discussed, eventually at some point in time, we're going to reach out to our vector database and give back a list of all the different related embeddings to the input. Now when we get back this list right here, just getting the number by itself, just getting the embedding is not really useful to us because the embedding, it doesn't really have a lot of meaning to you and I as developers. What we really care about is the text associated with that embedding. So usually whenever you store these different embeddings inside of your vector database, you're also going to include either the text from the chunk that the embedding was generated from, or at least the ID of the chunk.

**VI [02:39]:** Để tôi giải thích chính xác lý do tại sao chúng ta làm như vậy. Tại sao chúng ta lại dùng thao tác `zip`, và tại sao lại đưa thêm dictionary này vào đây? Như chúng ta vừa thảo luận, đến một lúc nào đó, chúng ta sẽ truy vấn vector database và nhận lại một danh sách các embedding có liên quan đến đầu vào. Khi nhận về danh sách này, việc chỉ có các con số, chỉ có mỗi embedding thôi thì thực sự không hữu ích với chúng ta, vì bản thân embedding không mang nhiều ý nghĩa trực tiếp đối với các lập trình viên như bạn và tôi. Thứ chúng ta thực sự quan tâm là đoạn văn bản gắn liền với embedding đó. Vì vậy, thông thường mỗi khi lưu trữ các embedding khác nhau vào vector database, bạn cũng sẽ lưu kèm phần văn bản của chunk đã tạo ra embedding đó, hoặc ít nhất là ID của chunk.

> **EN [03:21]:** Something to at least point you back to the original chunk text. So in this case, I'm going to include the original chunk text along with each embedding. Again, just so when we do the lookup later on, and I get back the most similar chunks, I've got the actual text that I'm looking for. All right, I'm going to run that and it should take just a moment. And now step four, so this will be some time later, eventually a user is going to ask a question. So now we want to generate an embedding for it. So we'll say user embedding will be generate embedding. And my question here, I'm going to pass in as a plain string.

**VI [03:21]:** Tức là một thứ gì đó ít nhất có thể trỏ ngược về văn bản gốc của chunk. Trong trường hợp này, tôi sẽ lưu kèm trực tiếp văn bản gốc của chunk cùng với mỗi embedding. Một lần nữa, làm vậy là để khi chúng ta tra cứu về sau và nhận lại các chunk tương đồng nhất, chúng ta có ngay đoạn văn bản thực tế mà mình đang tìm kiếm. Được rồi, tôi sẽ chạy đoạn này, nó chỉ mất một lát thôi. Và bây giờ là bước bốn: giả sử một thời gian sau, cuối cùng sẽ có người dùng đặt một câu hỏi. Lúc này chúng ta muốn tạo một embedding cho câu hỏi đó. Vậy ta sẽ gán `user_embedding` bằng `generate_embedding`. Và câu hỏi ở đây, tôi sẽ truyền vào dưới dạng một chuỗi văn bản thuần túy.

> **EN [04:00]:** I'll say something like, what did the software engineering dept do last year? So run that get the embedding. And now finally, here's what we go and find our relevant documents. So I want to search the store with the embedding. And I want to find the two most relevant chunks, not just the most relevant. I want to get the two chunks that seem to be most relevant to this question right here. So for that, I'll do a results store dot search, I'm going to pass in the user embedding. And I'm going to pass in another argument here of two, because I want to find the two most relevant chunks.

**VI [04:00]:** Tôi sẽ hỏi một câu đại loại như: "Bộ phận kỹ thuật phần mềm đã làm gì vào năm ngoái?" Chạy đoạn này để lấy embedding. Và cuối cùng, đây là lúc chúng ta đi tìm các tài liệu liên quan. Tôi muốn tìm kiếm trong store bằng embedding đó, và tôi muốn tìm hai chunk liên quan nhất, không chỉ một chunk liên quan nhất. Tôi muốn lấy hai chunk có vẻ liên quan nhất đến câu hỏi này. Để làm điều đó, tôi sẽ gán kết quả bằng `store.search`, truyền vào `user_embedding`, và truyền thêm một tham số nữa là `2`, vì tôi muốn tìm hai chunk liên quan nhất.

> **EN [04:41]:** And then I will print out for doc and distance in results, I'm going to print out the distance, a new line, and then the documents content, and because each chunk here is really, really large, I'm going to print out just the first 200 characters, and then another new line like so. And I'll run this, and there's our result. So we get back section two as our best result. We also see the cosine distance here. So it's 0.71. And the next closest chunk is at 0.72, and that was the methodology section.

**VI [04:41]:** Sau đó tôi sẽ in ra kết quả: với từng `doc` và `distance` trong `results`, tôi in ra `distance`, một dòng mới, rồi đến nội dung của tài liệu; và vì mỗi chunk ở đây rất, rất dài, nên tôi sẽ chỉ in ra 200 ký tự đầu tiên, rồi thêm một dòng mới nữa như thế này. Tôi sẽ chạy đoạn này, và đây là kết quả của chúng ta. Chúng ta nhận về mục hai là kết quả tốt nhất. Chúng ta cũng thấy khoảng cách cosine ở đây là 0.71. Và chunk gần nhất tiếp theo ở mức 0.72, đó chính là mục phương pháp luận (methodology).

> **EN [05:19]:** So these were the two chunks that were found most relevant for the user query that we just submitted. All right, so that is our entire rag workflow. Now all this works, but there is one or two scenarios where everything doesn't quite work as expected. So there are still a couple of improvements that we could add into our workflow, and let's start to discuss those in just a moment.

**VI [05:19]:** Vậy đó là hai chunk được tìm thấy có liên quan nhất đến truy vấn người dùng mà chúng ta vừa gửi. Được rồi, đó là toàn bộ quy trình RAG của chúng ta. Mọi thứ hiện tại đều hoạt động tốt, nhưng vẫn có một hoặc hai kịch bản mà mọi thứ chưa hoạt động hoàn toàn như mong đợi. Do đó, vẫn còn một vài cải tiến chúng ta có thể bổ sung vào quy trình này, và hãy cùng bắt đầu thảo luận về chúng ngay sau đây.
