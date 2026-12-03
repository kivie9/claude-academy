# 7.4 — The full RAG flow
**Tiêu đề (VI):** Quy trình RAG hoàn chỉnh
- **Khóa học:** Claude on Google Cloud · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289190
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
> Next, we convert each text chunk into numerical embeddings. To make this easier to understand, let's imagine we have a perfect embedding model that always returns exactly two numbers, and we know what each number represents:

**VI:** Tiếp theo, chúng ta chuyển đổi từng đoạn văn bản (chunk) thành các embedding dạng số. Để dễ hình dung hơn, hãy giả sử chúng ta có một mô hình embedding hoàn hảo luôn trả về chính xác hai con số, và chúng ta biết rõ mỗi con số đại diện cho điều gì:

> **EN:**
> In our imaginary model:

**VI:** Trong mô hình giả định của chúng ta:

> **EN:**
> - First number: How much the text talks about medicine

**VI:** - Số thứ nhất: Mức độ văn bản đề cập đến y học

> **EN:**
> - Second number: How much the text talks about software engineering

**VI:** - Số thứ hai: Mức độ nội dung nói về kỹ thuật phần mềm

> **EN:**
> So our medical research section gets `[0.97, 0.34]` - very medical, somewhat software-related due to the word "bug". The software engineering section gets `[0.30, 0.97]` - very software-focused, but "infection vectors" has medical connotations.

**VI:** Vì vậy, phần nghiên cứu y học nhận được `[0.97, 0.34]` - đậm tính y học, hơi liên quan đến phần mềm do có từ "bug". Phần kỹ thuật phần mềm nhận được `[0.30, 0.97]` - tập trung mạnh vào phần mềm, nhưng cụm "infection vectors" (vector lây nhiễm) lại mang sắc thái y học.

## Normalization
## Chuẩn hóa (Normalization)

> **EN:**
> Before storing these embeddings, they go through a normalization process that scales each vector to have a magnitude of 1.0. This is typically handled automatically by your embedding API, but it's important to understand it happens.

**VI:** Trước khi được lưu trữ, các embedding này sẽ trải qua quá trình chuẩn hóa (normalization) để đưa độ lớn của mỗi vector về 1.0. Quá trình này thường được embedding API của bạn tự động xử lý, nhưng bạn cần hiểu rõ bước này có diễn ra.

> **EN:**
> After normalization, our embeddings become `[0.944, 0.331]` and `[0.295, 0.955]`. We can visualize these on a unit circle where both points lie exactly on the circle's edge.

**VI:** Sau khi chuẩn hóa, các embedding của chúng ta trở thành `[0.944, 0.331]` và `[0.295, 0.955]`. Chúng ta có thể trực quan hóa chúng trên một đường tròn đơn vị, nơi cả hai điểm đều nằm chính xác trên đường biên của đường tròn.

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

> **EN:**
> But how does the database determine "closest"? It uses cosine similarity.

**VI:** Nhưng làm thế nào cơ sở dữ liệu xác định được điểm nào "gần nhất"? Nó sử dụng cosine similarity (độ tương đồng cosin).

## Cosine Similarity
## Cosine Similarity

> **EN:**
> The vector database calculates the cosine of the angle between vectors to measure similarity. This gives us a number between -1 and 1:

**VI:** Cơ sở dữ liệu vector tính cosin của góc giữa các vector để đo lường mức độ tương đồng. Phép tính này trả về một giá trị nằm trong khoảng từ -1 đến 1:

> **EN:**
> - 1.0 = vectors point in exactly the same direction (very similar)

**VI:** - 1.0 = các vector cùng hướng hoàn toàn (rất tương đồng)

> **EN:**
> - 0.0 = vectors are perpendicular (unrelated)

**VI:** - 0.0 = các vector vuông góc với nhau (không liên quan)

> **EN:**
> - -1.0 = vectors point in opposite directions (very different)

**VI:** - -1.0 = các vector ngược hướng hoàn toàn (hoàn toàn khác biệt)

> **EN:**
> In our example:

**VI:** Trong ví dụ của chúng ta:

