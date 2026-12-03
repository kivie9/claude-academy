# 6.4 — The full RAG flow
**Tiêu đề (VI):** Quy trình RAG hoàn chỉnh
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276774
- **Bản tiếng Anh nguyên gốc:** [`04-the-full-rag-flow.en.md`](./04-the-full-rag-flow.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we've covered the basics of RAG, text chunking, and embeddings, let's walk through the complete RAG pipeline step by step. This detailed example will show you exactly how all the pieces fit together in a real implementation.

**VI:** Sau khi đã nắm được các kiến thức cơ bản về RAG, chia nhỏ văn bản (text chunking) và embedding, hãy cùng đi qua từng bước của một quy trình RAG hoàn chỉnh. Ví dụ chi tiết này sẽ giúp bạn thấy chính xác cách các thành phần phối hợp với nhau trong thực tế.

## Step 1: Chunk Your Source Text
## Bước 1: Chia nhỏ văn bản nguồn

> **EN:**
> First, we take our source document and break it into manageable chunks. For this example, we'll use two simple text sections:

**VI:** Đầu tiên, chúng ta lấy tài liệu nguồn và chia nó thành các đoạn (chunk) dễ quản lý. Trong ví dụ này, chúng ta sẽ sử dụng hai đoạn văn bản đơn giản:

> **EN:**
> - Section 1: Medical Research - "This year saw significant strides in our understanding of XDR-47, a 'bug' we have not seen before."

**VI:** - Phần 1: Nghiên cứu Y khoa - "Năm nay chứng kiến những bước tiến đáng kể trong việc tìm hiểu về XDR-47, một 'bug' mà chúng ta chưa từng thấy trước đây."

> **EN:**
> - Section 2: Software Engineering - "This division dedicated significant effort to studying various infection vectors in our distributed systems"

**VI:** - Phần 2: Kỹ thuật Phần mềm - "Bộ phận này đã dành nhiều nỗ lực để nghiên cứu các vector lây nhiễm (infection vectors) khác nhau trong các hệ thống phân tán của chúng ta"

## Step 2: Generate Embeddings
## Bước 2: Tạo Embedding

> **EN:**
> Next, we convert each text chunk into numerical embeddings. To make this concept clear, let's imagine we have a perfect embedding model that always returns exactly two numbers, and we know what each number represents:

**VI:** Tiếp theo, ta chuyển đổi từng đoạn văn bản (text chunk) thành các embedding dạng số. Để dễ hình dung, hãy giả sử ta có một mô hình embedding lý tưởng luôn trả về chính xác hai con số và ta biết rõ ý nghĩa của từng con số đó:

> **EN:**
> In our imaginary model:

**VI:** Trong mô hình giả định của chúng ta:

> **EN:**
> - First number: How much the text talks about the medical field

**VI:** - Số thứ nhất: Mức độ nội dung nói về lĩnh vực y khoa

> **EN:**
> - Second number: How much the text talks about software engineering

**VI:** - Số thứ hai: Mức độ nội dung nói về kỹ thuật phần mềm

> **EN:**
> So our medical research section gets an embedding of `[0.97, 0.34]` - very medical, somewhat software-related due to the word "bug". The software engineering section gets `[0.30, 0.97]` - very software-focused, but "infection vectors" has medical connotations.

**VI:** Như vậy, phần nghiên cứu y khoa sẽ có embedding là `[0.97, 0.34]` — đậm tính y khoa và có phần liên quan đến phần mềm do xuất hiện từ "bug". Phần kỹ thuật phần mềm nhận được `[0.30, 0.97]` — tập trung chủ yếu vào phần mềm, nhưng cụm "infection vectors" lại mang hàm ý y khoa.

## Normalization
## Chuẩn hóa (Normalization)

> **EN:**
> Before storing these embeddings, they go through a normalization process that scales each vector to have a magnitude of 1.0. This is typically handled automatically by your embedding API, but it's important to understand that it happens.

**VI:** Trước khi được lưu trữ, các embedding này sẽ trải qua quá trình chuẩn hóa (normalization) để đưa độ lớn của mỗi vector về mức 1.0. Quá trình này thường được embedding API tự động xử lý, nhưng bạn cần nắm được rằng bước này có diễn ra.

> **EN:**
> After normalization, our embeddings become `[0.944, 0.331]` and `[0.295, 0.955]`. We can visualize these on a unit circle where each point lies exactly on the circle's edge.

**VI:** Sau khi chuẩn hóa, các embedding của ta trở thành `[0.944, 0.331]` và `[0.295, 0.955]`. Ta có thể trực quan hóa chúng trên một đường tròn đơn vị, nơi mỗi điểm đều nằm chính xác trên viền đường tròn.

## Step 3: Store in Vector Database
## Bước 3: Lưu trữ vào Vector Database

> **EN:**
> The normalized embeddings get stored in a vector database - a specialized database optimized for storing, comparing, and searching through long lists of numbers like our embeddings.

**VI:** Các embedding đã chuẩn hóa sẽ được lưu vào một **vector database** (cơ sở dữ liệu vector) — loại cơ sở dữ liệu chuyên dụng được tối ưu cho việc lưu trữ, so sánh và tìm kiếm trên những danh sách số dài như các embedding của chúng ta.

> **EN:**
> At this point, we pause. All the work so far has been preprocessing that happens ahead of time. Now we wait for a user to submit a query.

**VI:** Tại thời điểm này, chúng ta tạm dừng. Toàn bộ công việc từ đầu đến giờ là quá trình tiền xử lý được thực hiện trước. Bây giờ chúng ta chờ người dùng gửi truy vấn.

## Step 4: Process User Query
## Bước 4: Xử lý truy vấn của người dùng

> **EN:**
> When a user asks a question like "I'm curious about the company. In particular, what did the software engineering dept do this year?", we run their query through the same embedding model.

**VI:** Khi người dùng đặt một câu hỏi như "Tôi đang tò mò về công ty. Cụ thể, bộ phận kỹ thuật phần mềm đã làm gì trong năm nay?", chúng ta đưa truy vấn của họ qua chính mô hình embedding đó.

> **EN:**
> This query gets embedded as `[0.1, 0.89]` - low medical score, high software engineering score. After normalization, it becomes `[0.112, 0.993]`.

**VI:** Truy vấn này được chuyển thành embedding `[0.1, 0.89]` — điểm y khoa thấp, điểm kỹ thuật phần mềm cao. Sau khi chuẩn hóa, nó trở thành `[0.112, 0.993]`.

## Step 5: Find Similar Embeddings
## Bước 5: Tìm các Embeddings tương đồng

> **EN:**
> Now we ask the vector database: "Find the stored embedding that's closest to this user query embedding." The database returns the software engineering section because it's the most similar.

**VI:** Bây giờ ta yêu cầu vector database: "Hãy tìm embedding đã lưu gần với embedding truy vấn này của người dùng nhất." Cơ sở dữ liệu sẽ trả về phần kỹ thuật phần mềm vì đây là phần có độ tương đồng cao nhất.

## How Similarity Works: Cosine Similarity
## Cách hoạt động của độ tương đồng: Cosine Similarity

> **EN:**
> The vector database uses cosine similarity to determine which embeddings are most similar. This measures the cosine of the angle between two vectors.

**VI:** Vector database sử dụng độ tương đồng cosine (cosine similarity) để xác định những embedding nào giống nhau nhất. Phép đo này tính giá trị cosine của góc giữa hai vector.

> **EN:**
> Key points about cosine similarity:

**VI:** Các điểm chính về cosine similarity:

> **EN:**
> - Results range from -1 to 1

**VI:** - Kết quả nằm trong khoảng từ -1 đến 1

> **EN:**
> - Values close to 1 mean very similar

**VI:** - Giá trị gần 1 nghĩa là rất giống nhau

> **EN:**
> - Values close to 0 mean perpendicular (unrelated)

**VI:** - Giá trị gần 0 nghĩa là vuông góc (không liên quan)

> **EN:**
> - Values close to -1 mean completely opposite

**VI:** - Giá trị gần -1 nghĩa là hoàn toàn trái ngược

> **EN:**
> The calculation uses the dot product formula: `cos(a) = (A · B) / (||A|| · ||B||)`

**VI:** Phép tính này sử dụng công thức tích vô hướng (dot product): `cos(a) = (A · B) / (||A|| · ||B||)`

> **EN:**
> In our example, the user query has a cosine similarity of 0.983 with the software engineering chunk and only 0.398 with the medical research chunk. The software engineering chunk is clearly the better match.

**VI:** Trong ví dụ này, truy vấn của người dùng có độ tương đồng cosine (cosine similarity) là 0.983 với đoạn kỹ thuật phần mềm và chỉ 0.398 với đoạn nghiên cứu y khoa. Rõ ràng đoạn kỹ thuật phần mềm phù hợp hơn hẳn.

## Cosine Distance
## Cosine Distance

> **EN:**
> You'll often see "cosine distance" in vector database documentation. This is simply `1 - cosine similarity`, which gives us an easier-to-interpret number where:

**VI:** Bạn sẽ thường gặp khái niệm "cosine distance" (khoảng cách cosine) trong tài liệu của các vector database. Đây đơn giản là `1 - cosine similarity`, giúp tạo ra một con số dễ diễn giải hơn, trong đó:

> **EN:**
> - Values close to 0 mean high similarity

**VI:** - Giá trị gần 0 nghĩa là độ tương đồng cao

> **EN:**
> - Larger values mean less similarity

**VI:** - Giá trị càng lớn nghĩa là độ tương đồng càng thấp

## Step 6: Build the Final Prompt
## Bước 6: Xây dựng Prompt cuối cùng

> **EN:**
> Finally, we take the user's question and the most relevant text chunk we found, then combine them into a prompt for Claude:

**VI:** Cuối cùng, ta lấy câu hỏi của người dùng và đoạn văn bản liên quan nhất vừa tìm được, rồi kết hợp chúng thành một prompt gửi cho Claude:

> **EN:**
> The prompt includes both the user's question and the relevant context from our document, allowing Claude to provide an informed answer based on the specific information in our knowledge base.

**VI:** Prompt này bao gồm cả câu hỏi của người dùng lẫn ngữ cảnh liên quan từ tài liệu, giúp Claude đưa ra câu trả lời chính xác dựa trên thông tin cụ thể trong cơ sở tri thức của bạn.

## The Complete Flow
## Toàn bộ quy trình

> **EN:**
> That's the entire RAG pipeline from start to finish:

**VI:** Đó là toàn bộ quy trình RAG từ đầu đến cuối:

> **EN:**
> - Chunk source documents

**VI:** - Chia nhỏ tài liệu nguồn thành các đoạn (chunk)

> **EN:**
> - Generate embeddings for each chunk

**VI:** - Tạo embedding cho mỗi chunk

> **EN:**
> - Store embeddings in a vector database

**VI:** - Lưu trữ các embedding vào vector database

> **EN:**
> - When a user asks a question, embed their query

**VI:** - Khi người dùng đặt câu hỏi, tạo embedding cho truy vấn đó

> **EN:**
> - Find the most similar stored embeddings using cosine similarity

**VI:** - Tìm các embedding đã lưu có độ tương đồng cao nhất bằng cosine similarity

> **EN:**
> - Add the relevant chunks to a prompt with the user's question

**VI:** - Đưa các đoạn văn bản liên quan vào cùng câu hỏi của người dùng trong một prompt

> **EN:**
> - Send the enhanced prompt to Claude for a response

**VI:** - Gửi prompt đã được bổ sung ngữ cảnh này cho Claude để nhận câu trả lời

> **EN:**
> Understanding this process and the math behind it will help you work effectively with vector databases and debug issues when your RAG system isn't returning the results you expect.

**VI:** Hiểu rõ quy trình này cùng nền tảng toán học phía sau sẽ giúp bạn làm việc hiệu quả với các vector database và dễ dàng gỡ lỗi khi hệ thống RAG không trả về kết quả như mong đợi.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** At this point in the module, I've given you a high level overview of how that rag pipeline works. We've spoken a little bit about text chunking and we've got just a taste of text embeddings. So now we're going to take these three different topics, our high level overview of the rag process, text embeddings and text chunking, and we're going to merge them all together and really understand the entire rag pipeline. So we're going to go through a complete rag example and go through a lot of detail and really understand everything step by step. So let's get to it. Step number one, just as before, we're going to take some source document and chunk it into separate pieces of text. So for this example, I'm going to assume I just have two pieces of text here, just section one, medical research and section two, software engineering. Step two , we're going to generate embeddings for each of these different chunks of text. Now in this example, we're going to pretend that we have this imaginary super perfect embedding model. And this embedding model has two very important characteristics. First, we're going to assume that it always returns embeddings of length two, so just two separate numbers. And we're going to also assume that we know exactly what each

**VI [00:00]:** Đến đây trong học phần này, tôi đã giới thiệu cho bạn cái nhìn tổng quan về cách quy trình RAG hoạt động. Chúng ta cũng đã nói sơ qua về việc chia nhỏ văn bản (text chunking) và làm quen đôi chút với text embedding. Giờ đây, chúng ta sẽ kết hợp cả ba chủ đề này — tổng quan quy trình RAG, text embedding và text chunking — để hiểu tường tận toàn bộ quy trình RAG. Chúng ta sẽ cùng đi qua một ví dụ RAG hoàn chỉnh thật chi tiết để nắm rõ từng bước một. Bắt đầu thôi nào. Bước một, giống như trước, ta lấy một tài liệu nguồn và chia nó thành các đoạn văn bản riêng biệt. Trong ví dụ này, tôi giả sử mình chỉ có hai đoạn văn bản thôi: phần một về nghiên cứu y khoa và phần hai về kỹ thuật phần mềm. Bước hai, ta tạo embedding cho từng đoạn văn bản này. Trong ví dụ này, hãy giả định rằng ta có một mô hình embedding giả tưởng cực kỳ hoàn hảo. Mô hình này có hai đặc điểm rất quan trọng. Thứ nhất, ta giả sử nó luôn trả về embedding có độ dài bằng 2, tức là chỉ gồm hai con số riêng biệt. Và ta cũng giả sử rằng mình biết chính xác mỗi

> **EN [01:04]:** number is really scoring about the source text. Remember, in reality, that is not the case. But in this scenario, we're going to imagine we know exactly what each number is really talking about. So we're going to say that the first number is how much the text is talking about the medical field. And the second is how much the text is talking about software engineering. So for the first chunk of text, when we embed it, this thing is definitely talking about medical research. So I would give it maybe a score of 0.97 to say, yes, absolutely, this is very much talking about the medical field. And then it also uses the term bug, which has a slight software engineering connotation. In addition, medical itself is pretty heavy on software engineering. So I'm going to give it a score of three, four, four software engineering. Then for the second piece of text here, well, it's definitely talking about software engineering. So I'm going to give it a score of 0.97 for that.

**VI [01:04]:** con số thực sự đang chấm điểm khía cạnh nào của văn bản gốc. Hãy nhớ rằng trong thực tế thì không phải như vậy. Nhưng ở tình huống này, hãy tưởng tượng chúng ta biết chính xác từng con số đang đại diện cho điều gì. Ta sẽ quy ước con số thứ nhất thể hiện mức độ văn bản nói về lĩnh vực y khoa, còn con số thứ hai thể hiện mức độ nói về kỹ thuật phần mềm. Với đoạn văn bản đầu tiên, khi tạo embedding, nội dung này chắc chắn đang nói về nghiên cứu y khoa. Vì vậy tôi sẽ cho nó điểm khoảng 0.97, khẳng định chắc chắn rằng đoạn này đề cập rất nhiều đến lĩnh vực y khoa. Ngoài ra, nó còn dùng thuật ngữ "bug", vốn mang một chút sắc thái của kỹ thuật phần mềm. Thêm vào đó, bản thân ngành y khoa hiện nay cũng gắn khá chặt với kỹ thuật phần mềm. Vậy nên tôi sẽ cho nó điểm 0.34 về kỹ thuật phần mềm. Tiếp theo, với đoạn văn bản thứ hai, rõ ràng nó đang nói về kỹ thuật phần mềm, nên tôi sẽ cho nó điểm 0.97 cho khía cạnh đó.

> **EN [01:54]:** And then it also mentions infection vectors, which has that con notation of medicine. So I'll give it a slightly higher medicine score as well of 0.3. Now that we have generated these embeddings, we're going to go through an extra little step of mathematics here, something referred to as normalization. Now you do not really have to understand normalization that much. This is already going to be done for you in the vast majority of cases by the embedding API that you are using. This normalization step is going to scale the magnitude of each of these pairs of vectors to 1.0. And if you don't understand that terminology, totally fine. Don't sweat it too much. Just understand that we're going to do a slight little adjustment to the actual magnitude of each number. Once we have generated these embeddings and normalized them, we can kind of visualize them on a plot like this. So on this plot, I've drawn a unit circle and each of our points representing both those embeddings will lie exactly on the circle because we have normalized their lengths to exactly 1. So we've got the software engineering section up here, and here's medical research over

**VI [01:54]:** Và đoạn này cũng có nhắc đến "infection vectors", cụm từ mang sắc thái y khoa. Do đó, tôi cũng sẽ cho nó điểm y khoa nhỉnh hơn một chút là 0.3. Sau khi đã tạo xong các embedding này, ta sẽ thực hiện thêm một bước toán học nhỏ nữa gọi là chuẩn hóa (normalization). Thực ra bạn không cần phải hiểu quá sâu về bước chuẩn hóa này, vì trong phần lớn trường hợp, embedding API bạn sử dụng đã tự động làm sẵn việc này rồi. Bước chuẩn hóa sẽ co giãn độ lớn của mỗi cặp vector này về đúng bằng 1.0. Nếu bạn chưa quen với các thuật ngữ đó thì cũng hoàn toàn bình thường, đừng quá bận tâm. Chỉ cần hiểu đơn giản là ta sẽ điều chỉnh nhẹ độ lớn thực tế của từng con số. Khi đã tạo và chuẩn hóa các embedding xong, ta có thể trực quan hóa chúng trên một biểu đồ như thế này. Trên biểu đồ, tôi đã vẽ một đường tròn đơn vị, và mỗi điểm đại diện cho hai embedding đó đều sẽ nằm chính xác trên đường tròn vì ta đã chuẩn hóa độ dài của chúng về đúng bằng 1. Vậy là ta có phần kỹ thuật phần mềm ở phía trên đây, còn phần nghiên cứu y khoa nằm ở

> **EN [02:55]:** here. So now that we have these embeddings, we're going to move on to the next step. In this step, we are going to take these embeddings and store them inside of something called a vector database. This is a database that has been optimized for storing, comparing, and looking up long lists of numbers exactly like what our embeddings are. Now at this point in time, we kind of pause, we take a break because this has all been pre-processing work that we did ahead of time. So at this point, we kind of just sit around and wait for a user to actually submit a query to our application. So we will imagine that at some point in time, finally, a user will come to our app and maybe type into a chatbot or something like that, either a question or their query. Maybe in this case, their question is going to be something like, I'm curious about the company, in particular, what did the software engineering department do this year? Now at this point in time, we're going to take that user's question and we're going to run it through the exact same imaginary embedding model. In this scenario, because the user's question is asking specifically about software engineering, I'll give it a score of 0.89. And then because it's also talking about

**VI [02:55]:** đằng này. Bây giờ khi đã có các embedding này, ta sẽ chuyển sang bước tiếp theo. Ở bước này, ta đưa các embedding vào lưu trữ trong thứ gọi là vector database. Đây là loại cơ sở dữ liệu được tối ưu để lưu trữ, so sánh và tra cứu những danh sách số dài giống hệt như các embedding của chúng ta. Tới đây, ta tạm dừng lại một chút, vì tất cả những việc vừa rồi đều là bước tiền xử lý được thực hiện trước. Lúc này, ta chỉ việc chờ người dùng thực sự gửi một truy vấn tới ứng dụng của mình. Hãy hình dung đến một lúc nào đó, cuối cùng cũng có người dùng truy cập vào ứng dụng và gõ câu hỏi hoặc truy vấn của họ vào chatbot chẳng hạn. Trong trường hợp này, giả sử câu hỏi của họ là: "Tôi tò mò về công ty, cụ thể là bộ phận kỹ thuật phần mềm đã làm được gì trong năm nay?" Lúc này, ta sẽ lấy câu hỏi của người dùng và đưa qua chính mô hình embedding giả tưởng đó. Trong tình huống này, vì câu hỏi của người dùng hỏi cụ thể về kỹ thuật phần mềm, tôi sẽ cho nó điểm là 0.89. Và vì nó cũng đề cập đến

> **EN [03:58]:** company and again, software engineering is kind of tied up in the medical field, I'll give it a very slight medical score as well of 0.1. Now that we have this embed ding, we're going to go and go through that normalization step again. And then finally, we're going to make use of our vector database. We're going to take the user's query, we're going to feed it into the vector database and say, please search through all the vectors we have stored inside of you and give us the vector that is closest in nature to this one. So in our case, I would kind of expect to get back section to software engineering, because that's kind of what the user asked about over here.

**VI [03:58]:** ...của công ty, và vì kỹ thuật phần mềm cũng có chút liên quan đến lĩnh vực y tế nên mình sẽ chấm thêm một điểm y tế rất nhỏ là 0.1. Giờ khi đã có embedding này rồi, chúng ta sẽ đi qua lại bước chuẩn hóa (normalization) đó một lần nữa. Và cuối cùng, chúng ta sẽ sử dụng đến vector database của mình. Chúng ta sẽ lấy truy vấn của người dùng, đưa vào vector database và yêu cầu: hãy tìm kiếm trong toàn bộ các vector đang lưu trữ bên trong và trả về vector có bản chất gần nhất với vector này. Vì vậy trong trường hợp này, mình kỳ vọng sẽ nhận lại được phần Kỹ thuật phần mềm (Software Engineering), vì đó chính là điều người dùng đã hỏi ở đây.

> **EN [04:36]:** But let me tell you exactly what is happening inside of the vector database that is able to give us this very closely related result. Okay, so a little bit of math here, don't worry, won't be too much. So when we take the user's query and add it onto this chart, we can see right away that visually the user's query is just really close to software engineering. So you and I as humans, we could look at this chart and say, oh yeah, clearly these two things are very close. The user's query is very similar to software engineering. So obviously, if we want to find some chunks inside the vector database related to the user query, this would be the one that we want. But of course, we are using computers here. And our computer doesn't actually just make a chart like this and then look at it, there's some actual calculation going on behind the scenes.

**VI [04:36]:** Nhưng hãy để mình giải thích chính xác điều gì đang diễn ra bên trong vector database giúp nó trả về được kết quả liên quan mật thiết như vậy. Được rồi, sẽ có một chút toán học ở đây, nhưng đừng lo, không quá nhiều đâu. Khi chúng ta lấy truy vấn của người dùng và đưa lên biểu đồ này, ta có thể thấy ngay về mặt trực quan là truy vấn của người dùng nằm rất gần mục Software Engineering. Với tư cách là con người, bạn và mình có thể nhìn vào biểu đồ này và nói: ồ đúng rồi, rõ ràng hai điểm này rất gần nhau. Truy vấn của người dùng rất tương đồng với Software Engineering. Vì thế hiển nhiên là nếu muốn tìm vài chunk trong vector database có liên quan đến truy vấn của người dùng, thì đây chính là đoạn chúng ta cần. Nhưng tất nhiên, ở đây chúng ta đang dùng máy tính. Và máy tính không chỉ vẽ một biểu đồ như thế này rồi nhìn vào nó, mà thực sự có những phép tính toán đang diễn ra ở phía sau.

> **EN [05:21]:** So let's examine exactly what that calculation is. And it's kind of important for you to know it because eventually when you start using vector databases, they're going to use a lot of terminology that's related to this kind of math going on behind the scenes. And to actually interface well with the vector database, you kind of need to have at least a very basic understanding of the math. So that's why I want you to understand it. All right, here's a high level look at the map that is being done inside of your vector database. To find which embeddings are most similar to the user's query, we want to calculate something called the cosine similarity. This is the cosine of the angle between the user's query and each of the other embedding stored in the database. So we'd want to find the angle A right here and take the cosine of it and angle B right here and take the cosine of it. The math for this is shown on the right hand side. The result of this calculation will be a number between negative one and one. If we get a result close to one, as we did right here, then that means that we have found an embedding very similar to the user's query.

**VI [05:21]:** Vậy hãy cùng xem xét chính xác phép tính đó là gì. Và việc bạn nắm được điều này khá là quan trọng, bởi vì khi bạn bắt đầu sử dụng các vector database, chúng sẽ dùng rất nhiều thuật ngữ gắn liền với phần toán học diễn ra phía sau này. Để làm việc hiệu quả với vector database, bạn cần hiểu ít nhất ở mức cơ bản về phần toán đó. Đó là lý do mình muốn bạn nắm được nó. Rồi, đây là cái nhìn tổng quan về phép toán đang được thực hiện bên trong vector database của bạn. Để tìm ra embedding nào tương đồng nhất với truy vấn của người dùng, chúng ta cần tính một đại lượng gọi là cosine similarity (độ tương đồng cosin). Đây là giá trị cos của góc tạo bởi vector truy vấn của người dùng và từng embedding khác được lưu trong database. Vậy nên ta sẽ tìm góc A ngay tại đây rồi tính cos của nó, và góc B ngay tại đây rồi tính cos của nó. Công thức toán cho phần này được hiển thị ở phía bên phải. Kết quả của phép tính này sẽ là một con số nằm trong khoảng từ -1 đến 1. Nếu nhận được kết quả gần với 1, giống như ngay tại đây, điều đó có nghĩa là ta đã tìm thấy một embedding rất tương đồng với truy vấn của người dùng.

> **EN [06:22]:** Results closer to negative one mean we have found an embedding that are not at all similar to the user's query. In our case, the cosine similarity between our user query and the software engineering chunk is 0.983, meaning that these two embeddings are very similar. So this is a sign to us that we would want to take the software engineering chunk of text and include it in our prompt with the user's question. Now, before we move on, one other quick thing that's going to be a little confusing right now, but it's going to be very, very helpful to know later on when you start working with vector databases. In a lot of vector database documentation, you're going to see something referred to as a cosine distance. This is different than the cosine similarity. It is calculated as one minus the cosine similarity as adjustment is often done just to give us an easier to interpret number.

**VI [06:22]:** Kết quả càng gần -1 nghĩa là ta đã tìm thấy một embedding hoàn toàn không tương đồng với truy vấn của người dùng. Trong trường hợp của chúng ta, cosine similarity giữa truy vấn của người dùng và chunk về Software Engineering là 0.983, đồng nghĩa với việc hai embedding này rất giống nhau. Đây là dấu hiệu cho thấy chúng ta nên lấy đoạn văn bản chunk về Software Engineering đó và đưa nó vào prompt cùng với câu hỏi của người dùng. Trước khi đi tiếp, có thêm một điểm nhỏ nữa — lúc này nghe có thể hơi rối một chút, nhưng sẽ cực kỳ hữu ích sau này khi bạn bắt đầu làm việc với các vector database. Trong rất nhiều tài liệu về vector database, bạn sẽ thấy người ta nhắc đến một khái niệm gọi là cosine distance (khoảng cách cosin). Khái niệm này khác với cosine similarity. Nó được tính bằng 1 trừ đi cosine similarity — phép điều chỉnh này thường được thực hiện chỉ để cho ra một con số dễ diễn giải hơn.

> **EN [07:10]:** With a cosine distance, values close to zero mean you have a large similarity and larger values than that mean we have less similarity. Again, this is going something you're going to see very often in vector database documentation. So just be aware of it whenever you see the term cosine distance and cosine similarity. So now that we understand some of this math at a very high level, let's get back on track. Once we have found a text chunk with a high similarity to the user's question, we're going to take the user's question, add it into our prompt and the text chunk that we found that's most relevant and put that into our prompt as well. We then take that prompt and send it off to Claude. And that's the entire process in great, great detail. So now that we understand everything from start to finish with all the kind of tech behind the scenes going on and even some of the math, let's start to implement this inside of a notebook in just a moment.

**VI [07:10]:** Với cosine distance, các giá trị gần 0 có nghĩa là mức độ tương đồng cao, còn giá trị lớn hơn mức đó nghĩa là mức độ tương đồng thấp hơn. Một lần nữa, đây là điều bạn sẽ bắt gặp rất thường xuyên trong tài liệu của các vector database. Vì vậy, hãy lưu ý mỗi khi bạn nhìn thấy hai thuật ngữ cosine distance và cosine similarity. Giờ thì khi đã hiểu sơ qua về phần toán học này ở mức tổng quan, hãy quay lại với luồng chính. Sau khi tìm được một đoạn văn bản (text chunk) có độ tương đồng cao với câu hỏi của người dùng, chúng ta sẽ lấy câu hỏi của người dùng đưa vào prompt, đồng thời lấy đoạn văn bản liên quan nhất vừa tìm được đưa vào prompt luôn. Sau đó, ta lấy prompt đó và gửi cho Claude. Và đó là toàn bộ quy trình một cách vô cùng chi tiết. Giờ khi đã hiểu mọi thứ từ đầu đến cuối cùng toàn bộ công nghệ phía sau và cả một chút toán học, hãy bắt đầu triển khai quy trình này bên trong một notebook ngay sau đây.
