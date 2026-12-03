# 6.3 — Text embeddings
**Tiêu đề (VI):** Text embeddings (Nhúng văn bản)
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777
- **Bản tiếng Anh nguyên gốc:** [`03-text-embeddings.en.md`](./03-text-embeddings.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> After breaking a document into chunks, the next step in a RAG pipeline is finding which chunks are most relevant to a user's question. This is fundamentally a search problem - you need to look through all your text chunks and identify the ones that relate to what the user is asking about.

**VI:** Sau khi chia tài liệu thành các chunk (đoạn văn bản), bước tiếp theo trong một pipeline RAG là tìm ra những chunk nào liên quan nhất đến câu hỏi của người dùng. Về bản chất, đây là một bài toán tìm kiếm — bạn cần duyệt qua toàn bộ các chunk văn bản và xác định những đoạn có liên quan đến điều người dùng đang hỏi.

## Finding Relevant Chunks
## Tìm kiếm các chunk liên quan

> **EN:**
> The challenge is determining which chunks are "related" to a user's question. This isn't as simple as keyword matching - you need to understand the meaning and context of both the question and the chunks.

**VI:** Thách thức nằm ở việc xác định xem những chunk nào thực sự "liên quan" đến câu hỏi của người dùng. Việc này không đơn giản chỉ là khớp từ khóa — bạn cần hiểu được ý nghĩa và ngữ cảnh của cả câu hỏi lẫn các chunk.

> **EN:**
> The most common solution is semantic search, which uses text embeddings to understand what each piece of text is actually about, rather than just looking for exact word matches.

**VI:** Giải pháp phổ biến nhất là semantic search (tìm kiếm ngữ nghĩa), sử dụng text embedding để hiểu nội dung thực sự của từng đoạn văn bản thay vì chỉ tìm các từ khớp chính xác.

## What Are Text Embeddings?
## Text Embedding là gì?

> **EN:**
> A text embedding is a numerical representation of the meaning contained in some text. Think of it as converting words and sentences into a format that computers can work with mathematically.

**VI:** Một **text embedding** là dạng biểu diễn bằng số cho ý nghĩa chứa trong một đoạn văn bản. Bạn có thể hình dung đây là quá trình chuyển đổi từ ngữ và câu chữ sang một định dạng mà máy tính có thể xử lý bằng toán học.

> **EN:**
> Here's how it works:

**VI:** Cách hoạt động như sau:

> **EN:**
> - You feed text into an embedding model

**VI:** - Bạn đưa văn bản vào một embedding model (mô hình nhúng)

> **EN:**
> - The model outputs a long list of numbers (typically 1024 numbers)

**VI:** - Model trả về một danh sách dài các con số (thường gồm 1024 số)

> **EN:**
> - Each number represents a "score" for some quality of the input text

**VI:** - Mỗi con số đại diện cho một "điểm số" đánh giá một đặc tính nào đó của văn bản đầu vào

> **EN:**
> - The numbers range from -1 to +1

**VI:** - Các con số nằm trong khoảng từ -1 đến +1

## Understanding the Numbers
## Hiểu về các con số trong Embedding

> **EN:**
> Each number in an embedding is like a score for some aspect of the text. While we don't know exactly what each position represents, it's helpful to think of them as measuring different qualities.

**VI:** Mỗi con số trong một embedding giống như điểm số cho một khía cạnh nào đó của văn bản. Dù chúng ta không biết chính xác từng vị trí đại diện cho điều gì, việc hình dung chúng như thước đo các đặc tính khác nhau sẽ rất hữu ích.

> **EN:**
> For example, one number might score "how happy the text is" while another might measure "how much the text talks about oceans." The key point is that we don't actually know what each number represents - the embedding model learns these patterns during training, and they're not human-interpretable.

**VI:** Ví dụ, một con số có thể chấm điểm "mức độ vui vẻ của văn bản", trong khi một con số khác đo lường "mức độ văn bản nói về đại dương". Điểm mấu chốt là chúng ta thực sự không biết mỗi con số đại diện cho gì — embedding model tự học các quy luật này trong quá trình huấn luyện và con người không thể diễn giải trực tiếp chúng.

## Generating Embeddings with Code
## Tạo Embedding bằng code

> **EN:**
> Creating embeddings is straightforward. Here's the basic process:

**VI:** Việc tạo embedding rất đơn giản. Dưới đây là quy trình cơ bản:

```
def generate_embedding(
text,
embedding_model_id="amazon.titan-embed-text-v2:0",
dimensions=1024,
normalize=True,
):
request_body = {
"inputText": text,
"dimensions": dimensions,
"normalize": normalize,
}

request_json = json.dumps(request_body)
response = client.invoke_model(
modelId=embedding_model_id,
body=request_json,
accept="application/json",
contentType="application/json",
)

response_body = json.loads(response.get("body").read())
return response_body["embedding"]
```

> **EN:**
> When you run this function on a text chunk, you get back a list of 1024 numbers that represent the semantic meaning of that text.

**VI:** Khi bạn chạy hàm này trên một chunk văn bản, bạn sẽ nhận lại một danh sách gồm 1024 con số đại diện cho ý nghĩa ngữ nghĩa của đoạn văn bản đó.

> **EN:**
> Note that you might need to request access to the Titan embedding model in the AWS Bedrock console. If version 2 isn't available, version 1 works just as well for learning purposes.

**VI:** Lưu ý rằng bạn có thể cần yêu cầu cấp quyền truy cập vào Titan embedding model trong AWS Bedrock console. Nếu phiên bản 2 chưa khả dụng, phiên bản 1 vẫn hoạt động tốt cho mục đích học tập.

## Why Embeddings Matter for RAG
## Tại sao Embedding lại quan trọng với RAG

> **EN:**
> The power of embeddings becomes clear when you realize that similar texts will have similar embedding values. This means you can mathematically compare a user's question to your document chunks and find the most semantically similar ones - even if they don't share the exact same words.

**VI:** Sức mạnh của embedding thể hiện rõ khi bạn nhận ra rằng những văn bản có nội dung tương đồng sẽ có các giá trị embedding gần giống nhau. Điều này có nghĩa là bạn có thể so sánh về mặt toán học giữa câu hỏi của người dùng và các chunk tài liệu để tìm ra những đoạn tương đồng nhất về mặt ngữ nghĩa — ngay cả khi chúng không dùng chung các từ giống hệt nhau.

> **EN:**
> This numerical representation is what makes semantic search possible and much more effective than simple keyword matching for finding relevant context in RAG systems.

**VI:** Chính cách biểu diễn bằng số này giúp semantic search trở nên khả thi và hiệu quả hơn nhiều so với việc khớp từ khóa đơn thuần khi tìm kiếm ngữ cảnh liên quan trong các hệ thống RAG.

#### Downloads
#### Tải xuống

> **EN:**
> - [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777) *(tải từ trang bài học)*

**VI:** - [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276777) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** After extracting some number of text chunks out of a source document, the next step inside of our rag pipeline is to wait for a user to submit a question or a query or something like that. And whenever that occurs, we need to take a look at all of our different text chunks and find some number that seem to be somehow related to the user's question, so that we can add them as context into our prompt. Now, this process of finding some number of text chunks that are related to the user's question, oh, there's a lot of complexity hidden there. But when we really think about it, this truly is a search problem. We want to take the user's question and search through all of our different chunks until we find some related content and then surface those in some way.

**VI [00:00]:** Sau khi trích xuất một số chunk văn bản từ tài liệu nguồn, bước tiếp theo trong pipeline RAG của chúng ta là chờ người dùng gửi một câu hỏi hay một truy vấn nào đó. Và mỗi khi điều đó xảy ra, chúng ta cần xem xét tất cả các chunk văn bản khác nhau của mình để tìm ra một vài chunk có vẻ liên quan đến câu hỏi của người dùng, nhằm đưa chúng làm ngữ cảnh vào prompt. Quá trình tìm kiếm một số chunk văn bản liên quan đến câu hỏi của người dùng thoạt nghe có vẻ ẩn chứa rất nhiều sự phức tạp. Nhưng khi ngẫm kỹ lại, đây thực sự là một bài toán tìm kiếm. Chúng ta muốn lấy câu hỏi của người dùng, tìm kiếm qua tất cả các chunk khác nhau cho đến khi thấy những nội dung liên quan rồi đưa chúng ra theo một cách nào đó.

> **EN [00:40]:** The most common way of implementing this inside of a rag pipeline is by implementing a system known as semantic search. Semantic search utilizes something called text embeddings to better understand what each chunk of text is all about and somehow find the chunk of text most related to the user's question. Now, we're gonna spend a decent amount of time now to focus on text embeddings and really understand what they are doing for us. So let's take a look at a couple of diagrams. A text embedding is a numerical representation of the meaning contained in some text. These text embeddings are generated by something called an embedding model. We feed text into an embedding model, such as I'm very happy today and the embedding model is going to spit out a long list of numbers.

**VI [00:40]:** Cách phổ biến nhất để triển khai việc này trong một pipeline RAG là xây dựng một hệ thống gọi là semantic search (tìm kiếm ngữ nghĩa). Semantic search sử dụng thứ gọi là text embedding để hiểu rõ hơn nội dung thực sự của từng chunk văn bản và tìm ra chunk liên quan nhất đến câu hỏi của người dùng. Bây giờ, chúng ta sẽ dành khá nhiều thời gian tập trung vào text embedding để thực sự hiểu chúng đang làm gì cho mình. Hãy cùng xem qua một vài sơ đồ nhé. Text embedding là một cách biểu diễn bằng số cho ý nghĩa chứa đựng trong một đoạn văn bản. Các text embedding này được tạo ra bởi một thứ gọi là embedding model. Chúng ta đưa văn bản vào embedding model, chẳng hạn như "I'm very happy today", và embedding model sẽ trả ra một danh sách dài các con số.

> **EN [01:23]:** That long list of numbers is our actual embedding. The numbers inside the embedding can range from negative one up to positive one. So now the question is, what do these numbers really mean? Each number inside of an embedding represents a score of some quality of the input text. Now, this is where things get a little confusing because I'm showing two conflicting ideas in this diagram. Let me break this down for you and just be super clear. In reality, we do not know what quality each number inside the embedding is actually tied to. So when I label that first number and say, "This is a score of how happy the text is," that's not entirely accurate. We simply don't know what that first number truly represents.

**VI [01:23]:** Danh sách dài các con số đó chính là embedding của chúng ta. Các con số bên trong embedding có giá trị từ âm một đến dương một. Vậy câu hỏi đặt ra là, những con số này thực sự có ý nghĩa gì? Mỗi con số trong một embedding đại diện cho điểm số của một đặc tính nào đó thuộc văn bản đầu vào. Đây là chỗ dễ gây hơi bối rối vì tôi đang minh họa hai ý tưởng hơi mâu thuẫn nhau trong sơ đồ này. Để tôi giải thích cặn kẽ và thật rõ ràng cho bạn nhé. Trên thực tế, chúng ta không biết mỗi con số trong embedding thực sự gắn với đặc tính nào. Vì vậy, khi tôi gắn nhãn cho con số đầu tiên và nói: "Đây là điểm số thể hiện mức độ vui vẻ của văn bản", điều đó không hoàn toàn chính xác. Đơn giản là chúng ta không biết con số đầu tiên đó thực sự đại diện cho cái gì.

> **EN [02:02]:** Nonetheless, it is very helpful to think of these numbers in that way. It is helpful to imagine that the first number might be one score of how happy the text is and the second is how much the text is talking about fruit, et cetera. Again, these labels are completely made up by me and we don't actually know what each number represents, but it's extremely helpful to think about embeddings in this way. So that's how you really want to picture each of these numbers. They are kind of like scores of some different qualities of the input text. Now that we have a vague idea of what embeddings are all about, let's go back over to our notebook. We're gonna try to create an embedding and get a better handle on what they are going to do for us. All right, so back over here, I've opened up a new notebook called 002 underscore embeddings.

**VI [02:02]:** Tuy nhiên, việc hình dung các con số theo cách đó lại rất hữu ích. Sẽ rất dễ hiểu nếu bạn tưởng tượng con số đầu tiên có thể là điểm số cho mức độ vui vẻ của văn bản, còn con số thứ hai thể hiện mức độ văn bản nói về trái cây, v.v. Một lần nữa, những nhãn này hoàn toàn là do tôi tự nghĩ ra và chúng ta thực sự không biết mỗi con số đại diện cho điều gì, nhưng tư duy về embedding theo cách này lại cực kỳ hữu ích. Đó chính là cách bạn nên hình dung từng con số này: chúng giống như điểm số cho các đặc tính khác nhau của văn bản đầu vào. Giờ thì chúng ta đã có hình dung sơ bộ về embedding, hãy quay trở lại notebook của mình. Chúng ta sẽ thử tạo một embedding và nắm rõ hơn những gì chúng có thể làm cho mình. Được rồi, quay lại đây, tôi đã mở một notebook mới tên là 002_embeddings.

> **EN [02:44]:** Make sure you open up that notebook as well. Inside of here, at the very top, I am creating a bedrock client, just as we've done many times previously. And then a little bit further down, I've made a function called generate embedding. So this is a function that we can call, we'll pass in a bit of text, it's gonna reach out to AWS bedrock and generate embedding for us. To use it, I'm gonna go down to the bottom. And down here, the first thing I want to point out is that you do need to specify a embedding model ID. As I mentioned a moment ago, there are different embedding models out there. So we want to use a very particular one in this case.

**VI [02:44]:** Bạn hãy nhớ mở notebook đó lên nhé. Ở ngay phần đầu trong này, tôi đang tạo một Bedrock client, giống như những gì chúng ta đã làm nhiều lần trước đây. Rồi xuống dưới một chút, tôi đã tạo một hàm tên là generate embedding. Đây là hàm mà chúng ta có thể gọi, truyền vào một đoạn văn bản, và nó sẽ gọi tới AWS Bedrock để tạo embedding cho chúng ta. Để sử dụng hàm này, tôi sẽ kéo xuống phía dưới. Và ở đây, điều đầu tiên tôi muốn lưu ý là bạn cần chỉ định một embedding model ID. Như tôi đã đề cập lúc nãy, có nhiều embedding model khác nhau, nên trong trường hợp này chúng ta muốn dùng một model rất cụ thể.

> **EN [03:22]:** It is Titan embed text V2. Now, you might not have default access to this model. If you don't, that's totally fine. You can hop onto the bedrock console and request access for it. And if you still can't even do that, you can always use version one, that is totally fine as well. For our purposes, it will work just as well as version two. Then inside the rest of the notebook, I'm gonna open up the file, report.md once again. I'm going to chunk it by section, and then I'm going to pass in the first chunk to the generate embedding function. Let's run that and see what we get back. So we get back a huge list of numbers.

**VI [03:22]:** Đó là Titan embed text V2. Có thể bạn chưa được cấp quyền truy cập mặc định vào model này. Nếu chưa, không sao cả. Bạn có thể vào Bedrock console để yêu cầu cấp quyền truy cập cho nó. Và nếu bạn vẫn chưa thể làm vậy, bạn hoàn toàn có thể dùng phiên bản một, cũng rất ổn. Với mục đích học tập của chúng ta, phiên bản một hoạt động tốt không kém gì phiên bản hai. Tiếp theo trong phần còn lại của notebook, tôi sẽ mở lại tệp report.md một lần nữa. Tôi sẽ chia nó thành các chunk theo từng phần (section), rồi truyền chunk đầu tiên vào hàm generate embedding. Hãy chạy thử xem chúng ta nhận lại được gì nhé. Vậy là chúng ta nhận được một danh sách khổng lồ các con số.

> **EN [03:59]:** So these are our individual embedding values. If you scroll down a little bit, you can see the list goes on for quite a while. By default, you're going to get back a list of embeddings that is 1024 elements long. So as you can see, generating embeddings is super easy and straightforward. There's truly not a lot of complexity here. So the real question that we need to understand is not really so much how do we generate an embedding, so much as it is, what do embeddings do for us? And how are they useful during the rag pipeline? Remember, we got into this entire topic when we started talking about semantic search. So we're gonna take a quick pause right here.

**VI [03:59]:** Đây chính là từng giá trị embedding của chúng ta. Nếu cuộn xuống một chút, bạn sẽ thấy danh sách này kéo dài khá lâu. Theo mặc định, bạn sẽ nhận lại một danh sách embedding dài 1024 phần tử. Như bạn thấy đấy, việc tạo embedding cực kỳ dễ dàng và trực quan. Thực sự không có nhiều sự phức tạp ở đây. Vậy câu hỏi thực sự mà chúng ta cần hiểu không hẳn là làm thế nào để tạo ra một embedding, mà là embedding mang lại lợi ích gì cho chúng ta, và chúng hữu ích như thế nào trong pipeline RAG? Hãy nhớ rằng chúng ta bắt đầu tìm hiểu toàn bộ chủ đề này khi nói về semantic search. Vì vậy, chúng ta sẽ tạm dừng nhanh ở đây nhé.

> **EN [04:36]:** We're gonna come back in just a moment, and we're going to outline the entire rag pipeline in greater detail. And I'm going to show you where embeddings really fit into the entire process and why this idea of having a mathematical or numerical representation of some chunk of text is useful at all.

**VI [04:36]:** Chúng ta sẽ quay lại ngay sau đây, phác thảo toàn bộ pipeline RAG một cách chi tiết hơn. Và tôi sẽ chỉ cho bạn thấy embedding thực sự nằm ở đâu trong toàn bộ quy trình đó, cũng như tại sao ý tưởng biểu diễn một chunk văn bản dưới dạng toán học hay các con số lại hữu ích đến vậy.