> **EN:**
> - User query vs Software Engineering: cosine similarity = 0.983 (very similar!)

**VI:** - Truy vấn của người dùng với Kỹ thuật phần mềm: cosine similarity = 0.983 (rất tương đồng!)

> **EN:**
> - User query vs Medical Research: cosine similarity = 0.398 (less similar)

**VI:** - Truy vấn của người dùng với Nghiên cứu y học: cosine similarity = 0.398 (ít tương đồng hơn)

## Cosine Distance
## Cosine Distance

> **EN:**
> You'll often see "cosine distance" in vector database documentation. This is simply `1 - cosine similarity`, which flips the scale so that smaller numbers mean more similar:

**VI:** Bạn sẽ thường bắt gặp khái niệm "cosine distance" (khoảng cách cosin) trong tài liệu của các cơ sở dữ liệu vector. Giá trị này đơn giản là `1 - cosine similarity`, giúp đảo ngược thang đo sao cho số càng nhỏ thì mức độ tương đồng càng cao:

> **EN:**
> - 0.0 = very similar

**VI:** - 0.0 = rất tương đồng

> **EN:**
> - 1.0 = perpendicular

**VI:** - 1.0 = vuông góc

> **EN:**
> - 2.0 = completely opposite

**VI:** - 2.0 = hoàn toàn đối lập

## Step 6: Build the Final Prompt
## Bước 6: Xây dựng Prompt cuối cùng

> **EN:**
> Finally, we take the user's question and the most relevant text chunk (software engineering section) and combine them into a prompt for Claude:

**VI:** Cuối cùng, chúng ta lấy câu hỏi của người dùng cùng đoạn văn bản liên quan nhất (phần kỹ thuật phần mềm) và kết hợp chúng thành một prompt gửi cho Claude:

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

**VI:** Và đó là toàn bộ quy trình (pipeline) RAG hoàn chỉnh! Hệ thống đã tìm thấy thành công ngữ cảnh liên quan nhất cho câu hỏi về kỹ thuật phần mềm của người dùng và cung cấp ngữ cảnh đó cho Claude để tạo ra câu trả lời chính xác, có căn cứ.

> **EN:**
> This process happens automatically every time a user submits a query, allowing Claude to answer questions based on your specific documents rather than just its general training knowledge.

**VI:** Quy trình này diễn ra tự động mỗi khi người dùng gửi truy vấn, cho phép Claude trả lời câu hỏi dựa trên tài liệu riêng của bạn thay vì chỉ dựa vào kiến thức huấn luyện tổng quát.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** At this point in the module, I've given you a high-level overview of how that RAG pipeline works. We've spoken a little bit about text chunking, and we've got just a taste of text embeddings. So now we're going to take these three different topics, our high-level overview of the RAG process, text embeddings and text chunking, and we're going to merge them all together and really understand the entire RAG pipeline. So we're going to go through a complete RAG example and go through a lot of detail and really understand everything step by step. So let's get to it. Step number one, just as before, we're going to take some source document and chunk it into separate pieces of text. So for this example, I'm going to assume I just have two pieces of text here, just section one, medical research, and section two, software engineering. Step two, we're going to generate embeddings for each of these different chunks of text. Now in this example, we're going to pretend that we have this imaginary super perfect embedding model. And this embedding model has two very important characteristics. First, we're going to assume that always returns embeddings of length two, so just two separate numbers. And we're going to also assume that we know

