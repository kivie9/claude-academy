# 7.4 — The full RAG flow
**Tiêu đề (VI):** Quy trình RAG hoàn chỉnh
- **Khóa học:** Building with the Claude API · **Chương 7:** RAG and Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287764
- **Bản tiếng Anh nguyên gốc:** [`04-the-full-rag-flow.en.md`](./04-the-full-rag-flow.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we've covered the basics of RAG, text chunking, and embeddings, let's walk through the complete RAG pipeline step by step. This example will show you exactly how all these pieces work together to retrieve relevant information and generate responses.

**VI:** Sau khi đã tìm hiểu những kiến thức cơ bản về RAG, chia nhỏ văn bản (text chunking) và embeddings, hãy cùng đi qua từng bước của toàn bộ pipeline RAG. Ví dụ này sẽ cho bạn thấy chính xác cách tất cả các thành phần này phối hợp với nhau để truy xuất thông tin liên quan và tạo câu trả lời.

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
## Bước 2: Tạo Embeddings

> **EN:**
> Next, we convert each text chunk into numerical embeddings using an embedding model. To make this easier to understand, let's imagine we have a perfect embedding model that always returns exactly two numbers, and we know what each number represents.

**VI:** Tiếp theo, chúng ta chuyển đổi từng đoạn văn bản thành các embedding dạng số bằng một mô hình embedding. Để dễ hình dung hơn, hãy tưởng tượng chúng ta có một mô hình embedding hoàn hảo luôn trả về chính xác hai con số, và chúng ta biết rõ mỗi con số đại diện cho điều gì.

> **EN:**
> In our imaginary model:

**VI:** Trong mô hình giả định của chúng ta:

> **EN:**
> - The first number represents how much the text talks about the medical field

**VI:** - Con số đầu tiên thể hiện mức độ văn bản nói về lĩnh vực y khoa

> **EN:**
> - The second number represents how much the text talks about software engineering

**VI:** - Con số thứ hai thể hiện mức độ văn bản nói về kỹ thuật phần mềm

> **EN:**
> For the medical research section, we might get `[0.97, 0.34]` - very medical-focused but with some software elements due to the word "bug". For the software engineering section, we get `[0.30, 0.97]` - heavily software-focused but with medical undertones from "infection vectors".

**VI:** Với phần nghiên cứu y khoa, chúng ta có thể nhận được `[0.97, 0.34]` — tập trung rất mạnh vào y khoa nhưng có chút yếu tố phần mềm do xuất hiện từ "bug". Với phần kỹ thuật phần mềm, ta nhận được `[0.30, 0.97]` — nghiêng hẳn về phần mềm nhưng vẫn mang sắc thái y khoa từ cụm "infection vectors".

## Normalization
## Chuẩn hóa (Normalization)

> **EN:**
> The embedding API typically performs a normalization step that scales each vector to have a magnitude of 1.0. You don't need to worry about the math here - it's handled automatically. This gives us normalized vectors like `[0.944, 0.331]` and `[0.295, 0.955]`.

**VI:** API embedding thường thực hiện bước chuẩn hóa (normalization) để điều chỉnh độ lớn của mỗi vector về đúng 1.0. Bạn không cần bận tâm về phần toán học ở đây — việc này được xử lý tự động. Kết quả sẽ cho ra các vector đã chuẩn hóa như `[0.944, 0.331]` và `[0.295, 0.955]`.

> **EN:**
> We can visualize these embeddings on a unit circle, where each point represents one of our text chunks.

**VI:** Chúng ta có thể trực quan hóa các embedding này trên một đường tròn đơn vị (unit circle), trong đó mỗi điểm đại diện cho một đoạn văn bản.

## Step 3: Store in Vector Database
## Bước 3: Lưu trữ trong Vector Database

> **EN:**
> We store these embeddings in a vector database - a specialized database optimized for storing, comparing, and searching through long lists of numbers like our embeddings.

**VI:** Chúng ta lưu các embedding này vào vector database (cơ sở dữ liệu vector) — một loại cơ sở dữ liệu chuyên dụng được tối ưu hóa để lưu trữ, so sánh và tìm kiếm trên những danh sách số dài như các embedding của chúng ta.

> **EN:**
> At this point, we pause. All the work so far has been preprocessing that happens ahead of time. Now we wait for a user to submit a query.

**VI:** Tại thời điểm này, chúng ta tạm dừng. Toàn bộ công việc từ đầu đến giờ là quá trình tiền xử lý được thực hiện trước. Bây giờ chúng ta chờ người dùng gửi truy vấn.

## Step 4: Process User Query
## Bước 4: Xử lý truy vấn của người dùng

> **EN:**
> When a user asks a question like "I'm curious about the company. In particular, what did the software engineering dept do this year?", we run their query through the same embedding model.

**VI:** Khi người dùng đặt một câu hỏi như "Tôi đang tò mò về công ty. Cụ thể, bộ phận kỹ thuật phần mềm đã làm gì trong năm nay?", chúng ta đưa truy vấn của họ qua chính mô hình embedding đó.

> **EN:**
> This query gets embedded as something like `[0.1, 0.89]` - low medical score, high software engineering score. After normalization, we get `[0.112, 0.993]`.

**VI:** Truy vấn này được chuyển thành embedding có dạng như `[0.1, 0.89]` — điểm y khoa thấp, điểm kỹ thuật phần mềm cao. Sau khi chuẩn hóa, chúng ta thu được `[0.112, 0.993]`.

## Step 5: Find Similar Embeddings
## Bước 5: Tìm các Embeddings tương đồng

> **EN:**
> We send the user's query embedding to our vector database and ask it to find the most similar stored embeddings.

**VI:** Chúng ta gửi embedding truy vấn của người dùng tới vector database và yêu cầu tìm những embedding đã lưu trữ có độ tương đồng cao nhất.

> **EN:**
> The database returns the software engineering section because it's the closest match to what the user asked about.

**VI:** Cơ sở dữ liệu trả về phần kỹ thuật phần mềm vì đó là kết quả khớp nhất với nội dung người dùng đã hỏi.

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
> - Values close to 1 mean high similarity

**VI:** - Giá trị gần 1 nghĩa là độ tương đồng cao

> **EN:**
> - Values close to -1 mean very different

**VI:** - Giá trị gần -1 nghĩa là rất khác biệt

> **EN:**
> - 0 means perpendicular (no relationship)

**VI:** - 0 nghĩa là vuông góc (không có mối liên hệ)

> **EN:**
> In our example, the cosine similarity between the user query and the software engineering chunk is 0.983 - very high similarity. The similarity with the medical research chunk is only 0.398 - much lower.

**VI:** Trong ví dụ của chúng ta, cosine similarity giữa truy vấn của người dùng và đoạn kỹ thuật phần mềm là 0.983 — độ tương đồng rất cao. Trong khi đó, độ tương đồng với đoạn nghiên cứu y khoa chỉ là 0.398 — thấp hơn nhiều.

## Cosine Distance
## Cosine Distance

> **EN:**
> You'll often see "cosine distance" in vector database documentation. This is simply calculated as `(1 - cosine similarity)`. With cosine distance:

**VI:** Bạn sẽ thường thấy thuật ngữ "cosine distance" (khoảng cách cosine) trong tài liệu của các vector database. Giá trị này đơn giản được tính bằng `(1 - cosine similarity)`. Với cosine distance:

> **EN:**
> - Values close to 0 mean high similarity

**VI:** - Giá trị gần 0 nghĩa là độ tương đồng cao

> **EN:**
> - Larger values mean less similarity

**VI:** - Giá trị càng lớn nghĩa là độ tương đồng càng thấp

> **EN:**
> This adjustment makes the numbers easier to interpret in many contexts.

**VI:** Cách điều chỉnh này giúp các con số dễ diễn giải hơn trong nhiều ngữ cảnh.

## Step 6: Create the Final Prompt
## Bước 6: Tạo Prompt cuối cùng

> **EN:**
> Finally, we take the user's question and the most relevant text chunk we found, combine them into a prompt, and send it to Claude for a response.

**VI:** Cuối cùng, chúng ta lấy câu hỏi của người dùng và đoạn văn bản liên quan nhất vừa tìm được, kết hợp chúng thành một prompt rồi gửi tới Claude để nhận câu trả lời.

> **EN:**
> The prompt might look like:

**VI:** Prompt có thể trông như sau:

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
> And that's the complete RAG pipeline! The system successfully retrieved the most relevant information based on semantic similarity and provided it as context for generating an accurate response.

**VI:** Và đó là toàn bộ pipeline RAG hoàn chỉnh! Hệ thống đã truy xuất thành công thông tin liên quan nhất dựa trên độ tương đồng ngữ nghĩa và cung cấp nó làm ngữ cảnh để tạo ra câu trả lời chính xác.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** At this point in the module, I've given you a high-level overview of how that rag pipeline works. We've spoken a little bit about text chunking, and we've got just a taste of text embeddings. So now we're going to take these three different topics, our high-level overview of the rag process, text embeddings and text chunking, and we're going to merge them all together and really understand the entire rag pipeline. So we're going to go through a complete rag example and go through a lot of detail and really understand everything step by step. So let's get to it. Step number one, just as before, we're going to take some source document and chunk it into separate pieces of text. So for this example, I'm going to assume I just have two pieces of text here, just section one, medical research, and section two, software engineering. Step two, we're going to generate embeddings for each of these different chunks of text. Now in this example, we're going to pretend that we have this imaginary super perfect embedding model. And this embedding model has two very important characteristics. First, we're going to assume that always returns embeddings of length two, so just two separate numbers. And we're going to also assume that we know

**VI [00:00]:** Ở phần này của học phần, tôi đã giới thiệu cho bạn cái nhìn tổng quan ở mức cao về cách pipeline RAG hoạt động. Chúng ta cũng đã nói sơ qua về chia nhỏ văn bản (text chunking) và làm quen bước đầu với text embeddings. Bây giờ, chúng ta sẽ gộp cả ba chủ đề này lại — tổng quan về quy trình RAG, text embeddings và text chunking — để hiểu thật sâu toàn bộ pipeline RAG. Chúng ta sẽ đi qua một ví dụ RAG hoàn chỉnh với rất nhiều chi tiết để nắm rõ từng bước một. Nào, hãy bắt đầu. Bước một, cũng như trước đây, chúng ta lấy một tài liệu nguồn và chia nó thành các đoạn văn bản riêng biệt. Trong ví dụ này, tôi giả sử mình chỉ có hai đoạn văn bản: phần một là nghiên cứu y khoa và phần hai là kỹ thuật phần mềm. Bước hai, chúng ta sẽ tạo embeddings cho từng đoạn văn bản này. Trong ví dụ này, hãy giả sử chúng ta có một mô hình embedding siêu hoàn hảo trong tưởng tượng. Mô hình embedding này có hai đặc điểm rất quan trọng. Thứ nhất, chúng ta giả sử nó luôn trả về các embedding có độ dài bằng hai, tức là chỉ gồm hai con số riêng biệt. Và chúng ta cũng giả sử rằng mình biết

> **EN [01:03]:** exactly what each number is really scoring about the source text. Remember, in reality, that's not the case. But in this scenario, we're going to imagine we know exactly what each number is really talking about. So we're going to say that the first number is how much the text is talking about the medical field, and the second is how much the text is talking about software engineering. So for the first chunk of text, when we embed it, this thing is definitely talking about medical research. So I would give it maybe a score of .97 to say, yes, absolutely, this is very much talking about the medical field. And then it also uses the term bug, which has a slight software engineering connotation. In addition, medical itself is pretty heavy on software engineering. So I'm going to give it a score of .344 software engineering. Then for the second piece of text here. Well, it's definitely talking about software engineering, so I'm going to give it a score of .97 for that. And then it also mentions infection vectors, which has that connotation of medicine. So I'll give it a slightly higher medicine score as well of .3. Now that we have generated these embeddings, We're going to go through

**VI [01:03]:** chính xác mỗi con số đó thực sự đang chấm điểm khía cạnh nào của văn bản nguồn. Hãy nhớ rằng trong thực tế không phải như vậy, nhưng trong kịch bản này, ta sẽ tưởng tượng mình biết rõ ý nghĩa của từng con số. Vậy ta quy ước con số thứ nhất thể hiện mức độ văn bản nói về lĩnh vực y khoa, và con số thứ hai thể hiện mức độ văn bản nói về kỹ thuật phần mềm. Với đoạn văn bản đầu tiên, khi tạo embedding cho nó, đoạn này chắc chắn đang nói về nghiên cứu y khoa. Vì vậy tôi có thể cho nó điểm khoảng 0.97 để thể hiện rằng đúng vậy, nội dung này nói rất nhiều về lĩnh vực y khoa. Ngoài ra nó cũng dùng từ "bug", vốn mang một chút sắc thái của kỹ thuật phần mềm, hơn nữa bản thân ngành y khoa cũng gắn khá chặt với kỹ thuật phần mềm. Do đó tôi sẽ cho nó điểm 0.344 về kỹ thuật phần mềm. Tiếp theo là đoạn văn bản thứ hai. Đoạn này chắc chắn nói về kỹ thuật phần mềm, nên tôi cho điểm 0.97 ở khía cạnh đó. Đồng thời nó cũng nhắc đến "infection vectors" (vector lây nhiễm), vốn mang sắc thái y khoa, nên tôi sẽ cho nó một điểm số y khoa nhỉnh lên một chút là 0.3. Sau khi đã tạo xong các embedding này, chúng ta sẽ đi qua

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
