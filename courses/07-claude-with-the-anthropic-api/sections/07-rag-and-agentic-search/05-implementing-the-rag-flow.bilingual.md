# 7.5 — Implementing the RAG flow
**Tiêu đề (VI):** Triển khai luồng RAG
- **Khóa học:** Building with the Claude API · **Chương 7:** RAG and Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287761
- **Bản tiếng Anh nguyên gốc:** [`05-implementing-the-rag-flow.en.md`](./05-implementing-the-rag-flow.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we understand the RAG flow conceptually, let's implement it step by step. We'll walk through a complete example that demonstrates how to chunk text, generate embeddings, store them in a vector database, and perform similarity searches.

**VI:** Giờ khi đã hiểu luồng RAG về mặt khái niệm, chúng ta hãy triển khai nó từng bước một. Bạn sẽ đi qua một ví dụ hoàn chỉnh minh họa cách chia nhỏ (chunk) văn bản, tạo embedding, lưu trữ chúng trong vector database và thực hiện tìm kiếm theo độ tương đồng.

## The Five-Step RAG Implementation
## Quy trình triển khai RAG năm bước

> **EN:**
> Our implementation follows the same five steps we discussed previously:

**VI:** Quá trình triển khai của chúng ta tuân theo năm bước giống như đã thảo luận trước đó:

> **EN:**
> - Chunk the text by section

**VI:** - Chia nhỏ văn bản theo từng phần (section)

> **EN:**
> - Generate embeddings for each chunk

**VI:** - Tạo embedding cho mỗi chunk

> **EN:**
> - Create a vector store and add each embedding to it

**VI:** - Khởi tạo vector store và thêm từng embedding vào đó

> **EN:**
> - Generate an embedding for the user's question

**VI:** - Tạo embedding cho câu hỏi của người dùng

> **EN:**
> - Search the store to find the most relevant chunks

**VI:** - Tìm kiếm trong store để lấy ra các chunk liên quan nhất

> **EN:**
> This diagram shows how we transform user queries into embeddings and search our vector database to find the most relevant content.

**VI:** Sơ đồ này minh họa cách chúng ta chuyển đổi câu truy vấn của người dùng thành embedding và tìm kiếm trong vector database để xác định nội dung phù hợp nhất.

## Step 1: Chunking the Text
## Bước 1: Chia nhỏ văn bản (Chunking)

> **EN:**
> First, we load our document and split it into manageable sections:

**VI:** Đầu tiên, chúng ta nạp tài liệu và tách nó thành các phần dễ quản lý:

```
with open("./report.md", "r") as f:
text = f.read()

chunks = chunk_by_section(text)
chunks[2] # Test to see the table of contents
```

> **EN:**
> We use the same `chunk_by_section` function from earlier to split our document into logical sections.

**VI:** Chúng ta sử dụng lại hàm `chunk_by_section` như trước đó để tách tài liệu thành các phần hợp lý về mặt nội dung.

## Step 2: Generate Embeddings
## Bước 2: Tạo Embedding

> **EN:**
> Next, we create embeddings for all our chunks at once:

**VI:** Tiếp theo, chúng ta tạo embedding cho toàn bộ các chunk cùng một lúc:

```
embeddings = generate_embedding(chunks)
```

> **EN:**
> The embedding function has been updated to handle both single strings and lists of strings, making it more efficient for batch processing.

**VI:** Hàm tạo embedding đã được cập nhật để xử lý được cả chuỗi đơn lẻ lẫn danh sách các chuỗi, giúp việc xử lý theo lô (batch) hiệu quả hơn.

## Step 3: Store in Vector Database
## Bước 3: Lưu trữ vào Vector Database

> **EN:**
> Now we create our vector store and populate it with embeddings and their associated text:

**VI:** Bây giờ, chúng ta khởi tạo vector store và đưa các embedding cùng văn bản tương ứng vào đó:

```
store = VectorIndex()

for embedding, chunk in zip(embeddings, chunks):
store.add_vector(embedding, {"content": chunk})
```

> **EN:**
> Notice that we store both the embedding and the original text content. This is crucial because when we search later, we need to return the actual text, not just the numerical embedding values.

**VI:** Lưu ý rằng chúng ta lưu cả embedding lẫn nội dung văn bản gốc. Điều này rất quan trọng vì khi tìm kiếm sau này, chúng ta cần trả về đoạn văn bản thực tế chứ không chỉ là các giá trị số của embedding.

## Why Store the Original Text?
## Tại sao phải lưu văn bản gốc?

> **EN:**
> When we query our vector database, getting back just the embedding numbers isn't useful. We need the actual text that was used to generate those embeddings. That's why we include the original chunk text (or at least a reference to it) alongside each embedding in our database.

**VI:** Khi truy vấn vector database, việc chỉ nhận lại các con số embedding không mang lại nhiều giá trị sử dụng. Chúng ta cần chính đoạn văn bản đã dùng để tạo ra các embedding đó. Vì vậy, chúng ta lưu kèm văn bản gốc của chunk (hoặc ít nhất là một tham chiếu tới nó) bên cạnh mỗi embedding trong cơ sở dữ liệu.

## Step 4: Process User Queries
## Bước 4: Xử lý câu truy vấn của người dùng

> **EN:**
> When a user asks a question, we generate an embedding for their query:

**VI:** Khi người dùng đặt câu hỏi, chúng ta tạo một embedding cho câu truy vấn của họ:

```
user_embedding = generate_embedding("What did the software engineering dept do last year?")
```

## Step 5: Find Relevant Content
## Bước 5: Tìm nội dung liên quan

> **EN:**
> Finally, we search our vector store to find the most similar chunks:

**VI:** Cuối cùng, chúng ta tìm kiếm trong vector store để lấy ra các chunk tương đồng nhất:

```
results = store.search(user_embedding, 2)

for doc, distance in results:
print(distance, "\n", doc["content"][0:200], "\n")
```

> **EN:**
> This search returns the two most relevant chunks along with their similarity scores (cosine distances).

**VI:** Lệnh tìm kiếm này trả về hai chunk liên quan nhất kèm theo điểm tương đồng (khoảng cách cosine).

> **EN:**
> The search results show us which sections of our document are most relevant to the user's question, along with similarity scores.

**VI:** Kết quả tìm kiếm cho chúng ta biết những phần nào của tài liệu liên quan nhất đến câu hỏi của người dùng, đi kèm với điểm số tương đồng.

## Understanding the Results
## Đọc hiểu kết quả

> **EN:**
> When we run our example query about the software engineering department, we get back:

**VI:** Khi chạy câu truy vấn mẫu về bộ phận kỹ thuật phần mềm (software engineering), chúng ta nhận được:

> **EN:**
> - Section 2: Software Engineering with a distance of 0.71 (closest match)

**VI:** - Phần 2: Software Engineering với khoảng cách 0.71 (khớp nhất)

> **EN:**
> - Methodology section with a distance of 0.72 (second closest)

**VI:** - Phần Methodology với khoảng cách 0.72 (khớp thứ hai)

> **EN:**
> Lower distance values indicate higher similarity, so Section 2 is the most relevant to our query.

**VI:** Giá trị khoảng cách càng nhỏ thì độ tương đồng càng cao, vì vậy Phần 2 là nội dung liên quan nhất đến câu truy vấn của chúng ta.

## What's Next?
## Bước tiếp theo là gì?

> **EN:**
> This implementation works well for basic cases, but there are scenarios where it doesn't perform as expected. In the next sections, we'll explore improvements to make our RAG system more robust and accurate.

**VI:** Cách triển khai này hoạt động tốt cho các trường hợp cơ bản, nhưng vẫn có những tình huống nó chưa đạt kết quả như kỳ vọng. Trong các phần tiếp theo, chúng ta sẽ khám phá những cải tiến giúp hệ thống RAG trở nên vững chắc và chính xác hơn.

> **EN:**
> The key takeaway is that RAG is fundamentally about converting text to numbers (embeddings), storing those numbers efficiently, and then using mathematical similarity to find relevant content when users ask questions.

**VI:** Điểm cốt lõi cần nhớ là bản chất của RAG xoay quanh việc chuyển đổi văn bản thành các con số (embedding), lưu trữ chúng một cách hiệu quả, rồi sử dụng độ tương đồng toán học để tìm ra nội dung phù hợp khi người dùng đặt câu hỏi.

#### Downloads
#### Tải xuống

> **EN:**
> - [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287761) *(tải từ trang bài học)*

**VI:** - [003_vectordb.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287761) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand the entire RAG flow, we're going to walk through an example inside of another notebook called 003 VectorDB. So in this notebook, I've provided a sample implementation of a vector database. And I've called it Claude vector index right here. If you want to, feel free to take a glance at it, but I'll walk through everything you need to understand about it. Now in this notebook, we're going to walk through the entire RAG flow by implementing five different steps. The same five steps we just spoke about in the last video. So let's get to it. Step number one, I have already opened up the file and read the text from it, specifically our report.md file, which should be in the same directory as the notebook.

**VI [00:00]:** Bây giờ khi đã hiểu toàn bộ luồng RAG, chúng ta sẽ đi qua một ví dụ trong một notebook khác có tên là 003 VectorDB. Trong notebook này, tôi đã cung cấp sẵn một bản triển khai mẫu của vector database và đặt tên là Claude vector index ngay tại đây. Nếu muốn, bạn cứ thoải mái xem qua, nhưng tôi cũng sẽ giải thích mọi thứ bạn cần nắm về nó. Trong notebook này, chúng ta sẽ thực hành toàn bộ luồng RAG bằng cách triển khai năm bước khác nhau — chính là năm bước chúng ta vừa nói ở video trước. Bắt đầu thôi nào. Ở bước một, tôi đã mở sẵn file và đọc nội dung văn bản từ đó, cụ thể là file report.md nằm cùng thư mục với notebook.

> **EN [00:40]:** So in step one, we're going to chunk the text by section. I've already added in a function to help with that. So the same chunk by section function we had previously. So to do our chunking, chunking process, I'll say chunks is chunk by section and pass in all that text. And now just to test things out and make sure I've got everything working correctly, I'll try printing out chunks at index two. And I should see a printout of the table of contents. And then if I go to index three, I should see the next section down and then the next section and so on. Then, on to step two. In step two, we're going to create an embedding for each chunk. Now, just so you know, I rewrote the embedding function slightly so that now we can pass in either a single string or a list of strings. And if we pass in a list of strings, it will create an embedding for each of them and then return that as a list of embeddings. So to implement step number two, we will call generate_embedding and pass in all the chunks and then assign the result to embeddings.

**VI [00:40]:** Ở bước một, chúng ta sẽ chia nhỏ văn bản theo từng phần (section). Tôi đã thêm sẵn một hàm hỗ trợ việc này, chính là hàm chunk_by_section như trước đây. Để thực hiện quá trình chunking, tôi sẽ gán chunks bằng kết quả gọi hàm chunk_by_section và truyền toàn bộ văn bản vào. Để kiểm tra thử và đảm bảo mọi thứ chạy đúng, tôi sẽ in ra chunks ở vị trí index 2 và ta sẽ thấy phần mục lục được in ra. Tiếp theo nếu xem index 3, ta sẽ thấy phần nội dung kế tiếp, rồi các phần tiếp theo nữa. Giờ chuyển sang bước hai. Ở bước hai, chúng ta sẽ tạo embedding cho từng chunk. Lưu ý nhỏ là tôi đã viết lại hàm tạo embedding một chút để giờ có thể truyền vào một chuỗi đơn lẻ hoặc một danh sách các chuỗi. Nếu truyền vào một danh sách chuỗi, hàm sẽ tạo embedding cho từng chuỗi và trả về dưới dạng danh sách các embedding. Để triển khai bước hai, chúng ta sẽ gọi generate_embedding, truyền toàn bộ các chunks vào rồi gán kết quả cho biến embeddings.

> **EN [01:45]:** Next up, in step three, we are going to create an instance of the vector store. Once the store has been created, we will then loop over all the different pairs of chunks and embeddings. We're going to zip them together, and then as we take each pair, we're going to insert them into the store. We'll do that with a for embedding, chunk in zip(embeddings, chunks). And again, for each of those different pairs of embeddings and chunks, we'll do a store.add(vector=embedding, metadata={"content": chunk}). the embedding in. And then as the second argument, we'll put in a dictionary with content of chunk. Now, I went over this step rather quickly. So let's do a quick aside and explain why we are looping over all these things, why we were chunking it, and why we were adding in this extra dictionary with the content of chunk. As we just discussed, eventually at some point in time, we're going to reach out to our vector database and give back a list of all the different related embeddings to the input. Now, when we get back this list right here, just getting the number by itself, just getting the embedding is not really useful to us because the embedding doesn't really have a lot of meaning to you and

**VI [01:45]:** Tiếp theo, ở bước ba, chúng ta sẽ khởi tạo một instance của vector store. Sau khi store được tạo, chúng ta sẽ lặp qua tất cả các cặp chunk và embedding. Chúng ta ghép đôi chúng lại bằng zip, rồi lần lượt đưa từng cặp vào store. Cụ thể, ta dùng vòng lặp for embedding, chunk in zip(embeddings, chunks). Với mỗi cặp embedding và chunk đó, chúng ta gọi store.add(vector=embedding, metadata={"content": chunk}), truyền embedding vào và tham số thứ hai là một dictionary chứa content của chunk. Lúc nãy tôi đi qua bước này hơi nhanh, nên hãy dừng lại một chút để giải thích vì sao ta phải lặp qua tất cả những thứ này, vì sao phải chia chunk, và vì sao lại thêm dictionary chứa content của chunk. Như đã bàn trước đó, đến một lúc nào đó chúng ta sẽ truy vấn vào vector database và nhận về một danh sách các embedding có liên quan đến đầu vào. Tuy nhiên, khi nhận lại danh sách này, việc chỉ có các con số hay chỉ có embedding thôi thì không thực sự hữu ích, vì bản thân các embedding không mang lại ý nghĩa rõ ràng cho bạn và

> **EN [02:49]:** I as developers. What we really care about is the text associated with that embedding. So usually whenever you store these different embeddings inside of your vector database, you're also going to include either the text from the chunk that the embedding was generated from, or at least the ID of the chunk, something to at least point you back to the original chunk text. So in this case, I'm going to include the original chunk text along with each embedding. Again, just so when we do the look-up later on, and I get back the most similar chunks, I've got the actual text that I'm looking for. Now onto step four. So in step four, at some point in time in the future, a user is going to ask us a question. We need to take that question and generate an embedding for it. So we'll make a user embedding by calling generate_embedding. And then my question here, is going to be what did the software engineering department do last year. Finally, on step five, where we are going to try to find some relevant documents. So I want to search the store with the embedding and I want to find the two most

**VI [02:49]:** tôi với tư cách là lập trình viên. Thứ chúng ta thực sự quan tâm là đoạn văn bản gắn với embedding đó. Vì vậy, thông thường mỗi khi lưu các embedding vào vector database, bạn cũng sẽ lưu kèm luôn đoạn văn bản của chunk đã sinh ra embedding đó, hoặc ít nhất là ID của chunk — một thứ gì đó giúp trỏ ngược về văn bản chunk gốc. Trong trường hợp này, tôi sẽ lưu kèm văn bản gốc của chunk cùng với mỗi embedding. Một lần nữa, làm vậy để khi tra cứu sau này và nhận về các chunk tương đồng nhất, tôi có sẵn ngay nội dung văn bản thực tế mình đang tìm. Giờ sang bước bốn. Ở bước bốn, tại một thời điểm nào đó, người dùng sẽ đặt cho chúng ta một câu hỏi. Ta cần lấy câu hỏi đó và tạo embedding cho nó. Ta sẽ tạo một user embedding bằng cách gọi generate_embedding với câu hỏi ở đây là: bộ phận kỹ thuật phần mềm đã làm gì trong năm ngoái. Cuối cùng là bước năm, nơi chúng ta tìm kiếm các tài liệu liên quan. Tôi muốn tìm trong store bằng embedding vừa tạo và lấy ra hai chunk

> **EN [03:52]:** relevant chunks, not just the most relevant. I want to get the two chunks that seem to be most relevant to this question right here. So for that, I'll do a results = store.search( I'm going to pass in the user embedding and I'm going to pass in another argument here of two because I want to find the two most relevant chunks. And then I will print out for doc, distance in results: I'm going to print out the distance, a new line, and then the document's content. And because each chunk here is really, really large, I'm going to print out just the first 200 characters. And then another new line like so. And I'll run this. And there's our result.

**VI [03:52]:** liên quan nhất, chứ không chỉ một chunk duy nhất. Tôi muốn lấy hai chunk có vẻ phù hợp nhất với câu hỏi này. Để làm vậy, tôi sẽ viết results = store.search( truyền vào user embedding và truyền thêm một tham số nữa là 2 vì tôi muốn tìm hai chunk liên quan nhất. Sau đó, tôi sẽ in kết quả bằng vòng lặp for doc, distance in results:, in ra distance, xuống dòng, rồi đến nội dung tài liệu. Và vì mỗi chunk ở đây rất dài, tôi sẽ chỉ in ra 200 ký tự đầu tiên, rồi xuống dòng thêm một lần nữa như thế này. Giờ tôi sẽ chạy đoạn code này. Và đây là kết quả của chúng ta.

> **EN [04:39]:** So we get back section two as our best result. We also see the cosine distance here. So it's 0.71. And the next closest chunk is at .72, and that was the methodology section. So these were the two chunks that were found most relevant for the user query that we just submitted. All right, so that is our entire RAG workflow. Now all this works, but there is one or two scenarios where everything doesn't quite work as expected. So there are still a couple of improvements that we could add into our workflow, and let's start to discuss those in just a moment.

**VI [04:39]:** Chúng ta nhận được phần hai là kết quả khớp nhất. Ta cũng thấy khoảng cách cosine ở đây là 0.71. Và chunk gần tiếp theo có khoảng cách là 0.72, đó là phần phương pháp luận (methodology). Đây chính là hai chunk được tìm thấy có mức độ liên quan cao nhất với câu truy vấn người dùng mà chúng ta vừa gửi vào. Vậy là xong toàn bộ luồng RAG của chúng ta. Dù toàn bộ quy trình này hoạt động ổn, vẫn có một vài tình huống mà mọi thứ chưa chạy đúng như mong đợi. Vì thế vẫn còn một số cải tiến chúng ta có thể bổ sung vào luồng xử lý này, và hãy cùng bắt đầu thảo luận về chúng ngay sau đây.