**VI [00:00]:** Đến thời điểm này trong học phần, tôi đã giới thiệu cho bạn cái nhìn tổng quan ở mức cao về cách quy trình RAG hoạt động. Chúng ta cũng đã nói sơ qua về việc chia nhỏ văn bản (text chunking) và làm quen bước đầu với text embedding. Bây giờ, chúng ta sẽ kết hợp cả ba chủ đề này — tổng quan về quy trình RAG, text embedding và text chunking — để hiểu tường tận toàn bộ pipeline RAG. Chúng ta sẽ cùng đi qua một ví dụ RAG hoàn chỉnh thật chi tiết và tìm hiểu từng bước một. Nào, cùng bắt đầu nhé. Bước một, giống như trước đây, chúng ta sẽ lấy một tài liệu nguồn và chia nhỏ nó thành các đoạn văn bản riêng biệt. Trong ví dụ này, tôi giả sử mình chỉ có hai đoạn văn bản: phần một là nghiên cứu y học, và phần hai là kỹ thuật phần mềm. Bước hai, chúng ta sẽ tạo các embedding cho từng đoạn văn bản này. Trong ví dụ này, hãy giả sử chúng ta có một mô hình embedding giả tưởng siêu hoàn hảo với hai đặc tính rất quan trọng. Thứ nhất, mô hình này luôn trả về các embedding có độ dài bằng hai, tức là chỉ gồm hai con số riêng biệt. Và chúng ta cũng giả sử rằng mình biết

> **EN [01:03]:** exactly what each number is really scoring about the source text. Remember, in reality, that's not the case. But in this scenario, we're going to imagine we know exactly what each number is really talking about. So we're going to say that the first number is how much the text is talking about the medical field, and the second is how much the text is talking about software engineering. So for the first chunk of text, when we embed it, this thing is definitely talking about medical research. So I would give it maybe a score of .97 to say, yes, absolutely, this is very much talking about the medical field. And then it also uses the term bug, which has a slight software engineering connotation. In addition, medical itself is pretty heavy on software engineering. So I'm going to give it a score of .34 for software engineering. then for the second piece of text here. Well, it's definitely talking about software engineering, so I'm going to give it a score of .97 for that. And then it also mentions infection vectors, which has that connotation of medicine. So I'll give it a slightly higher medicine score as well of .3. Now that we have generated these embeddings, We're going to go through

**VI [01:03]:** chính xác mỗi con số đang chấm điểm khía cạnh nào của văn bản nguồn. Hãy nhớ rằng trong thực tế mọi chuyện không như vậy, nhưng trong kịch bản này, chúng ta sẽ hình dung là mình biết rõ từng con số đang thể hiện điều gì. Theo đó, số thứ nhất biểu thị mức độ văn bản nói về lĩnh vực y học, còn số thứ hai biểu thị mức độ văn bản nói về kỹ thuật phần mềm. Với đoạn văn bản đầu tiên, khi tạo embedding cho nó, rõ ràng nội dung này đang nói về nghiên cứu y học. Vì thế tôi sẽ chấm cho nó khoảng 0.97 để thể hiện rằng nội dung này mang đậm tính y học. Ngoài ra, đoạn văn cũng dùng thuật ngữ "bug", vốn mang đôi chút sắc thái của kỹ thuật phần mềm, và bản thân nghiên cứu y học ngày nay cũng ứng dụng khá nhiều kỹ thuật phần mềm, nên tôi sẽ chấm điểm kỹ thuật phần mềm là 0.34. Tiếp theo là đoạn văn bản thứ hai. Rõ ràng đoạn này đang nói về kỹ thuật phần mềm, nên tôi sẽ chấm cho nó điểm 0.97 ở khía cạnh đó. Bên cạnh đó, nó cũng nhắc đến "infection vectors", mang sắc thái y học, nên tôi sẽ chấm điểm y học nhỉnh hơn một chút ở mức 0.3. Giờ khi đã tạo xong các embedding này, chúng ta sẽ tiếp tục đi qua

> **EN [02:07]:** an extra little step of mathematics here, something referred to as normalization. Now, you do not really have to understand normalization that much. This is already going to be done for you in the vast majority of cases by the embedding API that you are using. This normalization step is going to scale the magnitude of each of these pairs of vectors to 1.0. And if you don't understand that terminology, totally fine. Don't sweat it too much. Just understand that we're going to do a slight little adjustment to the actual magnitude of each number. Once we have generated these embeddings and normalized them, we can kind of visualize them on a plot like this. So on this plot, I've drawn a unit circle, and each of our points representing both those embeddings will lie exactly on the circle because we have normalized their lengths to exactly one. So we've got the software engineering section up here, and here's medical research over here. So now that we have these embeddings, we're going to move on to the next step. In this step, we are going to take these embeddings and store them inside of something called a vector database. This is a database that has been optimized for storing, comparing, and looking up long lists of numbers exactly like

