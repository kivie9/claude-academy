# 7.3 — Text embeddings
**Tiêu đề (VI):** Text embeddings (Nhúng văn bản)
- **Khóa học:** Building with the Claude API · **Chương 7:** RAG and Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759
- **Bản tiếng Anh nguyên gốc:** [`03-text-embeddings.en.md`](./03-text-embeddings.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> After breaking a document into chunks, the next step in a RAG pipeline is finding which chunks are most relevant to a user's question. This is essentially a search problem - you need to look through all your text chunks and identify the ones that relate to what the user is asking about.

**VI:** Sau khi chia nhỏ tài liệu thành các **chunk** (đoạn văn bản), bước tiếp theo trong một RAG pipeline là tìm ra những chunk nào liên quan nhất đến câu hỏi của người dùng. Về bản chất, đây là một bài toán tìm kiếm — bạn cần rà soát toàn bộ các đoạn văn bản và xác định những đoạn có liên hệ với nội dung mà người dùng đang hỏi.

## Semantic Search
## Semantic Search (Tìm kiếm ngữ nghĩa)

> **EN:**
> The most common approach for finding relevant chunks is semantic search. Unlike keyword-based search that looks for exact word matches, semantic search uses text embeddings to understand the meaning and context of both the user's question and each text chunk.

**VI:** Phương pháp phổ biến nhất để tìm các chunk liên quan là **semantic search** (tìm kiếm ngữ nghĩa). Khác với tìm kiếm theo từ khóa vốn chỉ dò tìm các từ khớp chính xác, semantic search sử dụng **text embeddings** (vector biểu diễn văn bản) để hiểu ý nghĩa và ngữ cảnh của cả câu hỏi người dùng lẫn từng đoạn văn bản.

## Text Embeddings
## Text Embeddings

> **EN:**
> A text embedding is a numerical representation of the meaning contained in some text. Think of it as converting words and sentences into a format that computers can work with mathematically.

**VI:** Một **text embedding** là dạng biểu diễn bằng số cho ý nghĩa chứa trong một đoạn văn bản. Bạn có thể hình dung đây là quá trình chuyển đổi từ ngữ và câu chữ sang một định dạng mà máy tính có thể xử lý bằng toán học.

> **EN:**
> Here's how the process works:

**VI:** Quy trình hoạt động như sau:

> **EN:**
> - You feed text into an embedding model

**VI:** - Bạn đưa văn bản vào một embedding model (mô hình nhúng)

> **EN:**
> - The model outputs a long list of numbers (the embedding)

**VI:** - Mô hình trả về một danh sách dài các con số (chính là embedding)

> **EN:**
> - Each number ranges from -1 to +1

**VI:** - Mỗi con số có giá trị nằm trong khoảng từ -1 đến +1

> **EN:**
> - These numbers represent different qualities or features of the input text

**VI:** - Các con số này đại diện cho những tính chất hoặc đặc trưng khác nhau của văn bản đầu vào

## Understanding the Numbers
## Hiểu về các con số trong Embedding

> **EN:**
> Each number in an embedding is essentially a "score" for some quality of the input text. However, here's the important caveat: we don't know precisely what each number represents.

**VI:** Về cơ bản, mỗi con số trong một embedding là một "điểm số" đánh giá một tính chất nào đó của văn bản đầu vào. Tuy nhiên, có một lưu ý quan trọng: chúng ta không biết chính xác từng con số đại diện cho tính chất gì.

> **EN:**
> While it's helpful to imagine that one number might represent "how happy the text is" or "how much the text talks about oceans," these are just conceptual examples. The actual meaning of each dimension is learned by the model during training and isn't directly interpretable by humans.

**VI:** Dù việc hình dung một con số thể hiện "mức độ vui vẻ của văn bản" hay "mức độ văn bản đề cập đến đại dương" khá hữu ích, đó chỉ là những ví dụ mang tính minh họa. Ý nghĩa thực sự của từng chiều (dimension) được mô hình tự học trong quá trình huấn luyện và con người không thể diễn giải trực tiếp được.

## VoyageAI for Embeddings
## Sử dụng VoyageAI để tạo Embeddings

> **EN:**
> Since Anthropic doesn't currently provide embedding generation, the recommended provider is VoyageAI. You'll need to:

**VI:** Vì hiện tại Anthropic chưa cung cấp tính năng tạo embedding, nhà cung cấp được khuyến nghị là VoyageAI. Bạn sẽ cần:

> **EN:**
> - Sign up for a separate VoyageAI account

**VI:** - Đăng ký một tài khoản VoyageAI riêng

> **EN:**
> - Get an API key (free to get started)

**VI:** - Lấy một API key (miễn phí khi bắt đầu)

> **EN:**
> - Add the key to your environment variables

**VI:** - Thêm key này vào các biến môi trường (environment variables) của bạn

> **EN:**
> In your `.env` file, add:

**VI:** Trong file `.env` của bạn, hãy thêm:

```
VOYAGE_API_KEY="your_key_here"
```

## Implementation
## Triển khai

> **EN:**
> First, install the VoyageAI library:

**VI:** Đầu tiên, cài đặt thư viện VoyageAI:

```
%pip install voyageai
```

> **EN:**
> Then set up the client and create a function to generate embeddings:

**VI:** Sau đó thiết lập client và tạo một hàm để sinh embeddings:

```
from dotenv import load_dotenv
import voyageai

load_dotenv()
client = voyageai.Client()

def generate_embedding(text, model="voyage-3-large", input_type="query"):
result = client.embed([text], model=model, input_type=input_type)
return result.embeddings[0]
```

> **EN:**
> When you run this function on a text chunk, you'll get back a list of floating-point numbers representing the embedding. The process is quick and straightforward - the real challenge is understanding how to use these embeddings effectively in your RAG pipeline for finding the most relevant content.

**VI:** Khi chạy hàm này trên một đoạn văn bản, bạn sẽ nhận lại một danh sách các số thực dấu phẩy động (floating-point) biểu diễn cho embedding đó. Quá trình này diễn ra nhanh chóng và đơn giản — thách thức thực sự nằm ở việc hiểu cách sử dụng hiệu quả các embedding này trong RAG pipeline để tìm ra nội dung liên quan nhất.

> **EN:**
> The next step is learning how to compare embeddings to determine which chunks are most similar to a user's question, which forms the core of the semantic search process.

**VI:** Bước tiếp theo là học cách so sánh các embedding để xác định những chunk nào tương đồng nhất với câu hỏi của người dùng — đây chính là phần cốt lõi của quy trình semantic search.

#### Downloads
#### Tải xuống

> **EN:**
> - [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759) *(tải từ trang bài học)*

**VI:** - [002_embeddings.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759) *(tải từ trang bài học)*

> **EN:**
> - [VoyageAI API Key Directions.pdf](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759) *(tải từ trang bài học)*

**VI:** - [VoyageAI API Key Directions.pdf](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287759) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** After extracting some number of text chunks out of a source document, the next step inside of our rag pipeline is to wait for a user to submit a question or query or something like that. And whenever that occurs, we need to take a look at all of our different text chunks and find some number that seems to be somehow related to the user's question so that we can add them as context into our prompt. Now, this process of finding some number of text chunks that are related to the user's question, oh, there's a lot of complexity hidden there. But when we really think about it, this truly is a search problem. We want to take the user's question and search through all of our different chunks until we find some related content and then surface those in some way. The most common way of implementing this inside of a rag pipeline is by implementing a system known as semantic search. Semantic search utilizes something called text embeddings to better understand what each chunk of text is all about and somehow find the chunk of text most related to the user's question.

**VI [00:00]:** Sau khi trích xuất một số lượng các đoạn văn bản (chunk) từ tài liệu nguồn, bước tiếp theo trong RAG pipeline của chúng ta là chờ người dùng gửi một câu hỏi, truy vấn hoặc nội dung tương tự. Và mỗi khi điều đó xảy ra, chúng ta cần xem xét toàn bộ các đoạn văn bản hiện có và tìm ra một vài đoạn có liên quan đến câu hỏi của người dùng để đưa chúng vào làm ngữ cảnh (context) trong prompt. Quá trình tìm kiếm một số đoạn văn bản liên quan đến câu hỏi của người dùng nghe có vẻ ẩn chứa rất nhiều sự phức tạp. Nhưng khi suy nghĩ kỹ lại, đây thực chất là một bài toán tìm kiếm. Chúng ta muốn lấy câu hỏi của người dùng, tìm kiếm qua tất cả các chunk khác nhau cho đến khi thấy một số nội dung liên quan rồi đưa chúng ra. Cách phổ biến nhất để triển khai việc này trong một RAG pipeline là xây dựng một hệ thống gọi là semantic search (tìm kiếm ngữ nghĩa). Semantic search sử dụng thứ gọi là text embeddings để hiểu rõ hơn mỗi đoạn văn bản đang nói về điều gì, từ đó tìm ra đoạn văn bản liên quan nhất đến câu hỏi của người dùng.

> **EN [00:57]:** Now we're going to spend a decent amount of time now to focus on text embeddings and really understand what they are doing for us. So let's take a look at a couple of diagrams. A text embedding is a numerical representation of the meaning contained in some text. These text embeddings are generated by something called an embedding model. We feed text into an embedding model, such as I'm very happy today, and the embedding model is going to spit out a long list of numbers. That long list of numbers is our actual embedding. The numbers inside the embedding can range from negative 1 up to positive 1. So now the question is, what do these numbers really mean? Each number inside of an embedding represents a score of some quality of the input text. Now, this is where things get a little confusing because I'm showing two conflicting ideas in this diagram. Let me break this down for you and just be super clear. In reality, we do not know what quality each number inside the embedding is actually tied to. So when I label that first number and say, this is a score of how happy the text is, that's not entirely accurate. We simply don't know what that first number truly represents.

**VI [00:57]:** Bây giờ chúng ta sẽ dành khá nhiều thời gian để tập trung vào text embeddings và thực sự hiểu chúng đang làm gì cho chúng ta. Hãy cùng xem qua một vài sơ đồ. Text embedding là một dạng biểu diễn bằng số cho ý nghĩa chứa trong một đoạn văn bản. Những text embedding này được tạo ra bởi thứ gọi là embedding model. Chúng ta đưa văn bản vào một embedding model, chẳng hạn như "I'm very happy today", và embedding model sẽ xuất ra một danh sách dài các con số. Danh sách dài các con số đó chính là embedding của chúng ta. Các con số bên trong embedding có thể nằm trong khoảng từ -1 đến +1. Vậy câu hỏi đặt ra là những con số này thực sự có ý nghĩa gì? Mỗi con số bên trong một embedding đại diện cho điểm số của một tính chất nào đó của văn bản đầu vào. Đây là chỗ có thể hơi gây bối rối vì tôi đang minh họa hai ý tưởng hơi mâu thuẫn nhau trong sơ đồ này. Hãy để tôi giải thích cặn kẽ và thật rõ ràng cho bạn. Trên thực tế, chúng ta không biết mỗi con số bên trong embedding thực sự gắn với tính chất nào. Vì vậy, khi tôi gắn nhãn cho con số đầu tiên đó và nói rằng đây là điểm số đánh giá mức độ vui vẻ của văn bản, điều đó không hoàn toàn chính xác. Đơn giản là chúng ta không biết con số đầu tiên đó thực sự đại diện cho điều gì.

> **EN [02:02]:** Nonetheless, it is very helpful to think of these numbers in that way. It is helpful to imagine that the first number might be one score of how happy the text is. And the second is how much the text is talking about fruit, et cetera. Again, these labels are completely made up by me, and we don't actually know what each number represents, but it's extremely helpful to think about embeddings in this way. So that's how you really want to picture each of these numbers. They are kind of like scores of some different qualities of the input text. The last thing you need to understand is how to actually generate these embeddings. Claude does not currently provide embedding generation. Instead, the recommended provider is Voyage AI. This is a separate company, so requires sign up of a separate account and a different API key. However, it is free to get started and super easy to use. Attached to this lecture is a PDF that will walk you through the process of creating an account and getting an API key. Once you have generated the API key, you need to add it into your .env file right next to your existing Anthropic API key.

**VI [02:02]:** Tuy nhiên, việc nghĩ về các con số này theo cách đó lại rất hữu ích. Sẽ rất có ích khi hình dung rằng con số đầu tiên có thể là điểm số cho mức độ vui vẻ của văn bản, và con số thứ hai là mức độ văn bản nói về trái cây, v.v. Một lần nữa, những nhãn này hoàn toàn do tôi tự đặt ra và chúng ta thực sự không biết mỗi con số đại diện cho điều gì, nhưng tư duy về embeddings theo cách này cực kỳ hữu ích. Vậy nên đó chính là cách bạn nên hình dung về từng con số này: chúng giống như điểm số của một số tính chất khác nhau thuộc văn bản đầu vào. Điều cuối cùng bạn cần nắm là cách thực sự tạo ra các embedding này. Hiện tại Claude không cung cấp tính năng tạo embedding. Thay vào đó, nhà cung cấp được khuyến nghị là Voyage AI. Đây là một công ty riêng biệt, nên bạn cần đăng ký một tài khoản riêng và một API key khác. Tuy nhiên, bạn có thể bắt đầu sử dụng miễn phí và cách dùng cũng cực kỳ đơn giản. Đính kèm với bài giảng này là một file PDF hướng dẫn bạn từng bước quy trình tạo tài khoản và lấy API key. Sau khi đã tạo được API key, bạn cần thêm nó vào file `.env` ngay bên cạnh Anthropic API key hiện có của mình.

> **EN [03:00]:** Make sure you assign it to a variable named Voyage underscore API underscore key. So then right there, you put the generated key that you just got. Once you have updated the .EMV file, I would also encourage you to download attached to this lecture a new notebook file called 002 embeddings. At the very top, you'll find a command that you need to run in order to install the Voyage AI SDK. So make sure you run that command to install the library. Lower on down inside this notebook, I've already put together a function for us called generate embedding. This function is going to take in some piece of text and then return an embedding for it, pretty much as simple as it gets. So if I run all the cells inside here and then run the bottom cell, which is currently opening up the report, chunking the report, and then taking the first chunk and passing into generate embedding. If I then run the cell, I'll get back my list of embeddings. As you can see, generating embeddings is rather quick and rather painless.

**VI [03:00]:** Hãy đảm bảo bạn gán nó cho một biến có tên là `VOYAGE_API_KEY`. Ngay tại đó, bạn dán key vừa tạo được vào. Sau khi đã cập nhật xong file `.env`, tôi cũng khuyến khích bạn tải xuống file notebook mới đính kèm trong bài giảng này có tên `002_embeddings`. Ở ngay phần đầu tiên, bạn sẽ thấy một câu lệnh cần chạy để cài đặt Voyage AI SDK, vì vậy hãy nhớ chạy lệnh đó để cài đặt thư viện. Ở phía dưới trong notebook này, tôi đã viết sẵn cho chúng ta một hàm có tên là `generate_embedding`. Hàm này nhận vào một đoạn văn bản rồi trả về một embedding cho đoạn văn bản đó, đơn giản hết mức có thể. Nếu tôi chạy tất cả các cell ở đây rồi chạy cell dưới cùng — cell này hiện đang mở bản báo cáo, chia nhỏ báo cáo thành các chunk, sau đó lấy chunk đầu tiên và truyền vào `generate_embedding` — thì khi chạy cell đó, tôi sẽ nhận lại được danh sách các giá trị embedding. Như bạn thấy đấy, việc tạo embeddings khá nhanh chóng và nhẹ nhàng.

> **EN [03:53]:** So the real challenge here is not creating embeddings, it's understanding how they actually fit into our overall rag pipeline. So that's going to be the next topic that we investigate.

**VI [03:53]:** Vì vậy, thách thức thực sự ở đây không nằm ở việc tạo ra các embedding, mà là hiểu cách chúng thực sự khớp vào tổng thể RAG pipeline của chúng ta như thế nào. Đó sẽ là chủ đề tiếp theo mà chúng ta tìm hiểu.