**VI [02:07]:** thêm một bước toán học nhỏ nữa gọi là chuẩn hóa (normalization). Thực ra bạn không cần phải hiểu quá sâu về chuẩn hóa đâu. Trong đại đa số trường hợp, bước này đã được thực hiện sẵn bởi API embedding mà bạn đang dùng. Bước chuẩn hóa này sẽ co giãn độ lớn của mỗi cặp vector về 1.0. Và nếu bạn chưa quen với thuật ngữ đó thì hoàn toàn bình thường, đừng quá lo lắng. Chỉ cần hiểu rằng chúng ta thực hiện một điều chỉnh nhỏ lên độ lớn thực tế của mỗi con số. Một khi đã tạo xong và chuẩn hóa các embedding này, chúng ta có thể trực quan hóa chúng trên một biểu đồ như thế này. Trên biểu đồ này, tôi đã vẽ một đường tròn đơn vị, và mỗi điểm đại diện cho hai embedding của chúng ta sẽ nằm chính xác trên đường tròn vì ta đã chuẩn hóa độ dài của chúng về đúng bằng 1. Như vậy ta có phần kỹ thuật phần mềm ở phía trên này, còn phần nghiên cứu y khoa nằm ở bên đây. Bây giờ khi đã có các embedding này, hãy chuyển sang bước tiếp theo. Ở bước này, chúng ta sẽ đưa các embedding này vào lưu trữ bên trong thứ gọi là vector database. Đây là một loại cơ sở dữ liệu được tối ưu hóa cho việc lưu trữ, so sánh và tra cứu những danh sách số dài giống hệt như

> **EN [03:11]:** what our embeddings are. Now, at this point in time, we pause, we take a break, because this is all been pre-processing work that we did ahead of time. So at this point, we just sit around and wait for a user to actually submit a query to our application. So we will imagine that at some point in time, finally, a user will come to our app and maybe type into a chatbot or something like that in their question or their query. Maybe in this case, their question is going to be something like, I'm curious about the company, in particular, what did the software engineering department do this year? Now at this point in time, we're going to take that user's question and we're going to run it through the exact same imaginary embedding model. In this scenario, because the user's question is asking specifically about software engineering, I'll give it a score of 0.89. And then because it's also talking about company and again software engineering is kind of tied up in the medical field, I'll give it a very slight medical score as well of 0.1. Now that we have this embedding, we're going to go and go through that normalization step again. And then finally, we're going to make use of our vector

**VI [03:11]:** ...các embedding của chúng ta trông như thế nào. Tại thời điểm này, chúng ta tạm dừng một chút vì toàn bộ phần vừa rồi đều là công việc tiền xử lý được thực hiện từ trước. Vì vậy lúc này, ta chỉ việc chờ người dùng thực sự gửi một truy vấn (query) tới ứng dụng. Hãy hình dung rằng cuối cùng cũng có một người dùng truy cập vào ứng dụng và nhập câu hỏi hay truy vấn của họ vào chatbot hoặc giao diện tương tự. Chẳng hạn trong trường hợp này, câu hỏi của họ có thể là: "Tôi muốn tìm hiểu về công ty, cụ thể là bộ phận kỹ thuật phần mềm đã làm gì trong năm nay?" Lúc này, chúng ta sẽ lấy câu hỏi đó của người dùng và đưa qua chính mô hình embedding giả định lúc nãy. Trong kịch bản này, vì câu hỏi đề cập trực tiếp đến kỹ thuật phần mềm, tôi sẽ chấm cho nó điểm số 0.89 ở khía cạnh đó. Và vì nó cũng nhắc tới công ty — mà mảng kỹ thuật phần mềm ở đây lại có liên hệ phần nào với lĩnh vực y tế — tôi sẽ cho thêm một điểm số rất nhỏ về y tế là 0.1. Khi đã có embedding này, chúng ta sẽ lặp lại bước chuẩn hóa (normalization) như trước. Và cuối cùng, ta sẽ sử dụng đến vector...

> **EN [04:16]:** database. We're going to take the user's query. We're going to feed it into the vector database and say, please search through all the vectors we have stored inside of you and give us the vector that is closest in nature to this one. So in our case, I would kind of expect to get back Section 2 software engineering because that's kind of what the user asked about over here. But let me tell you exactly what is happening inside of the vector database that is able to give us this very closely related result. Okay, so a little bit of math here, don't worry, won't be too much. So when we take the user's query and add it onto this chart, we can see right away that visually the user's query is just really close to software engineering. So you and I as humans, we could look at this chart and say, oh yeah, clearly these two things are very close. The user's query is very similar to software engineering. So obviously, if we want to find some chunks inside the vector database related to the user query, this would be the one that we want.

**VI [04:16]:** ...database. Chúng ta sẽ đưa truy vấn của người dùng vào vector database và yêu cầu nó tìm kiếm trong toàn bộ các vector đang lưu trữ để trả về vector có bản chất gần nhất với vector truy vấn này. Trong trường hợp của chúng ta, tôi kỳ vọng sẽ nhận lại được Phần 2 về kỹ thuật phần mềm, bởi đó chính là nội dung mà người dùng đang hỏi. Nhưng để tôi giải thích chính xác điều gì đang diễn ra bên trong vector database giúp nó trả về được kết quả sát nghĩa đến vậy. Chỗ này sẽ có một chút toán học, nhưng đừng lo, không quá phức tạp đâu. Khi chúng ta đặt truy vấn của người dùng lên biểu đồ này, về mặt trực quan ta có thể thấy ngay rằng nó nằm rất gần với kỹ thuật phần mềm. Với tư cách là con người, bạn và tôi chỉ cần nhìn vào biểu đồ là thấy ngay hai điểm này rõ ràng rất gần nhau — truy vấn của người dùng rất giống với chủ đề kỹ thuật phần mềm. Vì thế, hiển nhiên là nếu muốn tìm các chunk trong vector database có liên quan đến câu hỏi của người dùng, đây chính là chunk chúng ta cần.

> **EN [05:13]:** But of course, we are using computers here. And our computer doesn't actually just make a chart like this and then look at it. There's some actual calculation going on behind the scenes. So let's examine exactly what that calculation is. And it's kind of important for you to know it because eventually when you start using vector databases, they're going to use a lot of terminology that's related to this kind of math going on behind the scenes. And to actually interface well with the vector database, you kind of need to have at least a very basic understanding of the math. So that's why I want you to understand it. All right, here's a high-level look at the map that is being done inside of your vector database. To find which embeddings are most similar to the user's query, we want to calculate something called the cosine similarity. This is the cosine of the angle between the user's query and each of the other embeddings stored in the database. So we'd want to find the angle A, right here, and take the cosine of it, and angle B right here, and take the cosine of it. The math for this is shown on the right-hand side. The result of this calculation will be a number between negative 1 and 1. If we get a result close to 1,

**VI [05:13]:** Tất nhiên, ở đây chúng ta đang làm việc với máy tính, và máy tính không hề vẽ ra một biểu đồ như thế này rồi nhìn vào đó để đoán. Đằng sau hậu trường có những phép tính thực sự đang diễn ra. Vậy hãy cùng xem chính xác phép tính đó là gì. Việc bạn nắm được điều này khá quan trọng, bởi sau này khi bắt tay vào sử dụng vector database, bạn sẽ gặp rất nhiều thuật ngữ gắn liền với phần toán học bên dưới đó. Để làm việc hiệu quả với vector database, bạn cần hiểu ít nhất ở mức cơ bản về phép toán này. Đó là lý do tôi muốn bạn nắm vững nó. Được rồi, đây là cái nhìn tổng quan về phép tính được thực hiện bên trong vector database của bạn. Để tìm ra những embedding nào giống với truy vấn của người dùng nhất, chúng ta cần tính một giá trị gọi là **cosine similarity** (độ tương đồng cosin). Đây là cosin của góc giữa vector truy vấn và từng embedding khác được lưu trong database. Như vậy, ta sẽ cần xác định góc A ngay tại đây rồi tính cosin của nó, và góc B ngay tại đây rồi tính cosin của nó. Công thức toán học được minh họa ở phía bên phải. Kết quả của phép tính này sẽ là một số nằm trong khoảng từ -1 đến 1. Nếu nhận được kết quả gần với 1,

> **EN [06:17]:** as we did right here, then that means that we have found an embedding very similar to the user's query. Results closer to negative 1 mean we have found an embedding that are not at all similar to the user's query. In our case, the cosine similarity between our user query and the software engineering chunk is 0.983, meaning that these two embeddings are very similar. So this is a sign to us that we would want to take the software engineering chunk of text and include it in our prompt with the user's question. Now, before we move on, one other quick thing that's going to be a little confusing right now, but it's going to be very, very helpful to know later on when you start working with vector databases. In a lot of vector database documentation, you're going to see something referred to as a cosine distance. This is different than the cosine similarity. It is calculated as one minus the cosine similarity. As adjustment is often done, just to give us an easier to interpret number. With a cosine distance, values close to zero mean you have a large similarity. And larger values than that mean we have less similarity.

**VI [06:17]:** như trường hợp ngay tại đây, điều đó có nghĩa là ta đã tìm thấy một embedding rất giống với truy vấn của người dùng. Ngược lại, kết quả càng gần -1 nghĩa là embedding tìm được hoàn toàn không tương đồng với truy vấn của người dùng. Trong ví dụ của chúng ta, cosine similarity giữa truy vấn và chunk về kỹ thuật phần mềm là 0.983, cho thấy hai embedding này rất giống nhau. Đây chính là dấu hiệu cho biết ta nên lấy đoạn văn bản về kỹ thuật phần mềm đó để đưa vào prompt cùng với câu hỏi của người dùng. Trước khi đi tiếp, có một điểm nhỏ nữa ban đầu có thể hơi dễ gây nhầm lẫn, nhưng sẽ cực kỳ hữu ích sau này khi bạn làm việc với vector database. Trong rất nhiều tài liệu về vector database, bạn sẽ thấy người ta nhắc tới khái niệm **cosine distance** (khoảng cách cosin). Giá trị này khác với cosine similarity — nó được tính bằng 1 trừ đi cosine similarity. Sự điều chỉnh này thường được dùng chỉ để tạo ra một con số dễ diễn giải hơn. Với cosine distance, giá trị càng gần 0 có nghĩa là độ tương đồng càng lớn, còn giá trị càng lớn hơn thì độ tương đồng càng thấp.

> **EN [07:19]:** Again, this is something you're going to see very often in vector database documentation. So just be aware of it whenever you see the term cosine distance and cosine similarity. So now that we understand some of this math at a very high level, let's get back on track. Once we have found a text chunk with a high similarity to the user's question, we're going to take the user's question, add it into our prompt, and the text chunk that we found that's most relevant and put that into our prompt as well. We then take that prompt and send it off to Claude. And that's the entire process in great, great detail. So now that we understand everything from start to finish with all the kind of tech behind the scenes going on and even some of the math, let's start to implement this inside of a notebook in just a moment.

**VI [07:19]:** Một lần nữa, đây là điều bạn sẽ gặp rất thường xuyên trong tài liệu của các vector database, nên hãy lưu ý phân biệt mỗi khi thấy hai thuật ngữ cosine distance và cosine similarity. Giờ thì khi đã hiểu sơ lược về phần toán học này ở mức tổng quan, hãy quay lại mạch chính. Một khi đã tìm được chunk văn bản có độ tương đồng cao với câu hỏi của người dùng, chúng ta sẽ đưa câu hỏi của người dùng vào prompt, đồng thời chèn thêm chunk văn bản liên quan nhất vừa tìm được vào prompt đó. Sau đó, ta gửi prompt này tới Claude. Và đó là toàn bộ quy trình một cách cực kỳ chi tiết. Bây giờ bạn đã nắm được mọi thứ từ đầu đến cuối, bao gồm các công nghệ vận hành đằng sau và cả một phần toán học nền tảng, chúng ta sẽ bắt đầu triển khai quy trình này trong một notebook ngay sau đây.
